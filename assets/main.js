(function(){
if(window.__swInit)return;window.__swInit=1;
var d=document,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,fine=matchMedia('(hover: hover) and (pointer: fine)').matches,editor=d.body.classList.contains('elementor-editor-active'),ctx=null,mm=null,G='https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/';
function $(s,r){return(r||d).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))}
function load(src){return new Promise(function(res,rej){var s=d.createElement('script');s.src=src;s.onload=res;s.onerror=rej;d.head.appendChild(s)})}
function split(el){if(el.__sw)return el.__sw;
el.setAttribute('aria-label',el.textContent.replace(/\s+/g,' ').trim());
(function walk(n){Array.prototype.slice.call(n.childNodes).forEach(function(c){
if(c.nodeType===3){var f=d.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(w){if(!w)return;if(/^\s+$/.test(w)){f.appendChild(d.createTextNode(' '));return}var wr=d.createElement('span');wr.className='sw-w';wr.setAttribute('aria-hidden','true');w.split('').forEach(function(ch){var s=d.createElement('span');s.className='sw-ch';s.textContent=ch;wr.appendChild(s)});f.appendChild(wr)});c.parentNode.replaceChild(f,c)}
else if(c.nodeType===1&&c.tagName!=='BR'){walk(c)}})})(el);
el.__sw=$$('.sw-ch',el);return el.__sw}
function mix(a,b,t){return a.map(function(v,i){return Math.round(v+(b[i]-v)*t)})}
function gradientChars(chars){var st=[[139,92,246],[34,211,238],[232,121,249]],n=chars.length;chars.forEach(function(c,i){var t=n>1?i/(n-1):0,col=t<.5?mix(st[0],st[1],t*2):mix(st[1],st[2],(t-.5)*2);c.style.color='rgb('+col.join(',')+')'})}
function progress(){if(window.__swProg)return;var bar=$('.sw-progress i');if(!bar)return;window.__swProg=1;function pr(){var h=d.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')'}addEventListener('scroll',pr,{passive:true});addEventListener('resize',pr);pr()}
function typer(){if(reduce)return;$$('.sw-type').forEach(function(el){if(el.__sw)return;el.__sw=1;var roles=el.getAttribute('data-roles').split('|'),i=0,j=roles[0].length,del=true;
function tick(){var r=roles[i];if(del){j--;el.textContent=r.slice(0,Math.max(j,0));if(j<=0){del=false;i=(i+1)%roles.length}return setTimeout(tick,45)}
r=roles[i];j++;el.textContent=r.slice(0,j);if(j>=r.length){del=true;return setTimeout(tick,1800)}return setTimeout(tick,85)}
setTimeout(tick,2400)})}
function particles(){$$('.sw-particles').forEach(function(c){if(c.__sw)return;c.__sw=1;var x=c.getContext('2d'),w=0,h=0,dpr=Math.min(devicePixelRatio||1,2),pts=[],mx=-999,my=-999,run=true,cols=['139,92,246','34,211,238','232,121,249'];
function size(){var r=c.parentElement.getBoundingClientRect();w=r.width;h=r.height;c.width=w*dpr;c.height=h*dpr;x.setTransform(dpr,0,0,dpr,0,0);var n=Math.round(Math.min(90,w*h/16000));pts=[];for(var i=0;i<n;i++)pts.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,r:Math.random()*1.4+.5,c:cols[i%3]})}
function draw(){x.clearRect(0,0,w,h);for(var i=0;i<pts.length;i++){var p=pts[i];if(!reduce){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1}
var dx=p.x-mx,dy=p.y-my,dist=Math.sqrt(dx*dx+dy*dy)||1;if(dist<140&&!reduce){p.x+=dx/dist*.8;p.y+=dy/dist*.8}
x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fillStyle='rgba('+p.c+',.85)';x.fill();
for(var j=i+1;j<pts.length;j++){var q=pts[j],ax=p.x-q.x,ay=p.y-q.y,ad=ax*ax+ay*ay;if(ad<9000){x.strokeStyle='rgba('+p.c+','+(.16*(1-ad/9000))+')';x.lineWidth=.6;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}}
if(run&&!reduce)requestAnimationFrame(draw)}
size();draw();addEventListener('resize',function(){size();if(reduce)draw()});
c.parentElement.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
if('IntersectionObserver' in window){new IntersectionObserver(function(en){var v=en[0].isIntersecting;if(v&&!run){size();run=true;draw()}run=v}).observe(c)}})}
function tilt(){if(!fine||reduce)return;$$('.sw-tilt').forEach(function(el){if(el.__sw)return;el.__sw=1;
el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;el.style.transform='perspective(900px) rotateX('+((.5-py)*9)+'deg) rotateY('+((px-.5)*11)+'deg)';el.style.setProperty('--mx',(px*100)+'%');el.style.setProperty('--my',(py*100)+'%')});
el.addEventListener('pointerleave',function(){el.style.transform=''})})}
function mag(){if(!fine||reduce)return;$$('.sw-mag').forEach(function(b){if(b.__sw)return;b.__sw=1;
b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.28)+'px,'+((e.clientY-r.top-r.height/2)*.4)+'px)'});
b.addEventListener('pointerleave',function(){b.style.transform=''})})}
function cursor(){if(window.__swCur||!fine||reduce||editor)return;var dot=$('.sw-cur-dot'),ring=$('.sw-cur-ring');if(!dot||!ring)return;window.__swCur=1;d.body.classList.add('sw-has-cursor');var x=0,y=0,rx=0,ry=0;
addEventListener('pointermove',function(e){x=e.clientX;y=e.clientY;dot.style.transform='translate('+x+'px,'+y+'px)';dot.classList.add('on');ring.classList.add('on')},{passive:true});
(function loop(){rx+=(x-rx)*.16;ry+=(y-ry)*.16;ring.style.transform='translate('+rx+'px,'+ry+'px)';requestAnimationFrame(loop)})();
d.addEventListener('pointerover',function(e){ring.classList.toggle('hot',!!(e.target.closest&&e.target.closest('a,button,.sw-tilt,.sw-mag')))})}
function heroMouse(){if(!fine||reduce)return;$$('.sw-hero').forEach(function(hero){if(hero.__sw)return;hero.__sw=1;var scene=$('.sw-scene',hero),chips=$$('.sw-chip',hero);if(!scene)return;
hero.addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;scene.style.transform='rotateX('+(-py*22)+'deg) rotateY('+(px*28)+'deg)';chips.forEach(function(c){var k=parseFloat(c.getAttribute('data-depth')||'20');c.style.transform='translate('+(px*k*2)+'px,'+(py*k*2)+'px)'})});
hero.addEventListener('pointerleave',function(){scene.style.transform='';chips.forEach(function(c){c.style.transform=''})})})}
function copy(){$$('[data-copy]').forEach(function(b){if(b.__sw)return;b.__sw=1;b.addEventListener('click',function(){var t=b.getAttribute('data-copy'),lab=b.getAttribute('data-label')||b.textContent;b.setAttribute('data-label',lab);
function ok(){b.textContent='Copied';setTimeout(function(){b.textContent=lab},1600)}
function fb(){var ta=d.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';d.body.appendChild(ta);ta.select();try{d.execCommand('copy');ok()}catch(e){}d.body.removeChild(ta)}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,fb)}else{fb()}})})}
function filters(){$$('.sw-filter').forEach(function(f){if(f.__sw)return;f.__sw=1;var scope=f.closest('.sw-page')||d;
$$('button',f).forEach(function(b){b.addEventListener('click',function(){var k=b.getAttribute('data-f');$$('button',f).forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});
$$('.sw-pc',scope).forEach(function(c){var show=k==='all'||c.getAttribute('data-cat')===k;c.hidden=!show;if(show){c.classList.remove('sw-pop');void c.offsetWidth;c.classList.add('sw-pop')}});
if(window.ScrollTrigger)window.ScrollTrigger.refresh()})})})}
function boot(){$$('.sw-title').forEach(function(t){var ch=split(t);if(!t.__g){t.__g=1;gradientChars($$('.sw-g .sw-ch',t))}});
progress();particles();typer();tilt();mag();cursor();heroMouse();copy();filters();footerWordGlow()
}
function motion(){
var g=window.gsap,ST=window.ScrollTrigger;if(!g||!ST)return;g.registerPlugin(ST);
var root=$('.sw-page.on')||d,scope=root===d?d.body:root;
ctx=g.context(function(){
var hero=$('.sw-hero',root);
if(!reduce){
$$('.sw-title',root).forEach(function(t){if(t.__sw)g.from(t.__sw,{yPercent:115,rotate:8,opacity:0,duration:1,ease:'power4.out',stagger:.04,delay:.15,clearProps:'transform,opacity'})});
var ins=$$('[data-in]',root);if(ins.length)g.from(ins,{y:26,opacity:0,duration:.9,ease:'power3.out',stagger:.12,delay:.6,clearProps:'transform,opacity'});
var stg=$('.sw-stage',root);if(stg)g.from(stg,{scale:.7,opacity:0,duration:1.4,ease:'expo.out',delay:.3,clearProps:'transform,opacity'});
$$('[data-rv]',root).forEach(function(el){var idx=Array.prototype.indexOf.call(el.parentNode.children,el);g.from(el,{y:48,opacity:.2,duration:.9,delay:Math.min(idx*.08,.3),ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%',once:true},clearProps:'transform,opacity'})});
$$('.sw-div',root).forEach(function(el){g.from(el,{scaleX:0,duration:1.4,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 94%',once:true}})});
$$('.sw-orb',root).forEach(function(el){var s=parseFloat(el.getAttribute('data-speed')||'0');if(!s)return;g.to(el,{y:s,ease:'none',scrollTrigger:{trigger:el.closest('.sw-sec'),start:'top bottom',end:'bottom top',scrub:true}})});
if(hero){var hc=$('.sw-hero-copy',hero),hs=$('.sw-stage',hero);if(hc)g.to(hc,{y:-50,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:true}});if(hs)g.to(hs,{y:-90,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:true}})}
var fill=$('.sw-tl-fill',root),tl=$('.sw-tl',root);if(fill&&tl)g.fromTo(fill,{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:tl,start:'top 70%',end:'bottom 65%',scrub:true}});
$$('.sw-bar',root).forEach(function(b){var i=$('i',b),v=parseFloat(b.getAttribute('data-v'))/100;g.fromTo(i,{scaleX:0},{scaleX:v,duration:1.4,ease:'power3.out',scrollTrigger:{trigger:b,start:'top 92%',once:true}})});
$$('.sw-rk',root).forEach(function(r){var f=$('.rf',r),n=$('.sw-ring-n',r),C=parseFloat(f.getAttribute('data-c')),v=parseFloat(r.getAttribute('data-v')),o={v:0};
g.fromTo(f,{strokeDashoffset:C},{strokeDashoffset:C*(1-v/100),duration:1.6,ease:'power3.out',scrollTrigger:{trigger:r,start:'top 92%',once:true}});
ST.create({trigger:r,start:'top 92%',once:true,onEnter:function(){g.to(o,{v:v,duration:1.6,ease:'power3.out',onUpdate:function(){n.textContent=Math.round(o.v)+'%'}})}})})
}
$$('.sw-tl-item',root).forEach(function(el){ST.create({trigger:el,start:'top 70%',onEnter:function(){el.classList.add('is-on')},onLeaveBack:function(){el.classList.remove('is-on')}})});
$$('.sw-count',root).forEach(function(el){var to=parseFloat(el.getAttribute('data-to')),dec=parseInt(el.getAttribute('data-dec')||'0',10),suf=el.getAttribute('data-suf')||'',o={v:0};
ST.create({trigger:el,start:'top 92%',once:true,onEnter:function(){if(reduce)return;el.textContent='0'+suf;g.to(o,{v:to,duration:2.2,ease:'power2.out',onUpdate:function(){el.textContent=o.v.toFixed(dec)+suf},onComplete:function(){el.textContent=to.toFixed(dec)+suf}})}})})
},scope);
if($('.sw-hs',root)){mm=g.matchMedia();
mm.add('(min-width: 1025px) and (prefers-reduced-motion: no-preference)',function(){var pin=$('.sw-hs',root),track=$('.sw-hs-track',root);if(!pin||!track)return;pin.classList.add('sw-hs-on');
var dist=function(){return Math.max(0,track.scrollWidth-innerWidth)};
g.to(track,{x:function(){return -dist()},ease:'none',scrollTrigger:{trigger:pin,pin:true,scrub:.6,start:'top top',end:function(){return '+='+dist()},invalidateOnRefresh:true,anticipatePin:1}});
return function(){pin.classList.remove('sw-hs-on')}})}
if(!window.__swRf){window.__swRf=1;addEventListener('load',function(){ST.refresh()})}}
window.__swReset=function(){var ST=window.ScrollTrigger;if(ctx){ctx.revert();ctx=null}if(mm){mm.revert();mm=null}if(ST)ST.getAll().forEach(function(t){t.kill()});
$$('.sw-tl-item.is-on').forEach(function(el){el.classList.remove('is-on')});
$$('.sw-count').forEach(function(el){el.textContent=parseFloat(el.getAttribute('data-to')).toFixed(parseInt(el.getAttribute('data-dec')||'0',10))+(el.getAttribute('data-suf')||'')})};
window.__swStart=function(){boot();motion()};
boot();
(window.gsap?Promise.resolve():load(G+'gsap.min.js')).then(function(){return window.ScrollTrigger?0:load(G+'ScrollTrigger.min.js')}).then(motion).catch(function(){});
})();
(function(){
var h=document.getElementById('sw-hdr');if(!h||h.__sw)return;h.__sw=1;
var burger=h.querySelector('.sw-burger'),lastY=window.scrollY;

function onScroll(){var y=window.scrollY;h.classList.toggle('is-scrolled',y>40);if(!h.classList.contains('sw-open')){h.classList.toggle('is-hidden',y>lastY&&y>160)}lastY=y}
addEventListener('scroll',onScroll,{passive:true});onScroll();
function setOpen(o){h.classList.toggle('sw-open',o);if(o)h.classList.remove('is-hidden');burger.setAttribute('aria-expanded',o?'true':'false');document.documentElement.style.overflow=o?'hidden':''}
burger.addEventListener('click',function(){setOpen(!h.classList.contains('sw-open'))});
h.querySelectorAll('.sw-drawer a').forEach(function(a){a.addEventListener('click',function(){setOpen(false)})});
addEventListener('keydown',function(e){if(e.key==='Escape')setOpen(false)});
})();
(function(){document.querySelectorAll('.sw-top').forEach(function(a){if(a.__sw)return;a.__sw=1;a.addEventListener('click',function(e){e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})})})})();
(function(){var f=document.getElementById('mail-form');if(!f)return;
f.addEventListener('submit',function(e){e.preventDefault();
var n=document.getElementById('f-name'),m=document.getElementById('f-email'),t=document.getElementById('f-type'),g=document.getElementById('f-msg'),s=document.getElementById('form-status');
if(!n.value.trim()||!m.value.trim()||!g.value.trim()){s.textContent='Please fill in your name, email and message.';return}
if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m.value.trim())){s.textContent='Please enter a valid email address.';return}
var sub='Project enquiry: '+t.value,body='Name: '+n.value.trim()+'\nEmail: '+m.value.trim()+'\nProject type: '+t.value+'\n\n'+g.value.trim();
s.textContent='Opening your email app. If nothing opens, email swapnilwankhede777@gmail.com directly.';
location.href='mailto:swapnilwankhede777@gmail.com?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(body)})})();
(function(){
function footerWordGlow(){if(reduce)return;$$('.sw-ftr-word').forEach(function(el){if(el.__swGlow)return;el.__swGlow=1;el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');el.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%')});el.addEventListener('pointerleave',function(){el.style.setProperty('--mx','50%');el.style.setProperty('--my','50%')})})}
footerWordGlow();
})();
