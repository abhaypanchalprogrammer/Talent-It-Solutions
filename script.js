/* ===== SCRIPT.JS ===== */
(function(){
  /* --- Sticky Header --- */
  const header=document.getElementById('header');
  window.addEventListener('scroll',()=>{header.classList.toggle('scrolled',window.scrollY>50)});

  /* --- Mobile Menu --- */
  const hamburger=document.getElementById('hamburger'),nav=document.getElementById('nav');
  hamburger.addEventListener('click',()=>{hamburger.classList.toggle('active');nav.classList.toggle('open')});
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{hamburger.classList.remove('active');nav.classList.remove('open')}));

  /* --- Smooth Scroll --- */
  document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',e=>{e.preventDefault();const t=document.querySelector(a.getAttribute('href'));if(t)t.scrollIntoView({behavior:'smooth',block:'start'})})});

  /* --- Back to Top --- */
  const btt=document.getElementById('backToTop');
  window.addEventListener('scroll',()=>{btt.classList.toggle('visible',window.scrollY>400)});
  btt.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

  /* --- Portfolio Filter --- */
  const filterBtns=document.querySelectorAll('.pf-btn');
  const items=document.querySelectorAll('.portfolio-item');
  filterBtns.forEach(btn=>{btn.addEventListener('click',()=>{
    filterBtns.forEach(b=>b.classList.remove('active'));btn.classList.add('active');
    const f=btn.dataset.filter;
    items.forEach(item=>{
      if(f==='all'||item.dataset.cat===f){item.style.display='';item.style.animation='fadeUp .4s ease forwards'}
      else{item.style.display='none'}
    });
  })});

  /* --- Testimonial Slider --- */
  const track=document.getElementById('testimonialTrack');
  const cards=track?track.querySelectorAll('.testimonial-card'):[];
  const dots=document.getElementById('sliderDots');
  const prevBtn=document.getElementById('prevBtn');
  const nextBtn=document.getElementById('nextBtn');
  let idx=0,perView=1,autoTimer;

  function getPerView(){return window.innerWidth>1024?3:window.innerWidth>768?2:1}
  function updateSlider(){
    perView=getPerView();
    const maxIdx=Math.max(0,cards.length-perView);
    if(idx>maxIdx)idx=maxIdx;
    const pct=idx*(100/perView);
    track.style.transform='translateX(-'+pct+'%)';
    dots.querySelectorAll('.dot').forEach((d,i)=>d.classList.toggle('active',i===idx));
  }
  function buildDots(){
    if(!dots)return;
    dots.innerHTML='';
    const maxIdx=Math.max(0,cards.length-getPerView());
    for(let i=0;i<=maxIdx;i++){const d=document.createElement('button');d.className='dot'+(i===0?' active':'');d.addEventListener('click',()=>{idx=i;updateSlider();resetAuto()});dots.appendChild(d)}
  }
  function resetAuto(){clearInterval(autoTimer);autoTimer=setInterval(()=>{const maxIdx=Math.max(0,cards.length-getPerView());idx=idx<maxIdx?idx+1:0;updateSlider()},4000)}

  if(track&&cards.length){
    cards.forEach(c=>c.style.flex='0 0 '+(100/getPerView())+'%');
    buildDots();updateSlider();resetAuto();
    window.addEventListener('resize',()=>{cards.forEach(c=>c.style.flex='0 0 '+(100/getPerView())+'%');buildDots();updateSlider()});
    if(prevBtn)prevBtn.addEventListener('click',()=>{idx=idx>0?idx-1:Math.max(0,cards.length-getPerView());updateSlider();resetAuto()});
    if(nextBtn)nextBtn.addEventListener('click',()=>{const maxIdx=Math.max(0,cards.length-getPerView());idx=idx<maxIdx?idx+1:0;updateSlider();resetAuto()});
  }

  /* --- Contact Form --- */
  const cf=document.getElementById('contactForm');
  if(cf)cf.addEventListener('submit',e=>{e.preventDefault();document.getElementById('formSuccess').style.display='block';cf.reset();setTimeout(()=>{document.getElementById('formSuccess').style.display='none'},4000)});

  /* --- Newsletter --- */
  const nf=document.getElementById('nlForm');
  if(nf)nf.addEventListener('submit',e=>{e.preventDefault();document.getElementById('nlSuccess').style.display='block';nf.reset();setTimeout(()=>{document.getElementById('nlSuccess').style.display='none'},3000)});

  /* --- Scroll Animations --- */
  const observer=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}})},{threshold:.15});
  document.querySelectorAll('.module-card,.service-card,.portfolio-item,.testimonial-card,.about-inner,.contact-inner,.stat').forEach(el=>observer.observe(el));

  /* --- Active Nav Highlight --- */
  const sections=document.querySelectorAll('section[id]');
  window.addEventListener('scroll',()=>{
    const y=window.scrollY+100;
    sections.forEach(s=>{
      const top=s.offsetTop,h=s.offsetHeight,id=s.getAttribute('id');
      const link=document.querySelector('.nav a[href="#'+id+'"]');
      if(link){if(y>=top&&y<top+h)link.classList.add('active');else link.classList.remove('active')}
    });
  });
})();
