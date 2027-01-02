const {test}=require('node:test')
const assert=require('node:assert/strict')
const vm=require('node:vm')
const fs=require('node:fs')
const source=fs.readFileSync(require.resolve('../lobby-api.js'),'utf8')
const id='10000000-0000-7000-8000-000000000101'
const key='20000000-0000-7000-8000-000000000101'
function setup(){
 const calls=[]
 const ctx={window:{},AbortSignal,fetch:async(path,opts)=>{
  calls.push({path,...opts})
  const reply=path.endsWith('/guest/init')?{csrf_token:'test-only',period_id:id}:
    path.endsWith('/start')?{game_id:id,input_mode:'keyboard',session_id:id}:
    path.endsWith('/share')?{refer:'test-challenge'}:
    path.endsWith('/settle')?{score:26,is_ranked:false}:
    {session_id:id,status:'settled',result:{score:26,is_ranked:false}}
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
