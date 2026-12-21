// Route keys correspond to the department links in mentors.js.
const priority=[12,1,5]
const assessments={
  12:['Ask first · Post-bachelor PhD','IELTS 7 overall met. The engineering degree and thesis support a research case. Confirm the last 60-credit calculation and CS prerequisites before applying. Strong grades in AI and robotics support your case, but they do not establish equivalence to the full CS core.',[
    ['Academic calendar','https://academiccalendar.dal.ca/Catalog/ViewCatalog.aspx?catalogid=142&chapterid=10384&loaduseredits=False&pageid=viewcatalog&topicgroupid=44727'],
    ['Fall 2027 international deadline','https://apply.dal.ca/portal/program-explorer?cmd=details_page&program=PHD-CSCI']]],
  1:['Reach · Grade equivalency needed','IELTS minimum met (6.5 overall, 6.0 writing and speaking). Ask ECE if the transcript meets its exceptional 83% threshold. The general Bangladesh equivalency table uses a lower benchmark. Do not convert GPA to a percentage by simple division.',[
    ['ECE English and deadlines','https://uwaterloo.ca/future-graduate-students/programs/by-faculty/engineering/electrical-and-computer-engineering-doctor-philosophy-phd'],
    ['International equivalencies','https://uwaterloo.ca/future-graduate-students/admissions/information-international-students/international-admission-equivalencies']]],
  5:['Reach · Special recommendation','IELTS 6.5 overall met. Confirm honours equivalency and how the last 60 hours are assessed. The standard MSc route is more common. Ask whether the department will recommend an exception.',[
    ['ECE regulations §7.1.2','https://www.umanitoba.ca/graduate-studies/sites/graduate-studies/files/2025-09/electrical-computer-eng-supp-regs.pdf#page=51'],
    ['Graduate English minimum','https://umanitoba.ca/graduate-studies/admissions/requirements']]],
  0:['Below published country minimum','The general IELTS floor (6.5 overall, 6 per band) is met. The Bangladesh page lists 3.25/4 and a graduate degree for doctoral study. Computing Science has a direct track, but the country minimum is not met. Ask for an exception before paying.',[
    ['Bangladesh requirements','https://www.sfu.ca/gradstudies/apply/applying/requirements/bangladesh.html'],
    ['English minimum','https://www.sfu.ca/gradstudies/apply/applying/requirements.html']]],
  2:['Master’s listed · Ask first','The engineering IELTS floor (6.5 overall, 5.5 per band) is met. The ECE admissions list still specifies a related master’s. Ask about any undergraduate exception.',[
    ['Engineering language rules','https://www.eng.mcmaster.ca/future-students/future-graduate-students/how-to-apply/faqs/']]],
  3:['Conflicting entry guidance','IELTS minimum met (6.5 overall, 6 per band). Wang mentions exceptional direct entry, while CS describes an MSc transfer and Wang is not taking thesis MSc applicants. Request written guidance on the EEE degree first.',[]]
}
function screening(k,full){
  const [title,note,links]=assessments[k]||['No direct route verified','The listed pathway requires further study or departmental confirmation. English requirements have not been assessed for this route.',[]]
  if(!full)return '<small>'+title+'</small>'
  return `<h3>BSc entry review</h3><strong>${title}</strong><p>${note}</p>${links.map(([t,url])=>`<a target=_blank rel=noopener href="${url}">${t} ↗</a>`).join('')}<hr>`
}
