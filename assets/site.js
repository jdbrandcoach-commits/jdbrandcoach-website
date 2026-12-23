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
(function(){var A={'START RIGHT':'Practical business learning in Malayalam: 10 episodes, journal, webinar/Q&A and community. Enquire on WhatsApp for current batch details.','JD 360 Audit':'Evidence-first diagnosis of brand, digital, funnel and competitors with a 30/60/90 roadmap. Scoped after discovery.','Personal Branding':'For owners, entrepreneurs and professionals: positioning, profile system, content pillars and authority pathway.','BBC':'Brandico Business Club is JD free founder community on WhatsApp: weekly lessons and brand teardowns.','Speaking':'JD trains sales and leadership teams. Share team size, topic and city on WhatsApp.','Price':'Fees are scoped after a short discovery conversation, based on work required. No hidden price, no pressure.'};
var w=document.createElement('div');w.className='ask-jd';w.innerHTML='<button class="ask-jd-btn" aria-label="Ask JD" aria-expanded="false"><img src="/assets/jd-avatar-ask.svg" alt="JD avatar — Ask JD" width="64" height="64"></button><span class="ask-bubble">Ask JD 👋</span>';
var p=document.createElement('div');p.className='ask-panel';p.hidden=true;p.setAttribute('role','dialog');p.setAttribute('aria-label','Ask JD panel');
p.innerHTML='<button class="ask-close" aria-label="Close">×</button><h3>Hi, I am JD.</h3><p>Ask a quick question, or connect directly.</p><div class="ask-qs">'+Object.keys(A).map(function(k){return '<button type="button" data-q="'+k+'">'+k+'</button>'}).join('')+'</div><div class="ask-answer">Choose a topic above.</div><input type="text" placeholder="Your business + main challenge" aria-label="Your question"><a class="btn ask-send" target="_blank" rel="noopener" href="https://wa.me/971503161498?text=Hi%20JD%2C%20I%20have%20a%20question.">Connect JD on WhatsApp</a>';
document.body.appendChild(w);document.body.appendChild(p);
var btn=w.querySelector('.ask-jd-btn');
btn.addEventListener('click',function(){p.hidden=!p.hidden;btn.setAttribute('aria-expanded',String(!p.hidden));w.querySelector('.ask-bubble').style.display=p.hidden?'':'none';});
p.querySelector('.ask-close').addEventListener('click',function(){p.hidden=true;btn.setAttribute('aria-expanded','false');w.querySelector('.ask-bubble').style.display='';});
p.querySelectorAll('[data-q]').forEach(function(b){b.addEventListener('click',function(){p.querySelector('.ask-answer').textContent=A[b.dataset.q];});});
p.querySelector('input').addEventListener('input',function(e){p.querySelector('.ask-send').href='https://wa.me/971503161498?text='+encodeURIComponent('Hi JD, '+e.target.value);});
})();
