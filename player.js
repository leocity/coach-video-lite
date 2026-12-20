// The only external document is the official YouTube player. No remote scripts
// run in the analysis page. The bridge receives a film id and playback times.
const id=location.hash.slice(1)
if(/^[\w-]{11}$/.test(id)&&parent!==window){
  const host='https://www.youtube-nocookie.com'
  const frame=document.createElement('iframe')
  frame.title='Video YouTube'
  frame.allow='autoplay; encrypted-media; fullscreen; picture-in-picture'
  frame.src=`${host}/embed/${id}?enablejsapi=1&playsinline=1&rel=0&origin=${encodeURIComponent(location.origin)}`
  const send=data=>frame.contentWindow.postMessage(JSON.stringify({...data,id:1,channel:'widget'}),host)
  const command=(func,...args)=>send({event:'command',func,args})
  const status={film:id}
  let listener
  frame.onload=()=>{
    clearInterval(listener)
    let tries=0
    listener=setInterval(()=>{
      send({event:'listening'})
      if(++tries>45)clearInterval(listener)
    },300)
  }
  window.addEventListener('message',e=>{
    if(e.source===parent){
      if(![location.origin,'https://appassets.androidplatform.net','null','http://localhost:5173'].includes(e.origin))return
      const d=e.data
      if(!d||d.film!==id)return
      if(d.cmd==='pause')command('pauseVideo')
      if(d.cmd==='play')command('playVideo')
      if(d.cmd==='rate'&&[.25,.5,.75,1,1.25,1.5,2].includes(d.time))command('setPlaybackRate',d.time)
      if(d.cmd==='seek'&&Number.isFinite(d.time)&&d.time>=0&&d.time<86400){
        command('seekTo',d.time,true)
        if(d.paused)command('pauseVideo')
      }
      return
    }
    if(e.origin!==host||e.source!==frame.contentWindow||typeof e.data!=='string')return
    let m
    try{m=JSON.parse(e.data)}catch{return}
    if(m.event==='onReady'){
      clearInterval(listener)
      status.ready=true
      command('addEventListener','onError')
      command('addEventListener','onStateChange')
    }
    if(m.event==='onError')status.error=Number(m.info)||1
    if(m.event==='onStateChange')status.state=m.info
    if(m.event==='infoDelivery'||m.event==='initialDelivery'){
      const info=m.info
      if(!info)return
      if(Number.isFinite(info.currentTime))status.time=info.currentTime
      if(Number.isFinite(info.duration))status.duration=info.duration
      if(Number.isFinite(info.playerState))status.state=info.playerState
      if(info.videoData?.errorCode)status.error=Number(info.videoData.errorCode)
    }
    parent.postMessage(status,'*')
  })
  document.body.append(frame)
}
