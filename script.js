const slides = document.querySelectorAll('.slide');
const dotsContainer = document.getElementById('dots');
const slideNumEl = document.getElementById('slideNum');
const progressFill = document.getElementById('progressFill');
let currentSlide = 0, currentStep = 0;

function buildDots(){
  dotsContainer.innerHTML='';
  slides.forEach((_,i)=>{
    const d=document.createElement('div');
    d.className='dot'+(i===0?' active':'');
    dotsContainer.appendChild(d);
  });
}
function updateDots(){
  document.querySelectorAll('.dot').forEach((d,i)=>d.classList.toggle('active',i===currentSlide));
}
function updateProgress(){
  const total=parseInt(slides[currentSlide].dataset.total)||1;
  const pct=((currentSlide/(slides.length-1))+(currentStep/total)*(1/(slides.length-1)))*100;
  progressFill.style.width=Math.min(pct,100)+'%';
  slideNumEl.textContent=(currentSlide+1)+' / '+slides.length;
}
function getRevealItems(){ return slides[currentSlide].querySelectorAll('.rv'); }
function getMaxStep(){ return parseInt(slides[currentSlide].dataset.total)||1; }
function showStep(step){
  getRevealItems().forEach(el=>{
    const s=parseInt(el.dataset.step);
    if(s<=step){ el.classList.add('shown'); } else { el.classList.remove('shown'); }
  });
  // animate bar on s7 step 6
  if(currentSlide===6 && step>=6){
    setTimeout(()=>{ const b=document.getElementById('journeyBar'); if(b) b.style.width='83%'; },100);
  }
  // animate counters on s6 step 2
  if(currentSlide===5 && step>=2) animateCounters();
}
function goToSlide(idx){
  slides[currentSlide].classList.remove('active');
  currentSlide=idx; currentStep=0;
  slides[currentSlide].classList.add('active');
  // reset bar
  const b=document.getElementById('journeyBar');
  if(b) b.style.width='0';
  showStep(0);
  updateDots();
  updateProgress();
}
function next(){
  const max=getMaxStep();
  if(currentStep<max){ currentStep++; showStep(currentStep); updateProgress(); }
  else if(currentSlide<slides.length-1){ goToSlide(currentSlide+1); }
}

// Counter animation
function animateCounters(){
  document.querySelectorAll('[data-target]').forEach(el=>{
    const target=parseInt(el.dataset.target);
    const suffix=el.dataset.suffix||'';
    let current=0;
    const step=Math.ceil(target/40);
    const timer=setInterval(()=>{
      current=Math.min(current+step,target);
      el.textContent=(target>100?current.toLocaleString():current)+suffix;
      if(current>=target) clearInterval(timer);
    },30);
  });
}

document.getElementById('pres').addEventListener('click',next);
document.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key===' ') next();
  if(e.key==='ArrowLeft'){
    if(currentStep>0){ currentStep--; showStep(currentStep); updateProgress(); }
    else if(currentSlide>0) goToSlide(currentSlide-1);
  }
});
buildDots(); updateProgress();