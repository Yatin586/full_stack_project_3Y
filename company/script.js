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

// ---------- Count up ----------
function countUp(el,target,suffix){
  const start=performance.now(),dur=1200;
  function step(now){
    const p=Math.min((now-start)/dur,1);
    el.textContent=Math.floor(p*target)+(suffix||"");
    if(p<1)requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
countUp(document.getElementById("heroRecruiters"),120,"+");
countUp(document.getElementById("statRecruiters"),120);
countUp(document.getElementById("statStudents"),2400,"+");
countUp(document.getElementById("statOffers"),860,"+");
countUp(document.getElementById("statPackage"),44);

// ---------- Posted openings (localStorage) ----------
const KEY="placementOpenings";
const sample=[
  {id:1,role:"Junior Web Developer",company:"TechNova Solutions",type:"job",location:"Noida",package:"\u20b9 4,00,000 /year",skills:"HTML, CSS, JavaScript",status:"open"},
  {id:2,role:"Data Analyst",company:"InsightWorks",type:"job",location:"Work From Home",package:"\u20b9 4,50,000 /year",skills:"SQL, Excel, Power BI",status:"open"},
  {id:3,role:"Cyber Security Intern",company:"SecureNet Labs",type:"internship",location:"Delhi",package:"\u20b9 12,000 /month",skills:"Networking, Linux basics",status:"open"}
];
let openings=[];
function loadOpenings(){
  try{const raw=localStorage.getItem(KEY);openings=raw?JSON.parse(raw):sample.slice();}
  catch(e){openings=sample.slice();}
}
function saveOpenings(){try{localStorage.setItem(KEY,JSON.stringify(openings));}catch(e){}}

const list=document.getElementById("postList");
function renderOpenings(){
  list.innerHTML="";
  if(!openings.length){
    const e=document.createElement("p");
    e.className="empty-note";
    e.textContent="No openings posted yet. Use the form to add your first role.";
    list.appendChild(e);
    return;
  }
  openings.slice().reverse().forEach(function(o){
    const item=document.createElement("div");
    item.className="open-item";
    const tag=document.createElement("span");
    tag.className="tag"+(o.status==="closed"?" closed":"");
    tag.textContent=o.status==="closed"?"Closed":(o.type==="job"?"Full-time job":"Internship");
    const h4=document.createElement("h4");h4.textContent=o.role;
    const comp=document.createElement("div");comp.className="company";comp.textContent=o.company;
    const meta=document.createElement("div");meta.className="meta";
    meta.textContent=o.location+" \u00b7 "+o.package+"\nSkills: "+o.skills;
    meta.style.whiteSpace="pre-line";
    const left=document.createElement("div");
    left.appendChild(tag);left.appendChild(h4);left.appendChild(comp);left.appendChild(meta);
    const actions=document.createElement("div");actions.className="actions";
    const toggle=document.createElement("button");
    toggle.className="mini-btn";
    toggle.textContent=o.status==="closed"?"Reopen":"Close";
    toggle.addEventListener("click",function(){
      o.status=o.status==="closed"?"open":"closed";
      saveOpenings();renderOpenings();
    });
    const del=document.createElement("button");
    del.className="mini-btn danger";
    del.textContent="Delete";
    del.addEventListener("click",function(){
      openings=openings.filter(function(x){return x.id!==o.id;});
      saveOpenings();renderOpenings();
    });
    actions.appendChild(toggle);actions.appendChild(del);
    item.appendChild(left);item.appendChild(actions);
    list.appendChild(item);
  });
}

// ---------- Post form ----------
const form=document.getElementById("postForm"),status=document.getElementById("postStatus");
const rules={
  role:function(v){return v.trim().length>=3;},
  company:function(v){return v.trim().length>=2;},
  type:function(v){return v==="job"||v==="internship";},
  location:function(v){return v.trim().length>=2;},
  package:function(v){return v.trim().length>=2;},
  skills:function(v){return v.trim().length>=2;}
};
function validateField(f){
  const rule=rules[f.name];
  if(!rule)return true;
  const ok=rule(f.value);
  const group=f.closest(".form-group");
  if(group)group.classList.toggle("invalid",!ok);
  f.setAttribute("aria-invalid",!ok);
  return ok;
}
form.querySelectorAll("input,select").forEach(function(f){
  f.addEventListener("blur",function(){if(f.closest(".form-group"))validateField(f);});
  f.addEventListener("input",function(){if(f.closest(".form-group")&&f.closest(".form-group").classList.contains("invalid"))validateField(f);});
});
form.addEventListener("submit",function(e){
  e.preventDefault();
  status.textContent="";status.style.color="";
  let ok=true;
  form.querySelectorAll("input,select").forEach(function(f){if(f.closest(".form-group")&&!validateField(f))ok=false;});
  if(!ok)return;
  const data={
    id:Date.now(),
    role:form.elements.role.value.trim(),
    company:form.elements.company.value.trim(),
    type:form.elements.type.value,
    location:form.elements.location.value.trim(),
    package:form.elements.package.value.trim(),
    skills:form.elements.skills.value.trim(),
    status:"open"
  };
  openings.push(data);
  saveOpenings();renderOpenings();
  form.reset();
  status.style.color="#1e8449";
  status.textContent="Opening posted. Students can now apply.";
});

loadOpenings();
renderOpenings();
document.getElementById("year").textContent=new Date().getFullYear();