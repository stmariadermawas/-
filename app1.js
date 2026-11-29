const C=['صلاة أجبية','كتاب مقدس','قداس','تناول','خدمة','افتقاد','اجتماع خدام','اجتماع روحي','صوم','تسبحة'];
const AD='٠١٢٣٤٥٦٧٨٩',ar=n=>String(n).replace(/\d/g,d=>AD[d]);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const T=new Date(),curM=T.getFullYear()+'-'+pad(T.getMonth()+1),todayKey=curM+'-'+pad(T.getDate());
const $=s=>document.querySelector(s);
let code='',user,uid,admin=false,month=curM,view='me',sel=null,doc={days:{}},reports=[],evals={},rating=0,timer,names={};
const dim=m=>new Date(+m.slice(0,4),+m.slice(5),0).getDate();
const counted=m=>m<curM?dim(m):m>curM?0:T.g
