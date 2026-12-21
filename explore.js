const connections = [
  "Your EEG visual decoding work uses time-locked neural signals. His ERP research offers a way to test which response windows carry visual information.",
  "Your EEG-to-video thesis and his brain-signal machine learning share a central question. Can a decoder generalize to people it has never seen?",
  "Your EEG decoding and multimodal drone tracking span two areas in her lab. Both involve fusing noisy signals without losing useful features.",
  "Your lightweight models and EEG classification experience could help reduce response time in assistive interfaces. Pediatric usability would be a new focus.",
  "Your cross-modal EEG representations could extend to EEG and fNIRS. The new challenge is aligning electrical and slower hemodynamic signals.",
  "Your EEG-to-video generation needs reliable evaluation. His perceptual metrics could distinguish visual quality from fidelity to the intended scene.",
  "Your multimodal visual embeddings are relevant to generative shape modelling. Extending them from images to 3D geometry would require new experiments.",
  "Your compact drone detector depends on fine image details. His compression and restoration work could help preserve small targets under bandwidth limits.",
  "Your multimodal tracking pipeline produces multiple sensor streams. His coding research could help determine what to transmit when bandwidth is limited.",
  "Your EEG feature extraction could support multimodal localization. His clinical epilepsy studies would require learning new validation methods.",
  "Your neural decoding work could extend to mobile EEG. His applied neuroscience setting makes robustness to movement the central challenge.",
  "Your lightweight vision architectures could reduce compute costs in medical imaging. Clinical validation would be a new area.",
  "Your real-time drone and bird tracking directly overlaps with robotic object recognition. Emphasize latency, occlusion and performance on embedded hardware.",
  "Your OpenCLIP and image classification experience could transfer to medical image analysis with limited labels. Medical datasets would be a new domain.",
  "Your EEG feature engineering overlaps with biological signal analysis. Cognitive task modelling changes the target from images to behavior.",
  "Your speech and multimodal learning experience could support health data modelling. Demonstrate what signal fusion adds over speech alone.",
  "Your EEG experience offers a starting point for modelling brain responses to sound. Auditory physiology is a further specialization.",
  "Your EEG-to-video thesis and visual decoding research connect directly to computational models of brain activity. Lead with the thesis and show subject-independent validation.",
  "Your speech and multimodal modelling experience offers a way into healthcare AI. Explain how you would test for bias and interpret the contribution of each modality.",
  "Your drone tracking, wireless communications and embedded deployment experience could support network-aware inference. This is an adjacent systems match."
]
const tabs = document.querySelectorAll('.tabs a')
const filters = document.querySelector('nav:not(.tabs)')
const has = name => localStorage.getItem('mentor-'+name)==='1'
const school = i => schools.find(x=>x[0]===routes[people[i][0]][0])
const slug = i => people[i][1].toLowerCase().replace(/[^a-z]+/g,'-')
const match = i => '<div class="match"><strong>Shared interests</strong><br>'+connections[i]+'</div>'
function star(i){
  const name=people[i][1]
  return `<button class="star" aria-label="Save ${name}" aria-pressed="${has(name)}" onclick="toggleMentor(${i})">${has(name)?'★':'☆'}</button>`
}
function toggleMentor(i){
  const name=people[i][1]
  localStorage.setItem('mentor-'+name,has(name)?'0':'1')
  render()
}
function universityCard(u,ids){
  return `<article><div class=row><b>QS #${u[3]}</b><small>${ids.length} ${ids.length===1?'professor':'professors'}</small></div>
  <h2>${u[1]}</h2><p>${u[2]}</p>
  <strong>${[...new Set(ids.map(i=>people[i][2]))].join(' · ')}</strong>
  <p>${ids.map(i=>people[i][1]).join(' · ')}</p>
  <small>${ids.filter(listed).length} with PhD ads · ${ids.filter(i=>recruitment(i).status==="graduate").length} recruiting generally</small><br><a class=go href="#university/${u[0]}">View faculty →</a></article>`
}
function facultyCard(i){
  const [k,name,topicName,focus]=people[i],u=school(i)
  return `<article><div class=row><b>${topicName} · QS #${u[3]}</b>${star(i)}</div>
  <h2>${name}</h2><small>${u[1]}</small><hr><em>${routes[k][2]}</em>
  ${screening(k,false)}${hiringBadge(i)}<strong>${focus}</strong>${match(i)}
  <a class=go href="#professor/${slug(i)}">View PhD match →</a></article>`
}
function profile(i){
  const [k,name,t,focus,pitch,url]=people[i]
  const [,program,path,rules,date,src]=routes[k]
  return `<article><div class=row><b>${t} research</b>${star(i)}</div>
  <h2>${focus}</h2>${match(i)}<h3>Suggested research pitch</h3><p>${pitch}</p>
  <a target=_blank href="${url}">Faculty research ↗</a></article>
  <article>${screening(k,true)}${hiringPanel(i)}<h3>${program}</h3><em>${path}</em><p>${rules}</p>
  <strong>Fall deadline · ${date||'Confirm with department'}</strong>
  <a target=_blank href="${src}">${[10,11].includes(k)?'Lab contact':'PhD requirements'} ↗</a>
  ${k===8?'<a target=_blank href="https://www.concordia.ca/academics/graduate/physics-phd.html">Deadline source ↗</a>':''}
  <hr><strong>Before applying</strong><p>Confirm supervision, funding and eligibility directly with the department.</p>
  <a href="#university/${school(i)[0]}">All faculty matches at this university →</a></article>`
}
function render(){
  const [page,id]=(location.hash.slice(1)||'universities').split('/')
  const i=people.findIndex((_,n)=>slug(n)===id)
  const detail=page==='professor'&&i>=0
  const dept=page==="department"&&/^\d+$/.test(id)&&routes[id]?Number(id):null
  const u=detail?school(i):dept!==null?schools.find(x=>x[0]===routes[dept][0]):schools.find(x=>page==='university'&&x[0]===id)
  const directory=page==='universities'
  tabs.forEach((el,n)=>{
    if(n===(page==="direct"?2:page==="saved"?3:directory||page==='university'?0:1))el.setAttribute('aria-current','page')
    else el.removeAttribute('aria-current')
  })
  saved.textContent='★ Saved · '+people.filter(p=>has(p[1])).length
  filters.hidden=detail
  document.querySelector('details').hidden=detail
  const title=page==="direct"?"BSc to PhD shortlist":dept!==null?routes[dept][1]+" PhD":detail?people[i][1]:u?u[1]:directory?'Universities':page==='saved'?'Saved faculty':'PhD supervisor matches'
  document.title=title+' • Lab Scout'
  document.querySelector('h1').textContent=title
  document.querySelector('section div').lastChild.textContent=u?u[1]+' · '+u[2]+' · QS #'+u[3]:'20 faculty leads · 11 universities · QS World 2027'
  crumb.innerHTML=u?'<a href="#universities">← Universities</a>'+(detail||dept!==null?'<a href="#university/'+u[0]+'">'+u[1]+'</a>':''):''
  list.classList.toggle('profile',detail)
  statusLine.hidden=detail
  if(detail){drawTimeline(facultyEvents([i]),"PhD deadline");list.innerHTML=profile(i);return}
  const ids=people.map((_,n)=>n).filter(n=>{
    const [k,name,t,f,a]=people[n]
    return (page!=="direct"||priority.includes(k))&&hiringMatch(n)&&(dept===null||k===dept)&&(!degree.value||(degree.value==="direct"?priority.includes(k):routes[k][2]!=="Verify route"))&&(!u||school(n)===u)&&(page!=='saved'||has(name))&&(!route.value||route.value===routes[k][2])&&(!topic.value||topic.value===t)&&
      [name,t,f,a,connections[n],routes[k][1],...school(n).slice(1,3)].join(' ').toLowerCase().includes(query.value.trim().toLowerCase())
  })
  if(page==="direct"){
    ids.sort((a,b)=>priority.indexOf(people[a][0])-priority.indexOf(people[b][0]))
    crumb.innerHTML='<div class="match"><strong>After a four-year BSc · 21 Dec 2026</strong><p>Start with Dalhousie. Waterloo and Manitoba are reaches. All three meet the English screen for this profile. Each needs academic review before you pay. Graduation alone does not waive a master’s requirement.</p><a href="#professor/ryan-d-arcy">Why SFU is excluded</a><a href="#professor/jun-chen">McMaster entry rules</a><a href="#professor/boyu-wang">Western entry rules</a></div>'
  }
  drawTimeline(facultyEvents(ids),"PhD deadline")
  const groups=schools.filter(x=>ids.some(n=>school(n)===x)).sort((a,b)=>parseInt(a[3])-parseInt(b[3]))
  statusLine.textContent=directory?groups.length+' universities · QS World 2027':ids.length+' faculty matches · Ordered by research fit'
  if(page==="direct")statusLine.textContent=ids.length+" faculty leads · Ordered by entry route"
  if(degree.value==="PhD")statusLine.textContent+=" · Includes transfer and prior graduate degree routes"
  statusLine.textContent+=" · Recruitment checked 20–21 Dec 2026 · Confirm 2027 availability"
  list.innerHTML=directory?groups.map(x=>universityCard(x,ids.filter(n=>school(n)===x))).join(''):ids.map(facultyCard).join('')
  if(!ids.length)list.textContent=page==='saved'?'No saved matches here. Clear filters or star a professor.':'No matches. Try clearing the search or filters.'
}
saved.onclick=()=>location.hash='saved'
for(const e of [query,degree,route,topic,recruitmentFilter])e.oninput=render
window.onhashchange=()=>{query.value=degree.value=route.value=topic.value='';recruitmentFilter.value=location.hash==='#professors/listed'?'listed':'';render();scrollTo(0,0)}
if(location.hash==='#professors/listed')recruitmentFilter.value='listed'
render()
