// The browser owns the HttpOnly cookie. Never persist identity or CSRF in web storage.
window.LobbyAPI=(()=>{
 let guest,initializing
 const uuid=/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i
 function check(condition){if(!condition)throw Error('Invalid lobby response')}
 async function call(path,method='GET'){
  const response=await fetch('/api/v1/'+path,{method,credentials:'same-origin',redirect:'error',
   cache:'no-store',signal:AbortSignal.timeout(20000)})
  const body=await response.json()
  const requestId=response.headers.get('X-Request-ID')||body.request_id
  if(!response.ok||!requestId||!body.data){
   if(response.status===401)guest=null
   throw Object.assign(Error('Lobby request failed'),{requestId,status:response.status})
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
  return data
 }
 async function board(period,cursor=null){
  check(uuid.test(period) && (cursor===null||/^[\w-]+$/.test(cursor)))
  const data=await call('leaderboards/'+period+'?limit=20'+(cursor?'&cursor='+cursor:''))
  check(data.period_id===period && Array.isArray(data.items) &&
   ['open','paused','finalizing','frozen'].includes(data.state) &&
   data.items.every(row=>typeof row.nickname==='string'&&Number.isSafeInteger(row.score)&&Number.isSafeInteger(row.rank)))
  return data
 }
 async function mine(period){
  check(uuid.test(period)&&guest?.period_id===period)
  const data=await call('leaderboards/'+period+'/me')
  check(data.period_id===period && ((data.rank===null&&data.best_score===null)||
    (Number.isSafeInteger(data.rank)&&Number.isSafeInteger(data.best_score))))
  return data
 }
 return {init,catalog,game,board,mine}
})()
