const timeline=document.createElement('aside')
timeline.id='timeline'
document.querySelector('section').after(timeline)
const dayMs=86400000
function localToday(){
  const now=new Date()
  return Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())
}
function drawTimeline(events,label){
  const today=localToday()
  const known=events.filter(e=>e.date).sort((a,b)=>a.date-b.date)
  const pending=events.length-known.length
  const live=known.filter(e=>e.date>=today-7*dayMs)
  const items=live.length?live:known
  const archive=known.length&&!live.length
  timeline.innerHTML=`<div class="row"><strong>${label} timeline</strong><small>● Published　○ Annual / verify</small></div>`
  if(!items.length){
    timeline.innerHTML+=events.length?'<p>Confirm the deadline with the department. No dated matches.</p>':'<p>No matching deadlines.</p>'
    return
  }
  const first=new Date(archive?items[0].date:Math.min(today,items[0].date))
  const start=Date.UTC(first.getUTCFullYear(),first.getUTCMonth(),1)
  const last=new Date(Math.max(items.at(-1).date,archive?start:today))
  const end=Date.UTC(last.getUTCFullYear(),last.getUTCMonth()+2,1)
  const position=t=>100*(t-start)/(end-start)
  const fmt=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'})
  const delta=Math.round(((items.find(e=>e.date>=today)||items.at(-1)).date-today)/dayMs)
  const next=items.find(e=>e.date>=today)
  const summary=next?`${next.approx?'Projected':'Next'} · ${next.name} · ${fmt(next.date)} · ${delta?delta+' days left':'Today'}`:'Deadlines passed'
  timeline.innerHTML+=`<p>${summary}${pending?' · '+pending+' dates to confirm':''}</p>`
  const lanes=[],dots=new Map()
  let content=''
  for(let d=new Date(start);d.getTime()<end;d.setUTCMonth(d.getUTCMonth()+1)){
    content+=`<span class="month" style="left:${position(d)}%">${d.toLocaleDateString('en',{month:'short',year:'2-digit',timeZone:'UTC'})}</span>`
  }
  items.forEach((e,i)=>{
    const x=position(e.date)
    let lane=lanes.findIndex(v=>x-v>=22)
    if(lane<0)lane=lanes.length
    lanes[lane]=x
    dots.set(e.date,e.approx&&(dots.get(e.date)??true))
    const title=e.name+' · '+e.program+' · '+fmt(e.date)+(e.approx?' (verify)':'')
    content+=`<button data-event="${i}" class="pin ${e.approx?'estimate':''}" style="left:${x}%;bottom:${74+lane*32}px" title="${title}" aria-label="${title}">${e.name} · ${fmt(e.date)}</button><i style="left:${x}%;height:${35+lane*32}px"></i>`
  })
  for(const [date,approx] of dots)content+=`<span class="point ${approx?'estimate':''}" style="left:${position(date)}%"></span>`
  if(!archive)content+=`<span class="today" style="left:${position(today)}%">Today</span>`
  timeline.innerHTML+=`<div class="scroll"><div class="axis" style="height:${79+lanes.length*32}px"><div class="line"></div>${content}</div></div>`
  const scroller=timeline.querySelector('.scroll')
  const firstPin=timeline.querySelector('.pin')
  scroller.scrollLeft=Math.max(0,firstPin.offsetLeft+80-scroller.clientWidth/2)
  timeline.querySelectorAll('button').forEach(b=>b.onclick=()=>items[b.dataset.event].open())
}
function programEvents(rows){
  return rows.map(([id,name,,rank,date,program])=>({
    name:shortName(name),date:Date.parse(date),program,approx:!['uwo','sfu','dal'].includes(id),open:()=>details(id)
  }))
}
function shortName(name){return name.replace(/^University of /,'').replace(/ University$/,'')}
function facultyEvents(ids){
  return [...new Set(ids.map(i=>people[i][0]))].map(k=>{
    const [id,program,,,text]=routes[k]
    const name=shortName(schools.find(s=>s[0]===id)[1])
    const date=text?Date.parse(text.replace(' · annual',' 2027')+' 00:00 UTC'):null
    return {name,program,date,approx:text.includes('annual'),open:()=>{
      location.hash='department/'+k
    }}
  })
}
let previousDay=localToday()
setInterval(()=>{if(previousDay!==localToday()){previousDay=localToday();render()}},60000)

