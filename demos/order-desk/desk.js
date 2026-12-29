'use strict';
const $=s=>document.querySelector(s), app=$('#app'), dialog=$('#detail');
let data=JSON.parse($('#initial').textContent), period=7, currency=data.currency, page=0, status='', query='', busy=false;
const paths={
 Overview:'M3 3h7v8H3z M14 3h7v5h-7z M3 15h7v6H3z M14 12h7v9h-7z',
 Orders:'M4 7h16l1 14H3z M8 10V6a4 4 0 0 1 8 0v4',
 Activity:'M2 12h5l3-9 4 18 3-9h5',
 Connections:'M9 15l6-6 M7 10l-3 3a5 5 0 0 0 7 7l3-3 M10 7l3-3a5 5 0 0 1 7 7l-3 3',
 export:'M12 3v12m-5-5 5 5 5-5 M4 15v5h16v-5',
 check:'M5 12l4 4L19 6',next:'M9 6l6 6-6 6',back:'M15 6l-6 6 6 6',
 close:'M5 5l14 14M19 5 5 19',up:'M6 18 18 6M6 6h12v12',
 sync:'M20 10a8 8 0 0 0-14-4L3 9m0-6v6h6m-5 5a8 8 0 0 0 14 4l3-3m0 6v-6h-6',
 calendar:'M3 5h18v16H3z M7 3v4m10-4v4M3 10h18',menu:'M3 6h18M3 12h18M3 18h18'
};
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}"/></svg>`;
const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const money=(n,c=currency)=>new Intl.NumberFormat('en-US',{style:'currency',currency:c,minimumFractionDigits:n%1?2:0}).format(n);
const date=s=>s?new Date(s.slice(0,10)+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'}):'Pending';
const time=n=>n?new Date(n*1000).toLocaleString('en-US',{month:'short',day:'numeric',hour:'numeric',minute:'2-digit',second:'2-digit'}):'Not yet';
const pageName=()=>Object.hasOwn(titles,location.hash.slice(1))?location.hash.slice(1):'Overview';
const titles={Overview:'Order overview',Orders:'All orders',Activity:'Sync activity',Connections:'Connections'};
const label=s=>esc(s.charAt(0).toUpperCase()+s.slice(1).replaceAll('-',' '));
const badge=s=>`<span class="badge ${esc(s)}">${label(s)}</span>`;
const img=i=>i?.image?`<img alt="" src="${esc(i.image)}">`:'';
const garment=i=>i?.name.split(' - ')[0]||'Order';
const endpoint=location.pathname+location.search;
function render(){
 const name=pageName(),currencies=[...new Set([data.currency,...data.orders.map(o=>o.currency)])];
 const pending=data.orders.filter(o=>o.state!=='synced').length;
 app.innerHTML=`<aside><div class="logo">AURÉLLE</div><button id="menu" aria-label="Menu" aria-expanded="false">${icon('menu')}</button>
 <nav>${Object.keys(titles).map(n=>`<a href="#${n}" ${n===name?'aria-current="page"':''}>${icon(n)}${n}</a>`).join('')}</nav>
 <div class="railfoot"><a href="${esc(data.store)}">View store ${icon('up')}</a>${!data.demo?`<a href="${esc(data.back)}">WordPress ${icon('up')}</a>`:''}
 <div><span class="avatar">A</span><span>Aurélle<br><small>${data.demo?'Demo store':'WooCommerce'}</small></span></div></div></aside>
 <main><header><span>Interactive demo</span><div class="tools"><a href="#Connections" class="health ${pending?'warning':''}">${pending?pending+' pending':data.sheets?'Google Sheets':'Local ledger'}</a>
 <button class="play" id="play">Replay sync ${icon("next")}</button></div></header>
 <div class="title"><h1>${titles[name]}</h1><div class="tools">
 ${name==='Overview'?`${currencies.length>1?`<select id="currency" aria-label="Currency">${currencies.map(c=>`<option ${currency===c?'selected':''}>${esc(c)}</option>`).join('')}</select>`:''}
 <label class="period">${icon('calendar')}<select id="period" aria-label="Sales period">${[7,14,30].map(n=>`<option value="${n}" ${period===n?'selected':''}>Last ${n} days</option>`).join('')}</select></label>`:''}
 <a class="primary" href="orders.xlsx" title="Download all orders">${icon('export')}Export Excel</a></div></div>
 ${name==='Overview'?overview():name==='Orders'?orders():name==='Activity'?activity():connections()}
 <footer>WooCommerce &nbsp; / &nbsp; ${data.demo?'Demo data · Dec 23–29, 2026':'Store management'}<span>${data.orders.length} orders in ledger</span></footer></main>`;
}
function overview(){
 const days=Array.from({length:period},(_,i)=>new Date(Date.parse(data.today)-(period-1-i)*86400000).toISOString().slice(0,10));
 const rows=data.orders.filter(o=>days.includes(o.date.slice(0,10))&&o.currency===currency);
 const series=days.map(d=>rows.reduce((sum,o)=>sum+(o.date.startsWith(d)?o.net:0),0));
 const best=new Map();
 for(const o of rows.filter(o=>o.net>0))for(const i of o.items){
    const k=garment(i),v=best.get(k)||{i,units:0};
    v.units+=i.qty;best.set(k,v);
 }
 const total=series.reduce((a,b)=>a+b,0), refunds=rows.reduce((s,r)=>s+r.refund,0);
 return `<div class="panels"><section class="chart"><div class="charthead"><div>Net paid<strong>${money(total)}</strong></div>
 <div>Orders<strong>${rows.length}</strong></div><div>Refunds<strong>${money(refunds)}</strong></div></div>
 ${graph(series,days)}
 </section><section class="rank"><div class="row"><h2>Best sellers</h2><small>Units</small></div>
 ${Array.from(best).sort((a,b)=>b[1].units-a[1].units).slice(0,4).map(([k,v])=>`<button data-product="${esc(k)}">${img(v.i)}<span>${esc(k)}</span><b>${v.units}</b></button>`).join('')||'<p>No paid items in this period.</p>'}</section></div>
 <section><div class="row"><h2>Recent orders</h2><a href="#Orders">View all ${icon('next')}</a></div>${table(data.orders.slice(0,6))}</section>`;
}
function graph(vals,days){
 const top=Math.max(1,Math.ceil(Math.max(...vals)/300))*300;
 const pts=vals.map((v,i)=>[i*560/(vals.length-1),148-138*v/top]);
 let d='M'+pts[0];
 pts.slice(1).forEach(([x,y],i)=>{const [a,b]=pts[i],m=(a+x)/2;d+=` C${m} ${b},${m} ${y},${x} ${y}`});
 return `<div class="plot"><svg viewBox="-62 -3 648 185" role="img" aria-label="Net paid for orders placed each day">
 <defs><linearGradient id="shade" x2="0" y2="1"><stop stop-color="#9e5478" stop-opacity=".29"/><stop offset="1" stop-color="#9e5478" stop-opacity=".015"/></linearGradient></defs>
 ${[0,1,2,3].map(i=>`<path d="M0 ${148-i*46}h560" stroke="#e5dfe1" stroke-dasharray="4 4"/><text x="-12" y="${152-i*46}" text-anchor="end">${money(top*i/3)}</text>`).join('')}
 <path d="${d} L560 148H0Z" fill="url(#shade)"/><path d="${d}" fill="none" stroke="#803c5c" stroke-width="3"/>
 ${pts.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${period===7?5:3}" stroke="#803c5c" stroke-width="2" fill="white"><title>${date(days[i])} · ${money(vals[i])}</title></circle>
 ${i%Math.ceil(period/7)===0?`<text x="${x}" y="175" text-anchor="middle">${date(days[i])}</text>`:''}`).join('')}</svg></div>`;
}
function table(rows){
 return `<div class="grid labels"><span>Order</span><span>Product</span><span>Date</span><span>Order status</span><span>Total</span><span>Sync</span></div>`+
 (rows.map(o=>`<button class="grid" data-id="${o.id}"><b>#${o.id}</b><span class="product">${img(o.items[0])}<span>${esc(garment(o.items[0]))}${o.items.length>1?' +'+(o.items.length-1):''}<small>${esc(o.items[0]?.name.split(' - ')[1])}</small></span></span><span>${date(o.date)}</span><span>${badge(o.status)}</span><b>${money(o.total,o.currency)}</b><span class="state ${o.state}">${icon(o.state==='synced'?'check':'sync')}${label(o.state)}</span>${icon('next')}</button>`).join('')||'<p>No matching orders.</p>');
}
function filtered(){
 const rows=data.orders.filter(o=>(!status||o.status===status||(status==='attention'&&o.state!=='synced')||(status==='refunds'&&o.refund>0))&&('#'+o.id+' '+o.items.map(i=>i.name+' '+i.sku).join(' ')).toLowerCase().includes(query.trim().toLowerCase()));
 return table(rows.slice(page*10,page*10+10))+`<div class="row"><small>${rows.length} matches</small><div class="tools"><button id="prev" aria-label="Previous page" ${!page?'disabled':''}>${icon('back')}</button>${page+1} / ${Math.max(1,Math.ceil(rows.length/10))}<button id="next" aria-label="Next page" ${rows.length<=page*10+10?'disabled':''}>${icon('next')}</button></div></div>`;
}
function orders(){
 return `<section><div class="row filters"><input type="search" aria-label="Find an order" placeholder="Order number, product or SKU" value="${esc(query)}"><select id="filter" aria-label="Filter orders"><option value="">All orders</option>${[...new Set(data.orders.map(o=>o.status)),'refunds','attention'].map(s=>`<option value="${esc(s)}" ${s===status?'selected':''}>${s==='attention'?'Sync pending':s==='refunds'?'Any refund':label(s)}</option>`).join('')}</select></div><div id="results">${filtered()}</div></section>`;
}
function log(rows){
 return rows.map(e=>`<button class="log" data-id="${e.id}"><b>#${e.id}</b><span>${esc(e.message)}</span><small>${time(e.moment)}</small></button>`).join('')||'<p>No sync events yet.</p>';
}
function activity(){
 return `<section><div class="row"><h2>Latest deliveries</h2>${data.demo?'':`<button class="primary" data-op="run">Process queue</button>`}</div>${log(data.events)}</section>`;
}
function connections(){
 return `<section class="links"><h2>WooCommerce</h2><p>New orders, status changes and refunds update one ledger row per order.</p>
 ${data.demo?'':'<button class="primary" data-op="import">Reconcile existing orders</button>'}
 <hr><h2>Excel workbook</h2><p>Export every captured order, including line items, quantities, refunds and net payments. Totals use the original order currency.</p>
 <a class="primary" href="orders.xlsx">Download all orders</a>
 <hr><h2>Google Sheets</h2><p>${data.sheets?'These 29 sample orders were verified against a private Google Sheet. Replay the workflow here without changing the store or spreadsheet.':'Not connected. The local ledger and Excel export are active. To enable automatic delivery, configure a dedicated Orders tab and service account on the server.'}</p>
 ${data.sheetURL?`<a class="primary" target="_blank" rel="noopener noreferrer" href="${esc(data.sheetURL)}">Open Google Sheets ${icon('up')}</a>`:''}
 <hr><h2>Reporting rules</h2><p>Net paid counts processing and completed orders after refunds, grouped by order date. Best sellers count ordered units on orders with positive net payments. Order totals are shown before refunds.</p></section>`;
}
function show(id){
 const o=data.orders.find(r=>r.id===Number(id));if(!o)return;
 dialog.className='';dialog.innerHTML=`<div class="row"><h2>Order #${o.id}</h2><button aria-label="Close" id="close">${icon('close')}</button></div><div class="row"><small>${esc(o.date)}</small>${badge(o.status)}</div>
 ${o.items.map(i=>`<div class="item">${img(i)}<div>${esc(i.name)}<small>${esc(i.sku)} · Qty ${i.qty}</small></div></div>`).join('')}
 ${[['Order total',o.total],['Refunded',o.refund],['Net paid',o.net]].map(([k,v])=>`<div class="line">${k}<b>${money(v,o.currency)}</b></div>`).join('')}
 <hr><div class="row"><h2>${o.destination}</h2>${badge(o.state)}</div>
 <p>${esc(o.issue)} ${o.due?'Next attempt '+time(o.due):'Last delivery · '+time(o.delivered)}</p>
 ${data.demo?'':`<div class="tools"><button class="primary" data-op="retry" data-order="${id}">Sync again</button><a href="${esc(o.edit)}">WooCommerce ${icon('up')}</a></div>`}
 <hr><h2>Activity</h2>${log(data.events.filter(e=>Number(e.id)===o.id))}`;
 dialog.dataset.id=id;
 if(!dialog.open)dialog.showModal();
}
let timer;
function toast(msg){clearTimeout(timer);$('#notice').textContent=msg;$('#notice').hidden=false;timer=setTimeout(()=>$('#notice').hidden=true,3400)}
function replay(step){
 const order=data.orders.find(o=>o.id===207);
 const stages=[
 ['New order','A shopper pays for a silk shirt. The plugin creates a spreadsheet row using the WooCommerce order ID.','Apply $25 refund'],
 ['Partial refund','WooCommerce records the refund. The worker updates the same row and subtracts the refund from the payment.','Repeat the event'],
 ['Duplicate skipped','The order ID and payment details match the last successful delivery. The worker skips the duplicate. There is still one row.','Start again']
 ];
 const [title,info,next]=stages[step], refund=step?order.refund:0;
 dialog.className='replay';
 dialog.innerHTML=`<div class="row"><small>Sync simulation · Step ${step+1} of 3</small><button aria-label="Close" id="close">${icon('close')}</button></div>
 <h2>${title}</h2><p>${info}</p>
 <div class="item">${img(order.items[0])}<div>Order #207<small>${esc(order.items[0].name)}</small>WooCommerce · ${money(order.total)}</div></div>
 <div class="syncLabel">${icon('sync')} Google Sheets preview</div>
 <div class="sample"><div>Order<b>#207</b></div><div>Total<b>${money(order.total)}</b></div><div>Refund<b>${money(refund)}</b></div><div>Net paid<b>${money(order.total-refund)}</b></div></div>
 <div class="row"><span class="state synced">${icon('check')}1 row</span><button data-step="${(step+1)%3}" class="primary">${next} ${icon('next')}</button></div>
 <small>This replay uses sample data. No payment or spreadsheet changes are made.</small>`;
 if(!dialog.open)dialog.showModal();
}
window.addEventListener('hashchange',()=>{page=0;dialog.close();render();scrollTo(0,0)});
document.addEventListener('input',e=>{
 if(e.target.type==='search'){query=e.target.value;page=0;$('#results').innerHTML=filtered()}
});
document.addEventListener('change',e=>{
 const v=e.target.value;
 if(e.target.id==='period')period=Number(v);
 else if(e.target.id==='filter'){status=v;page=0}
 else if(e.target.id==='currency')currency=v;
 else return;
 render();
});
document.addEventListener('click',e=>{
 const t=e.target.closest('button,a');if(!t)return;
 if(t.id==='menu')t.setAttribute('aria-expanded',$('aside').classList.toggle('open'));
 if(t.id==='close')dialog.close();
 if(t.id==='play')replay(0); if(t.dataset.step)replay(+t.dataset.step);
 if(t.dataset.op)update(t.dataset.op,t.dataset.order);
 if(t.dataset.id)show(t.dataset.id);
 if(t.matches('nav a,.row a')){query='';status='';page=0;$('aside').classList.remove('open');if(t.hash===location.hash)render()}
 if(t.dataset.product){query=t.dataset.product;status='';location.hash='Orders'}
 if(['next','prev'].includes(t.id)){page+=t.id==='next'?1:-1;$('#results').innerHTML=filtered()}
});

render();