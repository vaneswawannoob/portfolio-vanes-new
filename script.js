
const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav-links');
const navbar=document.querySelector('.navbar');

if(menu&&nav){
  menu.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    menu.setAttribute('aria-expanded',String(open));
  });
  document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded','false');
  }));
}
const updateNav=()=>navbar&&navbar.classList.toggle('scrolled',window.scrollY>24);
updateNav();
window.addEventListener('scroll',updateNav,{passive:true});

const revealObserver=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('visible');revealObserver.unobserve(e.target);}
  });
},{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));

const sections=[...document.querySelectorAll('main section[id]')];
const links=[...document.querySelectorAll('.nav-links a')];
const activeObserver=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(!e.isIntersecting)return;
    links.forEach(l=>l.classList.remove('active'));
    const active=links.find(l=>l.getAttribute('href')===`#${e.target.id}`);
    if(active)active.classList.add('active');
  });
},{rootMargin:'-35% 0px -55% 0px'});
sections.forEach(s=>activeObserver.observe(s));

const lightbox=document.querySelector('.lightbox');
const lightboxImg=lightbox?.querySelector('img');
const closeBtn=lightbox?.querySelector('button');

function openLightbox(img){
  if(!lightbox||!lightboxImg)return;
  lightboxImg.src=img.currentSrc||img.src;
  lightboxImg.alt=img.alt||'Pratinjau gambar portfolio';
  lightbox.classList.add('show');
  document.body.style.overflow='hidden';
  closeBtn?.focus();
}
function closeLightbox(){
  if(!lightbox)return;
  lightbox.classList.remove('show');
  document.body.style.overflow='';
}
document.querySelectorAll('.photo-grid img,.project-mini-grid img,.project-single img,.hero-image-box img,.contact-photo img')
.forEach(img=>{
  img.style.cursor='zoom-in';
  img.addEventListener('click',()=>openLightbox(img));
});
closeBtn?.addEventListener('click',closeLightbox);
lightbox?.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox()});
const year=document.querySelector('#year');
if(year)year.textContent=new Date().getFullYear();
