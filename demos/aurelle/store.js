const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
all('[data-open]').forEach(b=>b.onclick=()=>document.getElementById(b.dataset.open).showModal());
all('dialog').forEach(d=>{
 d.onclick=e=>{if(e.target===d || e.target.closest('[data-close],a'))d.close()};
});
let slide=0;
function loadCampaign(){
 const template=$('#nextCampaign');
 if(template)template.replaceWith(template.content);
}
all('[data-step]').forEach(b=>{b.addEventListener('pointerenter',loadCampaign);b.addEventListener('focus',loadCampaign)});
all('[data-step]').forEach(btn=>btn.onclick=()=>{
 loadCampaign();
 const scenes=all('.scene');
 slide=(slide+Number(btn.dataset.step)+scenes.length)%scenes.length;
 scenes.forEach((s,i)=>{s.classList.toggle('current',i===slide);s.inert=i!==slide});
 $('.hero').setAttribute('aria-label',scenes[slide].querySelector('.label').textContent);
 $('#slide').textContent=String(slide+1).padStart(2,'0');
});
if($('#add')){
 const map=JSON.parse($('#add').dataset.stock), thumbs=all('[data-thumb]'), photos=thumbs.map(b=>b.querySelector('img').src);
 let color,size='',photo=0;
 function show(n){
  photo=(n+photos.length)%photos.length;
  $('#mainImg').src=photos[photo];
  $('#mainImg').alt=$('.info h1').textContent+' · '+(photo?Object.keys(map).find(t=>Object.values(map[t]).some(v=>v.image===photos[photo]))||'Detail':'Styled view');
  $('#position').textContent=(photo+1)+' / '+photos.length;
  thumbs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===photo)));
 }
 function browse(n){
  show(n);
  const matched=Object.keys(map).find(t=>Object.values(map[t]).some(v=>v.image===photos[photo]));
  if(matched && matched!==color)choose(matched,true);
  if(!matched&&photo===0&&color!==Object.keys(map)[0])choose(Object.keys(map)[0],true);
 }
 thumbs.forEach((b,i)=>b.onclick=()=>browse(i));
 all('[data-img]').forEach(b=>b.onclick=()=>browse(photo+Number(b.dataset.img)));
 function choose(tone,initial=false){
  color=tone;
  const entries=Object.entries(map[tone]);
  all('[data-color]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.color===tone)));
  $('#tone').textContent=tone;
  if(!initial)show(Math.max(0,photos.indexOf(entries[0][1].image)));
  $('#choices').replaceChildren();
  for(const [label,opt] of entries){
   let b=document.createElement('button');b.type='button';b.textContent=label;b.disabled=!opt.available;
   if(!opt.available)b.title='Sold out';
   b.onclick=()=>{size=label;sync()};$('#choices').append(b);
  }
  if(!map[color][size]?.available)size='';
  sync();
 }
 function sync(){
  const opt=map[color][size],sold=Object.values(map[color]).every(o=>!o.available);
  $('#add').elements.variant.value=opt?.id||'';
  $('#price').textContent=(opt||Object.values(map[color])[0]).price;
  $('#buy').disabled=sold;$('#buy').textContent=sold?'Sold out':'Add to bag';
  $('#sizeFeedback').textContent='';
  all('#choices button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===size)));
 }
 all('[data-color]').forEach(b=>b.onclick=()=>choose(b.dataset.color));
 const shade=new URLSearchParams(location.search).get('shade');
 if(Object.hasOwn(map,shade)){
  const fit=new URLSearchParams(location.search).get('fit');
  if(fit&&Object.hasOwn(map[shade],fit)&&map[shade][fit].available)size=fit;
  choose(shade);
 }
 else if(Object.keys(map).length){choose(Object.keys(map)[0],true);show(0)}else $('#buy').disabled=true;
 $('#add').onsubmit=e=>{
  if(!$('#add').elements.variant.value){e.preventDefault();$('#sizeFeedback').textContent='Choose a size to continue.';return}
  $('#buy').disabled=true;$('#buy').textContent='Adding…';
 };
}
