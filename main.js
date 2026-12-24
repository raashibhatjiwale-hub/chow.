const root=document.documentElement;
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if('IntersectionObserver' in window && !reduced){
 root.classList.add('js');
 const reveal=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('seen');reveal.unobserve(entry.target)}}),{threshold:.1,rootMargin:'0px 0px -18px 0px'});
 document.querySelectorAll('.reveal,.timeline').forEach(el=>reveal.observe(el));
}
const nav=document.querySelector('.nav');
const progress=document.querySelector('.progress');
const sections=[...document.querySelectorAll('#challenge,#strategy,#film')];
const links=[...document.querySelectorAll('.nav nav a')];
const hero=document.querySelector('.hero-image');
let raf=false;
function onScroll(){
 const y=window.scrollY, height=document.documentElement.scrollHeight-innerHeight;
 nav.classList.toggle('scrolled',y>innerHeight*.65);
 progress.style.transform='scaleX('+Math.max(0,Math.min(1,height?y/height:0))+')';
 if(!reduced && y<innerHeight)hero.style.transform='translateY('+y*.18+'px) scale(1.05)';
 const active=sections.filter(s=>s.getBoundingClientRect().top<=innerHeight*.35).pop();
 links.forEach(l=>{const isActive=active?.id===l.hash.slice(1);l.classList.toggle('active',isActive);if(isActive)l.setAttribute('aria-current','location');else l.removeAttribute('aria-current')});
 raf=false;
}
window.addEventListener('scroll',()=>{if(!raf){raf=true;requestAnimationFrame(onScroll)}},{passive:true});
window.addEventListener('resize',onScroll);onScroll();
