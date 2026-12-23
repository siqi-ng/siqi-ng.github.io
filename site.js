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
  rng:['Randomness from vacuum fluctuations','Even when no signal enters the optical input, a homodyne detector measures fluctuations in the vacuum field. These fluctuations provide a source of quantum randomness.','We used a chip-integrated detector to measure these fluctuations at high speed. Our system generated random numbers at 240 Gbit/s.']
};
const photos = {
  qkd: [
    ['Setup','qkd','Photonic chip mounted between four high-frequency connectors and an optical fibre array','Four electrical connections surround the photonic chip at the centre of the setup.'],
    ['Transmitter','transmitter','RF probes touching a silicon photonic transmitter on a green circuit board','RF probes connect the transmitter chip to the electronics that drive its optical modulators.'],
    ['Receiver','receiver','Receiver chip with fine wire bonds on a gold circuit board','Fine wires connect the receiver chip to the circuit board that carries the electrical signals to the amplifiers.']
  ],
  det: [
    ['Micrograph','homodyne','Microscope views of the photodiodes, phase shifters, couplers and full chip','The two photodiodes at the top left measure the light at the two outputs of the interferometer. The full chip is on the right.']
  ],
  rng: [
    ['CLEO 2023','cleo','Shawn Ng speaking at the CLEO lectern','Presenting our chip-based quantum random number generator at CLEO 2023 in San Jose, California.']
  ]
};
const dialog=$('dialog');
for(const card of $$('.result')) card.onclick=()=>{
  const key=card.dataset.detail, paper=$('#paper-'+key), [label,...paragraphs]=details[key];
  const views=photos[key];
  dialog.style.setProperty('--tone',getComputedStyle(card).getPropertyValue('--tone'));
  const switcher=views.length>1?'<div class="views" role="group" aria-label="Hardware photos">'+views.map(v=>'<button type="button">'+v[0]+'</button>').join('')+'</div>':'';
  $('.detail').innerHTML='<div class="value">'+card.querySelector('.value').innerHTML+'</div><h2 id="detail-title">'+card.querySelector('.topic').textContent+'</h2>'+switcher+'<figure><div class="frame"><img alt=""></div><figcaption aria-live="polite"></figcaption></figure><h3>'+label+'</h3>'+paragraphs.map(t=>'<p>'+t+'</p>').join('')+'<a class="btn primary" href="'+paper.querySelector('a').href+'"><svg><use href="#paper"/></svg>Read paper</a>';
  const buttons=$$('.views button');
  function showView(i){
    const [,src,alt,caption]=views[i];
    const photo=$('.frame img');
    $('.frame').className='frame '+src;
    photo.alt=alt;
    photo.src=src+'.webp';
    $('.detail figcaption').textContent=caption;
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
  }
  buttons.forEach((b,i)=>b.onclick=()=>showView(i));
  showView(0);
  dialog.showModal();dialog.scrollTop=0;
};
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}};
