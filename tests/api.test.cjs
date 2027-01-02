const {test}=require('node:test')
const assert=require('node:assert/strict')
const vm=require('node:vm')
const fs=require('node:fs')
const source=fs.readFileSync(require.resolve('../lobby-api.js'),'utf8')
const id='10000000-0000-7000-8000-000000000101'
const key='20000000-0000-7000-8000-000000000101'
function setup(respond=()=>null){
 const calls=[]
 const ctx={window:{},AbortSignal,fetch:async(path,opts)=>{
  calls.push({path,...opts})
  const reply=respond(path)??(path.endsWith('/guest/init')?{csrf_token:'test-only',period_id:id}:
    path.endsWith('/start')?{game_id:id,input_mode:'keyboard',session_id:id}:
    path.endsWith('/share')?{refer:'test-challenge'}:
    path.endsWith('/settle')?{score:26,is_ranked:false}:
    {session_id:id,status:'settled',result:{score:26,is_ranked:false}})
  return Response.json({data:reply,request_id:'test'})
 }}
 vm.runInNewContext(source,ctx)
 return {api:ctx.window.LobbyAPI,calls}
}
test('guest initialization coalesces and start retries send the same key and payload',async()=>{
 const {api,calls}=setup()
 await Promise.all([api.init(),api.init()])
 assert.equal(calls.length,1)
 assert.equal(calls[0].body,undefined)
 for(let i=0;i<2;i++)await api.start(id,'keyboard',key)
 assert.equal(calls[1].body,calls[2].body)
 for(const c of calls.slice(1)){
  assert.equal(c.headers['X-CSRF-Token'],'test-only')
  assert.equal(c.headers['Idempotency-Key'],key)
  assert.deepEqual(JSON.parse(c.body),{game_id:id,input_mode:'keyboard'})
 }
})
test('challenge start excludes game_id, readback is GET and share sends only session ID',async()=>{
 const {api,calls}=setup()
 await api.init()
 await api.start(id,'keyboard',key,'test-challenge')
 assert.deepEqual(JSON.parse(calls.at(-1).body),{refer:'test-challenge',input_mode:'keyboard'})
 const result=await api.settle(id,{score:26,events:[{kind:'left',at_ms:500},{kind:'right',at_ms:900}],input_mode:'keyboard'})
 assert.deepEqual((await api.query(id)).result,result)
 assert.equal(calls.at(-1).method,'GET')
 assert.equal(calls.at(-1).headers['X-CSRF-Token'],undefined)
 assert.equal(await api.share(id),'test-challenge')
 assert.deepEqual(JSON.parse(calls.at(-1).body),{session_id:id})
})
test('invalid share codes, path IDs and missing guest session do not make requests',async()=>{
 const {api,calls}=setup()
 await assert.rejects(api.target('../bad'))
 await assert.rejects(api.query('invalid'))
 await assert.rejects(api.share(id))
 assert.equal(calls.length,0)
})
test('2.2 stable leaderboard is independent of the current operating period',async()=>{
 const {api,calls}=setup(path=>path.endsWith('/me')?{period_id:key,rank:1,best_score:0}:null)
 await api.init()
 assert.equal(api.boardId({period_id:id,board_period_id:key}),key)
 assert.equal(api.boardId({period_id:null,board_period_id:key},true),key)
 assert.equal((await api.mine(key)).best_score,0)
 assert.equal(calls.at(-1).path,'/api/v1/leaderboards/'+key+'/me')
})
test('2.1 uses the current period for featured only, never guesses an archive ID',()=>{
 const {api}=setup()
 assert.equal(api.boardId({period_id:id}),id)
 assert.equal(api.boardId({period_id:id},true),null)
 assert.equal(api.boardId({period_id:null}),null)
 assert.equal(api.boardId({period_id:id,board_period_id:'../other'}),null)
})
test('2.2 handles mixed-version catalog and detail, rejecting conflicting IDs',async()=>{
 const detail={game_id:id,title:'Example',period_id:null,version_id:id,playable:true,can_rank:false}
 const {api}=setup(()=>detail)
 const item={...detail,board_period_id:key}
 assert.equal((await api.game(item)).board_period_id,key)
 detail.board_period_id=id
 await assert.rejects(api.game(item))
})
test('archive top three preserves tied ranks and supports cursor continuation',async()=>{
 const {api,calls}=setup(path=>({period_id:key,state:'frozen',items:path.includes('cursor')?[]:
  [1,1,3].map(rank=>({rank,nickname:'Player',score:30-rank})),next_cursor:path.includes('cursor')?null:'next_4'}))
 const first=await api.board(key,null,3)
 assert.equal(calls.at(-1).path,'/api/v1/leaderboards/'+key+'?limit=3')
 assert.deepEqual(first.items.map(r=>r.rank),[1,1,3])
 const last=await api.board(key,first.next_cursor)
 assert.equal(last.next_cursor,null)
 assert.match(calls.at(-1).path,/limit=20&cursor=next_4$/)
})
test('never render another board or rank on a mismatched period echo',async()=>{
 const {api}=setup(path=>path.endsWith('init')?null:{period_id:id,rank:null,best_score:null,items:[],state:'frozen',next_cursor:null})
 await api.init()
 await assert.rejects(api.mine(key))
 await assert.rejects(api.board(key))
})
