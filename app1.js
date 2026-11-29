
const C=['صلاة أجبية','كتاب مقدس','قداس','تناول','خدمة','افتقاد','اجتماع خدام','اجتماع روحي','صوم','تسبحة'];
const AD='٠١٢٣٤٥٦٧٨٩',ar=n=>String(n).replace(/\d/g,d=>AD[d]);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const T=new Date(),curM=T.getFullYear()+'-'+pad(T.getMonth()+1),todayKey=curM+'-'+pad(T.getDate());
const $=s=>document.querySelector(s);
let code='',user,uid,admin=false,month=curM,view='me',sel=null,doc={days:{}},reports=[],evals={},rating=0,timer,names={};
const dim=m=>new Date(+m.slice(0,4),+m.slice(5),0).getDate();
const counted=m=>m<curM?dim(m):m>curM?0:T.getDate();
const MN=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const mname=m=>MN[+m.slice(5)-1]+' '+ar(m.slice(0,4));
function stats(d,m){const cols=Array(10).fill(0);let tot=0,rec=0;
 for(let i=1;i<=dim(m);i++){const b=d?.days?.[m+'-'+pad(i)];if(!b)continue;let any=0;
  for(let c=0;c<10;c++)if(b[c]==='1'){cols[c]++;tot++;any=1}rec+=any}
 const n=counted(m),pct=n?Math.round(tot/(n*10)*100):0;return{cols,tot,rec,n,pct}}
const lbl=p=>p>=80?['ممتاز','g']:p>=60?['جيد جداً','g']:p>=40?['جيد','y']:['يحتاج متابعة','r'];
function grid(d,m,edit){let h='<div class="sc"><table><thead><tr><th>اليوم</th>'+C.map(c=>'<th>'+c+'</th>').join('')+'</tr></thead><tbody>';
 for(let i=1;i<=dim(m);i++){const k=m+'-'+pad(i),b=d?.days?.[k]||'0000000000',fut=k>todayKey;
  h+='<tr class="'+(k===todayKey?'td':'')+'"><td>'+ar(i)+' / '+ar(m.slice(5))+'</td>';
  for(let c=0;c<10;c++)h+='<td><input type="checkbox" data-d="'+k+'" data-c="'+c+'" '+(b[c]==='1'?'checked ':'')+((edit&&!fut)?'':'disabled')+'></td>';
  h+='</tr>'}
 const s=stats(d,m);return h+'</tbody><tfoot><tr><td>المجموع</td>'+s.cols.map(x=>'<td>'+ar(x)+'</td>').join('')+'</tr></tfoot></table></div>'}
function sumHTML(d,m){const s=stats(d,m),[t,c]=lbl(s.pct);
 return '<div class="sum"><div class="chip"><b class="'+c+'">'+ar(s.pct)+'٪</b>نسبة الانتظام</div><div class="chip"><b class="'+c+'">'+t+'</b>الحالة</div><div class="chip"><b>'+ar(s.rec)+' / '+ar(s.n)+'</b>أيام مسجّلة</div><div class="chip"><b>'+ar(s.tot)+'</b>إجمالي الممارسات</div></div>'}
function head(){return '<div class="card row"><label>الشهر<input type="month" id="mo" value="'+month+'"></label>'+
 '<button id="out">خروج</button></div>'+(admin?'<div class="tabs"><button data-v="team" class="'+(view!=='me'?'on':'')+'">متابعة الخدام</button></div>':'')}
