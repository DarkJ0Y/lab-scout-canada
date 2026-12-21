const hiringLabels={phd:'PhD positions advertised',conditional:'PhD with external funding',graduate:'Graduate recruitment',contact:'Inquiries welcome',unknown:'No opening verified'}
const hiring={
'Qiang Ye':['phd','Ye explicitly seeks PhD applicants. Email a CV and transcript. Verify whether he can supervise the post-bachelor route and discuss funding.'],
'Frank Rudzicz':['contact','His faculty page mentions fellowships. Ask about doctoral openings in speech and healthcare AI.'],
'Boyu Wang':['phd','Wang lists multiple PhD places. Apply to Western CS before emailing him. He is not taking thesis MSc students. His page mentions exceptional BSc applicants, while CS describes an MSc transfer. Confirm the entry route with admissions before paying.','https://sites.google.com/site/borriewang/open-positions'],
'Zhou Wang':['phd','The IVC Lab prefers PhD applicants and describes financial support for admitted full-time students. Send one PDF with your CV and publications to Wang and apply through Waterloo in parallel.','https://ivc.uwaterloo.ca/'],
'Christophe Grova':['phd','An undated lab notice lists EEG and multimodal imaging projects. Review continues until filled. Check availability before sending a CV, short statement and two reference letters.','https://www.multifunkim.com/_files/ugd/545873_3cdca03f1c6b4f1eaf12dac040a1b6e1.pdf?index=true'],
'Michael Greenspan':['conditional','RCVLab lists PhD places for NSERC or OGS award holders. It mentions future funded opportunities for international and domestic students. Ask whether a lab-funded place is now available.','https://rcvlab.smithengineering.queensu.ca/opportunities.html'],
'Marzieh Amini':['contact','Amini invites a CV and research interests or proposal. International PhD funding depends on the project and grades. Ask which projects have space.','https://carleton.ca/marziehamini/news/'],
'Hao Zhang':['graduate','Zhang welcomes prospective group members and reports funding availability. Apply through SFU Computing Science even if you receive no email reply. Confirm PhD capacity.','https://cs.sfu.ca/~haoz/prospective.html'],
'Ke Peng':['graduate','Peng seeks graduate researchers in brain imaging, neuroscience and medical AI. Ask which projects can support a doctoral student.'],
'Jun Chen':['graduate','McMaster marks Chen as accepting graduate students. Confirm doctoral capacity and funding for your project.'],
'Alexander Wong':['graduate','Wong invites graduate applicants in medical imaging. Confirm whether this extends to doctoral students for 2027.','https://www.eng.uwaterloo.ca/~a28wong/student-opportunities.html'],
'Zahra Moussavi':['graduate','Manitoba lists Moussavi as seeking graduate students. Ask about doctoral supervision and funding.'],
'Olav Krigolson':['contact','The lab asks students to check supervision capacity with Krigolson first. Availability varies.','https://www.krigolsonlab.com/information-for-prospective-students.html']
}
function recruitment(i){
  const [,name,,,,faculty]=people[i]
  const [status,note,url]=hiring[name]||['unknown','No current public PhD vacancy was verified. Ask about Fall 2027 supervision and funding before applying.']
  return {status,note,url:url||faculty}
}
function hiringBadge(i){
  const {status}=recruitment(i)
  return `<span class="hiring ${status}">${hiringLabels[status]}</span>`
}
function hiringPanel(i){
  const {status,note,url}=recruitment(i)
  return `<h3>PhD recruitment</h3>${hiringBadge(i)}<p>${note}</p><small>Checked ${people[i][0]===12?"21":"20"} Dec 2026 · Fall 2027 availability unconfirmed</small><a target="_blank" rel="noopener" href="${url}">${status==='unknown'?'Check faculty updates':'Recruitment source'} ↗</a><hr>`
}
const recruitmentFilter=document.createElement('select')
recruitmentFilter.setAttribute('aria-label','PhD recruitment')
recruitmentFilter.innerHTML='<option value="">All recruitment statuses</option><option value="listed">All advertised PhD positions</option>'+Object.entries(hiringLabels).map(([key,label])=>`<option value="${key}">${label}</option>`).join('')
document.getElementById('topic').after(recruitmentFilter)
function listed(i){return ['phd','conditional'].includes(recruitment(i).status)}
function hiringMatch(i){
  const v=recruitmentFilter.value
  return !v||(v==='listed'?listed(i):v===recruitment(i).status)
}
