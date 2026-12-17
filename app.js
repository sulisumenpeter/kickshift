const $=s=>document.querySelector(s), nav=$('nav'), modal=$('dialog'), sections=[...document.querySelectorAll('section')]
const names=['Blaze','Volt','Ember','Bloom','Tide','Quartz'],titles=['STRIPES<br>BITE BACK.','COLOUR<br>TALKS BACK.','RED<br>DIGS IN.','PINK<br>GOES HARD.','RIDE<br>THE TIDE.','BREAK<br>THE RULES.'],colors=['#ff6a22','#468aff','#ff2759','#ff70ad','#37dfc0','#c7bbff'],lights=['#ffbf16','#baff00','#ff1687','#ffc9db','#89ffe0','#ecdaff'],shades=['#922e05','#002c79','#760035','#812459','#005c58','#44278a'],prices=[13999,14999,15999,11999,9999,12999]
const wrap=n=>(n+6)%6, price=n=>'₹'+n.toLocaleString('en-IN'),shoe=(i,style='')=>'<i class=shoe style="background-position:'+i%2*100+'% '+Math.floor(i/2)*50+'%;'+style+'"></i>', set=(k,v)=>document.documentElement.style.setProperty('--'+k,v)
let index=0,section=0,cart=JSON.parse(localStorage.bag||'[]'),expanded=false,page=0
nav.innerHTML=sections.map(s=>'<a href="#'+s.id+'">'+s.id.toUpperCase()+'</a>').join('')
$('#menu').onclick=()=>nav.classList.toggle('open')
nav.onclick=()=>nav.classList.remove('open')
const observer=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){section=sections.indexOf(e.target);$('header').classList.toggle('dark',!section);[...nav.children].forEach((a,i)=>a.classList.toggle('on',i===section));if(section===1){document.querySelectorAll('.layer').forEach((el,j)=>el.animate([{transform:'translateY('+(2-j)*65+'px)',opacity:0},{}],750))}}}),{threshold:.55});sections.forEach(s=>observer.observe(s))
function sea(){
let c=$('canvas'),g=c.getContext('2d'),w=c.width=innerWidth,h=c.height=innerHeight
if(w<721)return
let y=h*.865,grad=g.createLinearGradient(0,y,0,h)
grad.addColorStop(0,'#210e09aa');grad.addColorStop(1,'#080609');g.fillStyle=grad;g.fillRect(0,y,w,h)
for(let j=0;j<18000;j++){
let t=Math.random(),x=Math.random()*w,d=Math.abs(x/w-.71)
g.fillStyle=j%3?lights[index]:colors[index];g.globalAlpha=Math.random()*(1-t)*(.025+.54*Math.exp(-d*13));g.fillRect(x,y+t*h*.135,Math.random()*w*.04,Math.random()*1.5)
}}
onresize=sea
function change(n){if(section===2)return lineup(featured+n);select(wrap(index+n))}
const pick=$('#pick'), playback=document.createElement('button')
let heroTimer, heroVisible=false, paused=matchMedia('(prefers-reduced-motion: reduce)').matches
function scheduleHero(){
 clearTimeout(heroTimer)
 playback.textContent=paused?'▶':'Ⅱ'
 playback.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow')
 if(paused||!heroVisible||document.hidden||modal.open||nav.classList.contains('open'))return
 heroTimer=setTimeout(()=>{
  if(!modal.open&&!document.hidden&&heroVisible&&!pick.querySelector('#copy :focus,#hero:focus'))select(wrap(index+1),true)
  else scheduleHero()
 },6000)
}
playback.onclick=()=>{paused=!paused;scheduleHero()}
new IntersectionObserver(([entry])=>{
 heroVisible=entry.intersectionRatio>=.8
 scheduleHero()
},{threshold:[.8]}).observe(pick)
document.addEventListener('visibilitychange',scheduleHero)
new MutationObserver(scheduleHero).observe(modal,{attributes:true,attributeFilter:['open']})
new MutationObserver(scheduleHero).observe(nav,{attributes:true,attributeFilter:['class']})
function select(i,automatic=false){
index=i;set('c',colors[i]);set('shade',shades[i]);set('light',lights[i]);sea()
$('#copy').innerHTML='<small>'+names[i]+([' HIGH-TOP',' RUNNER',' HIGH-TOP',' RUNNER',' LOW-TOP',' TRAIL'][i])+'</small><h1>'+titles[i]+'</h1><div class=row><button class=cta onclick="shop()">Shop '+names[i]+'</button><strong>'+price(prices[i])+'</strong></div>'
$('#hero').innerHTML=shoe(i);$('#hero').ariaLabel='Shop '+names[i];$('#hero').onclick=()=>shop()
$('#hero i').animate([{transform:'translate(65%,25%) rotate(32deg)',opacity:0},{}],{duration:650,easing:'ease-out'})
$('#copy').animate([{transform:'translateX(-20%)',opacity:0},{}],450)
$('.controls').innerHTML='<button aria-label=Previous onclick="change(-1)">←</button>'+names.map((a,j)=>'<button aria-label="'+a+'" onclick="select('+j+')" class="dot '+(j===i?'active':'')+'" style="--d:'+colors[j]+'"></button>').join('')+'<button aria-label=Next onclick="change(1)">→</button>'
$('.controls').append(playback)
scheduleHero()
if(automatic)return
if(select.ready)setLook(i)
if(select.ready)lineup(i)
$('#walker').innerHTML=shoe(i)
}
set('p','50%');$('#walk').onpointermove=e=>set('p',Math.min(87,Math.max(12,100*e.clientX/innerWidth))+'%')
for(let j=0;j<48;j++){
let b=document.createElement('button');b.innerHTML=shoe(j%6);b.ariaLabel=names[j%6];b.onclick=()=>shop(j%6);$('#field').append(b)
}
function field(t){
let r=Math.min(innerWidth*.35,innerHeight*.315)
Array.from($('#field').children).forEach((b,j)=>{
let a=j*2.4+t,y=(j+.5)/24-1,f=Math.sqrt(1-y*y),z=f*Math.sin(a)
let cols=innerWidth<721?6:8
b.style.left=expanded?(j%cols+.5)*100/cols+'%':'50%';b.style.top=expanded?(Math.floor(j/cols)+.5)*100/(48/cols)+'%':'50%'
b.style.transform=expanded?'none':'translate('+r*f*Math.cos(a)+'px,'+r*y+'px) scale('+(.67+.32*z)+')';b.style.opacity=expanded?1:.66+.34*z;b.style.zIndex=Math.round(100*z)+101
})}
field(0);setInterval(()=>{if(section===4&&!expanded)field(Date.now()/3000)},400)
$('#expand').onclick=()=>{expanded=!expanded;field(0);$('#expand').textContent=expanded?'Back to sphere ↗':'Explore the grid ↗'}
$('article').innerHTML=[0,3,1,4,5].map(i=>'<button aria-label="'+names[i]+'" style="--d:'+colors[i]+'" onclick="shop('+i+')">'+shoe(i)+'</button>').join('')
function story(n){page=(page+n+3)%3;$('#box').innerHTML=shoe([2,1,4][page])+'<div id=story style="background:'+colors[page]+'">'+['Caught in the rain?','Socks do half the work','Give them a day off'][page]+'</div><p>'+['Remove the insoles, fill the shoes with plain paper and let them air dry away from heat.','Choose moisture-wicking socks with a snug heel to reduce friction on long walks.','Rotate between pairs so the lining dries completely before your next outing.'][page]+'</p>';$('#box').animate([{transform:'translateY(20%) rotate(6deg)',opacity:0},{}],500)}
story(0)
;[0,3,4,1].forEach((i,j)=>$('#nest').insertAdjacentHTML('beforeend',shoe(i,'left:'+(13+j*25)+'%;top:'+[69,76,35,65][j]+'%;rotate:'+(j%2?25:-25)+'deg;animation-delay:-'+j+'s')))
$('form').onsubmit=e=>{e.preventDefault();localStorage.signup=$('input').value;$('form p').textContent='Saved on this device · Demo signup'}
function show(html){modal.innerHTML='<button class=close aria-label=Close onclick="modal.close()">×</button>'+html;if(!modal.open)modal.showModal()}
function shop(i=index){
show('<h2>'+names[i]+'</h2><strong>'+price(prices[i])+'</strong>'+shoe(i)+'<p>Select UK size</p><div id=sizes>'+[5,6,7,8,9,10,11].map(n=>'<button>'+n+'</button>').join('')+'</div><button class=cta disabled>Choose a size</button>')
let add=$('dialog .cta')
$('#sizes').onclick=e=>{if(e.target.tagName!=='BUTTON')return;$('#sizes .sel')?.classList.remove('sel');e.target.className='sel';let size=e.target.textContent;add.disabled=false;add.textContent='Add to bag';add.onclick=()=>{let p=cart.find(p=>p.i===i&&p.size===size);if(p)p.q++;else cart.push({i,size,q:1});bag()}}
}
function save(){localStorage.bag=JSON.stringify(cart);$('#count').textContent=cart.reduce((s,p)=>s+p.q,0)}
function qty(j,n){if(!(cart[j].q+=n))cart.splice(j,1);bag()}
function bag(){
save();let total=cart.reduce((s,p)=>s+prices[p.i]*p.q,0)
show('<h2>IN THE BAG</h2>'+(cart.length?cart.map(({i,size,q},j)=>'<div class=item>'+shoe(i)+'<div><b>'+names[i]+' · UK '+size+'</b><br><button onclick="qty('+j+',-1)">−</button>'+q+'<button onclick="qty('+j+',1)">+</button></div>'+price(prices[i]*q)+'</div>').join('')+'<p>Total &nbsp; <strong>'+price(total)+'</strong></p><button class=cta id=checkout>Check out ↗</button>':'<p>Your bag is empty.</p><button class=cta onclick="modal.close()">Continue shopping</button>'))
if(total)$('#checkout').onclick=()=>{show('<h2>Checkout</h2><p>'+price(total)+' · Free delivery</p><p>Demo order only. No payment or shipment.</p><button class=cta id=order>Place demo order</button>');$('#order').onclick=()=>{localStorage.lastOrder=JSON.stringify(cart);cart=[];save();show('<h2>Order saved</h2><p>Your demo order is saved on this device.</p>')}}
}
$('#bag').onclick=bag;save();select(0)
onkeydown=e=>{if(!modal.open&&[0,2].includes(section)&&['ArrowLeft','ArrowRight'].includes(e.key))change(e.key==='ArrowLeft'?-1:1)}
let x
ontouchstart=e=>x=e.touches[0].clientX
ontouchend=e=>{let d=x-e.changedTouches[0].clientX;if(!modal.open&&[0,2].includes(section)&&Math.abs(d)>70)change(Math.sign(d))}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
$('#pick').animate([{clipPath:'circle(0 at 71% 49%)'},{clipPath:'circle(130% at 71% 49%)'}],{duration:800,easing:'ease-out'})
let timer
new IntersectionObserver(([e])=>{
clearInterval(timer)
if(e.isIntersecting){
let p=12
timer=setInterval(()=>{set('p',p+'%');if(++p>=88)clearInterval(timer)},28)
}
},{threshold:.6}).observe($('#walk'))
$('#walk').addEventListener('pointermove',()=>clearInterval(timer))
}
let uk=8,locked=false
const labels=['Upper','Sock','Footbed','Springs','Sole'],desc=['Stitched panels hold<br>your foot in place.','A soft lining wraps<br>around your heel.','Contoured foam cushions<br>each step.','Flexible columns spring<br>back as you move.','Textured rubber grips<br>the ground.']
const shapes=[
'',
'<path fill="url(#knit)" d="M12 94 Q7 35 16 9 Q25 0 65 6 Q80 8 87 36 Q99 68 191 77 Q224 83 224 90 Q223 102 12 94"/>',
'<path fill="url(#foam)" stroke="#847e73" d="M8 26Q80 52 218 13Q248 5 219 61Q171 103 14 81Z"/>',
Array.from({length:29},(_,n)=>'<rect fill="url(#coil)" x="'+(11+n*7.4)+'" y="'+(11-10*Math.cos(n/5))+'" width="7" height="72" rx="3"/>').join(''),
'<path fill="url(#foam)" stroke="#847e73" d="M4 20Q107 41 229 4L222 57Q202 92 15 85Q0 79 4 20"/><path fill="#222" d="M6 68Q185 88 224 45Q213 100 16 90Z"/><path class="tread" fill="url(#grip)" stroke="#dfd9ca" stroke-width="6" d="M2 45Q0 0 53 9Q98 21 159 4Q232 -5 231 44Q228 110 163 91Q112 70 60 92Q0 110 2 45"/>'
]
function renderLook(i){
const root=$('#look')
root.className=''
root.style.setProperty('--ink',['#e85513','#234ed7','#b51220','#ec6091','#32aa9d','#42434b'][i])
root.innerHTML='<div class=corner><h2>'+names[i]+'</h2><p>'+['Tiger stripes, padded collar, cream sole.','Blue mesh, lime laces, sculpted sole.','Red suede, padded collar, clean white sole.','Pink mesh, soft lining, split sole.','Mint panels, ivory laces, low profile.','Monochrome panels, deep trail tread.'][i]+'</p></div><div id=buy><strong>'+price(prices[i])+'</strong><div id=fit></div><button id=pack></button></div><div id=turn></div><div id=base>'+names[i].toUpperCase()+' &nbsp; '+price(prices[i])+' &nbsp; KICKSHIFT</div><svg id=wires viewBox="0 0 1000 600" preserveAspectRatio="none"><defs><marker id=tip markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><polyline points="0,0 7,4 0,8" fill="none" stroke="black"/></marker><linearGradient id=knit><stop stop-color="#270706"/><stop offset=".4" stop-color="var(--ink)"/><stop offset="1" stop-color="#360d09"/></linearGradient><linearGradient id=foam x2="0" y2="1"><stop stop-color="#aaa496"/><stop offset=".45" stop-color="#fffdf4"/><stop offset="1" stop-color="#aaa493"/></linearGradient><linearGradient id=coil><stop stop-color="#311"/><stop offset=".6" stop-color="var(--ink)"/><stop offset="1" stop-color="#ff9999"/></linearGradient><pattern id=grip width="14" height="20" patternUnits="userSpaceOnUse"><rect width="14" height="20" fill="#171717"/><path d="M0 0L7 10L0 20" stroke="#444" fill="none" stroke-width="3"/></pattern></defs></svg><div id=anatomy></div><div id=whole>'+shoe(i)+'</div><div id=parcel><div class=inside></div><div class=cover>KICKSHIFT</div>'+shoe(i)+'<div class=front>'+names[i].toUpperCase()+'</div></div><div id=looktools><button id=snap>Snap it shut</button><button id=another>Shop another</button></div>'
labels.forEach((name,j)=>{
let right=j%2,y=[40,47,58,65,76][j]
$('#anatomy').insertAdjacentHTML('beforeend','<button data-j="'+j+'" class="layer l'+j+'" aria-label="Inspect '+name+'">'+(j?'<svg viewBox="0 0 235 100" preserveAspectRatio="none">'+shapes[j]+'</svg>':shoe(i))+'</button><button data-j="'+j+'" style="top:'+y+'%" class="label '+(right?'right':'')+'">'+name+'<span>'+desc[j]+'</span></button>')
})
function wires(){
let r=$('#wires').getBoundingClientRect()
$('#wires').querySelectorAll('path[data-j]').forEach(p=>p.remove())
root.querySelectorAll('.label').forEach((el,j)=>{
let a=el.getBoundingClientRect(),b=$('.l'+j).getBoundingClientRect(),x=((j%2?a.right:a.left)-r.left)*1000/r.width,y=(a.top+parseFloat(getComputedStyle(el).lineHeight)-r.top)*600/r.height,X=((j%2?b.right:b.left)-r.left)*1000/r.width,Y=(b.top+b.height*(j===0?.65:j===1?.84:.55)-r.top)*600/r.height
$('#wires').insertAdjacentHTML('beforeend','<path data-j="'+j+'" fill="none" stroke="#222" marker-end="url(#tip)" d="M'+x+' '+y+' C'+(x*.25+X*.75)+' '+y+' '+(X*.75+x*.25)+' '+Y+' '+X+' '+Y+'"/>')
})
}
requestAnimationFrame(wires);document.fonts.ready.then(wires);window.addEventListener('resize',wires,{signal:lookEvents.signal})
function highlight(j){root.classList.toggle('inspect',j!=null);root.querySelectorAll('[data-j]').forEach(el=>el.classList.toggle('lit',el.dataset.j===j))}
root.querySelectorAll('button[data-j]').forEach(el=>{
el.onpointerenter=e=>{if(e.pointerType==='mouse')highlight(el.dataset.j)}
el.onpointerleave=e=>{if(e.pointerType==='mouse')highlight(null)}
el.onfocus=()=>highlight(el.dataset.j);el.onblur=()=>highlight(null)
el.onclick=()=>highlight(el.dataset.j)
})
function sizes(){
$('#fit').innerHTML=[6,7,8,9,10,11].map(n=>'<button aria-label="UK '+n+'" class="'+(uk===n?'sel':'')+'">'+n+'</button>').join('')
$('#pack').innerHTML='ADD TO BAG <span>UK '+uk+'</span>'
}
sizes()
$('#fit').onclick=e=>{if(e.target.tagName==='BUTTON'&&!locked){uk=+e.target.textContent;sizes()}}
$('#snap').onclick=()=>{highlight(null);$('#snap').textContent=root.classList.toggle('joined')?'Open it up':'Snap it shut'}
$('#another').onclick=()=>$('#line').scrollIntoView()
$('#pack').onclick=()=>{
if(locked)return
locked=true;highlight(null);root.className='packing';$('#pack').textContent='BOXING IT UP'
let size=String(uk),item=cart.find(p=>p.i===i&&p.size===size)
if(item)item.q++;else cart.push({i,size,q:1});save()
setTimeout(()=>{locked=false;root.className='';sizes();$('#snap').textContent='Snap it shut';if(section===1)bag()},matchMedia('(prefers-reduced-motion: reduce)').matches?950:3000)
}
}
let lookEvents=new AbortController()
function setLook(i){lookEvents.abort();lookEvents=new AbortController();renderLook(i)}
setLook(2)
select.ready=true
const line=$('#line'),paints=['#df581b','#2458c6','#b31529','#e45793','#269b82','#353749']
let featured=2,shipping=false,dragStart=null,suppress=false
function lineup(i){
 if(shipping)return
 featured=wrap(i)
 const k=featured
 line.style.setProperty('--title',['#ed6226','#116beb','#d3095b','#ee648d','#12b592','#304cce'][k])
 line.style.setProperty('--ink',paints[k])
 $('#lineTitle text').textContent=names[k].toUpperCase()
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)$('#lineTitle').animate([{opacity:.2,transform:'translateX(8%)'},{}],400)
 $('#linePrice').textContent=price(prices[k])
 $('#lineCopy').textContent=['Tiger stripes with a high collar.','Electric blue with a flash of lime.','Red suede above a clean cream sole.','Pink mesh with a cushioned step.','Mint panels on a low cut.','Black and white with a deep trail tread.'][k]
 $('#ticks').innerHTML=names.map((name,j)=>'<button aria-label="'+name+'" class="'+(k===j?'current':'')+'" onclick="lineup('+j+')"></button>').join('')
 positionPairs()
}
function positionPairs(){
 const small=innerWidth<=720
 $('#track path').setAttribute('d',small?'M-5 62 Q72 65 106 45':'M-5 68 Q74 73 106 32')
 Array.from($('#rack').children).forEach((b,j)=>{
 let d=wrap(j-featured+3)-3
 let x=(small?[-48,-25,4,51,96,125]:[-2,11,26,53,81,97])[d+3]
 let y=(small?[65,64,62,59,51,38]:[68,68.5,68,65,55,41])[d+3]
 if(Math.abs(Number(b.dataset.d)-d)>3){b.style.transition='none';b.offsetWidth}
 b.dataset.d=d;b.classList.toggle('main',!d)
 b.style.left=x+'%';b.style.bottom=(100-y)+'%';b.style.width=d?(small?'27vw':Math.abs(d)===1?'19vw':'14vw'):(small?'65vw':'min(41vw,73svh)')
 b.style.zIndex=4-Math.abs(d)
 b.offsetWidth;b.style.transition=''
 })
}
$('#rack').innerHTML=names.map((n,i)=>'<button class=pair aria-label="'+n+'" style="--paint:'+paints[i]+'">'+shoe(i)+'<span>'+n+'　'+price(prices[i])+'　'+n+'　'+price(prices[i])+'</span></button>').join('')
Array.from($('#rack').children).forEach((b,i)=>b.onclick=()=>{if(!suppress&&!shipping)i===featured?shop(i):lineup(i)})
$('#rack').onpointerdown=e=>{dragStart=e.clientX;suppress=false;e.target.setPointerCapture(e.pointerId)}
$('#rack').onpointerup=e=>{
 if(dragStart==null)return
 let dx=dragStart-e.clientX;dragStart=null
 if(Math.abs(dx)>35){suppress=true;lineup(featured+Math.sign(dx));setTimeout(()=>suppress=false,350)}
}
$('#rack').onpointercancel=()=>dragStart=null
line.addEventListener('touchend',e=>e.stopPropagation())
let wheelTime=0
line.onwheel=e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();if(Date.now()-wheelTime>450&&Math.abs(e.deltaX)>8){lineup(featured+Math.sign(e.deltaX));wheelTime=Date.now()}}}
$('#sizesLine').innerHTML=[6,7,8,9,10,11].map(n=>'<button aria-label="Add UK '+n+' to bag">'+n+'</button>').join('')
$('#sizesLine').onclick=e=>{
 if(shipping||e.target.tagName!=='BUTTON')return
 const i=featured,size=e.target.textContent
 shipping=true;e.target.classList.add('picked')
 const item=cart.find(p=>p.i===i&&p.size===size)
 if(item)item.q++;else cart.push({i,size,q:1})
 save()
 $('#line .parcel').innerHTML='<div class=inside></div><div class=cover>KICKSHIFT</div>'+shoe(i)+'<div class=front>'+names[i].toUpperCase()+'</div>'
 line.classList.add('boxing')
 $('#lineHint').textContent='Packing '+names[i]+' · UK '+size
 setTimeout(()=>{
 line.classList.remove('boxing');shipping=false;e.target.classList.remove('picked')
 $('#lineHint').textContent='Added to bag · UK '+size
 setTimeout(()=>{if(!shipping)$('#lineHint').textContent='Tap your size and we’ll box it up.'},1200)
 },matchMedia('(prefers-reduced-motion: reduce)').matches?900:2500)
}
window.addEventListener('resize',positionPairs)
lineup(2)
