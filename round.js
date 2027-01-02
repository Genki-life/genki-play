// Game-time events only. No camera samples or face data leave the arena.
class RoundScore {
  constructor(game) {
    this.game=game
    this.limit=game==='calm'?36000:35000
    this.events=[]
    this.cooldown=new Map()
    this.nextPot=600
    this.total=0
    this.hits=0
    this.combo=0
  }
  get score(){return Math.floor((this.total+500)/1000)}
  record(kind,at,end){
    const allowed={punch:['left','right'],blame:['deflect'],stretch:['stretch','caught'],calm:['calm']}
    const prev=this.events.at(-1)
    const last=prev?.end_ms??prev?.at_ms??0
    const interval=kind==='stretch'||kind==='calm'
    if(!allowed[this.game].includes(kind)||!Number.isInteger(at)||at<last||at>=this.limit||
       at<(this.cooldown.get(kind)||0)||(!interval&&end!==undefined))return false
    if(interval&&(!Number.isInteger(end)||end<=at||end>this.limit))return false
    const extend=interval&&prev?.kind===kind&&last===at
    if(!extend&&this.events.length>=1024)return false
    if(interval){
      this.total+=(end-at)*(kind==='calm'?16:36)
    }else if(kind==='caught'){
      this.total=Math.max(0,this.total-25000)
      this.cooldown.set(kind,at+1000)
    }else if(kind==='deflect'){
      if(at<Math.floor(this.nextPot))return false
      this.nextPot+=Math.max(950,1850-.025*this.nextPot)
      this.total+=25000
      this.cooldown.set(kind,at+280)
    }else{
      this.cooldown.set(kind,at+340)
      this.combo=at-last<1400?this.combo+1:1
      this.hits++
      this.total+=1000*(10+Math.min(18,2*this.combo)+(this.hits%29===0?50:0))
    }
    if(extend)prev.end_ms=end
    else this.events.push(interval?{kind,at_ms:at,end_ms:end}:{kind,at_ms:at})
    return true
  }
}
if(typeof module!=='undefined')module.exports=RoundScore
