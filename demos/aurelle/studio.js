const query = s=>document.querySelector(s);
const notice=query('.announce');
let toast;
const pageRoot=query('#content');
const home=pageRoot.dataset.home;
function announce(message){
 notice.textContent=message;
 clearTimeout(toast);
 toast=setTimeout(()=>notice.textContent='',2600);
}
// The first guest save creates a session. Wait for that cookie before another save.
let saving=Promise.resolve();
async function savePiece(btn,keep){
 try{
  const r=saveLocal(btn.dataset.save,keep);
  if(!r.success)throw Error();
  btn.setAttribute('aria-pressed',String(keep));
  btn.setAttribute('aria-label',btn.getAttribute('aria-label').replace(/^(Save|Unsave)/,keep?'Unsave':'Save'));
  query('#wishCount').textContent=r.data.count||'';
  announce(keep?'Saved to your edit':'Removed from your edit');
  if(!keep&&pageRoot.dataset.saved==='yes'){
   const cards=[...document.querySelectorAll('.card .heart')],i=cards.indexOf(btn);
   const focus=cards[i+1]||cards[i-1];
   btn.closest('.card')?.remove();
   if(!query('.card'))location.reload();
   else focus?.focus({preventScroll:true});
  }
 }catch{announce('Could not save. Please refresh and retry.')}
 finally{btn.disabled=false}
}
document.querySelectorAll('[data-save]').forEach(btn=>btn.addEventListener('click',()=>{
 const keep=btn.getAttribute('aria-pressed')!=='true';
 btn.disabled=true;
 saving=saving.then(()=>savePiece(btn,keep));
}));
const stylist=query('#stylist');
if(stylist){
 const chat=query('#chat'),input=stylist.elements.ask_style,send=stylist.querySelector('button');
 query('.style-piece')?.addEventListener('click',()=>{
  if(send.disabled)return;
  input.value='What goes with my '+query('#tone').textContent+' '+query('.info h1').textContent.replace(/^The /,'')+'?';
  stylist.requestSubmit();
 });
 if(location.hash==='#ai-stylist'){
  query('#styleRoom').showModal();
  input.focus();
 }
 const entry=(type,style,body,parent=chat)=>{
  const el=document.createElement(type);el.className=style;el.dir='auto';el.textContent=body;parent.append(el);return el;
 };
 document.querySelectorAll('.prompts button').forEach(b=>b.onclick=()=>{if(!send.disabled){input.value=b.textContent;stylist.requestSubmit()}});
 stylist.onsubmit=async e=>{
  e.preventDefault();if(send.disabled||!input.value.trim())return;
  const form=new FormData(stylist);entry('p','question',input.value);input.value='';send.disabled=true;
  const answer=entry('div','answer','Checking available pieces…');chat.scrollTop=chat.scrollHeight;
  try{
   const result=matchStyle(form.get("ask_style"));
   if(!result?.data?.note)throw Error();
   answer.textContent=result.data.note;
   if(!result.success){
    const shop=entry('a','link','Browse the collection',answer);shop.href=stylist.dataset.shop;
   }
   for(const p of result.data.items||[]){
    const a=entry('a','pick','',answer);a.href=p.url;
    const img=new Image();img.src=p.img;img.alt='';a.append(img);
    const body=entry('div','','',a);
    entry('strong','',p.name+' · '+p.price,body);entry('small','',p.shade+' / '+p.sizes,body);
    entry('p','',p.detail,body);
   }
  }catch{answer.textContent='The stylist could not connect. Please try again.'}
  finally{
   send.disabled=false;
   chat.scrollTop=answer.offsetTop-chat.offsetTop-6;
   if(query('#styleRoom').open&&document.activeElement===document.body)input.focus({preventScroll:true});
  }
 };
}
