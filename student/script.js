const navbar=document.getElementById("navbar"),menuBtn=document.getElementById("menuBtn"),navLinks=document.getElementById("navLinks"),topBtn=document.getElementById("topBtn");

// ---------- Mobile menu ----------
function closeMenu(){navLinks.classList.remove("open");menuBtn.setAttribute("aria-expanded","false");}
menuBtn.addEventListener("click",function(){menuBtn.setAttribute("aria-expanded",navLinks.classList.toggle("open"));});
navLinks.querySelectorAll("a").forEach(function(l){l.addEventListener("click",closeMenu);});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeMenu();});

// ---------- Scroll behaviour ----------
function handleScroll(){
  const y=window.scrollY;
  navbar.classList.toggle("scrolled",y>10);
  topBtn.style.display=y>400?"block":"none";
}
window.addEventListener("scroll",handleScroll,{passive:true});
handleScroll();
topBtn.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"});});

// ---------- Profile (localStorage) ----------
const KEY="studentProfile";
const OPENINGS_KEY="placementOpenings";
const SESSION_KEY="placementSession";
const defaults={name:"Your Name",email:"you@college.edu",course:"B.Tech CSE",sem:"5",branch:"CSE",cgpa:"8.4",resume:"Not uploaded",skills:["HTML","CSS","JavaScript","SQL"]};
let profile=load();
// if a student is logged in (session saved on the Home page) and the profile is still
// the default, prefill the name/email so the connection between pages is visible
(function(){
  let s=null;
  try{s=JSON.parse(localStorage.getItem(SESSION_KEY));}catch(e){s=null;}
  if(s&&s.role==="student"){
    if(!profile.name||profile.name==="Your Name")profile.name=s.name||"Your Name";
    if(!profile.email||profile.email==="you@college.edu")profile.email=s.email||"you@college.edu";
    save();
  }
})();
function load(){
  try{const raw=localStorage.getItem(KEY);return raw?Object.assign({},defaults,JSON.parse(raw)):Object.assign({},defaults);}
  catch(e){return Object.assign({},defaults);}
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(profile));}catch(e){}}

const initials=function(n){return n.trim().split(/\s+/).map(function(w){return w[0];}).join("").slice(0,2).toUpperCase()||"ST";};

function completedCount(){
  let c=0;
  if(profile.name&&profile.name!=="Your Name")c++;
  if(profile.email&&profile.email.indexOf("@")>0)c++;
  if(profile.cgpa&&profile.cgpa!=="8.4")c++;
  if(profile.resume==="Uploaded"||profile.resume==="Reviewed")c++;
  if(profile.skills&&profile.skills.length)c++;
  return c;
}
function renderProfile(){
  document.getElementById("avatar").textContent=initials(profile.name);
  document.getElementById("pfName").textContent=profile.name;
  document.getElementById("pfCourse").textContent=profile.course+" \u00b7 Semester "+profile.sem;
  document.getElementById("pfEmail").textContent=profile.email;
  document.getElementById("pfBranch").textContent=profile.branch;
  document.getElementById("pfCgpa").textContent=profile.cgpa;
  document.getElementById("pfResume").textContent=profile.resume;
  document.getElementById("pfApps").textContent=document.querySelectorAll("#tracker .app-item").length;

  const done=completedCount(),pct=Math.round(done/5*100);
  const bar=document.getElementById("profileBar");
  bar.style.width="0%";
  requestAnimationFrame(function(){bar.style.width=pct+"%";});
  document.getElementById("profilePercent").textContent=pct+"%";
  document.getElementById("profileCount").textContent=done+" / 5";
  document.getElementById("profileHint").textContent=pct===100?"Looking good! Your profile is complete.":"Complete all sections to reach 100%.";

  const chips=document.getElementById("skillChips");
  chips.innerHTML="";
  (profile.skills||[]).forEach(function(s){
    const el=document.createElement("span");el.textContent=s;chips.appendChild(el);
  });
}

