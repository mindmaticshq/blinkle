const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
addEventListener('scroll',()=>{const h=document.documentElement;$('#bar').style.width=100*h.scrollTop/(h.scrollHeight-h.clientHeight||1)+'%'});
if('IntersectionObserver' in window&&!calm){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}));$$('.card,.quiz').forEach(c=>{c.classList.add('rv');io.observe(c)})}
const hero=$('.hero');if(hero)for(let i=0;i<40;i++){const s=document.createElement('i');s.className='star';s.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*85}%;animation-delay:${Math.random()*2.4}s`;hero.prepend(s)}
const orb=$('#orb');if(orb){addEventListener('pointermove',e=>{const r=orb.getBoundingClientRect(),a=Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2);$$('#orb .pupil').forEach(p=>p.style.transform=`translate(${Math.cos(a)*7}px,${Math.sin(a)*7}px)`)});
const go=()=>{orb.classList.remove('squish');void orb.getBoundingClientRect();orb.classList.add('squish')};orb.onclick=go;orb.addEventListener('animationend',()=>orb.classList.remove('squish'))}
const s=$('#surprise');if(s)s.onclick=()=>{const c=$$('.card');location.href=c[Math.random()*c.length|0].href};
let cat='All';const q=$('#q');function filter(){let n=0;$$('.card').forEach(c=>{const ok=(cat=='All'||c.dataset.cat==cat)&&c.textContent.toLowerCase().includes(q.value.toLowerCase());c.hidden=!ok;if(ok){n++;c.classList.add('in')}});$('#none').hidden=n>0}
if(q){q.oninput=filter;$$('.chip').forEach(b=>b.onclick=()=>{$$('.chip').forEach(x=>x.classList.toggle('on',x==b));cat=b.textContent;filter()});const t=new URLSearchParams(location.search).get('topic');const b=$$('.chip').find(x=>x.textContent==t);if(b)b.click()}
$$('.card').forEach(c=>{const v=c.querySelector('video');c.addEventListener('pointerenter',e=>{if(e.pointerType!='mouse'||calm)return;v.src=v.dataset.src;v.play().then(()=>v.classList.add('go')).catch(()=>{})});
c.addEventListener('pointermove',e=>{if(e.pointerType!='mouse'||calm)return;const r=c.getBoundingClientRect();c.style.transform=`perspective(700px) rotateY(${((e.clientX-r.left)/r.width-.5)*8}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*8}deg)`});
c.addEventListener('pointerleave',()=>{c.style.transform='';v.pause();v.classList.remove('go')})});
const Q=[["A day on Venus is longer than its year.",1,"venus-day-longer-than-year"],["An octopus has only one heart.",0,"octopus-three-hearts"],["Sharks are older than trees.",1,"sharks-older-than-trees"],["Wombats have square bottoms.",0,"why-wombat-poop-is-cube-shaped"],["A black hole sucks in everything, everywhere.",0,"what-is-a-black-hole"]];
const box=$('#quiz');if(box){let i=0;const ask=()=>{box.innerHTML=`<span>TRUE OR FALSE?</span><p>${Q[i][0]}</p><button class="btn" data-a="1">True</button><button class="btn" data-a="0">False</button>`};
box.onclick=e=>{const a=e.target.dataset.a;if(a!==undefined){const ok=+a==Q[i][1];box.innerHTML=`<p>${ok?'🎉 Yes! You got it.':'🙈 Not quite.'} It is ${Q[i][1]?'true':'false'}.</p><p><a href="/${Q[i][2]}">Read why</a></p><button class="btn" data-n="1">Next one</button>`}else if(e.target.dataset.n){i=(i+1)%Q.length;ask()}};ask()}
const sh=$('#share');if(sh)sh.onclick=async()=>{try{if(navigator.share)await navigator.share({title:document.title,url:location.href});else{await navigator.clipboard.writeText(location.href);sh.textContent='Link copied!'}}catch(e){}};
const m=$('#mail');if(m){const a=['blinklefacts','gmail.com'].join('@');m.href='mailto:'+a;m.textContent=a}

;(function(){var b=document.querySelector('.burger'),m=document.getElementById('menu');if(!b||!m)return;
function set(o){b.setAttribute('aria-expanded',o);m.classList.toggle('open',o)}
b.addEventListener('click',function(){set(b.getAttribute('aria-expanded')!=='true')});
document.addEventListener('click',function(e){if(!b.contains(e.target)&&(!m.contains(e.target)||e.target.closest('a')))set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)})})();
