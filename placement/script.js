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
  const start=performance.now(),dur=1300;
  function step(now){
    const p=Math.min((now-start)/dur,1);
    el.textContent=Math.floor(p*target)+(suffix||"");
    if(p<1)requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
countUp(document.getElementById("heroRate"),92,"%");
countUp(document.getElementById("statHighest"),52);
countUp(document.getElementById("statAvg"),9);
countUp(document.getElementById("statRate"),92);
countUp(document.getElementById("statOffers"),1258);

document.getElementById("year").textContent=new Date().getFullYear();