const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const nav = $('#nav'), menu = $('#menu');
function toggleMenu(open) {
  menu.setAttribute('aria-expanded',String(open));
  nav.classList.toggle('open',open);
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{ if (!menu.contains(e.target)) toggleMenu(false); });
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('open')){ toggleMenu(false);menu.focus(); }
});
function highlight() {
  const links = $$('#nav a');
  let active = links[0];
  for(const a of links) if($(a.hash).getBoundingClientRect().top<135) active=a;
  for(const a of links) a===active ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current');
}
window.addEventListener('scroll',highlight,{passive:true}); highlight();
const filters = $$('.filters button'), papers = $$('.papers article');
for(const b of filters) b.onclick=()=>{
  filters.forEach(other=>other.setAttribute('aria-pressed',String(b===other)));
  papers.forEach(p=>p.hidden = b.dataset.filter!=='all' && p.dataset.kind!==b.dataset.filter);
};
for(const paper of papers){
  const link=paper.querySelector('a'), read=document.createElement('a');
  read.href=link.href;read.className='read';read.setAttribute('aria-label','Read '+link.textContent);
  read.innerHTML='<svg><use href="#paper"/></svg>Read paper';paper.append(read);
}
const details={
  qkd:['A 40 Gbaud optical link','How fast can two users establish a shared secret key over a city-scale fibre link? At the National University of Singapore, I co-developed a silicon photonic transmitter and coherent receiver to test this over 10 km of fibre.','We encoded signals on two polarizations and used digital signal processing to recover them. The system achieved a secret key rate of 1.213 Gbit/s after accounting for finite-size effects.'],
  det:['Measuring weak optical signals','A balanced homodyne receiver mixes a weak optical signal with a strong reference beam. Subtracting the currents from two photodiodes suppresses noise that both detectors share.','I designed and packaged a receiver with a 3 dB bandwidth of 4.75 GHz. Even as the response rolled off, optical shot noise remained above the electronic noise floor up to 23 GHz. The two bandwidths describe different limits of the detector.'],
  rng:['Randomness from vacuum fluctuations','Even when no signal enters the optical input, a homodyne detector measures fluctuations in the vacuum field. These fluctuations provide a source of quantum randomness.','We used a chip-integrated detector to measure these fluctuations at high speed. Our system generated random numbers at 240 Gbit/s. I presented the work at CLEO in San Jose in 2023.']
};
const dialog=$('dialog');
for(const card of $$('.result')) card.onclick=()=>{
  const key=card.dataset.detail, paper=$('#paper-'+key), [label,...paragraphs]=details[key];
  dialog.style.setProperty('--tone',getComputedStyle(card).getPropertyValue('--tone'));
  $('.detail').innerHTML='<div class="value">'+card.querySelector('.value').innerHTML+'</div><h2 id="detail-title">'+card.querySelector('.topic').textContent+'</h2><h3>'+label+'</h3>'+paragraphs.map(t=>'<p>'+t+'</p>').join('')+'<a class="btn primary" href="'+paper.querySelector('a').href+'"><svg><use href="#paper"/></svg>Read paper</a>';
  dialog.showModal();dialog.scrollTop=0;
};
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}};
// Decorative linework inspired by paired waveguides, optical pulses and noise.
const draw=(target,d,opacity,width)=>{
 const path=document.createElementNS('http://www.w3.org/2000/svg','path');
 path.setAttribute('d',d);path.setAttribute('opacity',opacity);path.setAttribute('stroke-width',width);
 target.appendChild(path);
};
const [keyArt,detArt,noiseArt]=$$('.trace');
for(let i=0;i<18;i++){
 const t=i/17;
 draw(keyArt,'M-2 '+(63-21*t)+' C45 '+(63-21*t)+' 47 '+(-13+45*t)+' 92 '+(27+35*t)+' S136 '+(96-90*t)+' 206 '+(42-24*t),.4+.52*t,.95);
}
for(let j=0;j<13;j++){
 let d='';
 for(let x=0;x<=200;x+=1){
  const t=x-109,mag=Math.exp(-t*t/940);
  d+=(x?'L':'M')+x+' '+(46+mag*(36-j*.9)*Math.sin(t*.26+j*.2)+j*.9).toFixed(2);
 }
 draw(detArt,d,.78-j*.038,.96);
}
let seed=1947;
const rand=()=>((seed=seed*16807%2147483647)/2147483647);
for(let x=0;x<201;x+=2.5){
 const h=(.16+.84*rand())*(7+36*Math.exp(-((x-119)**2)/2300));
 draw(noiseArt,'M'+x+' '+(50-h)+'v'+(2*h),.45+rand()*.55,1.45);
}
