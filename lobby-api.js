// The browser owns the HttpOnly cookie. Never persist identity or CSRF in web storage.
window.LobbyAPI=(()=>{
 let guest,initializing
 const uuid=/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i
 function check(condition){if(!condition)throw Error('Invalid lobby response')}
 async function call(path,method='GET',payload,key){
  const headers={}
  if(payload){
   check(guest?.csrf_token)
   headers['Content-Type']='application/json'
   headers['X-CSRF-Token']=guest.csrf_token
   if(key)headers['Idempotency-Key']=key
  }
  const response=await fetch('/api/v1/'+path,{method,headers,body:payload?JSON.stringify(payload):undefined,credentials:'same-origin',redirect:'error',
   cache:'no-store',signal:AbortSignal.timeout(20000)})
  const body=await response.json()
  const requestId=response.headers.get('X-Request-ID')||body.request_id
  if(!response.ok||!requestId||!body.data){
   if(response.status===401)guest=null
   throw Object.assign(Error('Lobby request failed'),{requestId,status:response.status,code:body.error?.code})
  }
  return body.data
 }
 function init(){
  if(!initializing)initializing=call('guest/init','POST').then(data=>{
   check(data.csrf_token && (!data.period_id||uuid.test(data.period_id)))
   guest=data
   return guest
  }).finally(()=>{initializing=null})
  return initializing
 }
 async function catalog(offset=0){
  const data=await call('catalog?limit=20&offset='+offset)
  check(Array.isArray(data.history)&&typeof data.maintenance==='boolean')
  return data
 }
 async function game(item){
  check(uuid.test(item.game_id))
  const data=await call('games/'+item.game_id)
  check(data.game_id===item.game_id && data.version_id===item.version_id &&
    data.period_id===item.period_id && typeof data.playable==='boolean' &&
    typeof data.can_rank==='boolean' && typeof data.title==='string')
  if(data.board_period_id && item.board_period_id)check(data.board_period_id===item.board_period_id)
  return {...data,board_period_id:data.board_period_id??item.board_period_id}
 }
 function boardId(game,archived=false){
  const id=game?.board_period_id??(archived?null:game?.period_id)
  return uuid.test(id)?id:null
 }
 async function board(period,cursor=null,limit=20){
  check(Number.isInteger(limit)&&limit>0&&limit<=100)
  check(uuid.test(period) && (cursor===null||/^[\w-]+$/.test(cursor)))
  const data=await call('leaderboards/'+period+'?limit='+limit+(cursor?'&cursor='+cursor:''))
  check(data.period_id===period && Array.isArray(data.items) &&
   ['open','paused','finalizing','frozen'].includes(data.state) &&
   data.items.length<=limit && (data.next_cursor===null||typeof data.next_cursor==='string'&&/^[\w-]+$/.test(data.next_cursor)) &&
   data.items.every(row=>row.rank>0&&typeof row.nickname==='string'&&Number.isSafeInteger(row.score)&&Number.isSafeInteger(row.rank)))
  return data
 }
 async function mine(period){
  check(uuid.test(period)&&guest?.csrf_token)
  const data=await call('leaderboards/'+period+'/me')
  check(data.period_id===period && ((data.rank===null&&data.best_score===null)||
    (Number.isSafeInteger(data.rank)&&Number.isSafeInteger(data.best_score))))
  return data
 }
 async function start(gameId,mode,key,refer){
  check(uuid.test(gameId)&&uuid.test(key))
  const body=refer?{refer,input_mode:mode}:{game_id:gameId,input_mode:mode}
  const data=await call('sessions/start','POST',body,key)
  check(uuid.test(data.session_id)&&data.game_id===gameId&&data.input_mode===mode)
  return data
 }
 async function query(id){
  check(uuid.test(id))
  const data=await call('sessions/'+id)
  check(data.session_id===id&&['playing','settled','expired'].includes(data.status))
  return data
 }
 async function settle(id,submit){
  check(uuid.test(id)&&Number.isSafeInteger(submit.score)&&submit.events.length<=1024)
  return call('sessions/'+id+'/settle','POST',submit)
 }
 const validRefer=value=>typeof value==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(value)
 async function share(id){
  check(uuid.test(id))
  const data=await call('pk/share','POST',{session_id:id})
  check(validRefer(data.refer))
  return data.refer
 }
 async function target(refer){
  check(validRefer(refer))
  const data=await call('pk/'+refer)
  check(uuid.test(data.game_id)&&Number.isSafeInteger(data.score)&&typeof data.can_challenge==='boolean')
  return data
 }
 return {init,catalog,game,boardId,board,mine,start,query,settle,share,target,ready:()=>!!guest}
})()
