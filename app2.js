document.addEventListener('change',e=>{const t=e.target;
 if(t.id==='mo'&&t.value){month=t.value;rating=0;render()}
 else if(t.dataset.d){const k=t.dataset.d,b=(doc.days[k]||'0000000000').split('');b[t.dataset.c]=t.checked?'1':'0';doc.days[k]=b.join('');
  $('#sum').innerHTML=sumHTML(doc,month);$('#al').innerHTML=alertHTML();const f=$('tfoot tr');const s=stats(doc,month);f.innerHTML='<td>المجموع</td>'+s.cols.map(x=>'<td>'+ar(x)+'</td>').join('');save(k)}
 else if(t.id==='f-cd'){doc.confDate=t.value;save()}});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='f-cf'){doc.confFather=t.value;dsave()}});
document.addEventListener('click',async e=>{const t=e.target.closest('[data-v],[data-u],[data-s],#sv-e,#sv,#ic,#hd,#out,#li,#rf,#ad,#wa,#rn,#dl');if(!t)return;
 if(t.dataset.v){view=t.dataset.v;rating=0;render()}
 else if(t.dataset.u){sel=t.dataset.u;view='detail';rating=0;render();scrollTo(0,0)}
 else if(t.dataset.s){rating=+t.dataset.s;document.querySelectorAll('[data-s]').forEach(b=>b.classList.toggle('on',+b.dataset.s<=rating))}
 else if(t.id==='hd'){try{localStorage.setItem('dis'+todayKey,'1')}catch(e){}$('#al').innerHTML=''}else if(t.id==='ic'){icsDL()}else if(t.id==='sv'){save()}else if(t.id==='out'){logout()}else if(t.id==='li'){login($('#cd').value.trim())}else if(t.id==='rf'){loadAll()}else if(t.id==='ad'){addServ()}else if(t.id==='wa'){sendWa()}else if(t.id==='rn'){renServ()}else if(t.id==='dl'){delServ()}else if(t.id==='sv-e'){try{await api({a:'eval',code,uid:sel,month,rating,note:$('#note').value}).then(r=>{if(!r.ok)throw 0;evals[sel+'_'+month]={rating,note:$('#note').value}});$('#st').textContent='تم حفظ التقييم ✓'}catch(x){$('#st').textContent='تعذّر حفظ التقييم'}}});


const API="https://script.google.com/macros/s/AKfycbznFh2PXUOZmrZvhlDSKfaQHfrm9fPSw9yc5HD9ltNmt2lU0l3h-PHscNiiZuEwalI/exec";
const api=o=>fetch(API,{method:'POST',body:JSON.stringify(o)}).then(r=>r.json());

const REM={bible:'21:00',mass:[{d:4,t:'21:00'},{d:6,t:'21:00'}]};
const DN=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
function alerts(){const a=[],b=doc.days[todayKey]||'0000000000',d=T.getDay();
 if(b[1]!=='1')a.push('📖 لم تسجّل قراءة الكتاب المقدس اليوم.');
 if(REM.mass.some(x=>x.d===d))a.push('⛪ تذكير بالقداس: استعد لحضور القداس القادم.');
 return a}
function alertHTML(){let x='';try{x=localStorage.getItem('dis'+todayKey)}catch(e){}const a=alerts();return(a.length&&!x)?'<div class="card" style="border-color:var(--ac)"><button id="hd" style="float:left">✕ إخفاء</button><b>🔔 تذكير</b>'+a.map(x=>'<div>'+x+'</div>').join('')+'</div>':''}
function icsDL(){const z=n=>String(n).padStart(2,'0'),S=new Date(),
 ds=d=>d.getFullYear()+z(d.getMonth()+1)+z(d.getDate()),
 stamp=S.getUTCFullYear()+z(S.getUTCMonth()+1)+z(S.getUTCDate())+'T'+z(S.getUTCHours())+z(S.getUTCMinutes())+z(S.getUTCSeconds())+'Z',
 ev=(uid,sum,desc,date,time,rule,dur,alarm)=>['BEGIN:VEVENT','UID:'+uid+'@khuddam','DTSTAMP:'+stamp,'DTSTART:'+ds(date)+'T'+time.replace(':','')+'00','DURATION:'+dur,'RRULE:'+rule,'SUMMARY:'+sum,'DESCRIPTION:'+desc,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+sum,'TRIGGER:'+alarm,'END:VALARM','END:VEVENT'],
 L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//khuddam//AR','CALSCALE:GREGORIAN'];
 L.push(...ev('bible','📖 قراءة الكتاب المقدس','وقت القراءة اليومية',S,REM.bible,'FREQ=DAILY','PT20M','-PT0M'));
 REM.mass.forEach((x,i)=>{const d=new Date(S);d.setDate(d.getDate()+((x.d-d.getDay()+7)%7));L.push(...ev('mass'+i,'⛪ تذكير بالقداس ('+DN[x.d]+')','استعد لحضور القداس القادم',d,x.t,'FREQ=WEEKLY;BYDAY='+['SU','MO','TU','WE','TH','FR','SA'][x.d],'PT15M','-PT0M'))});
 L.push('END:VCALENDAR');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([L.join('\r\n')],{type:'text/calendar;charset=utf-8'}));a.download='khuddam-reminders.ics';document.body.appendChild(a);a.click();a.remove();$('#st').textContent='تم تنزيل ملف التذكيرات — افتحه لإضافته إلى التقويم'}
window.OK=window.OK||{};OK.b=1;
