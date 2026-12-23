(function(){var b=document.querySelector('.menu-btn'),n=document.getElementById('site-nav');if(!b||!n)return;b.addEventListener('click',function(){var open=n.classList.toggle('open');b.setAttribute('aria-expanded',open?'true':'false');b.setAttribute('aria-label',open?'Close menu':'Open menu');});n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');b.setAttribute('aria-expanded','false');}});document.addEventListener('keydown',function(e){if(e.key==='Escape'){n.classList.remove('open');b.setAttribute('aria-expanded','false');}});})();

document.querySelectorAll('.video-facade').forEach(function(b){b.addEventListener('click',function(){var f=document.createElement('iframe');if(b.dataset.video){var v=document.createElement('video');if(b.dataset.video.slice(-4)==='.b64'){b.querySelector('.video-play').textContent='…';fetch(b.dataset.video).then(function(r){return r.text();}).then(function(t){var bin=atob(t.trim()),arr=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);v.src=URL.createObjectURL(new Blob([arr],{type:'video/mp4'}));v.play();});}else{v.src=b.dataset.video;}v.controls=true;v.autoplay=true;v.playsInline=true;v.preload='auto';v.style.cssText='width:100%;height:100%;object-fit:cover;display:block;background:#000';b.replaceChildren(v);b.classList.add('playing');return;}f.src='https://www.instagram.com/reel/'+b.dataset.reel+'/embed';f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;f.title='JD Brand Coach video';b.replaceChildren(f);b.classList.add('playing');},{once:true});});

(function(){document.documentElement.classList.add('js');
var h=document.querySelector('header');
function onScroll(){if(h)h.classList.toggle('scrolled',window.scrollY>8);}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
var ps=document.querySelector('.proof-strip p');
if(ps&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){var c=ps.cloneNode(true);c.setAttribute('aria-hidden','true');c.querySelectorAll('a').forEach(function(a){a.setAttribute('tabindex','-1');});ps.parentNode.appendChild(c);ps.parentNode.style.display='flex';ps.parentNode.style.gap='22px';}
var els=document.querySelectorAll('section .wrap > *, .card, .video-card, .step, .rhythm > div');
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
els.forEach(function(e,i){e.classList.add('rv');e.style.transitionDelay=((i%4)*60)+'ms';});
var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
els.forEach(function(e){io.observe(e);});
}})();
