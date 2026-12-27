const data=[
{title:"Full Stack Developer Intern",company:"TechCorp India",type:"Internship",loc:"Remote",pay:"₹40K /mo",desc:"Work on building scalable web applications with modern tech stack. Get mentorship.",skills:["React","Node.js","MongoDB","TypeScript"],date:"Deadline: 15 Dec",time:"6 months",via:"via Unstop"},
{title:"AI/ML Hackathon 2025",company:"Google Developers",type:"Hackathon",loc:"Hybrid",pay:"₹1.0L Prize",desc:"48-hour hackathon focused on building AI solutions for social good. Win prizes.",skills:["Python","Machine Learning","TensorFlow","PyTorch"],date:"Deadline: 22 Nov",time:"48 hours",via:"via HackerEarth"},
{title:"Data Analyst Intern",company:"Amazon",type:"Internship",loc:"On-site",pay:"₹50K /mo",desc:"Analyze large datasets to discover business insights. Work with cross-functional teams.",skills:["SQL","Python","Excel","Tableau"],date:"Deadline: 1 Dec",time:"3 months",via:"via Internshala"},
{title:"UI/UX Design Intern",company:"Zomato",type:"Internship",loc:"Remote",pay:"₹35K /mo",desc:"Design delightful user experiences for millions of food lovers across India.",skills:["Figma","Adobe XD","User Research","Prototyping"],date:"Deadline: 30 Nov",time:"6 months",via:"via Internshala"},
{title:"Smart India Hackathon 2025",company:"Government of India",type:"Hackathon",loc:"On-site",pay:"₹1.0L Prize",desc:"Solve real-world problems faced by government ministries. Grand finale with mentors.",skills:["Problem Solving","Innovation","Teamwork"],date:"Deadline: 5 Dec",time:"36 hours",via:"via SIH Portal"},
{title:"Backend Developer Intern",company:"Razorpay",type:"Internship",loc:"Hybrid",pay:"₹45K /mo",desc:"Build robust payment infrastructure used by 8M+ businesses in India.",skills:["Java","Spring Boot","MySQL","Microservices"],date:"Deadline: 10 Dec",time:"6 months",via:"via Razorpay Careers"}
  ,
{title:"Junior Web Developer",company:"Infosys",type:"Job",loc:"Hybrid",city:"Pune",pay:"₹6 LPA",amt:50,desc:"Full-time job. Website banavne ani maintain karne.",skills:["HTML","CSS","JavaScript"],date:"Deadline: 20 Dec",time:"Full-time",via:"via Infosys Careers"},
{title:"Data Analyst",company:"TCS",type:"Job",loc:"On-site",city:"Mumbai",pay:"₹7 LPA",amt:58,desc:"Full-time job. Data baghun report banavne.",skills:["SQL","Excel","Python"],date:"Deadline: 25 Dec",time:"Full-time",via:"via TCS Careers"}
];
let skill="";
const allSkills=[...new Set(data.flatMap(x=>x.skills))].slice(0,10);
document.getElementById('skills').innerHTML=allSkills.map(s=>`<button onclick="setSkill(this,'${s}')">${s}</button>`).join('');
function setSkill(btn,s){skill=skill==s?"":s;document.querySelectorAll('#skills button').forEach(b=>b.classList.remove('on'));if(skill)btn.classList.add('on');filter();}
function checked(c){return [...document.querySelectorAll(c+':checked')].map(x=>x.value)}
function show(list){
document.getElementById('cards').innerHTML=list.map(j=>`
<article class="card"><div class="top"><h3>${j.title}</h3><span class="badge ${j.type}">${j.type}</span></div>
<p class="company">${j.company}</p>
<div class="pills"><span>● ${j.loc}</span><span>${j.pay}</span></div>
<p class="desc">${j.desc}</p>
<div class="skills">${j.skills.map(s=>`<span>${s}</span>`).join('')}</div>
<p class="meta">📅 ${j.date}<br>◷ ${j.time}</p>
<div class="bottom"><span>${j.via}</span><button class="apply" onclick="alert('${j.title} sathi apply kele ✅')">Apply Now ↗</button></div>
</article>`).join('');
document.getElementById('count').textContent="Showing "+list.length+" opportunities";
document.getElementById('empty').hidden=list.length>0;
}
function filter(){
let q=document.getElementById('search').value.toLowerCase();
let t=checked('.type'),l=checked('.loc');
show(data.filter(j=>(!t.length||t.includes(j.type))&&(!l.length||l.includes(j.loc))&&(!skill||j.skills.includes(skill))&&(j.title+j.company+j.skills.join(' ')).toLowerCase().includes(q)));
}
document.querySelectorAll('input').forEach(i=>i.addEventListener('input',filter));
document.getElementById('clear').onclick=()=>location.reload();
show(data);
document.getElementById('darkBtn').onclick=()=>{
document.body.classList.toggle('dark');
document.getElementById('darkBtn').textContent=document.body.classList.contains('dark')?'☀️ Light':'🌙 Dark';
};