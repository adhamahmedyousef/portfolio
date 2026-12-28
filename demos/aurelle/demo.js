const auRoot=$('#content').dataset.home,view=$('#content').dataset.view,auKey='aurelle.public.v1',st=JSON.parse(localStorage.getItem(auKey)||'{"saved":[],"bag":{},"orders":[]}');
const commit=()=>localStorage.setItem(auKey,JSON.stringify(st));
const variants=new Map();
for(const p of catalog)for(const [shade,opts] of Object.entries(p.stock))for(const [size,v] of Object.entries(opts))variants.set(String(v.id),{...v,p,shade,size});
function counters(){
 $('#wishCount').textContent=st.saved.length||'';
 all('a[href$="/cart/"] span').forEach(x=>x.textContent='Bag ('+Object.values(st.bag).reduce((a,b)=>a+b,0)+')')
}
counters();
function saveLocal(id,keep){
 st.saved=st.saved.filter(x=>x!==id);if(keep)st.saved.push(id);commit();counters();
 return {success:true,data:{count:st.saved.length}}
}
all('[data-save]').forEach(b=>{if(st.saved.includes(b.dataset.save)){b.setAttribute('aria-pressed','true');b.setAttribute('aria-label','Unsave '+catalog.find(p=>p.id===b.dataset.save).name)}})
if($('#add'))$('#add').addEventListener('submit',e=>{
 e.preventDefault();let k=e.currentTarget.elements.variant.value;
 if(!variants.get(k)?.available)return;
 st.bag[k]=(st.bag[k]||0)+1;commit();location.assign(auRoot+'cart/')
})
function matchStyle(s){
 const q=s.toLowerCase().replace(/أسود|اسود/g,'black').replace(/جاكيت/g,'jacket').replace(/قميص/g,'shirt').replace(/بنطلون/g,'trouser');
 const budget=Number(q.match(/\d+/)?.[0]||Infinity), size=q.match(/\b(xs|xl|s|m|l)\b/i)?.[1]?.toUpperCase();
 const color=catalog.flatMap(p=>Object.keys(p.stock)).find(c=>q.includes(c.toLowerCase()));
 const pairs=q.includes('goes with'),arabic=/[ء-ي]/.test(q);
 const items=catalog.flatMap(p=>{
 const shade=!pairs&&color?color:Object.keys(p.stock)[0];
 const sizes=Object.keys(p.stock[shade]||{}).filter(k=>p.stock[shade][k].available&&(!size||size===k))
 if(!sizes.length||p.price>budget||pairs&&q.includes(p.name.slice(4).toLowerCase()))return [];
 let score=p.name.toLowerCase().split(' ').slice(1).filter(w=>q.includes(w)).length*5;
 if(/warm|knit|شت/.test(q)&&p.group==='Knitwear')score+=4;
 if(/office|work|عمل/.test(q)&&/Shirt|Pleated|Blazer/.test(p.name))score+=4;
 if(pairs&&(/jacket|coat|shirt|crew|blazer/.test(q)?p.group==='Trousers':p.group==='Shirts'))score+=8;
 return [{name:p.name,score,shade,sizes:sizes.join(', '),price:'$'+p.price,img:p.stock[shade][sizes[0]].image,detail:p.group,url:p.url+'?shade='+encodeURIComponent(shade)+'&fit='+(size||'')}]
 }).sort((a,b)=>b.score-a.score).slice(0,3);
 return {success:!!items.length,data:{items,note:items.length?(arabic?'اختيارات من المجموعة حسب المتاح':'Suggestions from this demo collection'):(arabic?'جرّب مقاس أو ميزانية مختلفة':'Try another size or budget.')}}
}
if($('.filters')){
 const f=$('.filters'),saved=$('#content').dataset.saved==='yes',q=new URLSearchParams(location.search);
 for(const x of f.elements)if(x.name&&q.has(x.name))x.value=q.get(x.name);
 const grid=$('.grid'),head=$('.catalog .sectionHead'),{find,group,color,size,price,sort}=Object.fromEntries(new FormData(f));
 const list=all('.grid .card').map(card=>{const p=catalog.find(p=>p.id===card.querySelector('[data-save]').dataset.save);card.remove();return {card,p}})
 .filter(({p})=>saved?st.saved.includes(p.id):(!group||p.group===group)&&(!find||(p.name+' '+p.group+' '+Object.keys(p.stock).join(' ')).toLowerCase().includes(find.toLowerCase().trim()))&&(!price||(price==='low'?p.price<150:price==='high'?p.price>250:p.price>=150&&p.price<=250))&&Object.entries(p.stock).some(([k,v])=>(!color||color===k)&&Object.entries(v).some(([sz,o])=>o.available&&(!size||sz===size))))
 if(sort)list.sort((a,b)=>(a.p.price-b.p.price)*(sort==='ascending'?1:-1));
 for(const {card,p} of list){
 if(color||size){card.querySelector('a').href=p.url+'?shade='+encodeURIComponent(color||Object.keys(p.stock)[0])+'&fit='+encodeURIComponent(size);if(color)card.querySelector('img').src=Object.values(p.stock[color])[0].image}
 grid.append(card)
 }
 if(saved)f.remove();
 head.querySelector('h1').textContent=saved?'Saved pieces':group||'The Collection';
 head.querySelector('span').textContent=list.length+' pieces';
 if(!list.length)grid.innerHTML='<a class="link" href="'+auRoot+'shop/">No pieces here. Browse all</a>'
}
function renderDemo(){
 const lines=(bag,edit)=>Object.entries(bag).map(([id,n])=>{const v=variants.get(id);return '<div class="demoRow"><a href="'+v.p.url+'"><img src="'+v.image+'" alt="'+v.p.name+'"></a><div>'+v.p.name+'<p>'+v.shade+' / '+v.size+'</p>'+(edit?'<button aria-label="Decrease" data-stepper="'+id+'" data-inc="-1">−</button> '+n+' <button aria-label="Increase" data-stepper="'+id+'" data-inc="1">+</button>':'Qty '+n)+'</div><b>$'+v.amount*n+'</b></div>'}).join('');
 const sum=Object.entries(st.bag).reduce((a,[id,n])=>a+n*variants.get(id).amount,0);
 let checkout=view==='checkout',orders=['my-account','track-order'].includes(view),title=orders?'Your orders':checkout?'Test checkout':'Shopping bag';
 const link=(path,t)=>'<a class="btn wide" href="'+auRoot+path+'/">'+t+'</a>';
 const body=orders?st.orders.map(o=>'<h2>Order #'+o.id+'</h2><p>Confirmed · Demo only</p>'+lines(o.bag,false)+'<p>Total $'+o.total+'</p>').join('')||'<p>No demo orders yet.</p>':!sum?'<p>Your bag is empty.</p>':lines(st.bag,!checkout)+'<h2>Total $'+sum+'</h2><p>Complimentary shipping</p>'+(checkout?'<p>Demo checkout. No payment or delivery.</p><select aria-label="Test result" id="result"><option>Approve</option><option>Decline</option></select><p role="alert" id="problem"></p><button class="btn wide" id="confirm">Place test order</button>':link('checkout','Checkout'));
 $('#content').innerHTML='<section class="demoBox"><h1>'+title+'</h1><p>Interactive preview · Saved in this browser only</p>'+body+'<a class="link" href="'+auRoot+'shop/">Continue shopping</a></section>';
 all('[data-stepper]').forEach(b=>b.onclick=()=>{let id=b.dataset.stepper;st.bag[id]+=Number(b.dataset.inc);if(!st.bag[id])delete st.bag[id];commit();counters();renderDemo()});
 if($('#confirm'))$('#confirm').onclick=()=>{
 if($('#result').value==='Decline'){$('#problem').textContent='Test payment declined. Choose Approve to retry.';return}
 $('#confirm').disabled=true;st.orders.unshift({id:2001+st.orders.length,bag:st.bag,total:sum});st.bag={};commit();location.assign(auRoot+'track-order/')}
}
if(view)renderDemo()
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