function render(){let h=head();
 if(view==='me'){
  h+='<div id="al">'+alertHTML()+'</div><div class="card"><button id="ic">🔔 أضف تذكيرات القراءة والقداس إلى تقويم هاتفي</button></div>';
  h+='<div class="card row"><label>اسم الخادم<input type="text" id="f-name" readonly value="'+esc(doc.name)+'"></label><label>آخر اعتراف<input type="date" id="f-cd" value="'+esc(doc.confDate)+'"></label><label>أب الاعتراف<input type="text" id="f-cf" value="'+esc(doc.confFather)+'"></label><button class="pri" id="sv">حفظ</button></div>'+
  '<div class="card" id="sum">'+sumHTML(doc,month)+'</div><div class="card"><b>'+mname(month)+'</b> — علّم ما قمت به كل يوم'+grid(doc,month,true)+'</div>'}
 else if(view==='team'){
  const rows=reports.map(r=>({r,s:stats(r,month)})).sort((a,b)=>(a.r.name||'').localeCompare(b.r.name||'','ar'));
  h+='<div class="card row"><label>إضافة خادم جديد<input type="text" id="nn" placeholder="اسم الخادم"></label><button class="pri" id="ad">إضافة</button><button id="rf">تحديث</button></div><div class="card"><b>الخدام — '+mname(month)+'</b> ('+ar(rows.length)+')<div class="sc" style="margin-top:8px"><table><thead><tr><th>الخادم</th><th>أيام مسجّلة</th><th>النسبة</th><th>الحالة</th><th>آخر اعتراف</th><th>تقييم الكاهن</th></tr></thead><tbody>'+
  (rows.length?rows.map(({r,s})=>{const [t,c]=lbl(s.pct),e=evals[r.id+'_'+month];
   return '<tr class="lnk" data-u="'+esc(r.id)+'"><td>'+esc(r.name||names[r.id]||'بدون اسم')+'</td><td>'+ar(s.rec)+' / '+ar(s.n)+'</td><td class="'+c+'">'+ar(s.pct)+'٪</td><td class="'+c+'">'+t+'</td><td>'+esc(r.confDate?ar(r.confDate):'—')+'</td><td>'+(e?'★'.repeat(e.rating)+'☆'.repeat(5-e.rating):'—')+'</td></tr>'}).join(''):'<tr><td colspan="6" class="msg">لم يسجّل أي خادم بعد. شارك الرابط مع الخدام.</td></tr>')+
  '</tbody></table></div></div>'}
 else{const r=reports.find(x=>x.id===sel)||{days:{}},s=stats(r,month),e=evals[sel+'_'+month]||{};rating=rating||e.rating||0;
  h+='<div class="card"><button data-v="team">← رجوع للقائمة</button> <b>'+esc(r.name||'خادم')+'</b> — '+mname(month)+
  ' <button id="wa">إرسال الكود واتساب</button> <button id="rn">تعديل الاسم</button> <button id="dl">حذف الخادم</button><div class="sub">الكود: '+esc(r.id)+'</div><div class="sub">آخر اعتراف: '+esc(r.confDate?ar(r.confDate):'—')+' • أب الاعتراف: '+esc(r.confFather||'—')+'</div></div><div class="card">'+sumHTML(r,month)+'</div>'+
  '<div class="card"><b>نسبة كل بند</b><div class="sum" style="margin-top:8px">'+C.map((c,i)=>{const p=s.n?Math.round(s.cols[i]/s.n*100):0;return '<div class="chip">'+c+'<b>'+ar(p)+'٪</b><div class="bar"><i style="width:'+p+'%"></i></div></div>'}).join('')+'</div></div>'+
  '<div class="card">'+grid(r,month,false)+'</div><div class="card"><b>التقييم الروحي لشهر '+mname(month)+'</b><div class="stars" style="margin:8px 0">'+[1,2,3,4,5].map(n=>'<button data-s="'+n+'" class="'+(rating>=n?'on':'')+'">★</button>').join(' ')+'</div><textarea id="note" rows="4" style="width:100%" placeholder="ملاحظات الكاهن وخطة المتابعة (تظهر لك فقط)">'+esc(e.note)+'</textarea><p><button class="pri" id="sv-e">حفظ التقييم</button></p></div>'}
 $('#app').innerHTML=h}
window.OK=window.OK||{};OK.a=1;