// edit form
const editForm=document.getElementById("profileForm"),editBtn=document.getElementById("editBtn");
editBtn.addEventListener("click",function(){
  editForm.hidden=!editForm.hidden;
  if(!editForm.hidden){
    editForm.elements.name.value=profile.name;
    editForm.elements.email.value=profile.email;
    editForm.elements.course.value=profile.course;
    editForm.elements.sem.value=profile.sem;
    editForm.elements.cgpa.value=profile.cgpa;
    editForm.elements.resume.value=profile.resume;
    editForm.elements.skills.value=(profile.skills||[]).join(", ");
    editForm.scrollIntoView({behavior:"smooth"});
    editForm.elements.name.focus({preventScroll:true});
  }
});
editForm.addEventListener("submit",function(e){
  e.preventDefault();
  const branchMap={"B.Tech CSE":"CSE","B.Tech IT":"IT","BCA":"BCA","MBA":"MBA","B.Des":"Design"};
  profile.name=editForm.elements.name.value.trim()||"Your Name";
  profile.email=editForm.elements.email.value.trim()||"you@college.edu";
  profile.course=editForm.elements.course.value;
  profile.branch=branchMap[profile.course]||profile.branch;
  profile.sem=editForm.elements.sem.value;
  profile.cgpa=editForm.elements.cgpa.value.trim()||"8.4";
  profile.resume=editForm.elements.resume.value;
  profile.skills=editForm.elements.skills.value.split(",").map(function(s){return s.trim();}).filter(Boolean);
  save();renderProfile();
  const st=document.getElementById("profileStatus");
  st.style.color="#1e8449";st.textContent="Profile saved.";
  editForm.hidden=true;
});

// ---------- Application tracker (sample data) ----------
const apps=[
  {role:"Junior Web Developer",company:"TechNova Solutions",status:"applied"},
  {role:"Data Analyst",company:"InsightWorks",status:"shortlisted"},
  {role:"Security Analyst Trainee",company:"SecureNet Labs",status:"interview"},
  {role:"UI/UX Designer",company:"PixelCraft Studio",status:"offer"}
];
const statusLabel={applied:"Applied",shortlisted:"Shortlisted",interview:"Interview",offer:"Offer"};
function renderTracker(){
  const box=document.getElementById("tracker");
  box.innerHTML="";
  if(!apps.length){
    const e=document.createElement("p");e.className="empty-note";
    e.textContent="No applications yet. Browse openings and apply to get started.";
    box.appendChild(e);return;
  }
  apps.forEach(function(a){
    const item=document.createElement("div");item.className="app-item";
    const info=document.createElement("div");info.className="info";
    const h=document.createElement("h4");h.textContent=a.role;
    const p=document.createElement("p");p.textContent=a.company;
    info.appendChild(h);info.appendChild(p);
    const st=document.createElement("span");
    st.className="status "+a.status;
    st.textContent=statusLabel[a.status]||a.status;
    item.appendChild(info);item.appendChild(st);
    box.appendChild(item);
  });
}

// ---------- Recommended openings ----------
const recommended=[
  {title:"Junior Web Developer",company:"TechNova Solutions",location:"Noida",pay:"\u20b9 4,00,000 /year",skills:"HTML, CSS, JavaScript"},
  {title:"Data Analyst",company:"InsightWorks",location:"Work From Home",pay:"\u20b9 4,50,000 /year",skills:"SQL, Excel, Power BI"},
  {title:"React Developer Intern",company:"CodeBridge",location:"Work From Home",pay:"\u20b9 12,000 /month",skills:"React, JavaScript, Git"},
  {title:"SOC Analyst (L1)",company:"SecureNet Labs",location:"Bangalore",pay:"\u20b9 5,20,000 /year",skills:"Log analysis, Incident response"}
];
function renderRecommended(){
  const grid=document.getElementById("recGrid");
  grid.innerHTML="";
  recommended.forEach(function(o){
    const card=document.createElement("div");card.className="job-card";
    card.innerHTML='<span class="badge">Actively hiring</span><h3></h3><div class="company"></div><div class="meta"></div><a href="../home/index.html#register" class="btn btn-outline btn-small">Register to apply</a>';
    card.querySelector("h3").textContent=o.title;
    card.querySelector(".company").textContent=o.company;
    const meta=card.querySelector(".meta");
    [o.location,o.pay,"Skills: "+o.skills].forEach(function(line){
      const row=document.createElement("div");row.textContent=line;meta.appendChild(row);
    });
    grid.appendChild(card);
  });
}

// pull in openings posted from the Company page so recommendations stay in sync
function mergeRecommended(){
  let posted=[];
  try{posted=JSON.parse(localStorage.getItem(OPENINGS_KEY))||[];}catch(e){posted=[];}
  posted.forEach(function(o){
    if(o.status==="closed")return;
    const exists=recommended.some(function(x){return x.title===o.role&&x.company===o.company;});
    if(!exists){
      recommended.push({title:o.role,company:o.company,location:o.location,pay:o.package,skills:o.skills});
    }
  });
}

renderTracker();
mergeRecommended();
renderProfile();
renderRecommended();
document.getElementById("year").textContent=new Date().getFullYear();