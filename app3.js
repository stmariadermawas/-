let dirty={},flushT=null,saving=false;
function persist(){try{localStorage.setItem('pend_'+code,JSON.stringify(dirty))}catch(e){}}
function restorePending(){try{const p=JSON.parse(localStorage.getItem('pend_'+code)||'{}');const ks=Object.keys(p);if(ks.length){ks.forEach(k=>{doc.days[k]=p[k];dirty[k]=p[k]});$('#st').textContent='جارٍ الحفظ…';flushT=setTimeout(flush,500)}}catch(e){}}
function save(k){if(k)dirty[k]=doc.days[k];persist();$('#st').textContent='جارٍ الحفظ…';clearTimeout(flushT);flushT=setTimeout(flush,1200)}
async function flush(){
 if(saving){flushT=setTimeout(flush,800);return}
 const days=dirty;dirty={};saving=true;let err='';
 const o={a:'save',code,confDate:doc.confDate||'',confFather:doc.confFather||'',days};
 for(let t=0;t<4;t++){
  try{const r=await api(o,25000);if(r&&r.ok){saving=false;persist();
    if(Object.keys(dirty).length){flushT=setTimeout(flush,300)}else{$('#st').textContent='تم الحفظ ✓'}return}
   err=(r&&r.err)||'?'}catch(e){err=(e&&e.name==='AbortError')?'timeout':'net'}
  await new Promise(z=>setTimeout(z,1500*(t+1)))}
 Object.keys(days).forEach(k=>{if(!(k in dirty))dirty[k]=days[k]});
 saving=false;persist();
 $('#st').textContent='تعذّر الحفظ ('+err+') — سأعيد المحاولة تلقائياً';
 clearTimeout(flushT);flushT=setTimeout(flush,10000)}
const dsave=()=>{clearTimeout(timer);timer=setTimeout(()=>save(),700)};
function showLogin(msg){$('#app').innerHTML='<div class="card"><div class="row"><label>الكود الخاص بك<input type="text" id="cd" dir="ltr" autocomplete="off"></label><button class="pri" id="li">دخول</button></div><div class="sub">'+esc(msg||'الكود يرسله لك الأب الكاهن')+'</div></div>'}
function apply(r){reports=r.servants;evals=r.evals||{}}
async function login(c){if(!c){showLogin('اكتب الكود');return}
 $('#app').innerHTML='<div class="msg">جارٍ الدخول…</div>';
 try{const r=await api({a:'login',code:c});if(!r.ok){showLogin('الكود غير صحيح');return}
  code=c;try{localStorage.setItem('kc',c)}catch(e){}
  admin=r.role==='admin';view=admin?'team':'me';
  if(admin)apply(r);else{doc=r.me;doc.days=doc.days||{};restorePending()}
  render()}catch(e){showLogin('تعذّر الاتصال، حاول مرة أخرى')}}
async function loadAll(){try{const r=await api({a:'all',code});if(r.ok){apply(r);render();$('#st').textContent='آخر تحديث: '+new Date().toLocaleTimeString('ar-EG')}}catch(e){}}
function logout(){code='';try{localStorage.removeItem('kc')}catch(e){}showLogin()}
async function addServ(){const n=$('#nn').value.trim();if(!n)return;
 try{const r=await api({a:'add',code,name:n});if(r.ok){await loadAll();$('#st').textContent='تمت الإضافة — كود '+n+': '+r.newCode}else $('#st').textContent='تعذّرت الإضافة'}catch(e){$('#st').textContent='تعذّرت الإضافة'}}
function sendWa(){const r=reports.find(x=>x.id===sel);if(!r)return;
 window.open('https://wa.me/?text='+encodeURIComponent('سلام ونعمة '+r.name+'،\nرابط التقرير الروحي: '+location.href.split('#')[0]+'\nالكود الخاص بك: '+r.id),'_blank')}
setInterval(()=>{if(admin&&code&&view==='team'&&!/INPUT/.test(document.activeElement?.tagName||''))loadAll()},15000);
async function renServ(){const r=reports.find(x=>x.id===sel);if(!r)return;const n=prompt('الاسم الجديد للخادم:',r.name||'');if(!n||!n.trim())return;
 try{const x=await api({a:'rename',code,uid:sel,name:n.trim()});if(x.ok){await loadAll();$('#st').textContent='تم تعديل الاسم ✓'}else $('#st').textContent='تعذّر التعديل'}catch(e){$('#st').textContent='تعذّر التعديل'}}
async function delServ(){const r=reports.find(x=>x.id===sel);if(!r)return;if(!confirm('سيتم حذف الخادم '+(r.name||'')+' وكل تقاريره وتقييماته نهائياً. هل أنت متأكد؟'))return;
 try{const x=await api({a:'del',code,uid:sel});if(x.ok){view='team';await loadAll();$('#st').textContent='تم حذف الخادم ✓'}else $('#st').textContent='تعذّر الحذف'}catch(e){$('#st').textContent='تعذّر الحذف'}}
function start(){let c0='';try{c0=localStorage.getItem('kc')||''}catch(e){}
if(c0)login(c0);else showLogin()}
window.OK=window.OK||{};OK.c=1;
