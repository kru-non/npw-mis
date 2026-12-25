/* NPW MIS · โรงเรียนหนองบุญมากประสงค์วิทยา */
{
/* ================= ข้อมูลแกนกลาง (ดึงจากคำสั่งโรงเรียน) ================= */
const DATA=window.NPW_DATA;
const LOGO='assets/img/logo.png';
const SCHOOL=DATA.school;
const DEPTS=[{id:'adm',n:'ผู้บริหารสถานศึกษา'},{id:'off',n:'ฝ่ายอำนวยการ'},{id:'aca',n:'ฝ่ายบริหารวิชาการ'},{id:'bud',n:'ฝ่ายบริหารงบประมาณ'},{id:'per',n:'ฝ่ายบริหารงานบุคคล'},{id:'gen',n:'ฝ่ายบริหารทั่วไป'},{id:'stu',n:'ฝ่ายบริหารงานกิจการนักเรียน'}];
const WDEPTS=DEPTS.filter(d=>d.id!=='adm');
const ROLES=[
{id:'admin',n:'ผู้ดูแลระบบ',d:'ตั้งค่าระบบและกำหนดสิทธิ์'},
{id:'dir',n:'ผู้อำนวยการ',d:'พิจารณา ลงนาม มอบฝ่าย กลุ่มสาระการเรียนรู้ หรือแจ้งเวียน'},
{id:'vice',n:'รองผู้อำนวยการ',d:'ลงนามสั่งการในฝ่ายที่ดูแล',sc:'vd'},
{id:'asst',n:'ผู้ช่วยผู้อำนวยการฝ่าย',d:'ติดตามงานของฝ่าย',sc:'ad'},
{id:'cen',n:'สารบรรณกลาง',d:'ลงรับ เกษียนเสนอหน่วยงานที่ควรรับผิดชอบ'},
{id:'dsec',n:'สารบรรณฝ่าย',d:'ลงรับเข้าฝ่าย เสนอผู้รับต่อรองฯ',sc:'sd'},
{id:'shead',n:'หัวหน้ากลุ่มสาระการเรียนรู้',d:'ลงรับงานที่ส่งตรงถึงสาระ มอบครูในสาระ',auto:1},
{id:'ghead',n:'หัวหน้างาน',d:'ติดตามงานของตนเอง',auto:1},
{id:'staff',n:'ครู/บุคลากร',d:'เปิดอ่านและรับทราบหนังสือ'}];
const PG=[
['ระบบสารบรรณ',[['rcv','ลงรับและเกษียนเสนอ ผอ.','สารบรรณกลาง: ออกเลขรับ แนบไฟล์ เสนอหน่วยงาน'],['sign','ลงนามมอบหมาย','ผู้อำนวยการหรือผู้รักษาราชการแทน'],['drcv','ลงรับเข้าฝ่ายและเสนอรองฯ','สารบรรณฝ่าย'],['vsign','ลงนามสั่งการและมอบต่อ','รองผู้อำนวยการในฝ่ายที่ดูแล'],['srcv','ลงรับงานกลุ่มสาระการเรียนรู้และมอบครู','หัวหน้ากลุ่มสาระการเรียนรู้'],['esig','ใช้ลายเซ็นอิเล็กทรอนิกส์','ลงนามบนหน้าเอกสาร'],['track','ดูสถานะการรับทราบ','เห็นว่าใครเปิดอ่านแล้ว'],['ack','รับทราบหนังสือ','เปิดอ่านหนังสือที่ส่งถึงตนเอง'],['reg','ดูทะเบียนหนังสือทั้งหมด',''],['void','ยกเลิกหนังสือ','ใช้เมื่อลงรับผิดพลาด']]],
['งานธุรการ',[['reqno','ขอเลขหนังสือ','ขอเลขหนังสือส่ง คำสั่ง บันทึกข้อความ'],['numreg','ดูแลทะเบียนเลข','ดูทะเบียนทั้งหมด ยกเลิกเลข ตั้งค่าเลขเริ่มต้น']]],
['ผู้ดูแลระบบ',[['people','แก้ไขข้อมูลบุคลากร','ชื่อ วิทยฐานะ ตำแหน่ง งานที่รับผิดชอบ กลุ่มสาระการเรียนรู้'],['users','จัดการผู้ใช้งานและหน้าที่ในระบบ','เพิ่มผู้ใช้ กำหนดหน้าที่ ปิดบัญชี'],['roles','จัดการบทบาทและสิทธิ์',''],['dept','จัดการหน่วยงาน','ฝ่าย งาน กลุ่มสาระการเรียนรู้ และผู้รับผิดชอบ'],['deleg','ตั้งผู้รักษาราชการแทน',''],['audit','ดูบันทึกการเปลี่ยนแปลง','']]],
['งานวิชาการ · ระยะถัดไป',[['att','เช็กชื่อนักเรียน','ยังไม่เปิดใช้','na'],['grade','บันทึกคะแนน','ยังไม่เปิดใช้','na']]]];
const ALLP=PG.flatMap(g=>g[1].filter(p=>!p[3]).map(p=>p[0]));
const DEF={admin:ALLP,dir:['sign','esig','reg','track','ack','deleg','audit'],vice:['vsign','esig','reg','track','ack'],asst:['track','ack'],cen:['rcv','esig','reg','track','ack','void','people','reqno','numreg'],dsec:['drcv','track','ack'],shead:['srcv','track','ack'],ghead:['track','ack'],staff:['ack','reqno','esig']};
const URG=['ด่วนที่สุด','ด่วนมาก','ด่วน','ปกติ'],UGC=['#C33E3D','#e8823a','#b7791f','#8a7f80'];
const ugStamp=u=>`<span class="chip u${u}">${URG[u]}</span>`;
const RANKS=['ครูผู้ช่วย','ครู','ครูชำนาญการ','ครูชำนาญการพิเศษ','ครูเชี่ยวชาญ','ครูเชี่ยวชาญพิเศษ','รองผู้อำนวยการชำนาญการ','รองผู้อำนวยการชำนาญการพิเศษ','รองผู้อำนวยการเชี่ยวชาญ','ผู้อำนวยการชำนาญการพิเศษ','ผู้อำนวยการเชี่ยวชาญ','พนักงานราชการ','ครูอัตราจ้าง','เจ้าหน้าที่/ลูกจ้าง'];
const SENDERS=['สำนักงานเขตพื้นที่การศึกษามัธยมศึกษา','สำนักงานคณะกรรมการการศึกษาขั้นพื้นฐาน','สำนักงานปลัดกระทรวงศึกษาธิการ','สำนักงานศึกษาธิการจังหวัด','องค์การบริหารส่วนจังหวัด','ที่ว่าการอำเภอ','สถานีตำรวจภูธร','โรงพยาบาลส่งเสริมสุขภาพตำบล'];
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
let THEME='light';try{localStorage.removeItem('nbm-theme')}catch(e){}
const TODAY=ymd(new Date()),BE=new Date().getFullYear()+543;
const add=n=>{const d=new Date();d.setDate(d.getDate()+n);return ymd(d)};
const thDate=()=>new Date().toLocaleDateString('th-TH',{day:'numeric',month:'short',year:'numeric'});
const thTime=()=>{const d=new Date();return String(d.getHours()).padStart(2,'0')+'.'+String(d.getMinutes()).padStart(2,'0')};
const TDOT=/(^|[^0-9๐-๙:])([0-9๐-๙]{1,2}):([0-9๐-๙]{2})(?![0-9๐-๙:])/g;const dotT=x=>typeof x==='string'?x.replace(TDOT,'$1$2.$3'):x;
const now=()=>thDate()+' '+thTime();
function seed(){
  const users=DATA.users.map(u=>({vd:[],sd:[],ad:[],s:'',rank:'',...u,r:[...u.r],on:true,em:u.id+'@school.ac.th',sig:''}));
  const groups=DATA.groups.map(g=>({...g,mem:[...g.mem]})),subs=DATA.subs.map(s=>({...s,mem:[...s.mem]}));
  const U_=id=>users.find(u=>u.id===id);
  const K=(id,txt,x,y,at,dept)=>({k:'k',x,y,text:txt,name:U_(id).n,title:U_(id).title,sig:'',demo:1,at,by:id,...(dept?{dept}:{})});
  const R=(org,no,date,time,x,y,by,dept)=>({k:'r',x,y,org,no,date,time,by,...(dept?{dept}:{})});
  const all=users.map(u=>u.id),wg=groups.find(g=>g.n.includes('วัดผล'))?.id;
  const cen='t66',dir='t00',CN=U_(cen).n,DN=U_(dir).n,DT=U_(dir).title,Y=BE;
  const f1={main:{name:'หนังสือนำส่ง.pdf',size:182000},att:[{name:'รายละเอียดแนบ.pdf',size:420000}]};
  const NT=(type,no,su,to,by,date,extra)=>({id:'n'+type+no,type,no,ry:Y,su,to,by,date,at:date+' 09:00',st:'ok',...extra});
  const nums=[NT('out',152,'ขอความอนุเคราะห์ใช้สถานที่จัดกิจกรรม','นายกองค์การบริหารส่วนตำบล','t20','8 ธ.ค. 2569'),NT('out',151,'ส่งรายงานผลการดำเนินงานโครงการ','ผู้อำนวยการสำนักงานเขตพื้นที่การศึกษามัธยมศึกษา','t45','5 ธ.ค. 2569',{file:{name:'หนังสือส่งรายงาน.pdf',size:150000}}),NT('ord',44,'แต่งตั้งคณะกรรมการดำเนินการสอบปลายภาค','ครูและบุคลากร','t15','7 ธ.ค. 2569'),NT('memo',77,'ขออนุญาตพานักเรียนไปศึกษาดูงาน','ผู้อำนวยการโรงเรียน','t12','9 ธ.ค. 2569')];
  return{users,subs,groups,nums,ncfg:{prefix:'ศธ 04xxx',start:{out:150,ord:43,memo:76}},main:{cen:'t66',off:'t66',aca:'t20',per:'t45',bud:'t52',gen:'t55',stu:'t37'},senders:[...SENDERS],perm:JSON.parse(JSON.stringify(DEF)),del:[],
  log:[[thDate()+' 08:00','ระบบ: นำเข้ารายชื่อ ฝ่าย และงาน จากคำสั่งโรงเรียนที่ 525/2569']],
  docs:[
  {id:'d1',rno:404,ry:Y,no:'ศธ 04234/ว 1902',from:SENDERS[0],su:'แจ้งจัดสรรงบประมาณค่าจัดการเรียนการสอน ประจำปีงบประมาณ 2570',date:thDate(),u:1,st:'cen',sugg:[],tg:[],flow:{},ack:{},files:{main:{name:'แจ้งจัดสรรงบประมาณ.pdf',size:240000},att:[{name:'บัญชีจัดสรร.xlsx',size:52000},{name:'แนวทางการใช้จ่าย.pdf',size:310000}]},
   stamps:[R(SCHOOL,'404/'+Y,thDate(),'08:40',73,1.5,cen)],log:[[thDate()+' 08:40',CN+' ลงรับ เลขรับ 404/'+Y]]},
  {id:'d2',rno:403,ry:Y,no:'ศธ 04234/ว 1890',from:SENDERS[0],su:'ขอเชิญส่งนักเรียนเข้าร่วมการแข่งขันทักษะวิชาการ',date:'8 ธ.ค. 2569',u:2,st:'cen',sugg:[],tg:[],flow:{},ack:{},files:f1,
   stamps:[R(SCHOOL,'403/'+Y,'8 ธ.ค. 2569','15:20',73,1.5,cen)],log:[['8 ธ.ค. 2569 15:20',CN+' ลงรับ เลขรับ 403/'+Y]]},
  {id:'d3',rno:402,ry:Y,no:'นม 51001/ว 322',from:SENDERS[4],su:'ขอความร่วมมือส่งนักเรียนร่วมกิจกรรมวันเด็กแห่งชาติ ประจำปี 2570',date:'8 ธ.ค. 2569',u:3,st:'dir',sugg:['stu'],tg:[],flow:{},ack:{},files:f1,cenBy:CN,
   stamps:[R(SCHOOL,'402/'+Y,'8 ธ.ค. 2569','10:40',73,1.5,cen),K(cen,'เรียน ผู้อำนวยการ\nเพื่อโปรดพิจารณา\nเห็นควรมอบ ฝ่ายบริหารงานกิจการนักเรียน',3,74,'8 ธ.ค. 2569')],
   log:[['8 ธ.ค. 2569 10:40',CN+' ลงรับ เลขรับ 402/'+Y],['8 ธ.ค. 2569 10:52',CN+' เกษียนเสนอ ผอ.']]},
  {id:'d4',rno:401,ry:Y,no:'ศธ 04006/ว 2210',from:SENDERS[1],su:'การทดสอบทางการศึกษาระดับชาติขั้นพื้นฐาน (O-NET) ปีการศึกษา 2569',date:'5 ธ.ค. 2569',u:1,st:'out',sugg:['aca'],tg:['aca'],cenBy:CN,dirBy:{n:DN,t:DT},files:f1,
   flow:{aca:{t:'d',st:'vice',drno:1,pgr:wg?[wg]:[],pto:[],pnote:'เพื่อโปรดพิจารณาสั่งการ เห็นควรมอบงานวัดผลประเมินผล',rcvBy:U_('t20').n}},ack:{},
   stamps:[R(SCHOOL,'401/'+Y,'5 ธ.ค. 2569','08:30',73,1.5,cen),K(cen,'เรียน ผู้อำนวยการ\nเพื่อโปรดทราบและพิจารณา\nเห็นควรมอบ ฝ่ายบริหารวิชาการ',3,74,'5 ธ.ค. 2569'),K(dir,'ทราบ ดำเนินการตามเสนอ\nมอบ ฝ่ายบริหารวิชาการ',36,74,'5 ธ.ค. 2569'),R('ฝ่ายบริหารวิชาการ','1/'+Y,'5 ธ.ค. 2569','15:10',73,10,'t20','aca')],
   log:[['5 ธ.ค. 2569 08:30',CN+' ลงรับ เลขรับ 401/'+Y],['5 ธ.ค. 2569 08:45',CN+' เกษียนเสนอ ผอ.'],['5 ธ.ค. 2569 14:05',DN+' ลงนาม มอบ ฝ่ายบริหารวิชาการ'],['5 ธ.ค. 2569 15:10',U_('t20').n+' ลงรับเข้าฝ่ายบริหารวิชาการ เลขรับ 1/'+Y+' เสนอรองฯ']]},
  {id:'d5',rno:400,ry:Y,no:'ศธ 0201/ว 98',from:SENDERS[2],su:'แจ้งวันหยุดราชการเพิ่มเติมเป็นกรณีพิเศษ',date:'2 ธ.ค. 2569',u:0,st:'out',sugg:['all'],tg:['all'],cenBy:CN,dirBy:{n:DN,t:DT},files:{main:{name:'ประกาศวันหยุด.pdf',size:98000},att:[]},
   flow:{all:{t:'all',st:'done',to:all,gr:['ALL'],ord:'ทราบ แจ้งครูและบุคลากรทุกคนทราบ',by:DN,byT:DT}},
   ack:Object.fromEntries(all.slice(0,41).map(i=>[i,'2 ธ.ค. 2569 14:'+String(10+(+i.slice(1))%50).padStart(2,'0')])),
   stamps:[R(SCHOOL,'400/'+Y,'2 ธ.ค. 2569','09:02',73,1.5,cen),K(cen,'เรียน ผู้อำนวยการ\nเพื่อโปรดทราบ\nเห็นควรแจ้งเวียนครูและบุคลากรทุกคน',3,74,'2 ธ.ค. 2569'),K(dir,'ทราบ แจ้งครูและบุคลากรทุกคนทราบ\nมอบ ครูและบุคลากรทุกคน',36,74,'2 ธ.ค. 2569')],
   log:[['2 ธ.ค. 2569 09:02',CN+' ลงรับ เลขรับ 400/'+Y],['2 ธ.ค. 2569 11:20',DN+' ลงนาม แจ้งเวียนครูและบุคลากรทุกคน']]}
  ],me:null};
}
const KEY='school-nbm-v2';
let S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||!S.users||!S.senders||!S.main)S=seed();
if(!S.nums){const z=seed();S.nums=z.nums;S.ncfg=z.ncfg;S.perm.cen=[...new Set([...S.perm.cen,'reqno','numreg'])];S.perm.staff=[...new Set([...S.perm.staff,'reqno'])];S.perm.admin=[...new Set([...S.perm.admin,'reqno','numreg'])]}
if(!S.adm1){S.users.forEach(u=>{if(u.id==='t18')u.r=u.r.filter(r=>r!=='admin');if(u.id==='t37'&&!u.r.includes('admin'))u.r.unshift('admin')});S.adm1=1;S.log.unshift([thDate()+' '+thTime(),'ระบบ: ตั้ง นายชานน ชาญประโคน เป็นผู้ดูแลระบบเพียงคนเดียว']);try{localStorage.setItem('school-nbm-v2',JSON.stringify(S))}catch(e){}}
const V={bf:{room:'r4',title:'',unit:'',from:TODAY,to:TODAY,st:'09:00',et:'12:00',ppl:10,note:''},rtab:null,cm:null,bday:null,rf:null,lf:{type:'sick',other:'',reason:'',from:TODAY,to:TODAY,days:1,contact:'',tel:''},ltab:null,lsel:null,lop:null,page:S.me?'home':'login',stab:null,atab:null,sel:null,q:'',lq:'',fd:'',fr:'',role:'cen',flt:null,ud:null,edit:null,chk:null,cd:null,place:null,act:null,nf:{main:null,img:null,att:[],pages:0},pick:{u:new Set(),gr:new Set(),to:new Set()}};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast('เบราว์เซอร์เก็บข้อมูลไม่พอ ไฟล์ใหญ่อาจไม่ถูกบันทึก')}if(window.NPW&&NPW.onSave)NPW.onSave()};
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const br=s=>esc(s).replace(/\n/g,'<br>');
const thd=s=>new Date(s+'T00:00').toLocaleDateString('th-TH',{day:'numeric',month:'short',year:'numeric'});
const TOL={out:['ผู้อำนวยการสำนักงานเขตพื้นที่การศึกษามัธยมศึกษานครราชสีมา','นายอำเภอ','นายกองค์การบริหารส่วนตำบล','ผู้อำนวยการโรงเรียน (โรงเรียนอื่น)','ผู้อำนวยการโรงพยาบาลส่งเสริมสุขภาพตำบล','ผู้กำกับการสถานีตำรวจภูธร','ผู้ปกครองนักเรียน'],memo:['ผู้อำนวยการโรงเรียน','รองผู้อำนวยการโรงเรียน','ผู้ช่วยผู้อำนวยการโรงเรียน','หัวหน้ากลุ่มสาระการเรียนรู้','คณะครูและบุคลากร'],ord:['ครูและบุคลากรทุกคน','คณะกรรมการที่ได้รับแต่งตั้ง','ครูที่ปรึกษา','หัวหน้ากลุ่มสาระการเรียนรู้']};
const toList=t=>(S.ncfg.to&&S.ncfg.to[t])||TOL[t]||[];
const FMAX=3e6;
async function fileRec(f){const r={name:f.name,size:f.size,type:f.type||''};if(f.size<=FMAX){try{const d=await new Promise((ok,no)=>{const fr=new FileReader();fr.onload=()=>ok(fr.result);fr.onerror=no;fr.readAsDataURL(f)});const id='f'+Date.now()+Math.random().toString(36).slice(2,7);S.fdata=S.fdata||{};S.fdata[id]=d;r.fid=id}catch(e){}}else toast('ไฟล์ '+f.name+' ใหญ่เกิน 3 MB ต้นแบบนี้เก็บได้แค่ชื่อไฟล์');return r}
const fLink=(x,cls)=>`<button type="button" class="fname${cls?' '+cls:''}" data-fopen="${esc(x.fid||'')}" data-fname="${esc(x.name)}" title="${esc(x.name)}">${esc(x.name)}</button>`;
function openFile(id,name){const d=(S.fdata||{})[id];if(!d){toast('ไฟล์ตัวอย่างในต้นแบบ ไม่มีเนื้อไฟล์จริง');return}
  try{const [h,b]=d.split(','),mt=(h.match(/data:([^;]+)/)||[])[1]||'application/octet-stream',bin=atob(b),u8=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);
  const blob=new Blob([u8],{type:mt});
  if(DLS){DLS.save({filename:name,data:blob}).then(()=>toast('ส่งไฟล์ไปที่เครื่องแล้ว'),e=>{const c=e&&e.code;toast(c==='declined'?'ยกเลิกการเปิดไฟล์':c==='rejected_extension'?'ไฟล์ชนิดนี้เปิดผ่านหน้านี้ไม่ได้':c==='host_unavailable'?'แอปนี้บันทึกไฟล์ไม่ได้ ลองเปิดบนคอมพิวเตอร์':'เปิดไฟล์ไม่ได้ ลองใหม่อีกครั้ง')});return}
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';if(!/pdf|image|text/.test(mt))a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)}catch(e){toast('เปิดไฟล์ไม่ได้')}}
let DLS=null;try{window.claude&&window.claude.use&&window.claude.use('downloads').then(x=>{DLS=x}).catch(()=>{})}catch(e){}
const kb=n=>n>1e6?(n/1e6).toFixed(1)+' MB':Math.max(1,Math.round(n/1e3))+' KB';
const toast=t=>{const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2800)};
const dn=id=>DEPTS.find(d=>d.id===id)?.n||'';
const dsh=id=>dn(id).replace(/^ฝ่ายบริหารงาน|^ฝ่ายบริหาร|^ฝ่าย/,'');
const rn=id=>ROLES.find(r=>r.id===id)?.n||'';
const un=id=>S.users.find(u=>u.id===id);
const ME=()=>un(S.me);
const gOf=id=>S.groups.find(g=>g.id===id)||S.subs.find(s=>s.id===id);
const isSub=id=>S.subs.some(s=>s.id===id);
const unitN=id=>String(id).startsWith('p:')?(un(id.slice(2))?.n||''):id==='all'||id==='ALL'?'ครูและบุคลากรทุกคน':dn(id)||gOf(id)?.n||'';
const pName=id=>PG.flatMap(g=>g[1]).find(p=>p[0]===id)?.[1]||id;
const ini=n=>n.replace(/^(นางสาว|นาง|นาย|ว่าที่ ร\.ต\.|Mr\.)/,'').trim().slice(0,1);
const short=n=>n.replace(/^(นางสาว|นาง|นาย|ว่าที่ ร\.ต\.|Mr\.)/,'').trim().split(' ')[0];
const alog=x=>{S.log.unshift([now(),ME().n+': '+x]);save()};
const activeDel=()=>S.del.filter(g=>g.s<=TODAY&&TODAY<=g.e);
const actingFor=u=>activeDel().filter(g=>g.to===u.id).map(g=>un(g.from)).filter(f=>f&&f.on);
const active=()=>S.users.filter(u=>u.on);
const viceOf=d=>S.users.filter(u=>u.on&&u.r.includes('vice')&&u.vd.includes(d));
const mainFirst=(a,k)=>a.sort((x,y)=>(y.id===S.main[k])-(x.id===S.main[k]));
const secOf=d=>mainFirst(S.users.filter(u=>u.on&&u.r.includes('dsec')&&u.sd.includes(d)),d);
const cenOf=()=>mainFirst(S.users.filter(u=>u.on&&u.r.includes('cen')),'cen');
const nmMain=(a,k)=>a.map(u=>esc(u.n)+(u.id===S.main[k]?' <span class="chip g">หลัก</span>':' <span class="chip off">สำรอง</span>')).join('<br>');
const asstOf=d=>S.users.filter(u=>u.on&&u.r.includes('asst')&&u.ad.includes(d));
const headOfSub=u=>S.subs.find(s=>s.head===u.id);
const deptMembers=d=>{const s=new Set(S.users.filter(u=>u.on&&u.d===d&&!u.r.includes('vice')).map(u=>u.id));S.groups.filter(g=>g.d===d).forEach(g=>g.mem.forEach(p=>{if(un(p)?.on)s.add(p)}));return [...s].map(un)};
function roleLabel(u,r){
  if(r==='vice')return 'รองผู้อำนวยการ ดูแล'+u.vd.map(dsh).join(', ');
  if(r==='dsec')return 'สารบรรณ'+u.sd.map(dn).join(', ');
  if(r==='asst')return 'ผู้ช่วยผู้อำนวยการ'+u.ad.map(dn).join(', ');
  if(r==='ghead'){const g=S.groups.filter(g=>g.head===u.id);return 'หัวหน้า'+(g.length>2?g.length+' งาน':g.map(g=>g.n.replace(/^งาน/,'งาน')).join(', '))}
  if(r==='shead')return 'หัวหน้า'+S.subs.filter(s=>s.head===u.id).map(s=>s.n).join(', ');
  return rn(r);
}
function syncHeads(){S.users.forEach(u=>{u.r=u.r.filter(r=>r!=='ghead'&&r!=='shead');if(S.groups.some(g=>g.head===u.id))u.r.push('ghead');if(S.subs.some(s=>s.head===u.id))u.r.push('shead')})}
syncHeads();
function eff(u){
  const m={};if(!u||!u.on)return m;
  const put=(p,src)=>{(m[p]=m[p]||[]).push(src)};
  u.r.forEach(r=>(S.perm[r]||[]).forEach(p=>put(p,roleLabel(u,r))));
  actingFor(u).forEach(f=>f.r.forEach(r=>(S.perm[r]||[]).forEach(p=>put(p,'รักษาราชการแทน'+roleLabel(f,r)))));
  return m;
}
const can=(p,u=ME())=>!!eff(u)[p];
const POSL=['ครู','ครูผู้ช่วย','ครูอัตราจ้าง','พนักงานราชการ','เจ้าหน้าที่ธุรการ','นักการภารโรง','ผู้อำนวยการโรงเรียน','รองผู้อำนวยการโรงเรียน'];
const posOf=u=>u.pos||(u.r.includes('dir')?'ผู้อำนวยการโรงเรียน':u.r.includes('vice')?'รองผู้อำนวยการโรงเรียน':u.typ==='stf'?(u.id==='t66'?'เจ้าหน้าที่ธุรการ':'นักการภารโรง'):/ผู้ช่วย$|^ครูผู้ช่วย/.test(u.rank||'')?'ครูผู้ช่วย':/อัตราจ้าง/.test(u.rank||'')?'ครูอัตราจ้าง':/พนักงานราชการ/.test(u.rank||'')?'พนักงานราชการ':'ครู');
const CEN_TITLE='เจ้าหน้าที่งานธุรการโรงเรียน';
const hasVR=r=>/ชำนาญการ|เชี่ยวชาญ/.test(r||'');
const sigTitle=u=>{if(!u)return '';const r=(u.rank||'').trim();if(u.r.includes('dir')||u.r.includes('vice')){const b=u.r.includes('dir')?'ผู้อำนวยการ'+SCHOOL:'รองผู้อำนวยการโรงเรียน';return hasVR(r)?b+' วิทยฐานะ '+r:b}if(typOf(u)==='stf')return r||posOf(u);const p=posOf(u);if(p!=='ครู')return p;return hasVR(r)?'ครู วิทยฐานะ '+r:'ครู'};
const titles=u=>[sigTitle(u),...actingFor(u).map(f=>'รักษาราชการแทน'+f.title)];
const rnoS=d=>d.rno+'/'+d.ry;

/* ================= สถานะและสี ================= */
const STG={cen:['รอเกษียนเสนอ ผอ.','#c2410c','#ffedd5'],dir:['รอ ผอ. ลงนาม','#7e22ce','#f3e8ff'],unit:['รอหน่วยงานลงรับ','#1d4ed8','#dbeafe'],vice:['รอรองฯ สั่งการ','#0f766e','#ccfbf1'],ack:['ส่งถึงครูแล้ว รอรับทราบ','#854d0e','#fef3c7'],done:['รับทราบครบแล้ว','#15803d','#dcfce7'],void:['ยกเลิกแล้ว','#4b5563','#f3f4f6']};
const ORD=['cen','dir','unit','vice','ack','done'];
const live=()=>S.docs.filter(d=>d.st!=='void');
const recips=d=>[...new Set(Object.values(d.flow).flatMap(f=>f.to||[]))];
const flowOfUser=(d,u)=>Object.keys(d.flow).find(k=>(d.flow[k].to||[]).includes(u.id));
function flowStage(f,d){if(f.st==='drcv'||f.st==='srcv')return 'unit';if(f.st==='vice')return 'vice';return f.to.every(p=>d.ack[p])?'done':'ack'}
function docStage(d){if(d.st==='void')return 'void';if(d.st==='cen'||d.st==='dir')return d.st;const s=Object.values(d.flow).map(f=>flowStage(f,d));return s.sort((a,b)=>ORD.indexOf(a)-ORD.indexOf(b))[0]||'done'}
function tabStage(d,tab){
  const u=ME();if(d.st==='void')return 'void';
  if(tab==='inbox')return d.ack[u.id]?'done':'ack';
  if((tab==='drcv'||tab==='vice')&&d.st==='out'){const k=unitFor(d,tab);if(k)return flowStage(d.flow[k],d)}
  if(tab==='srcv'&&d.st==='out')return flowStage(d.flow[headOfSub(u).id],d);
  return docStage(d);
}
function stStamp(d,tab,st){
  if(tab==='inbox'&&st==='done')return '<span class="mstp" style="--sc:#15803d">ทราบแล้ว</span>';
  if(tab==='vice'&&(st==='ack'||st==='done'))return '<span class="mstp" style="--sc:#0f766e">สั่งการแล้ว</span>';
  if(st==='done')return '<span class="mstp" style="--sc:#15803d">ทราบครบแล้ว</span>';
  return '';
}
function stageText(d,tab,st){
  const u=ME();
  if(tab==='inbox')return st==='done'?'คุณรับทราบแล้ว':'รอคุณรับทราบ';
  if(st==='unit'){const p=Object.entries(d.flow).filter(([k,f])=>f.st==='drcv'||f.st==='srcv').map(([k])=>dsh(k)||unitN(k));return 'รอลงรับ: '+p.join(', ')}
  if(st==='ack'){const r=recips(d),a=r.filter(p=>d.ack[p]).length;return 'รับทราบ '+a+'/'+r.length+' คน'}
  return STG[st][0];
}
/* หน่วยงานที่ผู้ใช้กำลังทำงานแทนในหนังสือฉบับนี้ */
function unitFor(d,tab){
  const u=ME(),mine=tab==='drcv'?u.sd:tab==='vice'?u.vd:[];const ks=mine.filter(k=>d.flow[k]);
  if(V.ud&&ks.includes(V.ud))return V.ud;
  const pend=tab==='drcv'?'drcv':'vice';return ks.find(k=>d.flow[k].st===pend)||ks[0];
}
function sarTabs(u=ME()){
  const t=[],e=eff(u),L=live(),sb=headOfSub(u),cnt=(l,f)=>l.filter(f).length;
  if(e.rcv){const l=L.slice().sort((a,b)=>ORD.indexOf(docStage(a))-ORD.indexOf(docStage(b))||b.rno-a.rno);t.push(['cen','สารบรรณกลาง',l,cnt(l,d=>d.st==='cen')])}
  if(e.sign){const l=L.filter(d=>d.st==='dir');t.push(['dir','แฟ้มเสนอผู้อำนวยการ',l,l.length])}
  if(e.drcv&&u.sd.length){const l=L.filter(d=>u.sd.some(k=>d.flow[k]));t.push(['drcv','ลงรับเข้า'+u.sd.map(dsh).join('/'),l,cnt(l,d=>u.sd.some(k=>d.flow[k]?.st==='drcv'))])}
  if(e.vsign&&u.vd.length){const l=L.filter(d=>u.vd.some(k=>d.flow[k]&&d.flow[k].st!=='drcv'));t.push(['vice','แฟ้มรองฯ ('+u.vd.map(dsh).join(', ')+')',l,cnt(l,d=>u.vd.some(k=>d.flow[k]?.st==='vice'))])}
  if(e.srcv&&sb){const l=L.filter(d=>d.flow[sb.id]);t.push(['srcv','งานเข้า'+sb.n,l,cnt(l,d=>d.flow[sb.id].st==='srcv')])}
  if(e.ack){const l=L.filter(d=>recips(d).includes(u.id));t.push(['inbox','หนังสือถึงฉัน',l,cnt(l,d=>!d.ack[u.id])])}
  if(e.reg)t.push(['reg','ทะเบียนหนังสือ',S.docs.filter(d=>e.rcv||d.cenBy).slice().sort((a,b)=>b.ry-a.ry||b.rno-a.rno),0]);
  {const dd=[...new Set([...(u.r.includes('asst')?u.ad||[]:[]),...(e.drcv?u.sd||[]:[])])];if(dd.length){const l=S.docs.filter(d=>(d.tg||[]).some(k=>dd.includes(k))||Object.keys(d.flow||{}).some(k=>dd.includes(k))).slice().sort((a,b)=>b.ry-a.ry||b.rno-a.rno);t.push(['dreg','ทะเบียนหนังสือ'+dd.map(dsh).join('/'),l,0])}}
  if(e.rcv){const l=(S.mp?S.mp.subs:[]).filter(x=>x.memo);t.push(['imemo','บันทึกภายใน',null,l.filter(x=>!x.memo.rno).length])}
  if(e.rcv)t.push(['cfg','ตั้งค่าสารบรรณ',null,0]);
  return t;
}
const sarCount=u=>sarTabs(u).reduce((a,t)=>a+t[3],0);
const SLOT={cen:{x:3,y:74},dir:{x:36,y:74},vice:{x:69,y:74},rcv:{x:73,y:1.5},drcv:{x:2,y:1.5},srcv:{x:2,y:1.5}};
function ctxOf(d){
  const u=ME(),t=V.stab;
  if(t==='drcv'||t==='vice')return unitFor(d,t);
  if(t==='srcv')return headOfSub(u)?.id;
  if(t==='inbox')return flowOfUser(d,u);
  if(t==='reg'||t==='cen')return d.tg.includes(V.cd)?V.cd:null;
  if(t==='dreg')return [...(u.ad||[]),...(u.sd||[])].find(k=>d.flow&&d.flow[k])||null;
  return null;
}
/* ผู้ส่ง: เส้นทางที่หนังสือผ่านมาถึงหน่วยนี้ */
function chain(d,unit){
  const s=[];if(d.cenBy)s.push([d.cenBy,'สารบรรณกลาง','เกษียนเสนอ']);if(d.dirBy)s.push([d.dirBy.n,d.dirBy.t.replace(SCHOOL,''),'ลงนามมอบ']);
  const f=unit&&d.flow[unit];if(f){if(f.rcvBy&&f.t==='d')s.push([f.rcvBy,'สารบรรณ'+dn(unit),'ลงรับ เสนอรองฯ']);if(f.by&&f.st==='done'&&f.t!=='all')s.push([f.by,f.byT||'',f.t==='s'?'มอบครู':'สั่งการ'])}
  return s;
}
const lastSender=(d,unit)=>{const c=chain(d,unit);return c.length?c[c.length-1]:null};
/* ผู้รับ */
const ALLN=()=>active().length;
const picked=()=>{if(V.pick.gr.has('ALL'))return active().map(u=>u.id);const s=new Set(V.pick.to);V.pick.gr.forEach(g=>(gOf(g)?.mem||[]).forEach(p=>{if(un(p)?.on)s.add(p)}));return [...s]};
function recipLabel(){if(V.pick.gr.has('ALL'))return 'ครูและบุคลากรทุกคนในโรงเรียน';const cov=new Set();V.pick.gr.forEach(x=>(gOf(x)?.mem||[]).forEach(p=>cov.add(p)));const g=[...V.pick.gr].map(unitN),p=[...V.pick.to].filter(x=>!cov.has(x)).map(x=>'ครู'+short(un(x).n));return andJoin([...g,...p])}
const unitsLabel=()=>[...V.pick.u].map(unitN).join(', ')||'—';
const andJoin=L=>L.length<2?(L[0]||'—'):L.slice(0,-1).join(' ')+' และ'+L[L.length-1];
const unitsStamp=()=>andJoin([...V.pick.u].map(unitN));
const nwDept=h=>{const ns=[...new Set([...DEPTS.map(d=>d.n),...(S.subs||[]).map(x=>x.n),...(S.groups||[]).map(x=>x.n)].filter(Boolean))].sort((a,b)=>b.length-a.length);if(!ns.length)return h;const re=new RegExp('( ?)((?:เห็นควรมอบ |มอบ |และ)?)('+ns.map(esc).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')','g');return h.replace(re,(m,sp,p,n)=>`${sp}<span class="nw">${p}${n}</span>`)};

/* ================= ไอคอน ================= */
const I={
 coin:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg>',
 sun:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',moon:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>',sys:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
 grp:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.2-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><circle cx="17" cy="9" r="2.6"/><path d="M16.5 14.3c2.8.1 4.6 1.8 5 4.7"/></svg>',
 sar:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
 adm:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v4M21 12v3"/></svg>',
 pen:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 18c3-1 4-6 6-6s1 5 3 5 3-4 5-4 2 2 4 2"/><path d="M3 21h18"/></svg>',
 warn:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/></svg>',
 file:'<svg width="18" height="20" viewBox="0 0 22 26" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 1h12l6 6v18H2z"/><path d="M14 1v6h6"/></svg>',
 att:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
 cal:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M8 14h2M14 14h2M8 17h2"/></svg>',
 home:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 11 12 4l9 7v9h-6v-6H9v6H3z"/></svg>',
 chev:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m15 6-6 6 6 6M20 6l-6 6 6 6"/></svg>',
 user:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/></svg>',
 car:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 13l2-6h14l2 6v5H3z"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/><path d="M3 13h18"/></svg>',
 book:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/></svg>',
 care:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
 fix:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M14.5 5.5a4 4 0 0 0 4.9 4.9L21 12l-9 9-3-3 9-9-1.6-1.6a4 4 0 0 1-4.9-4.9z"/><path d="M3 21l4-4"/></svg>',
 trip:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/></svg>',
 room:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 21V8l9-5 9 5v13"/><path d="M8 21v-6h8v6M3 21h18"/></svg>',
 lev:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"/></svg>',
 hash:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 3 7 21M17 3l-2 18M4 8h17M3 16h17"/></svg>',
 tt:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M9 9v12M15 9v12M3 15h18M8 2v4M16 2v4"/></svg>',
 eye:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
 snd:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 15l2 2 4-4"/></svg>',
 edt:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6"/><path d="M18.5 2.5a2.1 2.1 0 0 1 3 3L13 14l-4 1 1-4z"/></svg>',
 res:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 16v-4M12 16V8M17 16v-6"/></svg>',
 doc:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h7M9 17h7"/></svg>',
 grd:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>'};

const NEXT=[['eye','ระบบนิเทศการสอน','นิเทศ ติดตาม และบันทึกผลการนิเทศการสอนของครู','ฝ่ายบริหารวิชาการ'],['snd','บันทึกส่งผลการเรียน','บันทึกส่งผลการเรียน 0, ร, มส และ มผ · เปิดเป็นช่วงตามปฏิทินวิชาการ','บริการสำหรับครูผู้สอน'],['edt','แจ้งแก้ไขผลการเรียน','ยื่นคำร้องขอแก้ไขผลการเรียน 0, ร, มส และ มผ · เปิดเป็นช่วงตามปฏิทินวิชาการ','บริการสำหรับครูผู้สอน'],['res','ดูผลการเรียนออนไลน์','นักเรียนดูผลการเรียนของตัวเอง ครูที่ปรึกษาดูของนักเรียนในที่ปรึกษาได้','บริการสำหรับนักเรียน'],['doc','ขอเอกสารการเรียน','ยื่นคำขอเอกสารการเรียน ติดตามสถานะ และรับเอกสาร','บริการสำหรับนักเรียน'],['car','ระบบยานพาหนะ','ขอใช้รถ จัดคนขับ ตารางการใช้รถ','ฝ่ายบริหารทั่วไป'],['fix','อาคารสถานที่ (แจ้งซ่อม)','แจ้งซ่อมพร้อมรูป ติดตามสถานะงานซ่อม','ฝ่ายบริหารทั่วไป'],['trip','บันทึกขอไปราชการ','ขออนุญาตไปราชการ เสนอลงนามตามขั้นตอน','ฝ่ายบริหารงานบุคคล'],['care','ระบบดูแลช่วยเหลือนักเรียน','คัดกรอง เยี่ยมบ้าน ส่งต่อ ติดตามนักเรียน','ฝ่ายบริหารงานกิจการนักเรียน'],['att','เช็กชื่อนักเรียน','บันทึกเวลาเรียนรายคาบ','ฝ่ายบริหารวิชาการ'],['grd','บันทึกคะแนน','คะแนนเก็บและผลการเรียน','ฝ่ายบริหารวิชาการ']];

/* ================= หัวหน้าเว็บ ================= */
function top(){
  const u=ME(),cr={sar:'ฝ่ายอำนวยการ / งานสารบรรณ',tur:'ฝ่ายอำนวยการ / งานธุรการ',leave:'ฝ่ายบริหารงานบุคคล / ระบบลา',room:'ฝ่ายบริหารทั่วไป / จองห้องประชุม',prof:'ข้อมูลส่วนตัว',ppl:'ฝ่ายบริหารงานบุคคล / ทำเนียบบุคลากร',adm:'หลังบ้าน · จัดการสิทธิ์'}[V.page];
  $('top').innerHTML=`<div class="bar"><div style="display:flex;gap:10px;align-items:center">${u&&V.page!=='login'?`<button class="mbtn" data-act="menu" aria-label="หุบหรือขยายเมนู"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>`:''}<button class="brand" data-go="home" title="กลับหน้าของฉัน" aria-label="ตราโรงเรียน กลับหน้าของฉัน"><img class="logo" src="${LOGO}" alt=""><span><b>${esc(SCHOOL)}</b><small>ระบบบริหารโรงเรียน · เข้าระบบเดียว</small></span></button></div>
  ${u?`<div class="usr"><span class="nm">${esc(u.n)}<small>${esc(u.title)}</small></span><button class="avb" data-go="prof" title="ข้อมูลส่วนตัว" aria-label="ข้อมูลส่วนตัว">${avHtml(u,'av')}</button><button class="sw-btn" data-go="login">สลับผู้ใช้</button></div>`:''}</div>
  <div class="crumb">${false&&cr?`<button data-go="home">หน้าของฉัน</button><span>/</span><span>${cr}</span>`:''}</div>`;
}

/* ================= เข้าสู่ระบบ ================= */
function pLogin(){
  const Q=[['t66','สารบรรณกลาง','ลงรับ แนบไฟล์ เกษียนเสนอ ผอ.'],['t00','ผู้อำนวยการ','ลงนามมอบฝ่าย กลุ่มสาระการเรียนรู้ หรือแจ้งเวียน'],['t20','สารบรรณฝ่ายบริหารวิชาการ','ลงรับเข้าฝ่าย เสนอรองฯ'],['t02','รองฯ ดูแลวิชาการ กิจการนักเรียน อำนวยการ','ลงนามสั่งการ มอบงาน/สาระ/ครู'],['t01','รองฯ ดูแลบุคคล งบประมาณ ทั่วไป','ลงนามสั่งการ'],['t12','หัวหน้ากลุ่มสาระการเรียนรู้ภาษาไทย','รับงานที่ส่งตรงถึงสาระ'],['t15','ครู','เปิดอ่านและรับทราบ'],['t37','ผู้ดูแลระบบ','หลังบ้าน จัดการสิทธิ์ (และสารบรรณฝ่ายกิจการนักเรียน)']];
  const q=V.lq;
  return `<div class="login"><div style="text-align:center;margin:4px 0 18px"><img src="${LOGO}" alt="ตราโรงเรียนหนองบุญมากประสงค์วิทยา" style="width:120px;height:120px;object-fit:contain"><h1 style="font-size:clamp(22px,4vw,30px);margin-top:8px">${esc(SCHOOL)}</h1><p class="hint" style="margin:4px 0 0">วินัยดี มีวิชา จรรยางาม</p></div><div class="panel"><div class="ph"><h2>เข้าสู่ระบบ</h2><p>ต้นแบบนี้ให้เลือกผู้ใช้แทนการกรอกรหัสผ่าน ระบบจริงจะเข้าด้วยบัญชีโรงเรียนหรือ ThaiD</p></div><div class="pb">
  <div class="grp" style="margin-top:0">ทางลัดทดลองตามขั้นตอน</div><div class="quickin">${Q.map(([id,b,s],i)=>`<button class="qi" data-login="${id}"><b>${i+1}. ${b}</b><small>${esc(un(id)?.n||'')} · ${s}</small></button>`).join('')}</div>
  <div class="grp">บุคลากรทั้งหมด ${S.users.length} คน</div><input type="search" id="lq" placeholder="ค้นหาชื่อหรือตำแหน่ง" value="${esc(q)}" aria-label="ค้นหาผู้ใช้">
  ${DEPTS.map(d=>{const l=S.users.filter(u=>u.d===d.id&&(!q||(u.n+u.title).includes(q)));return l.length?`<div class="grp">${d.n}</div><div class="lg">${l.map(u=>`<button class="lu" data-login="${u.id}"${u.on?'':' disabled'}><span class="in"><span class="av">${esc(ini(u.n))}</span><span class="nw">${u.n.split(' ').map(w=>`<span style="white-space:nowrap">${esc(w)}</span>`).join(' ')}<small>${esc(u.r.filter(r=>r!=='staff'&&r!=='ghead').map(r=>roleLabel(u,r)).join(' · ')||u.title)}${u.on?'':' · ปิดบัญชี'}</small></span></span></button>`).join('')}</div>`:''}).join('')}</div></div></div>`;
}

/* ================= หน้าของฉัน ================= */
function pHome(){
  const u=ME(),tabs=sarTabs(u),e=eff(u),act=actingFor(u);
  const admin=['users','people','roles','dept','deleg','audit'].some(p=>e[p]);
  const h=new Date().getHours(),greet=h<12?'สวัสดีตอนเช้า':h<17?'สวัสดีตอนบ่าย':'สวัสดีตอนเย็น';
  const TL={inbox:['หนังสือรอรับทราบ','ack'],cen:['รอเกษียนเสนอ ผอ.','cen'],dir:['แฟ้มรอลงนาม','dir'],drcv:['รอลงรับเข้าฝ่าย','unit'],vice:['รอลงนามสั่งการ','vice'],srcv:['งานเข้ากลุ่มสาระการเรียนรู้','unit']};
  const td=tabs.filter(t=>TL[t[0]]).map(t=>`<button class="td${t[3]?'':' z'}" style="--sc:${STG[TL[t[0]][1]][1]}" data-st="${t[0]}"><b>${t[3]}</b><span>${TL[t[0]][0]}</span></button>`).join('');
  const sb=S.subs.find(s=>s.id===u.s),gs=S.groups.filter(g=>g.mem.includes(u.id));
  return `<section class="hello hasp">${u.photo?`<img class="hero-p${u.cut?'':' raw'}" src="${esc(u.photo)}" alt="">`:`<button class="hero-p hero-i" data-go="prof" title="เพิ่มรูปที่ข้อมูลส่วนตัว"><b>${esc(ini(u.n))}</b><small>เพิ่มรูป</small></button>`}${avHtml(u,'av hav')}<div><p>${greet}</p><h1>${esc(u.n)}</h1><p>${esc(u.rank?u.rank+' · ':'')}${esc(u.title)} · ${dn(u.d)}${sb?' · '+esc(sb.n):''}</p>
  <div style="margin-top:8px">${u.r.filter(r=>r!=='staff'&&r!=='ghead').map(r=>`<span class="chip">${esc(roleLabel(u,r))}</span>`).join('')}${act.map(f=>`<span class="chip">รักษาราชการแทน${esc(f.title)}</span>`).join('')}${gs.length?`<span class="chip">อยู่ใน ${gs.length} งาน</span>`:''}</div><button class="hbtn" data-go="prof">${I.user} แก้ไขข้อมูลส่วนตัว</button></div></section>
  ${td?`<div class="todo">${td}</div>`:''}
  ${calHome(u)}
  <div class="grp" style="margin-top:22px">ฝ่ายอำนวยการ</div>
  <div class="mods">
   <button class="mod main" data-go="sar">${sarCount(u)?`<span class="bdg">${sarCount(u)}</span>`:''}<span class="ico">${I.sar}</span><h3>งานสารบรรณ</h3><p>${tabs.filter(t=>t[0]!=='cfg').map(t=>t[1]).join(' · ')||'ไม่มีสิทธิ์ใช้งาน'}</p></button>
   ${e.reqno||e.numreg?`<button class="mod main" data-go="tur"><span class="ico">${I.hash}</span><h3>งานธุรการ</h3><p>ขอเลขหนังสือส่ง · เลขคำสั่ง · เลขบันทึกข้อความ</p>${S.nums.filter(n=>n.by===u.id&&n.st==='ok'&&!n.file).length?`<span class="chip g">ยังไม่แนบไฟล์ ${S.nums.filter(n=>n.by===u.id&&n.st==='ok'&&!n.file).length} เรื่อง</span>`:''}</button>`:''}
  </div>
  <div class="grp">ฝ่ายบริหารวิชาการ</div>
  <div class="mods">${mpTabs(u).length?`<button class="mod main" data-go="mp">${mpBadge(u)?`<span class="bdg">${mpBadge(u)}</span>`:''}<span class="ico">${I.book}</span><h3>แผนการเรียนรู้ สื่อ นวัตกรรม และวิจัย</h3><p>ส่งแผนการจัดการเรียนรู้ บันทึกหลังแผน สื่อ และวิจัยในชั้นเรียน ภาคเรียนละ 1 ครั้ง${mpOpen().length?` · เปิดรับ ${mpOpen().length} รอบ`:''}</p>${mpUnseen(u)?'<span class="chip ok">มีผลการตรวจใหม่</span>':''}</button>`:''}<button class="mod main" data-go="tt"><span class="ico">${I.tt}</span><h3>ตารางสอน</h3><p>${S.tt.pub?'ตารางสอนครู ตารางเรียนแต่ละชั้น และการใช้ห้อง ภาคเรียนที่ '+esc(S.tt.term):'ภาคเรียนที่ '+esc(S.tt.term)+' · ยังไม่ประกาศใช้'}</p></button></div>
  <div class="grp">ฝ่ายบริหารงานบุคคล</div>
  <div class="mods"><button class="mod main" data-go="ppl"><span class="ico">${I.grp}</span><h3>ทำเนียบบุคลากร</h3><p>ผู้บริหาร ครูแยกตามกลุ่มสาระการเรียนรู้ และบุคลากรสนับสนุน พร้อมเบอร์โทร LINE อีเมล และประวัติการศึกษา</p></button><button class="mod main" data-go="leave">${lvQueue(u).length+lvUnseen(u)?`<span class="bdg">${lvQueue(u).length+lvUnseen(u)}</span>`:''}<span class="ico">${I.lev}</span><h3>ระบบลา</h3><p>ยื่นใบลาป่วย ลากิจ ลาคลอด ติดตามผลการอนุญาต${lvQueue(u).length?` · มีใบลารอคุณ ${lvQueue(u).length} ฉบับ`:''}</p>${lvUnseen(u)?'<span class="chip ok">มีผลการลาใหม่</span>':''}</button></div>
  <div class="grp">ฝ่ายบริหารงานงบประมาณ</div>
  <div class="mods"><a class="mod main" href="https://www.schooleasyplus.com/login.php" target="_blank" rel="noopener" style="text-decoration:none;color:inherit"><span class="ico">${I.coin}</span><h3>งบประมาณ การเงิน และพัสดุ</h3><p>ระบบบริหารงานงบประมาณ การเงิน และพัสดุ (SchoolEasyPlus) เปิดในหน้าใหม่ แล้วเข้าสู่ระบบด้วยบัญชีของระบบนั้น</p></a></div>
  <div class="grp">ฝ่ายบริหารทั่วไป</div>
  <div class="mods"><button class="mod main" data-go="room">${(isRoomAp(u)?bPending().length:0)+bUnseen(u)?`<span class="bdg">${(isRoomAp(u)?bPending().length:0)+bUnseen(u)}</span>`:''}<span class="ico">${I.room}</span><h3>จองห้องประชุม</h3><p>วันนี้มีการใช้ห้อง ${bkOn(TODAY).length} รายการ${isRoomAp(u)&&bPending().length?` · รอคุณอนุมัติ ${bPending().length} รายการ`:''}</p>${bUnseen(u)?'<span class="chip ok">มีผลการจองใหม่</span>':''}</button></div>
  <div class="grp">งานของฉัน</div>
  <div class="mods"><button class="mod" data-go="prof"><span class="ico">${I.user}</span><h3>ข้อมูลส่วนตัว</h3><p>ชื่อ ตำแหน่ง ประวัติการศึกษา รูปภาพ</p>${u.photo?'':'<span class="chip g">ยังไม่มีรูป</span>'}</button>
   ${e.esig?`<button class="mod" data-act="sig"><span class="ico">${I.pen}</span><h3>ลายเซ็นของฉัน</h3>${u.sig?`<img class="sigp" src="${esc(u.sig)}" alt="ลายเซ็นของคุณ">`:'<p class="rt">ยังไม่ได้ตั้งลายเซ็น แตะเพื่อเซ็นหรืออัปโหลด</p>'}</button>`:''}
   ${admin?`<button class="mod" data-go="adm"><span class="ico">${I.adm}</span><h3>หลังบ้าน</h3><p>${[['people','ข้อมูลบุคลากร'],['users','ผู้ใช้'],['roles','สิทธิ์'],['dept','หน่วยงาน'],['deleg','รักษาราชการแทน'],['audit','บันทึก']].filter(x=>e[x[0]]).map(x=>x[1]).join(' · ')}</p></button>`:''}
  </div>
  <div class="grp">ระบบที่จะเพิ่มในระยะถัดไป</div>
  <div class="mods">${NEXT.map(([i,t,d,o])=>`<button class="mod" disabled><span class="ico">${I[i]}</span><h3>${t}</h3><p>${d}</p><span class="chip off">${o}</span></button>`).join('')}</div>`;
}

/* ================= หน้าเอกสาร ================= */
function canMove(s){return s.k==='r'&&!s.dept&&D()?.st==='cen'&&can('rcv')}
function stampHtml(s,i,ghost){
  const mvb=ghost||canMove(s),rzb=mvb&&s.k!=='r',mv=mvb?' mv':'',id=ghost?'id="ghost"':`data-si="${i}"`,wd=s.w?`;width:${s.w}cqw;min-width:0;max-width:none`:'',pos=`style="left:${s.x}%;top:${s.y}%${wd}"`,rz=rzb?'<span class="rsz" title="ลากเพื่อขยาย/ย่อความกว้าง" aria-label="ลากเพื่อขยายหรือย่อความกว้างของตรา"></span>':'';
  if(s.k==='r')return `<div class="stp rbox${mv}${ghost?' gst':''}" ${id} ${pos}><span class="nw org">${esc(s.org)}</span>เลขรับ ${esc(s.no)}<br>วันที่ ${esc(s.date)}<br>เวลา ${esc(s.time)} น.${un(s.by)?`<br>ผู้รับ <span class="nw">${esc(un(s.by).n)}</span>`:''}${rz}</div>`;
  return `<div class="stp kas${mv}${ghost?' gst':''}" ${id} style="left:${s.x}%;top:${s.y}%;max-width:${Math.max(28,Math.min(46,97-s.x))}cqw${wd}"><div class="kt">${nwDept(br(s.text))}</div>${s.sig?`<img src="${esc(s.sig)}" alt="ลายเซ็น" draggable="false">`:`<div class="nosig">${s.demo?'ตัวอย่าง · ไม่มีลายเซ็นจริง':'ยังไม่มีลายเซ็น'}</div>`}<div>(${esc(s.name)})</div><div>${esc(s.title)}</div><div>${esc(s.at)}</div>${rz}</div>`;
}
function paper(d,ctx,ghost){
  const att=(d.files?.att||[]).map(f=>f.name.replace(/\.[a-z0-9]+$/i,''));
  const body=d.img?`<img class="pimg" src="${esc(d.img)}" alt="หน้าแรกของ ${esc(d.files?.main?.name||'เอกสาร')}">`:`<div class="pg"><div class="hd"><span>ที่ ${esc(d.no)}</span><span style="text-align:right;max-width:45%">${esc(d.from)}</span></div>
  <p class="sig" style="margin-top:2cqw">${esc(d.date)}</p><p>เรื่อง&nbsp; ${esc(d.su)}</p><p>เรียน&nbsp; ผู้อำนวยการ${esc(SCHOOL)}</p>${att.length?`<p>สิ่งที่ส่งมาด้วย&nbsp; ${esc(att.join(' และ '))}</p>`:''}
  <p class="ind" style="margin-top:1.5cqw">ด้วย${esc(d.from)} ได้ดำเนินการเรื่อง${esc(d.su)} เพื่อให้การดำเนินงานเป็นไปด้วยความเรียบร้อยและบรรลุวัตถุประสงค์ จึงขอความร่วมมือสถานศึกษาดำเนินการตามรายละเอียดที่ส่งมาพร้อมนี้</p>
  <p class="ind">จึงเรียนมาเพื่อโปรดทราบและพิจารณาดำเนินการต่อไป</p>
  <p class="sig" style="margin-top:3cqw">ขอแสดงความนับถือ</p><p class="sig" style="margin-top:6cqw">(......................................)</p><p class="sig">${esc(d.from)}</p></div><span class="wm">หน้าจำลอง · ระบบจริงแสดงจากไฟล์หลัก</span>`;
  return `<div class="paper${ghost?' placing':''}" id="paper">${body}${d.stamps.map((s,i)=>!s.dept||s.dept===ctx?stampHtml(s,i):'').join('')}${ghost?stampHtml(ghost,-1,1):''}</div>`;
}
function ghostStamp(d){
  const u=ME(),a=V.act;if(!a)return null;
  const p=V.place||SLOT[a];
  if(a==='drcv'||a==='srcv'){const k=a==='drcv'?unitFor(d,'drcv'):headOfSub(u).id;return {k:'r',x:p.x,y:p.y,w:p.w,org:unitN(k),no:nextNo(k)+'/'+BE,date:thDate(),time:thTime(),by:u.id}}
  const kt=$('kt')?.value.trim()??defText(a);
  const text=a==='cen'?`เรียน ผู้อำนวยการ\n${kt}\nเห็นควรมอบ ${unitsStamp()}`:a==='dir'?`${kt}\nมอบ ${unitsStamp()}`:`${kt}\nมอบ ${recipLabel()}`;
  return {k:'k',x:p.x,y:p.y,w:p.w,text,sig:u.sig,name:u.n,title:a==='cen'?CEN_TITLE:($('ttl')?.value||titles(u)[0]),at:thDate(),by:u.id};
}
const defText=a=>({cen:'เพื่อโปรดทราบและพิจารณา',dir:'ทราบ ดำเนินการตามเสนอ',vice:'ทราบ ดำเนินการ',drcv:'เพื่อโปรดพิจารณาสั่งการ',srcv:'โปรดดำเนินการ'}[a]);
function nextNo(unit){let m=0;S.docs.forEach(d=>{const f=d.flow[unit];if(f&&d.ry===BE&&f.drno>m)m=f.drno});return m+1}
const nextRno=()=>Math.max((S.rstart||{})[BE]||0,...S.docs.filter(d=>d.ry===BE).map(d=>d.rno),...(S.mp?S.mp.subs:[]).filter(x=>x.memo&&x.memo.ry===BE).map(x=>x.memo.rno||0))+1;
function updGhost(){const g=$('ghost'),d=D();if(!g||!d)return;g.outerHTML=stampHtml(ghostStamp(d),-1,1)}
function filesHtml(d){
  const f=d.files||{};if(!f.main&&!(f.att||[]).length)return '';
  return `<div class="sec"><h4>ไฟล์</h4><div class="files">${f.main?`<div class="fl">${I.file}<span><b>${fLink(f.main)}</b><br><span class="hint">${kb(f.main.size||0)}${d.pages?' · '+d.pages+' หน้า':''}</span></span><span class="chip">ไฟล์หลัก (เสนอ)</span></div>`:''}${(f.att||[]).map(a=>`<div class="fl">${I.file}<span>${fLink(a)}<br><span class="hint">${kb(a.size||0)}</span></span><span class="chip off">ไฟล์ประกอบ</span></div>`).join('')}</div></div>`;
}

/* ================= โมดูลสารบรรณ ================= */
function pSar(){
  const tabs=sarTabs();
  if(!tabs.length)return `<div class="panel"><div class="empty">บัญชีนี้ยังไม่มีสิทธิ์ใช้งานสารบรรณ</div></div>`;
  if(!tabs.some(t=>t[0]===V.stab))V.stab=(tabs.find(t=>t[3])||tabs[0])[0];
  const T=tabs.find(t=>t[0]===V.stab);
  const nav=`<div class="mtitle"><span class="ico">${I.sar}</span><h1>งานสารบรรณ</h1></div><nav class="sub" role="tablist">${tabs.map(t=>`<button role="tab" data-stab="${t[0]}" aria-selected="${V.stab===t[0]}">${t[1]}${t[3]?`<span class="n">${t[3]}</span>`:''}</button>`).join('')}</nav>`;
  if(V.stab==='cfg')return nav+cfgView();
  if(V.stab==='imemo')return nav+imemoView();
  const yrTab=['cen','reg','dreg'].includes(V.stab),yrs=[...new Set([BE,...T[2].map(d=>d.ry)])].sort((a,b)=>b-a);if(!yrs.includes(V.sy))V.sy=BE;
  const YL=yrTab?T[2].filter(d=>d.ry===V.sy):T[2];let L=YL;if(V.flt)L=L.filter(d=>tabStage(d,V.stab)===V.flt);
  const q=(V.sq||'').trim();if(q)L=L.filter(d=>(rnoS(d)+' '+d.no+' '+d.su+' '+d.from+' '+(d.files?.main?.name||'')).toLowerCase().includes(q.toLowerCase()));
  const PS=20,np=Math.max(1,Math.ceil(L.length/PS));V.pg=Math.min(V.pg||1,np);const from=(V.pg-1)*PS,PL=L.slice(from,from+PS);
  const lg=yrTab?legend(YL):'';
  return nav+lg+`<div class="two"><section class="panel"><div class="ph"><h2>${T[1]}${V.flt?' · '+STG[V.flt][0]:''}</h2>${V.stab==='cen'?'<button class="btn gold sm" data-act="newdoc">+ ลงรับหนังสือใหม่</button>':''}</div>
  <div class="srch">${yrTab?`<label class="yrp"><span>ปีทะเบียน (พ.ศ.)</span><select id="sy">${yrs.map(y=>`<option value="${y}"${y===V.sy?' selected':''}>${y}${y===BE?' (ปีปัจจุบัน)':''}</option>`).join('')}</select></label>`:''}<input type="search" id="sq" placeholder="ค้นหา เรื่อง เลขรับ เลขที่หนังสือ หรือหน่วยงาน" value="${esc(V.sq||'')}" aria-label="ค้นหาหนังสือ"><span class="hint">${L.length?`แสดง ${from+1}–${from+PL.length} จาก ${L.length} เรื่อง`:''}</span></div>
  <ul class="list" role="listbox">${PL.length?PL.map(d=>itemHtml(d)).join(''):`<li class="empty">${q?'ไม่พบหนังสือที่ตรงกับ “'+esc(q)+'”':'ไม่มีหนังสือในแฟ้มนี้'}</li>`}</ul>
  ${np>1?`<nav class="pager" aria-label="เปลี่ยนหน้า"><button data-pg="${V.pg-1}"${V.pg<=1?' disabled':''}>‹ ก่อนหน้า</button>${Array.from({length:np},(_,i)=>i+1).filter(i=>i===1||i===np||Math.abs(i-V.pg)<=1).map((i,k,a)=>(k&&i-a[k-1]>1?'<span>…</span>':'')+`<button data-pg="${i}" aria-current="${i===V.pg?'page':'false'}">${i}</button>`).join('')}<button data-pg="${V.pg+1}"${V.pg>=np?' disabled':''}>ถัดไป ›</button></nav>`:''}</section>
  <section class="panel" id="detp"><div class="ph"><h2>${V.sel==='new'?'ลงรับหนังสือใหม่':V.sel?'แฟ้มหนังสือ':V.stab==='cen'?'ผู้รับผิดชอบของแต่ละหน่วยงาน':'รายละเอียดหนังสือ'}</h2></div><div class="pb">${V.sel==='new'?newForm():det()}</div></section></div>`;
}
function legend(L){
  const c=s=>L.filter(d=>tabStage(d,V.stab)===s).length;
  return `<div class="legend"><button class="lgb" data-flt="" style="--sc:#4b5563" aria-pressed="${!V.flt}"><span>แสดงทั้งหมด</span></button>${['cen','dir','unit','vice','ack','done'].map(s=>`<button class="lgb" style="--sc:${STG[s][1]};--sb:${STG[s][2]}" data-flt="${s}" aria-pressed="${V.flt===s}">${s==='done'?'':`<b>${c(s)}</b>`}<span>${STG[s][0]}</span></button>`).join('')}</div>`;
}
function itemHtml(d){
  const st=tabStage(d,V.stab),[,c,bg]=STG[st],idx=st==='void'?-1:ORD.indexOf(st);
  const unit=V.stab==='inbox'?flowOfUser(d,ME()):V.stab==='drcv'||V.stab==='vice'?unitFor(d,V.stab):V.stab==='srcv'?headOfSub(ME())?.id:null;
  const ls=V.stab==='cen'||V.stab==='reg'||V.stab==='dreg'?null:lastSender(d,V.stab==='vice'||V.stab==='inbox'||V.stab==='srcv'?unit:null);
  return `<li class="it" role="option" style="--sc:${c};--sb:${bg}" data-doc="${d.id}" aria-selected="${V.sel===d.id}" tabindex="0"><span class="no">เลขรับ ${rnoS(d)} · ${esc(d.no)}</span>${ugStamp(d.u)}<span class="su">${esc(d.su)}</span>
  <span class="fr">จาก ${esc(d.from)}${ls?` · <b>ส่งโดย ${esc(ls[0])}</b> (${esc(ls[1])})`:''}${(d.files?.att||[]).length?` · แนบ ${d.files.att.length+(d.files.main?1:0)} ไฟล์`:''}</span>
  <span class="sp">${esc(stageText(d,V.stab,st))}</span><span class="steps" aria-hidden="true">${ORD.slice(0,5).map((s,i)=>`<i class="${i<=idx-(st==='done'?0:0)&&idx>=0?'on':''}"></i>`).join('')}</span></li>`;
}
function cfgView(){
  return `<div class="two"><div class="panel"><div class="ph"><h2>รายชื่อหน่วยงานต้นเรื่อง (“จาก”)</h2><p>ใช้เป็นตัวเลือกตอนลงรับหนังสือ เพิ่ม แก้ชื่อ หรือลบได้</p></div><div class="pb">
  <div class="addg" style="margin-bottom:12px"><input type="text" id="nsend" placeholder="ชื่อหน่วยงานใหม่"><button class="btn sm" data-act="sadd">เพิ่ม</button></div>
  ${S.senders.map((s,i)=>`<div class="addg" style="margin-bottom:6px"><input type="text" value="${esc(s)}" data-sedit="${i}" aria-label="แก้ชื่อหน่วยงาน"><button class="btn danger sm" data-sdel="${i}">ลบ</button></div>`).join('')}</div></div>
  <div class="panel"><div class="ph"><h2>เลขทะเบียนรับ</h2><p>ล็อกไว้กันแก้พลาด กด “แก้ไข” ก่อนจึงจะแก้ได้ และต้องยืนยันอีกครั้งตอนบันทึก</p></div><div class="pb" style="display:grid;gap:10px"><p style="margin:0">รูปแบบ <b>เลขรับ/ปี พ.ศ.</b> เริ่มนับ 1 ใหม่ทุกปี</p><p style="margin:0">เลขรับถัดไปของสารบรรณกลาง: <b class="rt">${nextRno()}/${BE}</b></p>
  <label><span>เลขรับสุดท้ายที่ออกไปแล้วในปี ${BE} (ใช้เมื่อเริ่มใช้ระบบกลางปี)</span><input type="text" inputmode="numeric" id="rst" value="${(S.rstart||{})[BE]||0}"${V.rsEd?'':' disabled'}></label>
  <div style="display:flex;gap:8px;flex-wrap:wrap">${V.rsEd?'<button class="btn" data-act="rssave">บันทึก</button><button class="btn ghost" data-act="rsx">ยกเลิก</button>':'<button class="btn ghost" data-act="rsedit">แก้ไข</button>'}</div>
  <p class="hint">แต่ละฝ่ายและกลุ่มสาระการเรียนรู้มีเลขรับของตัวเองแยกต่างหาก ในรูปแบบเดียวกัน</p></div></div></div>`;
}
function directory(){
  const nm=a=>a.map(u=>esc(u.n)).join(', ')||'<span class="rt">ยังไม่กำหนด</span>';
  return `<p class="hint" style="margin-top:0">เมื่อ ผอ. มอบหน่วยงานใด หนังสือจะไปถึงคนเหล่านี้ตามลำดับ · <b>สารบรรณหลัก</b>รับแจ้งเตือนก่อน แต่คนสำรองเห็นแฟ้มเดียวกันและลงรับแทนได้ทันทีโดยไม่ต้องตั้งค่าใหม่</p><p style="margin:0 0 10px"><b>สารบรรณกลาง:</b> ${nmMain(cenOf(),'cen').replace(/<br>/g,' · ')}</p>
  <div class="scroll"><table class="stack"><thead><tr><th>ฝ่าย</th><th>สารบรรณฝ่าย (ลงรับ)</th><th>รองผู้อำนวยการ (สั่งการ)</th><th>ผู้ช่วยผู้อำนวยการ</th><th>งาน</th></tr></thead><tbody>
  ${WDEPTS.map(d=>`<tr><td><b>${d.n}</b></td><td>${secOf(d.id).length?nmMain(secOf(d.id),d.id):nm([])}</td><td>${nm(viceOf(d.id))}</td><td>${nm(asstOf(d.id))}</td><td>${S.groups.filter(g=>g.d===d.id).length} งาน</td></tr>`).join('')}</tbody></table></div>
  <div class="scroll" style="margin-top:14px"><table class="stack"><thead><tr><th>กลุ่มสาระการเรียนรู้ (ส่งตรงได้)</th><th>หัวหน้ากลุ่มสาระการเรียนรู้</th><th>สมาชิก</th></tr></thead><tbody>
  ${S.subs.map(s=>`<tr><td><b>${esc(s.n)}</b></td><td>${nm([un(s.head)].filter(Boolean))}</td><td>${s.mem.length} คน</td></tr>`).join('')}</tbody></table></div>
  <p class="hint">แจ้งเวียนครูและบุคลากรทุกคน (${ALLN()} คน) ผอ. เลือกได้ตอนลงนาม หนังสือจะส่งตรงถึงทุกคนโดยไม่ผ่านฝ่าย</p>`;
}
function newForm(){
  const nf=V.nf;
  return `<div style="display:grid;gap:12px;max-width:680px"><p class="hint" style="margin:0">เลขรับ <b class="rt">${nextRno()}/${BE}</b> · ${thDate()} ${thTime()} น. · ระบบออกให้อัตโนมัติและประทับตรารับบนหน้าเอกสาร</p>
   <label><span>เรื่อง</span><input type="text" id="nsu" placeholder="เช่น ขอเชิญร่วมประชุม..."></label>
   <div class="f2"><label><span>เลขที่หนังสือ</span><input type="text" id="nno" placeholder="ศธ 04xxx/ว ..."></label>
   <label><span>จาก</span><select id="nfr">${S.senders.map(s=>`<option>${esc(s)}</option>`).join('')}<option value="__new">+ เพิ่มหน่วยงานใหม่…</option></select></label></div>
   <label id="nfr2w" hidden><span>ชื่อหน่วยงานใหม่ (จะเพิ่มในรายการให้)</span><input type="text" id="nfr2"></label>
   <span class="hint">ชั้นความเร็ว</span><div class="pick" id="nu">${URG.map((x,i)=>`<button data-ug="${i}" aria-pressed="${i===3}">${x}</button>`).join('')}</div>
   <div class="drop"><b>ไฟล์หลัก (เสนอ)</b> <span class="hint">PDF หรือรูปภาพ ระบบจะแสดงหน้าแรกให้ลงนาม</span><input type="file" id="nmain" accept=".pdf,image/*"><div id="nprev" class="hint">${nf.main?esc(nf.main.name)+' · '+kb(nf.main.size)+(nf.img?' · แสดงหน้าแรกได้':''):''}</div></div>
   <div class="drop"><b>ไฟล์ประกอบ</b> <span class="hint">เลือกได้หลายไฟล์</span><input type="file" id="natt" multiple><div id="aprev" class="hint">${nf.att.map(f=>esc(f.name)).join(', ')}</div></div>
   <div><button class="btn" data-act="recv">ลงรับ แล้วไปเกษียนเสนอ ผอ.</button></div></div>`;
}
/* ส่วนพับได้ของตัวเลือกผู้รับ: เปิดค้างตามที่ผู้ใช้เปิดไว้ */
const PGO={};
const subN=n=>String(n).replace(/^กลุ่มสาระการเรียนรู้/,'');
function pg(id,title,btn,body,open){const o=id in PGO?PGO[id]:open;return `<details class="rpg" data-pg="${id}"${o?' open':''}><summary><span class="rpg-t">${title}</span><span class="rpg-n" data-pgn="${id}"></span>${btn||''}</summary><div class="rpg-b">${body}</div></details>`}
function pgCount(){document.querySelectorAll('details.rpg').forEach(d=>{const n=d.querySelectorAll('.pick button[aria-pressed=true]:not(.all),.ppl input:checked').length,c=d.querySelector('.rpg-n');if(c){c.textContent=n?'เลือก '+n:'';c.hidden=!n}});
  const sm=document.querySelector('[data-actsum]');if(sm){const n=(typeof picked==='function'&&$('pcnt'))?picked().length:0,u=V.pick&&V.pick.u?[...V.pick.u].length:0;sm.textContent=$('pcnt')?(V.pick.gr.has('ALL')?'ผู้รับ: ทุกคน':n?`ผู้รับ ${n} คน`:'ยังไม่ได้เลือกผู้รับ'):(u?`มอบ ${u} หน่วยงาน/คน`:'ยังไม่ได้เลือกผู้รับ')}}
document.addEventListener('toggle',e=>{const d=e.target;if(d.classList&&d.classList.contains('rpg'))PGO[d.dataset.pg]=d.open},true);
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('details.rpg>summary button'))e.preventDefault()},true);
function unitPicker(){
  const nm=a=>a.map(u=>short(u.n)).join(', ')||'ยังไม่กำหนด';
  const ps=[...V.pick.u].filter(x=>x.startsWith('p:'));
  const q=(V.upq||'').trim();
  return pg('u-dept','ฝ่าย','',`<div class="pick">${WDEPTS.map(x=>`<button data-un="${x.id}" aria-pressed="${V.pick.u.has(x.id)}">${x.n}<small>สารบรรณ: ${esc(nm(secOf(x.id)))} · รองฯ: ${esc(nm(viceOf(x.id)))}</small></button>`).join('')}</div>`,true)
  +pg('u-sub',`กลุ่มสาระการเรียนรู้ (${S.subs.length})`,'',`<p class="hint" style="margin:0 0 6px">ส่งตรงถึงหัวหน้ากลุ่มสาระ ไม่ผ่านฝ่าย</p><div class="pick sm">${S.subs.map(s=>`<button data-un="${s.id}" aria-pressed="${V.pick.u.has(s.id)}" title="${esc(s.n)} · หัวหน้า: ${esc(nm([un(s.head)].filter(Boolean)))}">${esc(subN(s.n))}<small>${esc(nm([un(s.head)].filter(Boolean)))}</small></button>`).join('')}</div>`,S.subs.some(s=>V.pick.u.has(s.id)))
  +pg('u-per','รายบุคคล','',`<p class="hint" style="margin:0 0 6px">ส่งตรงถึงครูที่เลือก ไม่ผ่านฝ่าย</p>${ps.length?`<div class="pick sm">${ps.map(x=>`<button data-un="${x}" aria-pressed="true" title="แตะเพื่อเอาออก">${esc(unitN(x))}<small>✕</small></button>`).join('')}</div>`:''}
  <input type="search" id="upq" value="${esc(V.upq||'')}" placeholder="พิมพ์ชื่อครูเพื่อมอบเป็นรายบุคคล" aria-label="ค้นหาครู" style="margin-top:6px">
  ${q?`<div class="pick sm" style="margin-top:6px">${active().filter(p=>p.n.includes(q)&&!V.pick.u.has('p:'+p.id)).slice(0,8).map(p=>`<button data-un="p:${p.id}" title="${esc(p.title)}">${esc(p.n)}<small>${esc(dsh(p.d)||'')}</small></button>`).join('')||'<span class="hint">ไม่พบชื่อ</span>'}</div>`:''}`,ps.length>0||!!q)
  +`<div class="pick big" style="margin-top:10px"><button data-un="all" aria-pressed="${V.pick.u.has('all')}">แจ้งเวียนครูและบุคลากรทุกคน (${ALLN()} คน)<small>ส่งตรงถึงทุกคนเพื่อรับทราบ ไม่ผ่านฝ่าย</small></button></div>`;
}
function xPick(local){const ids=new Set(local.map(p=>p.id)),sel=[...V.pick.to].filter(x=>!ids.has(x)),q=(V.xpq||'').trim();
  return pg('x-per','ครูต่างฝ่าย/ต่างกลุ่ม (ค้นหาทั้งโรงเรียน)','',`${sel.length?`<div class="pick sm">${sel.map(x=>`<button data-xp="${x}" aria-pressed="true" title="แตะเพื่อเอาออก">${esc(un(x)?.n||'')}<small>✕</small></button>`).join('')}</div>`:''}
  <input type="search" id="xpq" value="${esc(V.xpq||'')}" placeholder="พิมพ์ชื่อครูที่ไม่ได้อยู่ในรายชื่อด้านบน" aria-label="ค้นหาครูทั้งโรงเรียน" style="margin-top:6px">
  ${q?`<div class="pick sm" style="margin-top:6px">${active().filter(p=>p.n.includes(q)&&!ids.has(p.id)&&!V.pick.to.has(p.id)).slice(0,8).map(p=>`<button data-xp="${p.id}" title="${esc(p.title)}">${esc(p.n)}<small>${esc(dsh(p.d)||'')}</small></button>`).join('')||'<span class="hint">ไม่พบชื่อ หรือครูคนนี้อยู่ในรายชื่อด้านบนแล้ว</span>'}</div>`:''}`,sel.length>0||!!q)}
function recipPicker(mode,unit){
  if(mode==='srcv'){const sb=headOfSub(ME()),ms=sb.mem.map(un).filter(p=>p&&p.on);return `<div class="pick" style="margin-bottom:8px"><button class="all" data-act="rall">ทั้ง${esc(sb.n)} (${sb.mem.length} คน)</button><button data-act="rclr">ล้างการเลือก</button></div><div class="ppl" id="ppl">${ms.map(pp).join('')}</div><p class="cnt" id="pcnt"></p>${xPick(ms)}`}
  const gs=S.groups.filter(g=>g.d===unit),all=V.pick.gr.has('ALL'),mem=deptMembers(unit);
  const hasG=gs.some(g=>V.pick.gr.has(g.id)),hasS=S.subs.some(s=>V.pick.gr.has(s.id)),hasP=mem.some(p=>V.pick.to.has(p.id));
  return `<div class="pick big"><button data-grp="ALL" aria-pressed="${all}">ครูและบุคลากรทุกคนในโรงเรียน (${ALLN()} คน)<small>ใช้เมื่อต้องการให้ทุกคนรับทราบ ตราลงนามจะเขียนสั้น ๆ ไม่ไล่ชื่อ</small></button></div>
  <div id="rpx"${all?' hidden':''}>
  ${pg('r-grp',`งานใน${dn(unit)} (${gs.length})`,'<button data-act="gall">เลือกทุกงาน</button>',`<div class="pick sm">${gs.map(g=>`<button data-grp="${g.id}" aria-pressed="${V.pick.gr.has(g.id)}" title="${g.mem.length} คน · หัวหน้า ${esc(short(un(g.head)?.n||'-'))}">${esc(g.n)}<small>${g.mem.length}</small></button>`).join('')}</div>`,true)}
  ${pg('r-sub',`กลุ่มสาระการเรียนรู้ (${S.subs.length})`,'<button data-act="sall">เลือกทุกกลุ่ม</button>',`<div class="pick sm">${S.subs.map(s=>`<button data-grp="${s.id}" aria-pressed="${V.pick.gr.has(s.id)}" title="${esc(s.n)} · ${s.mem.length} คน">${esc(subN(s.n))}<small>${s.mem.length}</small></button>`).join('')}</div>`,hasS)}
  ${pg('r-per',`รายบุคคลใน${dn(unit)} (${mem.length})`,'<button data-act="rall">เลือกทั้งฝ่าย</button>',`<div class="ppl" id="ppl">${mem.map(pp).join('')}</div>`,hasP)}
  ${xPick(mem)}<div class="pick" style="margin-top:8px"><button data-act="rclr">ล้างการเลือกทั้งหมด</button></div></div>
  <p class="cnt" id="pcnt"></p>`;
}
const pp=p=>`<label class="pp"><input type="checkbox" value="${p.id}"${V.pick.to.has(p.id)?' checked':''}><span>${esc(p.n)}<small>${esc(p.title)}</small></span></label>`;
function signBlock(label,act){
  const u=ME();
  if(!can('esig'))return `<p class="rt">บัญชีนี้ไม่มีสิทธิ์ใช้ลายเซ็นอิเล็กทรอนิกส์</p>`;
  const ts=act==='cen'?[CEN_TITLE]:titles(u);
  return `<h4 style="margin-top:14px">ลงนาม</h4>
  <label><span>ลงนามในตำแหน่ง</span><select id="ttl">${ts.map(t=>`<option${t.startsWith('รักษา')&&act==='dir'?' selected':''}>${esc(t)}</option>`).join('')}</select></label>
  <div class="sigbox" style="margin-top:10px">${u.sig?`<img src="${esc(u.sig)}" alt="ลายเซ็นของคุณ"><span class="hint">ลายเซ็นของคุณ</span>`:'<span class="rt">ยังไม่ได้ตั้งลายเซ็น</span>'}<button class="btn ghost sm" data-act="sig">${u.sig?'เปลี่ยนลายเซ็น':'ตั้งลายเซ็น'}</button></div>
  <div class="place">แตะหรือลากกรอบประสีแดงบนหน้าเอกสาร เพื่อเลือกตำแหน่งที่จะลงนามไม่ให้บังข้อความ</div>
  <div class="actbar"><span data-actsum></span><button class="btn gold" data-act="${act}">${label}</button></div>`;
}
function ackBlock(d,ids,title){
  if(!can('track')||!ids.length)return '';
  const a=ids.filter(p=>d.ack[p]).length,miss=ids.filter(p=>!d.ack[p]);
  return `<div class="sec"><h4>${title||'การรับทราบ'} <span class="chip ${a===ids.length?'ok':'g'}">${a}/${ids.length} คน</span></h4>
  ${miss.length?`<p style="margin:0 0 6px">ยังไม่รับทราบ ${miss.length} คน: ${miss.slice(0,12).map(p=>`<span class="chip off">${esc(short(un(p)?.n||''))}</span>`).join('')}${miss.length>12?` และอีก ${miss.length-12} คน`:''}</p>`:'<p class="okt" style="margin:0">ทุกคนรับทราบแล้ว</p>'}
  <details><summary>ดูรายชื่อทั้งหมด</summary><div class="scroll"><table class="stack"><thead><tr><th>ชื่อ</th><th>สถานะ</th></tr></thead><tbody>${ids.map(id=>{const p=un(id);return p?`<tr><td>${esc(p.n)}</td><td>${d.ack[id]?`<span class="okt">รับทราบ ${esc(d.ack[id])}</span>`:'<span class="wt">ยังไม่เปิดอ่าน</span>'}</td></tr>`:''}).join('')}</tbody></table></div></details></div>`;
}
function trackTable(d){
  if(!can('track')||!d.tg.length)return '';
  return `<div class="sec"><h4>ติดตามตามหน่วยงาน</h4><div class="scroll"><table class="stack"><thead><tr><th>หน่วยงาน</th><th>สถานะ</th><th>รับทราบ</th></tr></thead><tbody>${d.tg.map(t=>{const f=d.flow[t],s=flowStage(f,d),[n,c]=STG[s];const to=f.to||[];return `<tr><td>${esc(unitN(t))}</td><td><span class="sp" style="--sc:${c};--sb:${STG[s][2]}">${n}</span></td><td>${to.length?to.filter(p=>d.ack[p]).length+'/'+to.length+' คน':'—'}</td></tr>`}).join('')}</tbody></table></div></div>`;
}
function det(){
  const d=D(),u=ME();
  if(!d)return V.stab==='cen'?directory():`<div class="empty">เลือกหนังสือจากรายการเพื่อเปิดแฟ้ม</div>`;
  const t=V.stab,e=eff(u);let a=null,side='';
  const unit=t==='drcv'||t==='vice'?unitFor(d,t):null;
  if(t==='cen'&&d.st==='cen'&&e.rcv)a='cen';
  else if(t==='dir'&&d.st==='dir'&&e.sign)a='dir';
  else if(t==='drcv'&&d.flow[unit]?.st==='drcv')a='drcv';
  else if(t==='vice'&&d.flow[unit]?.st==='vice')a='vice';
  else if(t==='srcv'&&d.flow[headOfSub(u)?.id]?.st==='srcv')a='srcv';
  V.act=a;
  const quick=qs=>`<div class="quick">${qs.map(q=>`<button data-q="${q}">${q}</button>`).join('')}</div>`;
  const kt=`<textarea id="kt" aria-label="ข้อความ">${esc(defText(a)||'')}</textarea>`;
  const mine=t==='drcv'?u.sd:t==='vice'?u.vd:[],ks=mine.filter(k=>d.flow[k]);
  const sw=ks.length>1?`<div class="copy">ทำในนามของ: ${ks.map(k=>`<button data-ud="${k}" aria-pressed="${k===unit}">${esc(dn(k))}</button>`).join('')}</div>`:'';
  if(a==='cen')side=`<div class="sec"><h4>เกษียนเสนอผู้อำนวยการ</h4>${quick(['เพื่อโปรดทราบ','เพื่อโปรดพิจารณา','เพื่อโปรดพิจารณาอนุญาต','เพื่อโปรดลงนาม'])}${kt}
   <h4 style="margin-top:14px">เห็นควรมอบ</h4><p class="hint" style="margin:0 0 4px">ใต้ชื่อแต่ละหน่วยงานคือคนที่จะได้รับหนังสือต่อ</p>${unitPicker()}${signBlock('ลงนามและเสนอผู้อำนวยการ','cen')}</div>`;
  if(a==='dir')side=`<div class="sec"><h4>คำสั่งการ</h4>${quick(['ทราบ','อนุญาต','ทราบ ดำเนินการตามเสนอ','ดำเนินการและรายงานผล','แจ้งครูและบุคลากรทุกคนทราบ'])}${kt}
   <h4 style="margin-top:14px">มอบหมาย</h4><p class="hint" style="margin:0 0 4px">สารบรรณกลางเสนอ: <b>${esc(d.sugg.map(unitN).join(', ')||'—')}</b></p>${unitPicker()}${signBlock('ลงนามมอบหมาย','dir')}</div>`;
  if(a==='drcv')side=`<div class="sec">${sw}<h4>ลงรับเข้า${dn(unit)}</h4><p class="hint" style="margin-top:0">สารบรรณ${dn(unit)}: ${secOf(unit).map(x=>esc(short(x.n))+(x.id===S.main[unit]?' (หลัก)':' (สำรอง)')).join(', ')} · ใครว่างก็ลงรับได้<br>ระบบออกเลขรับ <b>${nextNo(unit)}/${BE}</b> และประทับตรารับของฝ่าย แล้วเสนอ <b>${esc(viceOf(unit).map(v=>v.n).join(', ')||'รองผู้อำนวยการ')}</b></p>
   <h4>ข้อความเสนอรองฯ</h4>${quick(['เพื่อโปรดพิจารณาสั่งการ','เห็นควรมอบงานที่เกี่ยวข้อง','เห็นควรแจ้งครูทุกคนทราบ'])}${kt}
   <h4 style="margin-top:14px">เสนอผู้รับ (รองฯ ปรับได้)</h4>${recipPicker('d',unit)}<div class="place">ลากกรอบประสีแดงบนหน้าเอกสาร เพื่อเลือกตำแหน่งตรารับของฝ่าย</div><div class="actbar"><span data-actsum></span><button class="btn" data-act="drcv">ลงรับและเสนอรองฯ</button></div></div>`;
  if(a==='vice'){const f=d.flow[unit];side=`<div class="sec">${sw}<h4>สารบรรณฝ่ายเสนอ</h4><div class="order">${esc(f.pnote||'—')}<small>ผู้รับที่เสนอ: ${esc([...(f.pgr||[]).map(unitN),...(f.pto||[]).map(p=>'ครู'+short(un(p).n))].join(', ')||'—')}</small><small>โดย ${esc(f.rcvBy||'-')} · สารบรรณ${dn(unit)}</small></div></div>
   <div class="sec"><h4>คำสั่งการ</h4>${quick(['ทราบ ดำเนินการ','ดำเนินการและรายงานผล','แจ้งทราบ','ประสานงานกับผู้เกี่ยวข้อง'])}${kt}<h4 style="margin-top:14px">มอบให้</h4>${recipPicker('d',unit)}${signBlock('ลงนามสั่งการและส่งต่อ','vice')}</div>`}
  if(a==='srcv')side=`<div class="sec"><h4>ลงรับเข้า${esc(headOfSub(u).n)}</h4><p class="hint" style="margin-top:0">ผอ. มอบตรงถึงกลุ่มสาระการเรียนรู้ เลือกครูที่รับผิดชอบได้เลย</p>${quick(['โปรดดำเนินการ','แจ้งครูในกลุ่มสาระการเรียนรู้ทราบ'])}${kt}<h4 style="margin-top:14px">มอบครู</h4>${recipPicker('srcv')}<div class="place">ลากกรอบประสีแดงเพื่อเลือกตำแหน่งตรารับของกลุ่มสาระการเรียนรู้</div><button class="btn" data-act="srcv">ลงรับและมอบครู</button></div>`;
  if(!a){
    if(t==='inbox'){const k=flowOfUser(d,u),f=d.flow[k];side=`<div class="sec"><h4>คำสั่งถึงคุณ</h4><div class="order">${esc(f.ord||'')}<small>โดย ${esc(f.by||'')}${f.byT?' · '+esc(f.byT.replace(SCHOOL,'')):''} · ส่งถึงผ่าน ${esc(unitN(k))}</small></div></div>`+(d.ack[u.id]?`<div class="sec"><div class="okt">✓ คุณรับทราบแล้วเมื่อ ${esc(d.ack[u.id])}</div></div>`:`<div class="sec"><button class="btn" data-act="ack">รับทราบ</button></div>`)}
    else if(t==='drcv'||t==='vice'||t==='srcv'){const k=t==='srcv'?headOfSub(u).id:unit,f=d.flow[k];side=sw+(f.st==='done'?`<div class="sec"><h4>มอบแล้ว</h4><div class="order">${esc(f.ord)}<small>${esc((f.gr||[]).map(unitN).join(', '))} · ${f.to.length} คน · โดย ${esc(f.by)}</small></div></div>${ackBlock(d,f.to)}`:`<div class="sec"><div class="order">${STG[flowStage(f,d)][0]}</div></div>`)}
    else{const st=docStage(d);side=`<div class="sec"><span class="sp" style="--sc:${STG[st][1]};--sb:${STG[st][2]}">${esc(stageText(d,t,st))}</span></div>`+trackTable(d)+(d.tg.includes('all')?ackBlock(d,d.flow.all.to,'การรับทราบ (แจ้งเวียน)'):'')+((t==='reg'||t==='cen')&&e.void&&d.st!=='void'?`<div class="sec"><button class="btn danger" data-act="void">ยกเลิกหนังสือฉบับนี้</button></div>`:'')}
  }
  const ctx=ctxOf(d),copies=(t==='reg'||t==='cen')&&d.tg.filter(x=>x!=='all').length?`<div class="copy">ดูสำเนาของ: <button data-cd="" aria-pressed="${!ctx}">ฉบับกลาง</button>${d.tg.filter(x=>x!=='all').map(x=>`<button data-cd="${x}" aria-pressed="${ctx===x}">${esc(dsh(x)||unitN(x))}</button>`).join('')}</div>`:'';
  const ch=chain(d,ctx||unit);
  return `<div class="dh">${V.stab==='inbox'&&d.ack[ME().id]?'<span class="mstp big" style="--sc:#15803d;float:right;margin:2px 6px 6px 12px">ทราบแล้ว</span>':''}${ugStamp(d.u)}${d.st==='void'?'<span class="chip off">ยกเลิกแล้ว</span>':''}<h3>${esc(d.su)}</h3><div class="meta">เลขรับ ${rnoS(d)} · ${esc(d.no)} · จาก ${esc(d.from)}</div>
  ${ch.length?`<div class="chain"><i>ส่งต่อมาโดย</i>${ch.map(c=>`<span><b>${esc(short(c[0]))}</b> ${esc(c[1])} · ${esc(c[2])}</span>`).join('<i>→</i>')}</div>`:''}</div>
  <div class="dv"><div class="pp-wrap">${copies}${paper(d,ctx,a?ghostStamp(d):null)}<p class="ptip">ตรารับลากย้ายได้จนกว่าสารบรรณกลางจะลงนามเกษียน หลังลงนามแล้วตราทุกอันจะล็อก ส่วนตำแหน่งที่จะลงนามของคุณ (กรอบประแดง) ลากได้ก่อนกดลงนาม</p></div><div>${side}${filesHtml(d)}<div class="sec"><h4>เส้นทางเอกสาร</h4><ol class="tl">${d.log.map(([tm,x])=>`<li><time>${esc(tm)}</time>${esc(x)}</li>`).join('')}</ol></div></div></div>`;
}
function rpCount(){pgCount();const c=$('pcnt');if(!c)return;const n=picked().length;c.textContent=n?`ผู้รับทั้งหมด ${n} คน`:'ยังไม่ได้เลือกผู้รับ';const x=$('rpx');if(x)x.hidden=V.pick.gr.has('ALL');updGhost()}

/* ================= โมดูลงานธุรการ: ขอเลข ================= */
const NTYPE={out:['หนังสือส่ง','เลขหนังสือส่งออกภายนอก',n=>'ที่ '+S.ncfg.prefix+'/'+n.no],ord:['คำสั่ง','เลขคำสั่งโรงเรียน',n=>'คำสั่งที่ '+n.no+'/'+n.ry],memo:['บันทึกข้อความ','เลขบันทึกข้อความภายใน',n=>'ที่ '+n.no+'/'+n.ry]};
const numS=n=>NTYPE[n.type][2](n);
const nextNum=t=>Math.max(S.ncfg.start[t]||0,...S.nums.filter(n=>n.type===t&&n.ry===BE).map(n=>n.no))+1;
const NCOL={out:['#1d4ed8','#dbeafe'],ord:['#7e22ce','#f3e8ff'],memo:['#0f766e','#ccfbf1']};
function pTur(){
  const e=eff(ME()),tabs=[];
  if(e.reqno)tabs.push(['req','ขอเลข'],['mine','เลขที่ฉันขอ']);
  if(e.numreg)tabs.push(['nreg','ทะเบียนเลข'],['ncfg','ตั้งค่าเลข']);
  if(!tabs.length){V.page='home';return pHome()}
  if(!tabs.some(t=>t[0]===V.ttab))V.ttab=tabs[0][0];
  const nav=`<div class="mtitle"><span class="ico">${I.hash}</span><h1>งานธุรการ</h1></div><nav class="sub" role="tablist">${tabs.map(t=>`<button role="tab" data-ttab="${t[0]}" aria-selected="${V.ttab===t[0]}">${t[1]}</button>`).join('')}</nav>`;
  return nav+{req:tReq,mine:()=>tList(true),nreg:()=>tList(false),ncfg:tCfg}[V.ttab]();
}
function tReq(){
  const t=V.nt||'memo',last=V.lastNum&&S.nums.find(n=>n.id===V.lastNum);
  return `<div class="two"><div class="panel"><div class="ph"><h2>ขอเลข</h2><p>เลือกประเภท กรอกเรื่อง แล้วกดขอเลข ระบบออกเลขถัดไปให้ทันที</p></div><div class="pb" style="display:grid;gap:12px">
  <div class="ntypes">${Object.entries(NTYPE).map(([k,[n,d,f]])=>`<button class="ntb" data-nt="${k}" aria-pressed="${t===k}" style="--sc:${NCOL[k][0]};--sb:${NCOL[k][1]}"><b>${n}</b><span>${d}</span><code>${esc(f({no:nextNum(k),ry:BE}))}</code></button>`).join('')}</div>
  <label><span>เรื่อง</span><input type="text" id="nsub" placeholder="เช่น ขออนุญาตพานักเรียนไปศึกษาดูงาน"></label>
  <label><span>${t==='ord'?'ผู้ที่เกี่ยวข้อง':'เรียน / ถึง'}</span><select id="ntos"><option value="">— เลือก —</option>${toList(t).map(x=>`<option${V.nto===x?' selected':''}>${esc(x)}</option>`).join('')}<option value="__o"${V.nto==='__o'?' selected':''}>อื่น ๆ (กรอกเอง)</option></select></label>
  <label${V.nto==='__o'?'':' hidden'} id="ntow"><span>ระบุ${t==='ord'?'ผู้ที่เกี่ยวข้อง':'เรียน / ถึง'}</span><input type="text" id="nto" placeholder="${t==='out'?'เช่น ผู้อำนวยการโรงพยาบาลส่งเสริมสุขภาพตำบล':t==='memo'?'เช่น หัวหน้างานทะเบียน':'เช่น คณะกรรมการดำเนินงาน'}"></label>
  <label><span>ลงวันที่</span><input type="date" id="ndt" value="${TODAY}"></label>
  <div><button class="btn" data-act="reqno">ขอเลข${NTYPE[t][0]}</button></div></div></div>
  <div class="panel"><div class="ph"><h2>${last?'ได้เลขแล้ว':'เลขถัดไป'}</h2></div><div class="pb">${last?`<div class="bignum" style="--sc:${NCOL[last.type][0]};--sb:${NCOL[last.type][1]}"><span>${NTYPE[last.type][0]}</span><b id="bn">${esc(numS(last))}</b><small>เลขของคุณ</small></div><dl class="pv"><dt>เรื่อง</dt><dd>${esc(last.su)}</dd><dt>${last.type==='ord'?'ผู้ที่เกี่ยวข้อง':'เรียน / ถึง'}</dt><dd>${esc(last.to)}</dd><dt>ลงวันที่</dt><dd>${esc(last.date)}</dd></dl>
  <div class="pick" style="margin-top:12px"><button data-act="copyno">คัดลอกเลข</button><button data-ttab="mine">แนบไฟล์ภายหลังที่ “เลขที่ฉันขอ”</button></div>`:`<div class="bignum" style="--sc:${NCOL[t][0]};--sb:${NCOL[t][1]}"><span>${NTYPE[t][0]}</span><b>${esc(NTYPE[t][2]({no:nextNum(t),ry:BE}))}</b><small>เลขนี้จะเป็นของคนที่กดขอก่อน</small></div><dl class="pv"><dt>เรื่อง</dt><dd id="pv-su">—</dd><dt>${t==='ord'?'ผู้ที่เกี่ยวข้อง':'เรียน / ถึง'}</dt><dd id="pv-to">—</dd><dt>ลงวันที่</dt><dd id="pv-dt">${esc(fullD(TODAY))}</dd></dl><p class="hint" style="margin:6px 0 0">ตรวจเรื่อง ผู้รับ และวันที่ให้ถูกก่อนกดขอเลข</p>`}
  <p class="hint" style="margin-top:12px">เลขออกตามลำดับ ไม่ซ้ำ และบันทึกในทะเบียนทันที ถ้าใช้ไม่ได้ให้กดยกเลิกในรายการ เลขที่ยกเลิกจะไม่ถูกนำกลับมาใช้ เพื่อให้ทะเบียนตรวจสอบได้</p></div></div></div>`;
}
function tList(mine){
  const u=ME();let L=S.nums.filter(n=>!mine||n.by===u.id);const yrs=[...new Set([BE,...L.map(n=>n.ry)])].sort((a,b)=>b-a);if(!yrs.includes(V.ny))V.ny=BE;L=L.filter(n=>n.ry===V.ny);
  if(V.nflt)L=L.filter(n=>n.type===V.nflt);
  const q=(V.nq||'').trim().toLowerCase();if(q)L=L.filter(n=>(numS(n)+' '+n.su+' '+n.to+' '+(un(n.by)?.n||'')).toLowerCase().includes(q));
  L=L.slice().sort((a,b)=>b.ry-a.ry||(a.type<b.type?-1:a.type>b.type?1:0)||b.no-a.no);
  const PS=10,np=Math.max(1,Math.ceil(L.length/PS));V.npg=Math.min(V.npg||1,np);const fr=(V.npg-1)*PS,PL=L.slice(fr,fr+PS);
  return `<div class="legend">${[['','ทั้งหมด'],...Object.entries(NTYPE).map(([k,v])=>[k,v[0]])].map(([k,n])=>`<button class="lgb" style="--sc:${k?NCOL[k][0]:'#4b5563'};--sb:${k?NCOL[k][1]:'#f3f4f6'}" data-nflt="${k}" aria-pressed="${(V.nflt||'')===k}"><span>${n}</span></button>`).join('')}</div>
  <div class="panel"><div class="ph"><h2>${mine?'เลขที่ฉันขอ ปี '+V.ny:'ทะเบียนเลข ปี '+V.ny}</h2></div>
  <div class="srch"><label class="yrp"><span>ปีทะเบียน (พ.ศ.)</span><select id="ny">${yrs.map(y=>`<option value="${y}"${y===V.ny?' selected':''}>${y}${y===BE?' (ปีปัจจุบัน)':''}</option>`).join('')}</select></label><input type="search" id="nq" placeholder="ค้นหา เลข เรื่อง ผู้รับ${mine?'':' หรือผู้ขอ'}" value="${esc(V.nq||'')}" aria-label="ค้นหาเลข"><span class="hint">${L.length?`แสดง ${fr+1}–${fr+PL.length} จาก ${L.length} รายการ`:''}</span></div>
  <div class="pb"><div class="scroll"><table class="stack nt"><thead><tr><th>เลข</th><th>เรื่อง</th><th>เรียน/ถึง</th>${mine?'':'<th>ผู้ขอ</th>'}<th>ลงวันที่</th><th>ไฟล์</th><th></th></tr></thead><tbody>
  ${PL.map(n=>`<tr class="${n.st==='void'?'vd':''}"><td><span class="sp" style="--sc:${NCOL[n.type][0]};--sb:${NCOL[n.type][1]}">${NTYPE[n.type][0]}</span><br><b>${esc(numS(n))}</b></td><td>${esc(n.su)}${n.st==='void'?`<br><span class="chip off">ยกเลิกแล้ว${n.why?' · '+esc(n.why):''}</span>`:''}</td><td>${esc(n.to)}</td>${mine?'':`<td>${esc(un(n.by)?.n||'')}</td>`}<td>${esc(n.date)}</td>
  <td>${n.file?fLink(n.file,'ok'):n.st==='ok'&&(n.by===u.id||can('numreg'))?`<label class="btn ghost sm nb" style="cursor:pointer">แนบไฟล์<input type="file" data-nfile="${n.id}" hidden></label>`:'—'}</td>
  <td><span class="nacts">${n.st==='ok'&&can('numreg')?`<button class="btn sm nb ed" data-nedit="${n.id}">แก้ไข</button>`:''}${n.st==='ok'&&(n.by===u.id||can('numreg'))?`<button class="btn sm nb danger" data-nvoid="${n.id}">ยกเลิกเลข</button>`:''}</span></td></tr>`).join('')||`<tr><td colspan="7" class="empty">${q?'ไม่พบรายการ':'ยังไม่มีเลขที่ขอ'}</td></tr>`}</tbody></table></div></div>
  ${np>1?`<nav class="pager"><button data-npg="${V.npg-1}"${V.npg<=1?' disabled':''}>‹ ก่อนหน้า</button>${Array.from({length:np},(_,i)=>i+1).filter(i=>i===1||i===np||Math.abs(i-V.npg)<=1).map((i,k,a)=>(k&&i-a[k-1]>1?'<span>…</span>':'')+`<button data-npg="${i}" aria-current="${i===V.npg?'page':'false'}">${i}</button>`).join('')}<button data-npg="${V.npg+1}"${V.npg>=np?' disabled':''}>ถัดไป ›</button></nav>`:''}</div>`;
}
function tCfg(){
  const ed=V.ncEd,dis=ed?'':' disabled';
  return `<div class="two"><div class="panel"><div class="ph"><h2>รูปแบบเลขและเลขเริ่มต้นปี ${BE}</h2><p>ล็อกไว้กันแก้พลาด กด “แก้ไข” ก่อนจึงจะแก้ได้ และต้องยืนยันอีกครั้งตอนบันทึก</p></div><div class="pb" style="display:grid;gap:12px">
  <label><span>รหัสหนังสือส่งของโรงเรียน (ใช้กับหนังสือส่งออก)</span><input type="text" id="cpre" value="${esc(S.ncfg.prefix)}" placeholder="เช่น ศธ 04xxx.xx"${dis}></label>
  ${Object.entries(NTYPE).map(([k,v])=>`<label><span>${v[0]}: เลขสุดท้ายที่ออกไปแล้วในปี ${BE} (ระบบจะออกต่อเป็น ${nextNum(k)})</span><input type="text" inputmode="numeric" id="cst-${k}" value="${S.ncfg.start[k]||0}"${dis}></label>`).join('')}
  <p class="hint" style="margin:0">ตัวอย่างเลขถัดไป: ${esc(NTYPE.out[2]({no:nextNum('out'),ry:BE}))} · ${esc(NTYPE.ord[2]({no:nextNum('ord'),ry:BE}))} · ${esc(NTYPE.memo[2]({no:nextNum('memo'),ry:BE}))} · ขึ้นปีใหม่เริ่มนับ 1</p>
  <div style="display:flex;gap:8px;flex-wrap:wrap">${ed?'<button class="btn" data-act="ncsave">บันทึก</button><button class="btn ghost" data-act="ncx">ยกเลิก</button>':'<button class="btn ghost" data-act="ncedit">แก้ไข</button>'}</div></div></div>
  <div class="panel"><div class="ph"><h2>ตัวเลือก “เรียน / ถึง” และ “ผู้ที่เกี่ยวข้อง”</h2><p>ครูจะเลือกจากรายการนี้ตอนขอเลข ถ้าไม่มีในรายการ ครูเลือก “อื่น ๆ” แล้วกรอกเองได้</p></div><div class="pb" style="display:grid;gap:16px">
  ${Object.entries(NTYPE).map(([k,v])=>`<div><div class="grp" style="margin:0 0 8px">${v[0]} · ${k==='ord'?'ผู้ที่เกี่ยวข้อง':'เรียน / ถึง'}</div>
  ${toList(k).map((x,i)=>`<div class="addg" style="margin-bottom:6px"><input type="text" value="${esc(x)}" data-toedit="${k}:${i}" aria-label="แก้ตัวเลือก"><button class="btn sm danger" data-todel="${k}:${i}">ลบ</button></div>`).join('')}
  <div class="addg"><input type="text" id="toadd-${k}" placeholder="เพิ่มชื่อหน่วยงานหรือบุคคล"><button class="btn sm" data-toadd="${k}">เพิ่ม</button></div></div>`).join('')}</div></div></div>`;
}
function numSheet(n){
  openSheet(`<div class="ph"><h2 id="sht">แก้ไขข้อมูลเลข ${esc(numS(n))}</h2><p>เลขไม่เปลี่ยน แก้ได้เฉพาะรายละเอียด การแก้ไขจะบันทึกไว้ในประวัติ</p></div><div class="pb" style="display:grid;gap:12px">
  <label><span>เรื่อง</span><input type="text" id="ne-su" value="${esc(n.su)}"></label>
  <label><span>${n.type==='ord'?'ผู้ที่เกี่ยวข้อง':'เรียน / ถึง'}</span><input type="text" id="ne-to" value="${esc(n.to)}" list="ne-l"><datalist id="ne-l">${toList(n.type).map(x=>`<option value="${esc(x)}">`).join('')}</datalist></label>
  <label><span>ลงวันที่</span><input type="date" id="ne-dt" value="${n.dv||''}"></label>${n.dv?'':`<p class="hint" style="margin:-6px 0 0">วันที่เดิม: ${esc(n.date)} (ไม่ต้องเลือกถ้าไม่เปลี่ยน)</p>`}</div>
  <div class="act"><button class="btn ghost" data-act="close">ยกเลิก</button><button class="btn" data-nesave="${n.id}">บันทึกการแก้ไข</button></div>`)}

/* ================= ระบบลา (ฝ่ายบริหารงานบุคคล) ================= */
const LT={sick:'ป่วย',personal:'กิจส่วนตัว',mat:'คลอดบุตร',other:'อื่นๆ'};
const LST={off:['รอหัวหน้างานลาลงรับ','#c2410c','#ffedd5'],asst:['รอผู้ช่วยฯ ตรวจสอบ','#1d4ed8','#dbeafe'],vice:['รอรองฯ พิจารณา','#0f766e','#ccfbf1'],dir:['รอ ผอ. สั่งการ','#7e22ce','#f3e8ff'],allow:['อนุญาต','#15803d','#dcfce7'],deny:['ไม่อนุญาต','#b91c1c','#fee2e2'],cancel:['ยกเลิกแล้ว','#4b5563','#f3f4f6']};
const MON=['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];
const pd=s=>{const [y,m,d]=s.split('-').map(Number);return {d,m,y:y+543}};
const fullD=s=>{if(!s)return '';const x=pd(s);return x.d+' '+MON[x.m-1]+' '+x.y};
const fyOf=s=>{const x=pd(s);return x.m>=10?x.y+1:x.y};
function countDays(a,b,type){if(!a||!b||b<a)return 0;let n=0;const d=new Date(a+'T00:00'),e=new Date(b+'T00:00');while(d<=e){const w=d.getDay();if(type==='mat'||(w&&w<6))n++;d.setDate(d.getDate()+1)}return n}
const lvGroup=()=>S.groups.find(g=>/การลา/.test(g.n)&&g.d==='per');
const isLvOff=u=>!!lvGroup()?.mem.includes(u.id);
const isLvAsst=u=>u.r.includes('asst')&&u.ad.includes('per');
const isLvVice=u=>u.r.includes('vice')&&u.vd.includes('per');
const isLvDir=u=>can('sign',u);
const lvRoleOK=u=>isLvOff(u)||isLvAsst(u)||isLvVice(u)||isLvDir(u)||can('users',u);
function lvQueue(u){return S.leaves.filter(l=>(l.st==='off'&&isLvOff(u))||(l.st==='asst'&&isLvAsst(u))||(l.st==='vice'&&isLvVice(u))||(l.st==='dir'&&isLvDir(u)))}
const lvUnseen=u=>S.leaves.filter(l=>l.by===u.id&&(l.st==='allow'||l.st==='deny')&&!l.seen).length;
function lvStats(l){
  const fy=fyOf(l.from),prev=S.leaves.filter(x=>x.by===l.by&&x.id!==l.id&&x.st==='allow'&&fyOf(x.from)===fy&&x.from<l.from);
  const t={};Object.keys(LT).forEach(k=>{const p=prev.filter(x=>x.type===k),pc=p.length,pdays=p.reduce((a,x)=>a+x.days,0),tc=l.type===k?1:0,td=l.type===k?l.days:0;t[k]=[pc,pdays,tc,td,pc+tc,pdays+td]});
  const last=prev.sort((a,b)=>a.from<b.from?1:-1)[0];
  return {t,last:last?{type:last.type,from:last.from,to:last.to,days:last.days}:null};
}
const mk=on=>on?'●':'○';
const fill=(v,w)=>`<span class="lfv" style="min-width:${w||10}cqw">${v?esc(v):'&nbsp;'}</span>`;
const sigLine=(s,name,title,date,extra)=>`<div class="ls"><div>(ลงชื่อ) <span class="sgw">${s&&s.sig?`<img src="${esc(s.sig)}" alt="ลายเซ็น">`:s?'<i class="nos">ลงนามแล้ว</i>':''}</span>${extra||''}</div><div>(${esc(name)})</div>${title?`<div>${esc(title)}</div>`:''}${date!==undefined?`<div>วันที่ ${date?esc(date):'.................................'}</div>`:''}</div>`;
const THM=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
function lvDoc(l,pendNo){
  const u=un(l.by),sub=S.subs.find(s=>s.id===u?.s),st=l.stats||lvStats(l);
  const T=(x0,x1,y,v,cls,fs)=>v||v===0?`<span class="lf${cls?' '+cls:''}" style="left:${x0}%;width:${(x1-x0).toFixed(2)}%;top:${(y-0.45).toFixed(2)}%${fs?`;font-size:${fs.toFixed(2)}cqw`:''}">${esc(String(v))}</span>`:'';
  const L=(x,y,v)=>v?`<span class="lf ll" style="left:${x}%;top:${(y-0.45).toFixed(2)}%">${esc(String(v))}</span>`:'';
  const C=(cx,cy,on,sm)=>on?`<span class="ldot${sm?' sm':''}" style="left:${cx}%;top:${cy}%"></span>`:'';
  const G=(cx,top,h,s)=>s&&s.sig?`<img class="lsg" src="${esc(s.sig)}" alt="ลายเซ็น" style="left:${cx}%;top:${top}%;height:${h}cqw">`:s?`<span class="lf lgs" style="left:${cx-10}%;width:20%;top:${top+0.6}%">ลงนามแล้ว</span>`:'';
  const dp=a=>(a||'').split(' '),mn=x=>THM.indexOf(x)+1;
  const W=l.wd?pd(l.wd):null,F=pd(l.from),To=pd(l.to),lt=st.last,LF=lt?pd(lt.from):null,LT2=lt?pd(lt.to):null;
  const cols=[19.9,24.1,28.9,33.1,37.9,42.2],rows={sick:64.8,personal:67.0,mat:69.2,other:71.4};
  const cv=dp(l.chk?.at),vv=dp(l.vice?.at),dv=dp(l.dir?.at);
  const rno=l.rcv?.no||(pendNo?pendNo:'');
  return `<div class="paper lvdoc lvimg"><img class="lvbg" src="assets/img/leave-form.png" alt="">
  ${T(75.7,96.1,1.6,rno,pendNo&&!l.rcv?'pend':'')}${T(75.7,96.1,3.8,l.rcv?.date||(pendNo?thDate():''),pendNo&&!l.rcv?'pend':'')}${T(75.5,95.9,5.9,l.rcv?short(un(l.rcv.by)?.n||''):pendNo?short(ME().n):'',pendNo&&!l.rcv?'pend':'')}
  ${W?T(53.1,61,16.7,W.d)+T(64.7,81.3,16.7,MON[W.m-1])+T(84,90.5,16.7,W.y):''}
  ${C(21.35,21.09,l.type==='sick')}${C(28.69,21.09,l.type==='personal')}${C(39.48,21.09,l.type==='mat'||l.type==='other')}${T(50.3,86.4,20.2,l.type==='mat'?'คลอดบุตร':l.type==='other'?l.other:'')}
  ${T(27,56.7,26.6,u?.n)}${(()=>{const t=u?sigTitle(u):'',L=[...t].filter(c=>!/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/.test(c)).length;return T(62.6,88.8,26.6,t,'',L>17?2.95*17/L:0)})()}
  ${L(28.6,28.8,sub?sub.n.replace('กลุ่มสาระการเรียนรู้',''):'-')}
  ${C(18.61,31.87,l.type==='sick')}${C(18.61,34.04,l.type==='personal')}${C(18.61,36.2,l.type==='mat')}${C(18.61,38.43,l.type==='other')}${T(26,41.2,37.5,l.type==='other'?l.other:'')}
  ${T(53.2,91.1,34.1,l.reason)}
  ${T(16.6,20.1,41.8,F.d)}${T(23.9,35.9,41.8,MON[F.m-1])}${T(38.6,45,41.8,F.y)}${T(50,52.6,41.8,To.d)}${T(56.4,68,41.8,MON[To.m-1])}${T(70.7,77.5,41.8,To.y)}${T(83.8,88.1,41.8,l.days)}
  ${T(31.2,66.5,44,l.contact)}${T(69.7,90.2,44,l.tel)}
  ${G(75.2,50.25,3.3,l.sig?{sig:l.sig}:null)}${T(62.5,86.9,52.6,u?.n||'')}
  ${['sick','personal','mat','other'].map(k=>st.t[k].map((v,i)=>T(cols[i]-2,cols[i]+2,rows[k],v||'')).join('')).join('')}
  ${C(61,57.75,lt&&lt.type==='sick')}${C(70.43,57.75,lt&&lt.type==='personal')}${C(81.87,57.75,lt&&lt.type==='mat')}${C(47.7,59.98,lt&&lt.type==='other')}${T(51.6,90,59,lt&&lt.type==='other'?lt.other||'':'')}
  ${LF?T(62.1,65.6,61.2,LF.d)+T(69.3,81.4,61.2,MON[LF.m-1])+T(84.1,90.5,61.2,LF.y):''}${LT2?T(51.4,55.8,63.4,LT2.d)+T(59.5,74.6,63.4,MON[LT2.m-1])+T(77.3,84.1,63.4,LT2.y):''}${T(52.7,60.1,65.5,lt?lt.days:'')}
  ${G(69.95,67.9,5,l.chk)}${l.chk?T(65,68.9,76.3,cv[0])+T(69.6,73.5,76.3,mn(cv[1])||'')+T(74.2,79,76.3,cv[2]):''}
  ${C(18.01,82.07,l.vice?.op==='allow',1)}${C(26.79,82.07,l.vice?.op==='deny',1)}${l.vice?.note?`<span class="lf lnt" style="left:37%;width:19%;top:80.9%" title="${esc(l.vice.note)}">${esc(l.vice.note)}</span>`:''}
  ${G(27.5,83.3,5,l.vice)}${l.vice?T(13.2,17.6,91.6,vv[0])+T(21.3,37.9,91.6,MON[mn(vv[1])-1]||vv[1])+T(40.6,45.8,91.6,vv[2]):''}
  ${C(63.46,82.35,l.dir?.op==='allow',1)}${C(72.24,82.35,l.dir?.op==='deny',1)}${l.dir?.note?`<span class="lf lnt" style="left:82%;width:16%;top:81.2%" title="${esc(l.dir.note)}">${esc(l.dir.note)}</span>`:''}
  ${G(77.15,83.6,5,l.dir)}${l.dir?T(62.2,66.6,91.8,dv[0])+T(70.3,84.2,91.8,MON[mn(dv[1])-1]||dv[1])+T(86.9,92.2,91.8,dv[2]):''}
  ${l.st==='allow'||l.st==='deny'?`<div class="lvres ${l.st}">${l.st==='allow'?'อนุญาต':'ไม่อนุญาต'}</div>`:''}</div>`;
}
/* ---- ภาคเรียนและสถิติการลา ---- */
const autoTerm=s=>{const x=pd(s);return x.m>=5&&x.m<=10?'1/'+x.y:x.m>=11?'2/'+x.y:'2/'+(x.y-1)};
const termOf=s=>{const c=S.lvcfg;if(c.termMode==='manual'){const t=c.terms.find(t=>t.from<=s&&s<=t.to);return t?t.name:'นอกภาคเรียน'}return autoTerm(s)};
const curLvTerm=()=>termOf(TODAY);
const tSort=(a,b)=>{const [p,x]=a.split('/'),[q,y]=b.split('/');return (+y||0)-(+x||0)||(+q||0)-(+p||0)};
function lvTerms(){const set=new Set([curLvTerm(),...S.leaves.map(l=>termOf(l.from))]);if(S.lvcfg.termMode==='manual')S.lvcfg.terms.forEach(t=>set.add(t.name));return [...set].sort(tSort)}
function lvSum(uid,term){const L=S.leaves.filter(l=>l.by===uid&&l.st==='allow'&&termOf(l.from)===term),o={};Object.keys(LT).forEach(k=>{const p=L.filter(l=>l.type===k);o[k]=[p.length,p.reduce((a,l)=>a+(+l.days||0),0)]});o.tot=L.reduce((a,l)=>a+(+l.days||0),0);o.n=L.length;return o}
const lvAll=u=>isLvOff(u)||isLvAsst(u)||isLvVice(u)||u.r.includes('dir')||can('users',u);
function lvStatView(){
  const u=ME(),terms=lvTerms();if(!terms.includes(V.lterm))V.lterm=curLvTerm();
  const tsel=`<label style="max-width:320px"><span>ภาคเรียน</span><select id="lterm">${terms.map(t=>`<option value="${esc(t)}"${t===V.lterm?' selected':''}>ภาคเรียนที่ ${esc(t)}${t===curLvTerm()?' (ปัจจุบัน)':''}</option>`).join('')}</select></label>`;
  const head=`<tr><th rowspan="2">${lvAll(u)&&!V.lpers?'ชื่อ':'ภาคเรียน'}</th>${Object.values(LT).map(n=>`<th colspan="2">ลา${n}</th>`).join('')}<th rowspan="2">รวมวัน</th></tr><tr>${Object.keys(LT).map(()=>'<th>ครั้ง</th><th>วัน</th>').join('')}</tr>`;
  const cells=o=>Object.keys(LT).map(k=>`<td>${o[k][0]||'–'}</td><td>${o[k][1]||'–'}</td>`).join('')+`<td><b>${o.tot||0}</b></td>`;
  const person=uid=>{const p=un(uid),my=lvSum(uid,V.lterm),L=S.leaves.filter(l=>l.by===uid&&termOf(l.from)===V.lterm).sort((a,b)=>a.from<b.from?1:-1);
    return `<div class="legend" style="margin:0">${Object.entries(LT).map(([k,n])=>`<div class="lgb" style="--sc:${k==='sick'?'#b91c1c':k==='personal'?'#1d4ed8':k==='mat'?'#be185d':'#4b5563'};cursor:default"><b>${my[k][1]}</b><span>วัน · ลา${n}<br><small class="hint">${my[k][0]} ครั้ง</small></span></div>`).join('')}</div>
    <div class="grp" style="margin-top:16px">ใบลาในภาคเรียนที่ ${esc(V.lterm)}</div><ul class="list" style="padding:0">${L.map(lvItem).join('')||'<li class="empty">ไม่มีการลาในภาคเรียนนี้</li>'}</ul>
    <div class="grp" style="margin-top:16px">ประวัติทุกภาคเรียน (นับเฉพาะที่อนุญาต)</div><div class="scroll"><table class="lstt"><thead>${head}</thead><tbody>${terms.map(t=>`<tr${t===V.lterm?' class="cur"':''}><td>ภาคเรียนที่ ${esc(t)}</td>${cells(lvSum(uid,t))}</tr>`).join('')}</tbody></table></div>`};
  if(!lvAll(u))return `<div class="panel"><div class="ph"><h2>สถิติการลาของฉัน</h2><p>แสดงภาคเรียนปัจจุบันเป็นหลัก เลือกดูภาคเรียนย้อนหลังได้</p></div><div class="pb" style="display:grid;gap:12px">${tsel}${person(u.id)}</div></div>`;
  if(V.lpers){const p=un(V.lpers);return `<div class="panel"><div class="ph"><h2>สถิติการลา · ${esc(p?.n||'')}</h2><button class="btn ghost sm" data-lpers="">← กลับไปดูทุกคน</button></div><div class="pb" style="display:grid;gap:12px">${tsel}${person(V.lpers)}</div></div>`}
  const q=(V.lsq||'').trim(),P=S.users.filter(x=>x.on&&(!q||x.n.includes(q))).map(x=>({x,o:lvSum(x.id,V.lterm)})).sort((a,b)=>b.o.tot-a.o.tot||(a.x.n<b.x.n?-1:1));
  const tot={};Object.keys(LT).forEach(k=>tot[k]=[P.reduce((a,p)=>a+p.o[k][0],0),P.reduce((a,p)=>a+p.o[k][1],0)]);tot.tot=P.reduce((a,p)=>a+p.o.tot,0);
  return `<div class="panel"><div class="ph"><h2>สถิติการลาบุคลากรทุกคน</h2><p>นับเฉพาะใบลาที่ ผอ. อนุญาตแล้ว · ภาคเรียนปัจจุบันขึ้นก่อน</p></div><div class="pb" style="display:grid;gap:12px">
  <div class="f2">${tsel}<label><span>ค้นหาชื่อ</span><input type="search" id="lsq" value="${esc(V.lsq||'')}" placeholder="พิมพ์ชื่อ"></label></div>
  <div class="scroll"><table class="lstt"><thead>${head}</thead><tbody>${P.map(p=>`<tr class="clk" data-lpers="${p.x.id}" tabindex="0"><td><b>${esc(p.x.n)}</b></td>${cells(p.o)}</tr>`).join('')}</tbody><tfoot><tr><td>รวม</td>${cells(tot)}</tr></tfoot></table></div></div></div>`;
}
function lvCfgView(){
  const c=S.lvcfg,ed=V.lcEd;
  return `<div class="two"><div class="panel"><div class="ph"><h2>เลขรับใบลา ปี ${BE}</h2><p>ล็อกไว้กันแก้พลาด กด “แก้ไข” ก่อน และต้องยืนยันอีกครั้งตอนบันทึก</p></div><div class="pb" style="display:grid;gap:10px">
  <p style="margin:0">เลขรับถัดไป: <b class="rt">${lvNextNo()}/${BE}</b> · ขึ้นปีใหม่เริ่มนับ 1</p>
  <label><span>เลขรับใบลาสุดท้ายที่ออกไปแล้วในปี ${BE}</span><input type="text" inputmode="numeric" id="lst0" value="${(c.start||{})[BE]||0}"${ed?'':' disabled'}></label>
  <div style="display:flex;gap:8px;flex-wrap:wrap">${ed?'<button class="btn" data-act="lcsave">บันทึก</button><button class="btn ghost" data-act="lcx">ยกเลิก</button>':'<button class="btn ghost" data-act="lcedit">แก้ไข</button>'}</div></div></div>
  <div class="panel"><div class="ph"><h2>ภาคเรียนสำหรับสถิติการลา</h2><p>สถิติเริ่มนับใหม่ทุกภาคเรียน ภาคเรียนเก่ายังดูย้อนหลังได้</p></div><div class="pb" style="display:grid;gap:12px">
  <div class="pick big"><button data-ltm="auto" aria-pressed="${c.termMode!=='manual'}">อัตโนมัติ</button><button data-ltm="manual" aria-pressed="${c.termMode==='manual'}">เจ้าหน้าที่กำหนดเอง</button></div>
  ${c.termMode!=='manual'?`<p class="hint" style="margin:0">ภาคเรียนที่ 1 = พ.ค.–ต.ค. · ภาคเรียนที่ 2 = พ.ย.–เม.ย. ของปีถัดไป · ตอนนี้คือภาคเรียนที่ <b>${esc(curLvTerm())}</b></p>`:
  `${c.terms.slice().sort((a,b)=>a.from<b.from?1:-1).map(t=>`<div class="f2" style="align-items:end"><label><span>ภาคเรียน</span><input type="text" value="${esc(t.name)}" data-lte="${t.id}:name"></label><div style="display:flex;gap:6px;align-items:end"><label style="flex:1"><span>เริ่ม</span><input type="date" value="${t.from}" data-lte="${t.id}:from"></label><label style="flex:1"><span>สิ้นสุด</span><input type="date" value="${t.to}" data-lte="${t.id}:to"></label><button class="btn sm danger" data-ltd="${t.id}">ลบ</button></div></div>`).join('')}
  <button class="btn ghost sm" data-act="ltadd" style="justify-self:start">+ เพิ่มภาคเรียน</button><p class="hint" style="margin:0">ตอนนี้คือ <b>${esc(curLvTerm())}</b> · วันที่ไม่อยู่ในภาคเรียนใดจะนับเป็น “นอกภาคเรียน”</p>`}</div></div></div>`;
}
async function lvDownload(l){
  const box=document.querySelector('#detp .lvimg');if(!box){toast('เปิดใบลาก่อน');return}
  try{await document.fonts.load('40px THSarabunNew')}catch(e){}
  const bg=box.querySelector('.lvbg'),R=box.getBoundingClientRect(),CW=1654,CH=Math.round(CW*1754/1241),k=CW/R.width;
  const cv=document.createElement('canvas');cv.width=CW;cv.height=CH;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,CW,CH);x.drawImage(bg,0,0,CW,CH);
  for(const el of box.children){if(el===bg)continue;const r=el.getBoundingClientRect(),cs=getComputedStyle(el);
    if(el.classList.contains('ldot')){x.fillStyle='#111';x.beginPath();x.ellipse((r.left+r.width/2-R.left)*k,(r.top+r.height/2-R.top)*k,r.width/2*k,r.height/2*k,0,0,Math.PI*2);x.fill();continue}
    if(el.tagName==='IMG'){if(el.complete&&el.naturalWidth){const ar=el.naturalWidth/el.naturalHeight;let w=r.width,h=r.height;if(w/h>ar)w=h*ar;else h=w/ar;x.drawImage(el,(r.left-R.left+(r.width-w)/2)*k,(r.top-R.top+(r.height-h)/2)*k,w*k,h*k)}continue}
    if(el.classList.contains('lvres')){x.save();x.translate((r.left+r.width/2-R.left)*k,(r.top+r.height/2-R.top)*k);x.rotate(-8*Math.PI/180);const fs=parseFloat(cs.fontSize)*k,tw=x.measureText?0:0;x.font=`600 ${fs}px Kanit, THSarabunNew, sans-serif`;const w=x.measureText(el.textContent).width+fs*1.3,h=fs*1.5;x.strokeStyle=x.fillStyle=cs.color;x.lineWidth=fs*0.11;x.beginPath();x.roundRect(-w/2,-h/2,w,h,fs*0.3);x.stroke();x.textAlign='center';x.textBaseline='middle';x.fillText(thNum(el.textContent),0,fs*0.05);x.restore();continue}
    const tn=el.firstChild;if(!tn||!el.textContent.trim())continue;const rg=document.createRange();rg.selectNodeContents(el);const tr=rg.getBoundingClientRect();
    x.fillStyle=cs.color;x.font=`${cs.fontWeight} ${parseFloat(cs.fontSize)*k}px THSarabunNew, sans-serif`;x.textAlign='left';x.textBaseline='middle';
    let t=el.textContent,maxw=el.classList.contains('lnt')?r.width*k:0;if(maxw)while(t.length>1&&x.measureText(t+'…').width>maxw)t=t.slice(0,-1),el.textContent.length!==t.length&&0;
    x.fillText(thNum(t!==el.textContent?t+'…':t),(Math.max(tr.left,maxw?r.left:tr.left)-R.left)*k,(tr.top+tr.height/2-R.top)*k)}
  const jpg=cv.toDataURL('image/jpeg',0.9),bin=atob(jpg.split(',')[1]),img=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)img[i]=bin.charCodeAt(i);
  const enc=s=>new TextEncoder().encode(s),parts=[],offs=[];let len=0;const push=b=>{parts.push(b);len+=b.length};
  push(enc('%PDF-1.4\n'));const obj=(n,s,stream)=>{offs[n]=len;push(enc(n+' 0 obj\n'+s+(stream?'\nstream\n':'\nendobj\n')));if(stream){push(stream);push(enc('\nendstream\nendobj\n'))}};
  const cont=enc('q 595.28 0 0 841.89 0 0 cm /Im0 Do Q');
  obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,'<</Type/Pages/Kids[3 0 R]/Count 1>>');obj(3,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Resources<</XObject<</Im0 4 0 R>>>>/Contents 5 0 R>>');
  obj(4,`<</Type/XObject/Subtype/Image/Width ${CW}/Height ${CH}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${img.length}>>`,img);obj(5,`<</Length ${cont.length}>>`,cont);
  const xo=len;push(enc('xref\n0 6\n0000000000 65535 f \n'+[1,2,3,4,5].map(n=>String(offs[n]).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n${xo}\n%%EOF`));
  const blob=new Blob(parts,{type:'application/pdf'}),fn=`ใบลา ${short(un(l.by)?.n||'')} ${l.rcv?.no?.replace('/','-')||l.id}.pdf`;
  if(DLS){DLS.save({filename:fn,data:blob}).then(()=>toast('ดาวน์โหลดใบลาแล้ว'),e=>toast(e&&e.code==='declined'?'ยกเลิกการดาวน์โหลด':'ดาวน์โหลดไม่ได้ ลองใหม่อีกครั้ง'));return}
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);toast('ดาวน์โหลดใบลาแล้ว');
}
function pLeave(){
  const u=ME(),tabs=[['new','ยื่นใบลา'],['mine','การลาของฉัน',lvUnseen(u)]];
  const q=lvQueue(u);if(isLvOff(u)||isLvAsst(u)||isLvVice(u)||isLvDir(u))tabs.push(['lvq','แฟ้มรอดำเนินการ',q.length]);
  if(lvRoleOK(u))tabs.push(['lvreg','ทะเบียนการลา']);tabs.push(['lvst',lvAll(u)?'สถิติการลา':'สถิติการลาของฉัน']);if(isLvOff(u)||can('users',u))tabs.push(['lvcfg','ตั้งค่าระบบลา']);
  if(!tabs.some(t=>t[0]===V.ltab))V.ltab=q.length?'lvq':'new';
  const nav=`<div class="mtitle"><span class="ico">${I.lev}</span><h1>ระบบลา</h1><span class="chip">ฝ่ายบริหารงานบุคคล</span></div><nav class="sub" role="tablist">${tabs.map(t=>`<button role="tab" data-ltab="${t[0]}" aria-selected="${V.ltab===t[0]}">${t[1]}${t[2]?`<span class="n">${t[2]}</span>`:''}</button>`).join('')}</nav>`;
  if(V.ltab==='new')return nav+lvForm();
  if(V.ltab==='lvst')return nav+lvStatView();
  if(V.ltab==='lvcfg')return nav+lvCfgView();
  const L=V.ltab==='mine'?S.leaves.filter(l=>l.by===u.id):V.ltab==='lvq'?q:S.leaves;
  return nav+lvListView(L.slice().sort((a,b)=>a.sub<b.sub?1:-1));
}
function lvDraft(){const f=V.lf;return {id:'draft',by:S.me,type:f.type,other:f.other,reason:f.reason,from:f.from,to:f.to,days:f.days,contact:f.contact,tel:f.tel,wd:TODAY,st:'off',sig:ME().sig}}
function lvForm(){
  const f=V.lf,u=ME();
  return `<div class="two lv2"><div class="panel"><div class="ph"><h2>ยื่นใบลา</h2><p>กรอกข้อมูลแล้วดูใบลาทางขวาได้ทันที ข้อมูลชื่อ ตำแหน่ง และกลุ่มสาระการเรียนรู้ดึงจากระบบ</p></div><div class="pb" style="display:grid;gap:12px">
  <div><span class="hint">ประเภทการลา</span><div class="ntypes" style="margin-top:4px">${Object.entries(LT).map(([k,n])=>`<button class="ntb" data-lt="${k}" aria-pressed="${f.type===k}" style="--sc:${k==='sick'?'#b91c1c':k==='personal'?'#1d4ed8':k==='mat'?'#be185d':'#4b5563'};--sb:${k==='sick'?'#fee2e2':k==='personal'?'#dbeafe':k==='mat'?'#fce7f3':'#f3f4f6'}"><b>ลา${n}</b></button>`).join('')}</div></div>
  ${f.type==='other'?`<label><span>ระบุประเภท</span><input type="text" id="lf-other" value="${esc(f.other)}" placeholder="เช่น ลาไปช่วยเหลือภริยาที่คลอดบุตร"></label>`:''}
  <label><span>เนื่องจาก</span><input type="text" id="lf-reason" value="${esc(f.reason)}" placeholder="${f.type==='sick'?'เช่น มีไข้ ปวดศีรษะ':'เช่น ไปทำธุระส่วนตัวที่ต่างจังหวัด'}"></label>
  <div class="f2"><label><span>ตั้งแต่วันที่</span><input type="date" id="lf-from" value="${f.from}"></label><label><span>ถึงวันที่</span><input type="date" id="lf-to" value="${f.to}"></label></div>
  <label><span>มีกำหนด (วัน) · ระบบนับ${f.type==='mat'?'ทุกวัน':'เฉพาะวันทำการ'}ให้ แก้ได้</span><input type="text" inputmode="numeric" id="lf-days" value="${f.days}"></label>
  <div class="f2"><label><span>ระหว่างลาติดต่อได้ที่</span><input type="text" id="lf-contact" value="${esc(f.contact)}" placeholder="บ้านเลขที่ ตำบล อำเภอ"></label><label><span>โทร</span><input type="text" inputmode="tel" id="lf-tel" value="${esc(f.tel)}"></label></div>
  <div class="sigbox">${u.sig?`<img src="${esc(u.sig)}" alt="ลายเซ็นของคุณ"><span class="hint">จะใช้ลายเซ็นนี้ลงชื่อในใบลา</span>`:'<span class="rt">ยังไม่ได้ตั้งลายเซ็น</span>'}<button class="btn ghost sm" data-act="sig">${u.sig?'เปลี่ยน':'ตั้งลายเซ็น'}</button></div>
  <div class="place">ใบลาจะส่งถึงเจ้าหน้าที่งานลา → ผู้ช่วย ผอ. → รอง ผอ. → ผอ. แล้วแจ้งผลกลับมาที่ “การลาของฉัน”</div>
  <div><button class="btn" data-act="lvsubmit">ลงชื่อและยื่นใบลา</button></div></div></div>
  <div><div class="hint" style="margin-bottom:6px">ตัวอย่างใบลา</div><div id="lvprev">${lvDoc(lvDraft())}</div></div></div>`;
}
function lvItem(l){
  const [n,c,bg]=LST[l.st],u=un(l.by);
  return `<li class="it" role="option" style="--sc:${c};--sb:${bg}" data-lv="${l.id}" aria-selected="${V.lsel===l.id}" tabindex="0"><span class="no">${esc(u?.n||'')}</span><span class="chip ${l.st==='allow'?'ok':l.st==='deny'?'':'off'}">ลา${LT[l.type]}${l.type==='other'&&l.other?' ('+esc(l.other)+')':''}</span>
  <span class="su">${esc(fullD(l.from))}${l.to!==l.from?' – '+esc(fullD(l.to)):''} · ${l.days} วัน</span><span class="fr">${esc(l.reason||'')}</span><span class="sp">${n}${l.by===S.me&&(l.st==='allow'||l.st==='deny')&&!l.seen?' · ใหม่':''}</span></li>`;
}
function lvListView(L){
  const q=(V.lq2||'').trim();if(q)L=L.filter(l=>((un(l.by)?.n||'')+LT[l.type]+l.reason+fullD(l.from)).includes(q));
  const PS=20,np=Math.max(1,Math.ceil(L.length/PS));V.lpg=Math.min(V.lpg||1,np);const fr=(V.lpg-1)*PS,PL=L.slice(fr,fr+PS);
  const l=S.leaves.find(x=>x.id===V.lsel);
  return `<div class="two"><section class="panel"><div class="ph"><h2>${V.ltab==='mine'?'การลาของฉัน':V.ltab==='lvq'?'แฟ้มรอดำเนินการ':'ทะเบียนการลา'}</h2></div>
  <div class="srch"><input type="search" id="lq2" placeholder="ค้นหาชื่อ ประเภท เหตุผล" value="${esc(V.lq2||'')}" aria-label="ค้นหาการลา"><span class="hint">${L.length?`แสดง ${fr+1}–${fr+PL.length} จาก ${L.length} รายการ`:''}</span></div>
  <ul class="list">${PL.map(lvItem).join('')||'<li class="empty">ไม่มีรายการ</li>'}</ul>
  ${np>1?`<nav class="pager"><button data-lpg="${V.lpg-1}"${V.lpg<=1?' disabled':''}>‹</button><span>${V.lpg}/${np}</span><button data-lpg="${V.lpg+1}"${V.lpg>=np?' disabled':''}>›</button></nav>`:''}</section>
  <section class="panel" id="detp"><div class="ph"><h2>ใบลา</h2></div><div class="pb">${l?lvDetail(l):'<div class="empty">เลือกรายการทางซ้ายเพื่อเปิดใบลา</div>'}</div></section></div>`;
}
function lvSignBox(label,act,choose){
  const u=ME(),ts=titles(u);
  return `${choose?`<div class="pick big" style="margin-bottom:10px"><button data-lop="allow" aria-pressed="${V.lop==='allow'}">${choose[0]}</button><button data-lop="deny" aria-pressed="${V.lop==='deny'}">${choose[1]}</button></div><label><span>ความเห็นเพิ่มเติม (ถ้ามี)</span><input type="text" id="lnote"></label>`:''}
  <label style="margin-top:10px;display:block"><span>ลงนามในตำแหน่ง</span><select id="ttl">${ts.map(t=>`<option>${esc(t)}</option>`).join('')}</select></label>
  <div class="sigbox" style="margin-top:10px">${u.sig?`<img src="${esc(u.sig)}" alt="ลายเซ็นของคุณ">`:'<span class="rt">ยังไม่ได้ตั้งลายเซ็น</span>'}<button class="btn ghost sm" data-act="sig">${u.sig?'เปลี่ยน':'ตั้งลายเซ็น'}</button></div>
  <div style="margin-top:12px"><button class="btn gold" data-act="${act}">${label}</button></div>`;
}
function lvDetail(l){
  const u=ME(),[n,c,bg]=LST[l.st];let side='';
  if(l.st==='off'&&isLvOff(u))side=`<h4>ลงรับใบลา</h4><div class="bignum" style="margin:0 0 8px"><small>เลขรับใบลาที่จะออก</small><b>${lvNextNo()}/${BE}</b></div><p class="hint" style="margin-top:0">กดลงรับแล้วเลขนี้จะลงที่มุมขวาบนของใบลาทันที และเสนอ ${esc(asstOf('per').map(x=>x.n).join(', ')||'ผู้ช่วยผู้อำนวยการฝ่ายบริหารงานบุคคล')} ตรวจสอบสถิติ</p><button class="btn" data-act="lvrcv">ลงรับและเสนอผู้ช่วยฯ</button>`;
  else if(l.st==='asst'&&isLvAsst(u))side=`<h4>ตรวจสอบสถิติการลา</h4><p class="hint" style="margin-top:0">ระบบคำนวณสถิติการลาในปีงบประมาณ ${fyOf(l.from)} และการลาครั้งสุดท้ายให้แล้ว ตรวจในใบลาแล้วลงนามในฐานะผู้ตรวจสอบ</p>${lvSignBox('ลงนามผู้ตรวจสอบและเสนอรองฯ','lvchk')}`;
  else if(l.st==='vice'&&isLvVice(u))side=`<h4>ความเห็นรองผู้อำนวยการ</h4>${lvSignBox('ลงนามและเสนอ ผอ.','lvvice',['เห็นสมควรอนุญาต','เห็นสมควรไม่อนุญาต'])}`;
  else if(l.st==='dir'&&isLvDir(u))side=`<h4>คำสั่งผู้อำนวยการ</h4>${l.vice?`<div class="order">รองฯ เห็นสมควร${l.vice.op==='allow'?'อนุญาต':'ไม่อนุญาต'}${l.vice.note?'<small>'+esc(l.vice.note)+'</small>':''}</div>`:''}<div style="margin-top:10px">${lvSignBox('ลงนามคำสั่ง','lvdir',['อนุญาต','ไม่อนุญาต'])}</div>`;
  else if(l.by===u.id&&['off','asst','vice'].includes(l.st))side=`<button class="btn danger" data-act="lvcancel">ยกเลิกใบลานี้</button>`;
  return `<div class="dh"><span class="sp" style="--sc:${c};--sb:${bg}">${n}</span><h3>${esc(un(l.by)?.n||'')} · ลา${LT[l.type]} ${l.days} วัน</h3><div class="meta">${esc(fullD(l.from))}${l.to!==l.from?' – '+esc(fullD(l.to)):''}${l.rcv?' · รับที่ '+esc(l.rcv.no):''}</div></div>
  <div class="dv"><div class="pp-wrap">${lvDoc(l,l.st==='off'&&isLvOff(u)?lvNextNo()+'/'+BE:'')}</div><div>${(l.st==='allow'||l.st==='deny')&&(l.by===u.id||lvAll(u))?`<div class="sec"><button class="btn gold" data-act="lvdl">ดาวน์โหลดใบลา (PDF)</button></div>`:''}${side?`<div class="sec">${side}</div>`:''}<div class="sec"><h4>เส้นทางใบลา</h4><ol class="tl">${l.log.map(([t,x])=>`<li><time>${esc(t)}</time>${esc(x)}</li>`).join('')}</ol></div></div></div>`;
}
const lvNextNo=()=>Math.max((S.lvcfg.start||{})[BE]||0,...S.leaves.filter(l=>l.rcv&&l.rcv.y===BE).map(l=>l.rcv.n))+1;
function lvSeed(){
  const mkL=(id,by,type,reason,from,to,st,extra)=>({id,by,type,other:'',reason,from,to,days:countDays(from,to,type),contact:'บ้านเลขที่ 12 ต.หนองบุญมาก',tel:'08x-xxx-xxxx',wd:from,st,sig:'',sub:from,log:[[fullD(from),'ยื่นใบลา']],...extra});
  return [
   mkL('L1','t15','personal','ไปทำธุระที่ธนาคารต่างจังหวัด','2026-11-12','2026-11-12','allow',{rcv:{no:'31/'+BE,n:31,y:BE,date:'12 พ.ย. 2569',by:'t42'},chk:{by:'t07',at:'12 พ.ย. 2569',demo:1},vice:{by:'t01',op:'allow',at:'12 พ.ย. 2569',title:'รองผู้อำนวยการฝ่ายบริหารงานบุคคล',demo:1},dir:{by:'t00',op:'allow',at:'13 พ.ย. 2569',demo:1},seen:1}),
   mkL('L2','t15','sick','มีไข้ ปวดศีรษะ','2026-12-08','2026-12-09','off',{}),
   mkL('L3','t31','personal','ไปร่วมงานพิธีมงคลสมรสของญาติ','2026-12-15','2026-12-16','vice',{rcv:{no:'34/'+BE,n:34,y:BE,date:'9 ธ.ค. 2569',by:'t42'},chk:{by:'t07',at:'9 ธ.ค. 2569',demo:1}})];
}

/* ================= ระบบจองห้องประชุม (ฝ่ายบริหารทั่วไป) ================= */
const BST={pending:['รออนุมัติ','#854d0e','#fef3c7'],ok:['อนุมัติแล้ว','#15803d','#dcfce7'],no:['ไม่อนุมัติ','#b91c1c','#fee2e2'],cancel:['ยกเลิกแล้ว','#4b5563','#f3f4f6']};
const DOW=['อา','จ','อ','พ','พฤ','ศ','ส'];
const placeGroup=()=>S.groups.find(g=>/อาคารสถานที่/.test(g.n));
const isRoomAp=u=>placeGroup()?.head===u.id||can('users',u);
const roomOf=id=>S.rooms.find(r=>r.id===id)||(S.roomsOff||[]).find(r=>r.id===id);
const bkOn=(day,all)=>S.books.filter(b=>b.from<=day&&day<=b.to&&(all||b.status==='ok'||b.status==='pending')&&(!V.rf||b.room===V.rf)).sort((a,b)=>a.st<b.st?-1:1);
const unitLabel=id=>id?unitN(id):'-';
const bUnseen=u=>S.books.filter(b=>b.by===u.id&&(b.status==='ok'||b.status==='no')&&!b.seen).length;
const bPending=()=>S.books.filter(b=>b.status==='pending');
function bConflict(nb){return S.books.find(b=>b.id!==nb.id&&b.room===nb.room&&(b.status==='ok'||b.status==='pending')&&b.from<=nb.to&&nb.from<=b.to&&b.st<nb.et&&nb.st<b.et)}
const dRange=b=>b.from===b.to?fullD(b.from):fullD(b.from)+' – '+fullD(b.to);
function pRoom(){
  const u=ME(),ap=isRoomAp(u),tabs=[['cal','ปฏิทินการจอง'],['new','จองห้อง'],['mine','การจองของฉัน',bUnseen(u)]];
  if(ap)tabs.push(['ap','รออนุมัติ',bPending().length],['ball','จัดการการจอง'],['rcfg','ตั้งค่าห้อง']);
  if(!tabs.some(t=>t[0]===V.rtab))V.rtab='cal';
  const nav=`<div class="mtitle"><span class="ico">${I.room}</span><h1>จองห้องประชุม</h1><span class="chip">ฝ่ายบริหารทั่วไป</span></div><nav class="sub" role="tablist">${tabs.map(t=>`<button role="tab" data-rtab="${t[0]}" aria-selected="${V.rtab===t[0]}">${t[1]}${t[2]?`<span class="n">${t[2]}</span>`:''}</button>`).join('')}</nav>`;
  return nav+{cal:rCal,new:rForm,mine:()=>rList(S.books.filter(b=>b.by===u.id),'การจองของฉัน'),ap:()=>rList(bPending(),'รออนุมัติ'),ball:()=>rList(S.books.filter(b=>b.to>=TODAY),'การจองตั้งแต่วันนี้'),rcfg:rCfg}[V.rtab]();
}
function roomLegend(){return `<div class="legend"><button class="lgb" data-rf="" style="--sc:#4b5563" aria-pressed="${!V.rf}"><b style="font-size:16px">●</b><span>ทุกห้อง<br>${S.rooms.length} ห้อง</span></button>${S.rooms.map(r=>`<button class="lgb" style="--sc:${r.c};--sb:${r.c}22" data-rf="${r.id}" aria-pressed="${V.rf===r.id}"><b style="font-size:16px">●</b><span>${esc(r.n)}<br>จุ ${r.cap} คน</span></button>`).join('')}</div>`}
function rCal(){
  const cm=V.cm||TODAY.slice(0,7),[y,m]=cm.split('-').map(Number),first=new Date(y,m-1,1),start=new Date(first);start.setDate(1-first.getDay());
  const day=V.bday||TODAY,cells=[];
  for(let i=0;i<42;i++){const d=new Date(start);d.setDate(start.getDate()+i);cells.push(d)}
  const last=cells.slice(35).every(d=>d.getMonth()!==m-1)?35:42;
  const grid=cells.slice(0,last).map(d=>{const k=ymd(d),bs=bkOn(k),out=d.getMonth()!==m-1;
    return `<button class="cd${out?' out':''}${k<TODAY?' past':''}${k===TODAY?' today':''}${k===day?' sel':''}" data-bday="${k}" aria-label="${fullD(k)} มี ${bs.length} รายการ"><span class="dn">${d.getDate()}</span>${bs.slice(0,3).map(b=>`<span class="ce${b.status==='pending'?' pend':''}${k<TODAY?' old':''}" style="--rc:${roomOf(b.room)?.c}" title="${esc(roomOf(b.room)?.n||'')} ${b.st}–${b.et} ${esc(b.title)}">${b.st} ${esc(b.title)}</span>`).join('')}${bs.length>3?`<span class="more">+${bs.length-3} รายการ</span>`:''}</button>`}).join('');
  const ag=bkOn(day);
  return roomLegend()+`<div class="two rc"><section class="panel"><div class="ph"><h2>${MON[m-1]} ${y+543}</h2><div class="pick"><button data-cmv="-1" aria-label="เดือนก่อน">‹</button><button data-cmv="0">วันนี้</button><button data-cmv="1" aria-label="เดือนถัดไป">›</button></div></div>
  <div class="pb"><div class="cal">${DOW.map(x=>`<span class="dw">${x}</span>`).join('')}${grid}</div><p class="hint" style="margin-bottom:0">สีแถบบอกห้อง (ดูสีด้านบน) · กรอบทึบ = อนุมัติแล้ว · กรอบประ = รออนุมัติ · วันสีเทา = ผ่านไปแล้ว จองไม่ได้ แตะดูประวัติได้</p></div></section>
  <section class="panel"><div class="ph"><h2>${day===TODAY?'วันนี้ · ':''}${esc(fullD(day))}</h2>${day<TODAY?'<span class="chip off" style="background:#fff;color:#4b5563">ผ่านไปแล้ว · ดูประวัติได้อย่างเดียว</span>':'<button class="btn gold sm" data-act="bnew">+ จองห้องวันนี้</button>'}</div><div class="pb">
  ${S.rooms.filter(r=>!V.rf||r.id===V.rf).map(r=>{const bs=ag.filter(b=>b.room===r.id);return `<div class="rmday" style="--rc:${r.c}"><div class="rmh"><b>${esc(r.n)}</b><span class="hint">จุ ${r.cap} คน</span>${bs.length?'':'<span class="chip ok">ว่างทั้งวัน</span>'}</div>${bs.map(bItem).join('')}</div>`}).join('')}
  </div></section></div>`;
}
const DOWF=['อาทิตย์','จันทร์','อังคาร','พุธ','พฤหัสบดี','ศุกร์','เสาร์'];
const rel=k=>k===TODAY?'วันนี้ · ':k===add(1)?'พรุ่งนี้ · ':'';
const dayFull=k=>rel(k)+'วัน'+DOWF[new Date(k+'T00:00').getDay()]+'ที่ '+fullD(k);
function bItem(b,withDate){const [n,c,bg]=BST[b.status],u=un(b.by);
  return `<button class="bk" data-bk="${b.id}" style="--sc:${c};--sb:${bg}">${withDate?`<span class="bdt">${esc(b.from===b.to?dayFull(b.from):dayFull(b.from)+' – '+fullD(b.to))}</span>`:''}<span class="bt">${b.st}–${b.et} น.</span><b>${esc(b.title)}</b><span>${esc(roomOf(b.room)?.n||'')} · ${esc(unitLabel(b.unit))} · ${esc(u?short(u.n):'')} · ${b.ppl} คน${!withDate&&b.from!==b.to?' · '+esc(dRange(b)):''}</span><span class="sp">${n}</span></button>`}
function rForm(){
  const f=V.bf,u=ME(),r=roomOf(f.room),cf=bConflict({...f,id:f.editId||'x'}),eb=f.editId&&S.books.find(b=>b.id===f.editId);
  const opt=(id,n)=>`<option value="${id}"${f.unit===id?' selected':''}>${esc(n)}</option>`;
  return `<div class="two"><div class="panel"><div class="ph"><h2>${eb?'แก้ไขการจอง':'จองห้องประชุม'}</h2><p>${eb&&eb.status==='ok'?'การจองนี้อนุมัติแล้ว ถ้าบันทึกการแก้ไข จะต้องรออนุมัติใหม่ · ':''}ส่งคำขอแล้ว หัวหน้างานอาคารสถานที่ (${esc(un(placeGroup()?.head)?.n||'-')}) จะอนุมัติ</p></div><div class="pb" style="display:grid;gap:12px">
  <div><span class="hint">ห้อง</span><div class="ntypes" style="margin-top:4px">${S.rooms.map(x=>`<button class="ntb" data-broom="${x.id}" aria-pressed="${f.room===x.id}" style="--sc:${x.c};--sb:${x.c}18"><b>${esc(x.n)}</b><span>จุ ${x.cap} คน</span></button>`).join('')}</div></div>
  <label><span>เรื่อง / วาระการประชุม</span><input type="text" id="bf-title" value="${esc(f.title)}" placeholder="เช่น ประชุมครูกลุ่มสาระการเรียนรู้คณิตศาสตร์"></label>
  <label><span>ในนามของ (ฝ่าย กลุ่มงาน หรือกลุ่มสาระการเรียนรู้)</span><select id="bf-unit"><optgroup label="ฝ่าย">${WDEPTS.map(d=>opt(d.id,d.n)).join('')}</optgroup><optgroup label="กลุ่มสาระการเรียนรู้">${S.subs.map(s=>opt(s.id,s.n)).join('')}</optgroup><optgroup label="งาน">${S.groups.map(g=>opt(g.id,g.n+' ('+dsh(g.d)+')')).join('')}</optgroup></select></label>
  <div class="f2"><label><span>ตั้งแต่วันที่</span><input type="date" id="bf-from" value="${f.from}" min="${TODAY}"></label><label><span>ถึงวันที่</span><input type="date" id="bf-to" value="${f.to}" min="${f.from>TODAY?f.from:TODAY}"></label></div>
  <div class="f2"><label><span>เวลาเริ่ม</span><input type="time" id="bf-st" value="${f.st}" step="900"></label><label><span>เวลาสิ้นสุด</span><input type="time" id="bf-et" value="${f.et}" step="900"></label></div>
  <label><span>จำนวนผู้เข้าประชุม (คน)</span><input type="text" inputmode="numeric" id="bf-ppl" value="${f.ppl}"></label>
  <label><span>อุปกรณ์ที่ต้องการ / หมายเหตุ</span><input type="text" id="bf-note" value="${esc(f.note)}" placeholder="เช่น โปรเจกเตอร์ ไมโครโฟน 2 ตัว"></label>
  <div id="bfwarn">${bfWarn(f,r,cf)}</div>
  <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-act="bsubmit">${eb?'บันทึกการแก้ไข':'ส่งคำขอจอง'}</button>${eb?'<button class="btn ghost" data-act="beditx">ยกเลิกการแก้ไข</button>':''}</div></div></div>
  <div class="panel"><div class="ph"><h2>การจอง${esc(r?.n||'')} ช่วงนั้น</h2></div><div class="pb" id="bfday">${bfDay(f)}</div></div></div>`;
}
function bfWarn(f,r,cf){const w=[];
  if(cf)w.push(`<div class="place" style="background:#fee2e2;color:#b91c1c">ชนกับการจอง “${esc(cf.title)}” ${cf.st}–${cf.et} น. (${BST[cf.status][0]}) เลือกเวลาหรือห้องอื่น</div>`);
  if(r&&+f.ppl>r.cap)w.push(`<div class="place" style="background:#fef3c7;color:#854d0e">ผู้เข้าประชุม ${f.ppl} คน เกินความจุ${esc(r.n)} (${r.cap} คน)</div>`);
  if(f.et<=f.st)w.push('<div class="place" style="background:#fee2e2;color:#b91c1c">เวลาสิ้นสุดต้องหลังเวลาเริ่ม</div>');
  return w.join('')}
function bfDay(f){const days=[];const d=new Date(f.from+'T00:00'),e=new Date((f.to>=f.from?f.to:f.from)+'T00:00');let n=0;while(d<=e&&n<7){days.push(ymd(d));d.setDate(d.getDate()+1);n++}
  return days.map(k=>{const bs=S.books.filter(b=>b.id!==f.editId&&b.room===f.room&&b.from<=k&&k<=b.to&&(b.status==='ok'||b.status==='pending'));return `<div class="grp" style="margin-top:4px">${esc(fullD(k))}</div>${bs.map(bItem).join('')||'<p class="okt" style="margin:0 0 8px">ห้องว่างทั้งวัน</p>'}`}).join('')}
function rList(L,title){
  L=L.slice().sort(title!=='การจองของฉัน'?(a,b)=>a.from<b.from?-1:a.from>b.from?1:a.st<b.st?-1:1:(a,b)=>a.from<b.from?1:a.from>b.from?-1:a.st<b.st?-1:1);
  return `<div class="panel"><div class="ph"><h2>${title} ${L.length} รายการ</h2></div><div class="pb"><div class="blist">${L.map(b=>bItem(b,true)).join('')||'<div class="empty">ไม่มีรายการ</div>'}</div></div></div>`;
}
const RCOL=['#9A171D','#1d4ed8','#0f766e','#a16207','#7c3aed','#be185d','#15803d','#c2410c','#0369a1','#4b5563'];
function rCfg(){const used=S.rooms.map(r=>r.c),nc=V.rnc||RCOL.find(c=>!used.includes(c))||RCOL[0];return `<div class="panel"><div class="ph"><h2>ห้องประชุม</h2><p>แก้ชื่อและความจุให้ตรงกับของจริง หรือเพิ่มห้องใหม่</p></div><div class="pb" style="display:grid;gap:10px;max-width:760px">
  ${S.rooms.map(r=>{const fut=S.books.filter(b=>b.room===r.id&&b.to>=TODAY&&(b.status==='ok'||b.status==='pending')).length;return `<div class="rcrow"><span class="rcdot" style="background:${r.c}" title="สีของห้อง"></span><label><span>ชื่อห้อง</span><input type="text" id="rn-${r.id}" value="${esc(r.n)}"></label><label><span>ความจุ (คน)</span><input type="text" inputmode="numeric" id="rc-${r.id}" value="${r.cap}"></label><button class="btn danger sm" data-rcdel="${r.id}" ${S.rooms.length<2?'disabled':''} title="${fut?'มีการจอง '+fut+' รายการ':'ลบห้อง'}">ลบ</button></div>`}).join('')}
  <div><button class="btn" data-act="rcfgsave">บันทึก</button></div>
  <div class="grp" style="margin-top:14px">เพิ่มห้องประชุม</div>
  <div class="rcrow"><span class="rcdot" style="background:${nc}"></span><label><span>ชื่อห้อง</span><input type="text" id="rn-new" placeholder="เช่น ห้องประชุมชั้น 2"></label><label><span>ความจุ (คน)</span><input type="text" inputmode="numeric" id="rc-new" placeholder="เช่น 30"></label><span></span></div>
  <div><span class="lbl">สีของห้อง (ใช้แยกห้องในปฏิทิน)</span><div class="pick">${RCOL.map(c=>`<button data-rnc="${c}" aria-pressed="${c===nc}" style="--sc:${c}" class="rcsw" aria-label="สี ${c}"><i style="background:${c}"></i>${used.includes(c)?'<small>ใช้แล้ว</small>':''}</button>`).join('')}</div></div>
  <div><button class="btn gold" data-act="rcadd">+ เพิ่มห้องประชุม</button></div></div></div>`}
function bkSheet(b){
  const u=ME(),r=roomOf(b.room),[n,c,bg]=BST[b.status],who=un(b.by),ap=isRoomAp(u);
  openSheet(`<div class="ph"><h2 id="sht">${esc(b.title)}</h2></div><div class="pb">
  <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap"><span class="mstp big" style="--sc:${c};margin:6px 4px 10px">${n}</span>${b.apBy?`<span class="hint">โดย ${esc(un(b.apBy)?.n||'')}</span>`:''}</div>
  <table><tbody><tr><th>ห้อง</th><td>${esc(r?.n||'')} (จุ ${r?.cap||'-'} คน)</td></tr><tr><th>วันที่</th><td><b>${esc(b.from===b.to?dayFull(b.from):dayFull(b.from)+' – '+fullD(b.to))}</b></td></tr><tr><th>เวลา</th><td>${b.st}–${b.et} น.</td></tr><tr><th>ในนามของ</th><td>${esc(unitLabel(b.unit))}</td></tr><tr><th>ผู้จอง</th><td>${esc(who?.n||'')} · ${esc(who?.title||'')}</td></tr><tr><th>ผู้เข้าประชุม</th><td>${b.ppl} คน${r&&b.ppl>r.cap?' <span class="rt">เกินความจุ</span>':''}</td></tr>${b.note?`<tr><th>อุปกรณ์/หมายเหตุ</th><td>${esc(b.note)}</td></tr>`:''}${b.why?`<tr><th>เหตุผล</th><td>${esc(b.why)}</td></tr>`:''}<tr><th>ส่งคำขอ</th><td>${esc(b.at)}</td></tr></tbody></table>
  ${ap&&(b.status==='pending'||b.status==='ok')&&b.to>=TODAY?`<label><span>เหตุผล (กรณีไม่อนุมัติ)</span><input type="text" id="bwhy"></label>`:''}
  ${(b.hist||[]).length?`<details><summary>ประวัติการจอง ${b.hist.length} รายการ</summary><ol class="tl" style="margin-top:8px">${b.hist.map(([t,x])=>`<li><time>${esc(t)}</time>${esc(x)}</li>`).join('')}</ol></details>`:''}</div>
  <div class="act"><button class="btn ghost" data-act="close">ปิด</button><span style="display:flex;gap:8px;flex-wrap:wrap">
  ${(b.by===u.id||ap)&&(b.status==='pending'||b.status==='ok')&&b.to>=TODAY?`<button class="btn ghost" data-bedit="${b.id}">แก้ไขการจอง</button><button class="btn danger" data-bcancel="${b.id}">ยกเลิกการจอง</button>`:''}
  ${ap&&b.status==='pending'?`<button class="btn ghost" data-bno="${b.id}">ไม่อนุมัติ</button><button class="btn" data-bok="${b.id}">อนุมัติ</button>`:''}
  ${ap&&b.status==='ok'&&b.to>=TODAY?`<button class="btn danger" data-bundo="${b.id}">ยกเลิกการอนุมัติ</button><button class="btn ghost" data-bno="${b.id}">เปลี่ยนเป็นไม่อนุมัติ</button>`:''}
  ${ap&&b.status==='no'&&b.to>=TODAY?`<button class="btn danger" data-bundo="${b.id}">ยกเลิกผลไม่อนุมัติ</button><button class="btn" data-bok="${b.id}">เปลี่ยนเป็นอนุมัติ</button>`:''}</span></div>`);
  if(b.by===u.id&&(b.status==='ok'||b.status==='no')&&!b.seen){b.seen=1;save()}
}
function roomSeed(){
  const d=n=>add(n),B=(id,room,title,unit,by,from,to,st,et,ppl,status,note)=>({id,room,title,unit,by,from,to,st,et,ppl,status,note:note||'',at:thDate(),apBy:status==='ok'?placeGroup()?.head:'',seen:1});
  return [B('B1','r1','ประชุมผู้ปกครองนักเรียนชั้น ม.1','stu','t09',d(0),d(0),'08:30','12:00',220,'ok','ไมโครโฟน 4 ตัว'),
   B('B2','r4','ประชุมกลุ่มสาระการเรียนรู้คณิตศาสตร์','s2','t07',d(0),d(0),'13:00','15:00',8,'pending'),
   B('B3','r2','อบรมการใช้ระบบสารบรรณอิเล็กทรอนิกส์','off','t66',d(1),d(1),'09:00','12:00',60,'ok','โปรเจกเตอร์'),
   B('B4','r3','ประชุมคณะกรรมการสถานศึกษา','off','t04',d(2),d(2),'13:30','16:00',15,'ok'),
   B('B5','r1','ค่ายพัฒนาผู้เรียน','aca','t03',d(6),d(7),'08:00','16:30',300,'pending','เครื่องเสียงทั้งวัน'),
   B('B6','r2','ประชุมครูประจำชั้น','stu','t24',d(-2),d(-2),'15:30','16:30',40,'ok')];
}

/* ================= ข้อมูลส่วนตัว ================= */
const EDUL=['ปริญญาเอก','ปริญญาโท','ประกาศนียบัตรบัณฑิต','ปริญญาตรี','อนุปริญญา/ปวส.','มัธยมศึกษาตอนปลาย/ปวช.'];
const avHtml=(u,cls)=>u.photo?`<span class="${cls} ph-av"><img src="${esc(u.thumb||u.photo)}" alt=""></span>`:`<span class="${cls}">${esc(ini(u.n))}</span>`;
function pProf(){
  const u=ME(),P=V.pf||(V.pf={n:u.n,pos:posOf(u),rank:u.rank||'',title:u.title,tel:u.tel||'',em:u.em||'',edu:JSON.parse(JSON.stringify(u.edu||[])),line:u.line||'',s:u.s||''});
  const ph=V.ph;
  return `<div class="mtitle"><span class="ico">${I.user}</span><h1>ข้อมูลส่วนตัว</h1></div>
  <div class="two pf2"><div class="panel"><div class="ph"><h2>ข้อมูลทั่วไป</h2><p>ข้อมูลนี้ใช้ในใบลา ตราลงนาม และหน้าของฉัน</p></div><div class="pb" style="display:grid;gap:12px">
  <label><span>ชื่อ-นามสกุล (รวมคำนำหน้า)</span><input type="text" id="pf-n" value="${esc(P.n)}"></label>
  <label><span>ตำแหน่ง (ใช้ในใบลาและเอกสารทางการ)</span><select id="pf-pos">${POSL.map(x=>`<option${P.pos===x?' selected':''}>${x}</option>`).join('')}</select></label>
  <div class="f2"><label><span>วิทยฐานะ</span><input type="text" id="pf-rank" list="ranks" value="${esc(P.rank)}" placeholder="เช่น ครูชำนาญการ"><datalist id="ranks">${RANKS.map(r=>`<option value="${r}">`).join('')}</datalist></label>
  <label><span>ตำแหน่งงาน (ใช้แสดงและลงนาม)</span><input type="text" id="pf-title" value="${esc(P.title)}"></label></div>
  <div class="f2"><label><span>เบอร์โทร</span><input type="text" inputmode="tel" id="pf-tel" value="${esc(P.tel)}"></label><label><span>อีเมล</span><input type="email" id="pf-em" value="${esc(P.em)}"></label></div>
  <label><span>LINE ID (ถ้ามี)</span><input type="text" id="pf-line" value="${esc(P.line)}"></label>
  ${isTch(u)?`<label><span>กลุ่มสาระการเรียนรู้ที่สังกัด</span><select id="pf-s"><option value="">— ยังไม่ระบุ —</option>${S.subs.map(s=>`<option value="${s.id}"${P.s===s.id?' selected':''}>${esc(s.n)}</option>`).join('')}</select></label>`:''}
  <div class="hint">ฝ่ายและหน้าที่ในระบบ แก้ได้โดยสารบรรณกลางหรือผู้ดูแลระบบ: ${esc(dn(u.d))} · ${PTYP[typOf(u)]}</div>
  <div class="grp" style="margin-bottom:0">ประวัติการศึกษา</div>
  <div id="edu">${eduRows(P.edu)}</div>
  <div><button class="btn ghost sm" data-act="eduadd">+ เพิ่มวุฒิการศึกษา</button></div>
  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px"><button class="btn" data-act="pfsave">บันทึกข้อมูล</button><button class="btn ghost" data-act="pfreset">ยกเลิกการแก้ไข</button></div></div></div>
  <div class="panel"><div class="ph"><h2>รูปภาพ</h2><p>ใช้รูปครึ่งตัว รูปจะแสดงในกรอบแดงที่หน้าของฉัน และเป็นรูปโปรไฟล์ของคุณ</p></div><div class="pb" style="display:grid;gap:12px">
  <div class="phbox">${ph?`<img src="${ph.out}" alt="ตัวอย่างรูป">`:u.photo?`<img src="${esc(u.photo)}" alt="รูปปัจจุบัน">`:'<span class="hint">ยังไม่มีรูป</span>'}</div>
  <div class="drop"><b>เลือกรูป</b> <span class="hint">JPG หรือ PNG</span><input type="file" id="pf-photo" accept="image/*"></div>
  ${ph?`<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-act="phsave">ใช้รูปนี้</button><button class="btn ghost" data-act="phx">ยกเลิก</button></div>`:u.photo?'<div><button class="btn danger sm" data-act="phdel">ลบรูป</button></div>':''}
</div></div></div>`;
}
const eduRows=E=>E.map((e,i)=>`<div class="edu"><select data-edu="${i}:lv">${EDUL.map(l=>`<option${e.lv===l?' selected':''}>${l}</option>`).join('')}</select><input type="text" data-edu="${i}:deg" value="${esc(e.deg||'')}" placeholder="วุฒิ เช่น ค.บ."><input type="text" data-edu="${i}:major" value="${esc(e.major||'')}" placeholder="สาขาวิชา"><input type="text" data-edu="${i}:inst" value="${esc(e.inst||'')}" placeholder="สถาบัน"><input type="text" inputmode="numeric" data-edu="${i}:yr" value="${esc(e.yr||'')}" placeholder="ปีที่จบ"><button class="btn danger sm" data-edudel="${i}" aria-label="ลบวุฒินี้">ลบ</button></div>`).join('')||'<p class="hint" style="margin:0">ยังไม่มีข้อมูล</p>';
function plainImg(img){const M=640,sc=Math.min(1,M/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=img.width*sc;c.height=img.height*sc;c.getContext('2d').drawImage(img,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.85)}
function thumbOf(src){return new Promise(r=>{const im=new Image();im.onload=()=>{const s=160,c=document.createElement('canvas');c.width=s;c.height=s;const x=c.getContext('2d');x.fillStyle='#f3e3c0';x.fillRect(0,0,s,s);const w=im.width,hh=Math.min(im.height,w);x.drawImage(im,0,0,w,hh,0,0,s,s*hh/w);r(c.toDataURL('image/jpeg',.85))};im.src=src})}

/* ================= สื่อ แผน และวิจัย (ฝ่ายบริหารวิชาการ) ================= */
const MPT={plan:['แผนการจัดการเรียนรู้','#1d4ed8','#dbeafe'],post:['บันทึกหลังแผน','#0f766e','#ccfbf1'],media:['สื่อการเรียนรู้/นวัตกรรม','#b45309','#fef3c7'],res:['วิจัยในชั้นเรียน','#7c3aed','#ede9fe']};
const MST={none:['ยังไม่ส่ง','#4b5563','#f3f4f6'],wait:['รอตรวจรับ','#b45309','#fef3c7'],pass:['ผ่าน','#15803d','#dcfce7'],fix:['ปรับปรุง','#b91c1c','#fee2e2']};
const MPG=['g10','g8'];
const mpOffs=()=>[...new Set(MPG.flatMap(g=>gOf(g)?.mem||[]))].map(un).filter(Boolean);
const isMpOff=u=>MPG.some(g=>gOf(g)?.mem.includes(u.id));
const isMpView=u=>isMpOff(u)||u.r.includes('dir')||(u.r.includes('vice')&&(u.vd||[]).includes('aca'))||(u.r.includes('asst')&&(u.ad||[]).includes('aca'));
const curTerm=()=>{const d=new Date(),m=d.getMonth()+1,y=d.getFullYear()+543;return m>=5&&m<=10?'1/'+y:m>=11?'2/'+y:'2/'+(y-1)};
const termList=()=>{const [t,y]=curTerm().split('/').map(Number);return t===1?['2/'+y,'1/'+y,'2/'+(y-1),'1/'+(y-1)]:['1/'+(y+1),'2/'+y,'1/'+y,'2/'+(y-1)]};
const mpTeachers=()=>S.users.filter(u=>u.on&&isTch(u));
const mpOf=(rid,uid)=>S.mp.subs.find(s=>s.rid===rid&&s.by===uid);
const rnd=id=>S.mp.rounds.find(r=>r.id===id);
const mpStat=(rid,uid)=>mpOf(rid,uid)?.st||'none';
const mpOpen=()=>S.mp.rounds.filter(r=>r.st==='open');
const mpTodo=u=>isTch(u)?S.mp.rounds.filter(r=>r.st==='open'&&mpStat(r.id,u.id)==='none'||mpStat(r.id,u.id)==='fix').length:0;
const mpUnseen=u=>S.mp.subs.filter(s=>s.by===u.id&&s.seen===false).length;
const mpWait=()=>S.mp.subs.filter(s=>s.st==='wait');
const mpBadge=u=>mpTodo(u)+mpUnseen(u)+(isMpOff(u)?mpWait().length:0);
const rName=r=>`${MPT[r.type][0]} ภาคเรียนที่ ${r.term}`;
const mpChip=st=>st!=='none'?`<span class="mstp" style="--sc:${MST[st][1]}">${MST[st][0]}</span>`:`<span class="sp" style="--sc:${MST[st][1]};--sb:${MST[st][2]}">${MST[st][0]}</span>`;
const dueTxt=r=>{if(r.st!=='open')return 'ปิดรับแล้ว';const n=Math.round((new Date(r.due+'T00:00')-new Date(TODAY+'T00:00'))/864e5);return n>0?`เหลือ ${n} วัน`:n===0?'ครบกำหนดวันนี้':`เลยกำหนด ${-n} วัน`};
function mpTabs(u){const t=[];
  if(isTch(u))t.push(['send','ส่งงาน',mpTodo(u)],['hist','ประวัติและผลงาน',mpUnseen(u)]);
  if(isMpOff(u))t.push(['chk','ตรวจรับงาน',mpWait().length]);
  if(isMpView(u))t.push(['all','ภาพรวมครูทุกคน']);
  if(isMpOff(u))t.push(['rnd','รอบการส่งงาน']);
  return t}
function pMp(){
  const u=ME(),tabs=mpTabs(u);
  const head=`<div class="mtitle"><span class="ico">${I.book}</span><h1>แผนการเรียนรู้ สื่อ นวัตกรรม และวิจัย</h1><span class="chip">ฝ่ายบริหารวิชาการ</span></div>`;
  if(!tabs.length)return head+`<div class="panel"><div class="empty">ระบบนี้ใช้สำหรับครูส่งแผน สื่อ และวิจัย บัญชีของคุณไม่มีงานที่ต้องส่ง</div></div>`;
  if(!tabs.some(t=>t[0]===V.mtab))V.mtab=isMpOff(u)&&mpWait().length?'chk':tabs[0][0];
  const nav=head+`<nav class="sub" role="tablist">${tabs.map(t=>`<button role="tab" data-mtab="${t[0]}" aria-selected="${V.mtab===t[0]}">${t[1]}${t[2]?`<span class="n">${t[2]}</span>`:''}</button>`).join('')}</nav>`;
  return nav+{send:mpSend,hist:mpHist,chk:mpChk,all:mpAll,rnd:mpRnd}[V.mtab]();
}
/* ---- ครู: ส่งงาน ---- */
function mpSend(){
  const u=ME(),R=S.mp.rounds.filter(r=>r.st==='open'||mpStat(r.id,u.id)==='fix').slice().sort((a,b)=>a.due<b.due?-1:1);
  if(!R.some(r=>r.id===V.mrid))V.mrid=R[0]?.id||null;
  const r=rnd(V.mrid);
  const item=r=>{const st=mpStat(r.id,u.id),[n,c,bg]=MPT[r.type];return `<li class="it" role="option" style="--sc:${c};--sb:${bg}" data-mr="${r.id}" aria-selected="${V.mrid===r.id}" tabindex="0"><span class="no">ภาคเรียนที่ ${esc(r.term)}${r.type==='post'?' · ส่งย้อนหลัง':''}</span>${mpChip(st)}<span class="su">${esc(n)}${r.title?' · '+esc(r.title):''}</span><span class="fr">กำหนดส่ง ${esc(fullD(r.due))} · ${dueTxt(r)}</span></li>`};
  return `<div class="two"><section class="panel"><div class="ph"><h2>เปิดให้ส่งอยู่ตอนนี้</h2><p>เจ้าหน้าที่งานแผนการเรียนรู้ฯ เป็นผู้เปิดและปิดรับ</p></div>
  <ul class="list">${R.map(item).join('')||'<li class="empty">ยังไม่มีรอบที่เปิดให้ส่ง</li>'}</ul></section>
  <section class="panel"><div class="ph"><h2>${r?esc(rName(r)):'ส่งงาน'}</h2>${r?`<p>กำหนดส่ง ${esc(fullD(r.due))} · ${dueTxt(r)}${r.note?' · '+esc(r.note):''}</p>`:''}</div><div class="pb">${r?mpSendBody(r,u):'<div class="empty">เมื่อเจ้าหน้าที่เปิดรอบการส่ง รายการจะขึ้นทางซ้าย</div>'}</div></section></div>`;
}
function mpSendBody(r,u){
  const s=mpOf(r.id,u.id);
  if(s&&!V.mf)return mpDetail(s,'me');
  if(!V.mf||V.mf.rid!==r.id)V.mf={rid:r.id,title:s?.title||'',subj:s?.subj||'',cls:s?.cls||'',code:s?.code||'',grade:s?.grade||'',cr:s?.cr||'',ord:s?.ord||'',grp:u.s||'',note:'',files:[]};
  const f=V.mf,lab=r.type==='res'?'ชื่องานวิจัย':r.type==='media'?'ชื่อสื่อ/นวัตกรรม':'ชื่อหน่วย/เรื่อง';
  return `<div style="display:grid;gap:12px">${s?`<div class="place" style="margin:0">${s.st==='fix'?'กำลังแก้ไขเพื่อส่งฉบับปรับปรุง':'กำลังแก้ไขงานที่ส่ง'} (จะเป็นฉบับที่ ${s.ver+1}) · แก้ข้อมูล ลบไฟล์เดิม หรือแนบไฟล์ใหม่ได้</div>`:''}${s?.st==='fix'?`<div class="fb fix"><b>ข้อเสนอแนะให้ปรับปรุง</b><p>${esc(s.fb)}</p></div>`:''}
  ${r.type==='plan'?`<div class="f2"><label><span>รายวิชา</span><input type="text" id="mf-title" value="${esc(f.title)}" placeholder="เช่น การออกแบบและเทคโนโลยี 1"></label><label><span>รหัสวิชา</span><input type="text" id="mf-code" value="${esc(f.code)}" placeholder="เช่น ว21191"></label></div>
  <div class="f2"><label><span>ชั้นมัธยมศึกษาปีที่</span><select id="mf-grade"><option value="">— เลือก —</option>${[1,2,3,4,5,6].map(g=>`<option${String(f.grade)===String(g)?' selected':''}>${g}</option>`).join('')}</select></label><label><span>จำนวนหน่วยกิต</span><select id="mf-cr"><option value="">— เลือก —</option>${['0.5','1.0','1.5','2.0'].map(c=>`<option${f.cr===c?' selected':''}>${c}</option>`).join('')}</select></label></div>
  <div class="f2"><label><span>คำสั่งมอบหมายการสอนที่ (เจ้าหน้าที่ระบุ)</span><input type="text" value="${esc(r.ord||'ยังไม่ได้ระบุ')}" disabled></label><label><span>กลุ่มสาระการเรียนรู้</span><select id="mf-grp"><option value="">— เลือก —</option>${S.subs.map(x=>`<option value="${x.id}"${f.grp===x.id?' selected':''}>${esc(x.n.replace('กลุ่มสาระการเรียนรู้',''))}</option>`).join('')}</select></label></div>
  <p class="hint" style="margin:-4px 0 0">ข้อมูลนี้ใช้ทำบันทึกข้อความขออนุญาตใช้แผนการจัดการเรียนรู้ ดาวน์โหลดได้หลังกดส่ง</p>`:`<label><span>${lab}</span><input type="text" id="mf-title" value="${esc(f.title)}" placeholder="${r.type==='res'?'เช่น การพัฒนาทักษะการอ่านจับใจความ ม.2/1':'เช่น หน่วยที่ 1 ...'}"></label>
  <div class="f2"><label><span>รายวิชา/รหัสวิชา</span><input type="text" id="mf-subj" value="${esc(f.subj)}" placeholder="เช่น ท22101 ภาษาไทย 3"></label><label><span>ระดับชั้น/ห้อง</span><input type="text" id="mf-cls" value="${esc(f.cls)}" placeholder="เช่น ม.2/1–2/3"></label></div>`}
  <div><span class="hint">ไฟล์งาน (เลือกได้หลายไฟล์)</span><div class="files" style="margin-top:6px">${f.files.map((x,i)=>`<div class="fl">${I.file}<span><b>${fLink(x)}</b><br><span class="hint">${kb(x.size)}</span></span><button class="btn danger sm" data-mfdel="${i}" style="margin-left:auto">ลบ</button></div>`).join('')}</div>
  <div class="drop" style="margin-top:6px"><b>แนบไฟล์</b> <span class="hint">PDF Word รูป หรือวิดีโอ</span><input type="file" id="mf-files" multiple></div></div>
  <label><span>หมายเหตุถึงเจ้าหน้าที่ (ถ้ามี)</span><input type="text" id="mf-note" value="${esc(f.note)}"></label>
  <div class="place">ส่งถึงเจ้าหน้าที่งานแผนการเรียนรู้ สื่อ นวัตกรรม และวิจัย</div>
  <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-act="mfsend">${s?.st==='fix'?'ส่งฉบับปรับปรุง':s?'ส่งอีกครั้ง':'ส่งงาน'}</button>${s?'<button class="btn ghost" data-act="mfx">ยกเลิกการแก้ไข</button>':''}</div></div>`;
}
/* ---- รายละเอียดงานที่ส่ง ---- */
function mpDetail(s,mode){
  const r=rnd(s.rid),t=un(s.by),[tn,tc,tb]=MPT[r.type],late=s.d>r.due,u=ME(),off=isMpOff(u);
  if(s.by===u.id&&s.seen===false){s.seen=true;save()}
  let act='';
  if(mode==='me'){
    if(s.st==='wait'&&(r.st==='open'||s.ver>1))act=`<button class="btn ghost" data-act="mfedit">แก้ไขข้อมูลแล้วส่งอีกครั้ง</button>${r.st==='open'&&s.ver===1?`<button class="btn danger" data-mfw="${s.id}">ถอนการส่ง</button>`:''}`;
    if(s.st==='fix')act=`<button class="btn" data-act="mfedit">แก้ไขข้อมูลแล้วส่งฉบับปรับปรุง</button>`;
  }
  if(off&&mode!=='me'){
    if(s.st==='wait')act=`<label style="flex-basis:100%"><span>ข้อเสนอแนะ (ต้องกรอกเมื่อให้ปรับปรุง)</span><textarea id="mfb" rows="3" placeholder="เช่น ขาดการวัดและประเมินผล ให้เพิ่มเกณฑ์การให้คะแนน">${esc(V.mfb||'')}</textarea></label><button class="btn" data-mok="${s.id}">ลงรับ · ผ่าน</button><button class="btn ghost" data-mfix="${s.id}">ให้ปรับปรุง</button>`;
    else if(s.st!=='wait')act=`<button class="btn danger" data-mundo="${s.id}">ยกเลิกผลการตรวจ</button>`;
  }
  return `<div class="dh mpdh">${s.st!=='none'?`<span class="mstp big" style="--sc:${MST[s.st][1]}">${MST[s.st][0]}</span>`:mpChip(s.st)} <span class="sp" style="--sc:${tc};--sb:${tb}">${esc(tn)}</span>${late?' <span class="chip off">ส่งหลังกำหนด</span>':''}<h3 style="margin-top:8px">${esc(s.title)}</h3>
  <div class="meta">${esc(t?.n||'')} · ${esc(S.subs.find(x=>x.id===t?.s)?.n||'ยังไม่ระบุกลุ่มสาระการเรียนรู้')}</div></div>
  <div class="sec" style="display:grid;gap:4px"><div class="pr"><span>รอบ</span><b>${esc(rName(r))}</b></div>${s.subj?`<div class="pr"><span>รายวิชา</span><b>${esc(s.subj)}</b></div>`:''}${s.cls?`<div class="pr"><span>ชั้น</span><b>${esc(s.cls)}</b></div>`:''}<div class="pr"><span>ส่งเมื่อ</span><b>${esc(s.at)}${s.ver>1?' · ฉบับที่ '+s.ver:''}</b></div>${s.note?`<div class="pr"><span>หมายเหตุ</span><b>${esc(s.note)}</b></div>`:''}</div>
  ${r.type==='plan'&&(s.by===u.id||isMpView(u))?(()=>{const ms=memoSt(s),nm=s.memo&&S.nums.find(n=>n.id===s.memo.id);return `<div class="sec"><h4>บันทึกข้อความขออนุญาตใช้แผน</h4>${ms==='none'?`<p class="hint" style="margin:0 0 8px">ยังไม่ได้ออกเลข กดปุ่มด้านล่างเพื่อขอเลขจากงานธุรการและส่งสารบรรณกลางลงรับ</p><button class="btn" data-mpdoc="${s.id}">ขอเลขและส่งลงรับ</button>`:ms==='wait'?`<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><span class="sp" style="--sc:#b45309;--sb:#fef3c7">รอสารบรรณลงรับ</span><span class="hint">เลขบันทึก ${esc(nm?numS(nm):'')}</span></div><p class="hint" style="margin:8px 0 0">สารบรรณกลางลงรับแล้วจึงดาวน์โหลดได้</p>`:`<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px"><span class="sp" style="--sc:#15803d;--sb:#dcfce7">สารบรรณกลางลงรับแล้ว · เลขรับ ${esc(s.memo.rno+'/'+s.memo.ry)}</span><span class="hint">เลขบันทึก ${esc(nm?numS(nm):'')}</span></div><button class="btn gold" data-mpdoc="${s.id}">ดาวน์โหลดบันทึกข้อความ (.docx)</button>`}</div>`})():''}
  <div class="sec"><h4>ไฟล์</h4><div class="files">${s.files.map(x=>`<div class="fl">${I.file}<span><b>${fLink(x)}</b><br><span class="hint">${kb(x.size)}</span></span></div>`).join('')}</div></div>
  ${s.fb&&s.st!=='wait'?`<div class="sec"><div class="fb ${s.st}"><b>${s.st==='fix'?'ข้อเสนอแนะให้ปรับปรุง':'ข้อเสนอแนะ'} · ${esc(short(un(s.chkBy)?.n||''))}</b><p>${esc(s.fb)}</p></div></div>`:''}
  ${act?`<div class="sec" style="display:flex;gap:8px;flex-wrap:wrap">${act}</div>`:''}
  <div class="sec"><h4>ประวัติ</h4><ol class="tl">${s.log.map(([a,x])=>`<li><time>${esc(a)}</time>${esc(x)}</li>`).join('')}</ol></div>`;
}
/* ---- ครู: ประวัติ ---- */
function mpHist(){
  const u=ME(),L=S.mp.subs.filter(s=>s.by===u.id&&(!V.mht||rnd(s.rid).type===V.mht));
  const terms=[...new Set(L.map(s=>rnd(s.rid).term))].sort((a,b)=>{const [x,y]=a.split('/'),[p,q]=b.split('/');return q-y||p-x});
  const s=S.mp.subs.find(x=>x.id===V.msel&&x.by===u.id);
  const cnt=k=>S.mp.subs.filter(x=>x.by===u.id&&x.st==='pass'&&(!k||rnd(x.rid).type===k)).length;
  return `<div class="legend">${[['','ทุกประเภท'],...Object.entries(MPT).map(([k,v])=>[k,v[0]])].map(([k,n])=>`<button class="lgb" style="--sc:${k?MPT[k][1]:'var(--wine2)'}" data-mht="${k}" aria-pressed="${(V.mht||'')===k}"><b>${cnt(k)}</b><span>${n}<br><small class="hint">ผ่านแล้ว</small></span></button>`).join('')}</div>
  <div class="two"><section class="panel"><div class="ph"><h2>ผลงานที่ส่งย้อนหลัง</h2></div><ul class="list">${terms.map(t=>`<li class="grp" style="margin:6px 4px 0">ภาคเรียนที่ ${esc(t)}</li>`+L.filter(x=>rnd(x.rid).term===t).map(x=>{const r=rnd(x.rid),[n,c,bg]=MPT[r.type];return `<li class="it" role="option" style="--sc:${c};--sb:${bg}" data-ms="${x.id}" aria-selected="${V.msel===x.id}" tabindex="0"><span class="no">${esc(n)}</span>${mpChip(x.st)}<span class="su">${esc(x.title)}${x.seen===false?' <span class="chip ok">ผลใหม่</span>':''}</span><span class="fr">ส่ง ${esc(x.at)}</span></li>`}).join('')).join('')||'<li class="empty">ยังไม่มีผลงานที่ส่ง</li>'}</ul></section>
  <section class="panel"><div class="ph"><h2>รายละเอียด</h2></div><div class="pb">${s?mpDetail(s,'me'):'<div class="empty">เลือกผลงานทางซ้าย</div>'}</div></section></div>`;
}
/* ---- เจ้าหน้าที่: ตรวจรับ ---- */
function mpChk(){
  const f=V.mcf||'wait',L=S.mp.subs.filter(s=>s.st===f).sort((a,b)=>a.d<b.d?(f==='wait'?-1:1):(f==='wait'?1:-1));
  const s=S.mp.subs.find(x=>x.id===V.msel);
  return `<div class="legend">${['wait','fix','pass'].map(k=>`<button class="lgb" style="--sc:${MST[k][1]}" data-mcf="${k}" aria-pressed="${f===k}"><b>${S.mp.subs.filter(x=>x.st===k).length}</b><span>${k==='fix'?'ส่งกลับให้ปรับปรุง':MST[k][0]}</span></button>`).join('')}</div>
  <div class="two"><section class="panel"><div class="ph"><h2>${f==='wait'?'งานรอตรวจรับ (เก่าสุดก่อน)':MST[f][0]}</h2></div><ul class="list">${L.map(x=>{const r=rnd(x.rid),[n,c,bg]=MPT[r.type];return `<li class="it" role="option" style="--sc:${c};--sb:${bg}" data-ms="${x.id}" aria-selected="${V.msel===x.id}" tabindex="0"><span class="no">${esc(un(x.by)?.n||'')}</span>${mpChip(x.st)}<span class="su">${esc(n)} · ${esc(x.title)}</span><span class="fr">ภาคเรียนที่ ${esc(r.term)} · ส่ง ${esc(x.at)}${x.d>r.due?' · ส่งหลังกำหนด':''}</span></li>`}).join('')||'<li class="empty">ไม่มีรายการ</li>'}</ul></section>
  <section class="panel"><div class="ph"><h2>ตรวจรับงาน</h2></div><div class="pb">${s?mpDetail(s,'chk'):'<div class="empty">เลือกงานทางซ้ายเพื่อตรวจ</div>'}</div></section></div>`;
}
/* ---- ผู้บริหาร/เจ้าหน้าที่: ภาพรวม ---- */
function mpAll(){
  const terms=[...new Set([curTerm(),...S.mp.rounds.map(r=>r.term)])].sort(tSort);
  if(!terms.includes(V.mat))V.mat=curTerm();if(!V.mty||!MPT[V.mty])V.mty='plan';
  const r=S.mp.rounds.find(x=>x.term===V.mat&&x.type===V.mty);V.mar=r?.id;
  const pick=`<div class="panel"><div class="pb" style="display:grid;gap:12px"><label style="max-width:320px"><span>ภาคเรียน/ปีการศึกษา</span><select id="mat">${terms.map(t=>`<option value="${t}"${t===V.mat?' selected':''}>ภาคเรียนที่ ${t}${t===curTerm()?' (ปัจจุบัน)':''}</option>`).join('')}</select></label>
  <div><span class="hint">ดูงานประเภท</span><div class="ntypes" style="margin-top:4px">${Object.entries(MPT).map(([k,[n,c,bg]])=>{const has=S.mp.rounds.some(x=>x.term===V.mat&&x.type===k);return `<button class="ntb" data-mty="${k}" aria-pressed="${V.mty===k}" style="--sc:${c};--sb:${bg}"><b>${n}</b><span>${has?'มีรอบส่ง':'ยังไม่เปิดรอบ'}</span></button>`}).join('')}</div></div></div></div>`;
  if(!r)return pick+`<div class="panel"><div class="empty">ภาคเรียนที่ ${esc(V.mat)} ยังไม่ได้เปิดรอบส่ง${esc(MPT[V.mty][0])}</div></div>`;
  const T=mpTeachers(),stc=k=>T.filter(u=>mpStat(r.id,u.id)===k).length,f=V.maf||'';
  const groups=[...S.subs.map(s=>[s.n,T.filter(u=>u.s===s.id)]),['ยังไม่ระบุกลุ่มสาระการเรียนรู้',T.filter(u=>!u.s||!S.subs.some(s=>s.id===u.s))]];
  const row=u=>{const s=mpOf(r.id,u.id),st=s?.st||'none';if(f&&st!==f)return '';return `<tr${s?` data-mrow="${s.id}" class="clk" tabindex="0"`:''}><td><b>${esc(u.n)}</b></td><td><span class="sp" style="--sc:${MST[st][1]};--sb:${MST[st][2]}">${MST[st][0]}</span>${s&&s.d>r.due?' <span class="chip off">ช้า</span>':''}</td><td>${s?esc(s.title):'—'}</td><td>${s?esc(s.at):'—'}</td><td>${s?.chkBy?esc(short(un(s.chkBy)?.n||'')):'—'}</td></tr>`};
  return pick+`<div class="panel"><div class="pb" style="display:grid;gap:12px"><div><b>${esc(rName(r))}</b>${r.title?' · '+esc(r.title):''} <span class="chip ${r.st==='open'?'ok':'off'}">${r.st==='open'?'เปิดรับ':'ปิดรับแล้ว'}</span></div>
  <div class="legend" style="margin:0">${[['','ทั้งหมด',T.length,'var(--wine2)'],...['pass','wait','fix','none'].map(k=>[k,MST[k][0],stc(k),MST[k][1]])].map(([k,n,c,col])=>`<button class="lgb" style="--sc:${col}" data-maf="${k}" aria-pressed="${f===k}"><b>${c}</b><span>${n}</span></button>`).join('')}</div>
  <div class="bar3" aria-label="ส่งแล้ว ${T.length-stc('none')} จาก ${T.length} คน">${['pass','wait','fix'].map(k=>`<i style="width:${T.length?stc(k)/T.length*100:0}%;background:${MST[k][1]}"></i>`).join('')}</div><span class="hint">ส่งแล้ว ${T.length-stc('none')} จาก ${T.length} คน · กำหนดส่ง ${esc(fullD(r.due))} · ${dueTxt(r)}</span></div></div>
  ${groups.map(([n,L])=>{const rows=L.map(row).join('');return rows?`<div class="grp" style="margin-top:18px">${esc(n)} <span class="hint">ส่งแล้ว ${L.filter(u=>mpOf(r.id,u.id)).length}/${L.length}</span></div><div class="panel"><div class="scroll"><table class="stack mpt"><colgroup><col style="width:24%"><col style="width:14%"><col style="width:32%"><col style="width:17%"><col style="width:13%"></colgroup><thead><tr><th>ครู</th><th>สถานะ</th><th>ชื่อผลงาน</th><th>ส่งเมื่อ</th><th>ผู้ตรวจ</th></tr></thead><tbody>${rows}</tbody></table></div></div>`:''}).join('')||'<p class="hint">ไม่มีรายชื่อในสถานะนี้</p>'}`;
}
/* ---- เจ้าหน้าที่: รอบการส่ง ---- */
function mpRnd(){
  const f=V.mr||(V.mr={id:'',type:'plan',term:curTerm(),title:'',due:'',note:''});
  const R=S.mp.rounds.slice().sort((a,b)=>(a.st==='open'?0:1)-(b.st==='open'?0:1)||(a.due<b.due?1:-1)),T=mpTeachers().length;
  return `<div class="two"><section class="panel"><div class="ph"><h2>${f.id?'แก้ไขรอบการส่ง':'เปิดรอบการส่งใหม่'}</h2><p>ส่งภาคเรียนละ 1 ครั้งต่อประเภท ครูจะเห็นปุ่มส่งเมื่อรอบเปิดรับ</p></div><div class="pb" style="display:grid;gap:12px">
  <div><span class="hint">ประเภทงาน</span><div class="ntypes" style="margin-top:4px">${Object.entries(MPT).map(([k,[n,c,bg]])=>`<button class="ntb" data-mrt="${k}" aria-pressed="${f.type===k}" style="--sc:${c};--sb:${bg}"><b>${n}</b>${k==='post'?'<span>ส่งย้อนหลังได้</span>':''}</button>`).join('')}</div></div>
  <div class="f2"><label><span>ภาคเรียน</span><select id="mr-term">${termList().map(t=>`<option${f.term===t?' selected':''}>${t}</option>`).join('')}</select></label><label><span>กำหนดส่ง</span><input type="date" id="mr-due" value="${f.due}"></label></div>
  ${f.type==='plan'?`<label><span>คำสั่งมอบหมายการสอนที่ (ใช้ในบันทึกขออนุญาตใช้แผนของครูทุกคน)</span><input type="text" id="mr-ord" value="${esc(f.ord||'')}" placeholder="เช่น 493/2569"></label>`:''}
  <label><span>ชื่อรอบ (ถ้ามี)</span><input type="text" id="mr-title" value="${esc(f.title)}" placeholder="เช่น แผนฯ ครึ่งภาคแรก"></label>
  <label><span>คำชี้แจงถึงครู (ถ้ามี)</span><input type="text" id="mr-note" value="${esc(f.note)}" placeholder="เช่น ส่งเป็นไฟล์ PDF รวมเล่ม"></label>
  ${S.mp.rounds.some(r=>r.id!==f.id&&r.type===f.type&&r.term===f.term)?'<div class="place">ภาคเรียนนี้มีรอบประเภทนี้อยู่แล้ว ระบบให้มีได้ 1 รอบต่อภาคเรียน</div>':''}
  <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" data-act="mrsave">${f.id?'บันทึกการแก้ไข':'เปิดรับการส่ง'}</button>${f.id?'<button class="btn ghost" data-act="mrx">ยกเลิกการแก้ไข</button>':''}</div></div></section>
  <section class="panel"><div class="ph"><h2>รอบการส่งทั้งหมด</h2></div><ul class="list">${R.map(r=>{const [n,c,bg]=MPT[r.type],L=S.mp.subs.filter(s=>s.rid===r.id);return `<li class="it" style="--sc:${c};--sb:${bg};cursor:default"><span class="no">ภาคเรียนที่ ${esc(r.term)} · กำหนดส่ง ${esc(fullD(r.due))}</span><span class="chip ${r.st==='open'?'ok':'off'}">${r.st==='open'?'เปิดรับ':'ปิดรับแล้ว'}</span><span class="su">${esc(n)}${r.title?' · '+esc(r.title):''}${r.type==='plan'?` · คำสั่งที่ ${esc(r.ord||'ยังไม่ระบุ')}`:''}</span><span class="fr">ส่งแล้ว ${L.length}/${T} · ผ่าน ${L.filter(s=>s.st==='pass').length} · รอตรวจ ${L.filter(s=>s.st==='wait').length} · ปรับปรุง ${L.filter(s=>s.st==='fix').length}</span>
  <span class="fr" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">${r.st==='open'?`<button class="btn danger sm" data-mrc="${r.id}">ปิดรับ</button>`:`<button class="btn sm" data-mro="${r.id}">เปิดรับอีกครั้ง</button>`}<button class="btn ghost sm" data-mre="${r.id}">แก้ไข</button><button class="btn ghost sm" data-mrv="${r.id}">ดูภาพรวม</button>${L.length?'':`<button class="btn danger sm" data-mrd="${r.id}">ลบ</button>`}</span></li>`}).join('')||'<li class="empty">ยังไม่มีรอบ</li>'}</ul></section></div>`;
}
function mpSeed(){
  const y=BE,R=[['m1','plan','1/'+y,'2026-06-15','closed'],['m2','media','1/'+y,'2026-09-15','closed'],['m3','res','1/'+y,'2026-09-30','closed'],['m4','post','1/'+y,'2026-12-25','open'],['m5','plan','2/'+y,'2026-12-20','open']];
  const rounds=R.map(([id,type,term,due,st])=>({id,type,term,due,st,title:'',note:type==='post'?'บันทึกหลังการจัดการเรียนรู้ของภาคเรียนที่ผ่านมา':'',ord:type==='plan'?(term==='2/'+y?'493/':'210/')+y:'',by:'t21'}));
  const mk=(id,rid,by,title,subj,cls,d,st,fb,ver)=>{const at=thd(d)+' 10:15',log=[[at,'ส่งงาน'+(ver>1?' (ฉบับที่ '+ver+')':'')]];if(st!=='wait')log.push([thd(d)+' 15:40',(st==='pass'?'ลงรับ · ผ่าน':'ให้ปรับปรุง')+' โดย '+short(un('t21')?.n||'')]);
    return {id,rid,by,title,subj,cls,note:'',files:[{name:title.slice(0,30)+'.pdf',size:1800000+id.length*90000}],d,at,st,fb,chkBy:st==='wait'?'':'t21',ver,log,seen:true}};
  const subs=[mk('x1','m1','t15','หน่วยที่ 1 การอ่านจับใจความ','ท22101 ภาษาไทย 3','ม.2/1–2/3','2026-06-10','pass','',1),
   mk('x2','m2','t15','บัตรคำศัพท์ออนไลน์ Wordwall','ท22101 ภาษาไทย 3','ม.2','2026-09-12','pass','สื่อใช้งานได้ดี ควรแนบลิงก์ด้วย',1),
   mk('x3','m3','t15','การพัฒนาการอ่านจับใจความด้วยแผนผังความคิด','ท22101','ม.2/1','2026-09-29','pass','',2),
   mk('x4','m1','t12','หน่วยที่ 2 หลักภาษา','ท21101','ม.1','2026-06-12','pass','',1),
   mk('x5','m5','t12','หน่วยที่ 1 วรรณคดีและวรรณกรรม','ท21102','ม.1/1–1/4','2026-12-08','wait','',1),
   mk('x6','m5','t16','หน่วยที่ 1 จำนวนจริง','ค31101','ม.4','2026-12-09','wait','',1),
   mk('x7','m5','t13','แผนแนะแนว ม.3','ก23902','ม.3','2026-12-05','fix','ยังไม่มีการวัดและประเมินผล ให้เพิ่มเกณฑ์การให้คะแนน และใบงานท้ายแผน',1),
   mk('x8','m4','t19','บันทึกหลังสอน ภาคเรียนที่ 1','ว21101','ม.1','2026-12-07','wait','',1),
   mk('x9','m1','t37','หน่วยที่ 1 การออกแบบสื่อดิจิทัล','ง22101','ม.2','2026-06-14','pass','',1),
   mk('x10','m5','t37','หน่วยที่ 3 การตัดต่อวิดีโอ','ง22102','ม.2','2026-12-01','pass','',1)];
  subs[2].log.splice(1,0,[thd('2026-09-20')+' 14:00','ให้ปรับปรุง โดย '+short(un('t21')?.n||'')+': เพิ่มการวิเคราะห์ผลก่อนและหลัง'],[thd('2026-09-29')+' 10:15','ส่งฉบับปรับปรุง (ฉบับที่ 2)']);subs[2].log.splice(3,1);
  return {rounds,subs};
}

const thNum=v=>String(v??'').replace(/[0-9]/g,d=>'๐๑๒๓๔๕๖๗๘๙'[d]);

/* ตัดขอบว่างรอบลายเซ็น ให้ลายเซ็นเต็มกรอบ (ใหญ่ขึ้นโดยไม่เปลี่ยนขนาดกรอบ) */
const SIGT={};
function sigTrim(src,mode){
  if(typeof src!=='string'||!src.startsWith('data:image'))return Promise.resolve(src);
  const ck=(mode||'')+src.length+src.slice(-64);if(SIGT[ck])return SIGT[ck];
  return SIGT[ck]=new Promise(res=>{const im=new Image();im.onload=()=>{try{
    const W=im.naturalWidth,H=im.naturalHeight;if(!W||!H)return res(src);
    const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(im,0,0);
    const d=x.getImageData(0,0,W,H).data;let x0=W,y0=H,x1=-1,y1=-1;
    for(let y=0;y<H;y++)for(let xx=0;xx<W;xx++){const i=(y*W+xx)*4;if(d[i+3]>24&&!(d[i]>232&&d[i+1]>232&&d[i+2]>232)){if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(y<y0)y0=y;if(y>y1)y1=y}}
    if(x1<0)return res(src);
    const pd=Math.round(Math.max(x1-x0,y1-y0)*.03)+2;x0=Math.max(0,x0-pd);y0=Math.max(0,y0-pd);x1=Math.min(W-1,x1+pd);y1=Math.min(H-1,y1+pd);if(mode==='x'){y0=0;y1=H-1}
    const w=x1-x0+1,h=y1-y0+1;if(w>=W-4&&h>=H-4)return res(src);
    const o=document.createElement('canvas');o.width=w;o.height=h;o.getContext('2d').drawImage(c,x0,y0,w,h,0,0,w,h);res(o.toDataURL('image/png'))
  }catch(e){res(src)}};im.onerror=()=>res(src);im.src=src});
}
async function sigTrimAll(){
  if(S.sigTrimV===1)return;const jobs=[];
  const walk=o=>{if(!o||typeof o!=='object')return;if(Array.isArray(o)){o.forEach(walk);return}
    for(const k in o){const v=o[k];if(k==='sig'&&typeof v==='string'&&v.startsWith('data:image'))jobs.push(sigTrim(v).then(t=>{o[k]=t}));else if(v&&typeof v==='object')walk(v)}};
  walk(S);
  await Promise.all(jobs);S.sigTrimV=1;save();render();
}
function dotTime(root){if(!root||root.nodeType!==1)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentElement?.tagName||'')?2:1});let n;while(n=w.nextNode()){const v=n.nodeValue;if(v.indexOf(':')>-1){const r=dotT(v);if(r!==v)n.nodeValue=r}}}
function thaiPaper(root){(root.matches&&root.matches('.paper')?[root]:[...root.querySelectorAll?root.querySelectorAll('.paper'):[]]).forEach(pp=>{const w=document.createTreeWalker(pp,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())if(/[0-9]/.test(n.nodeValue))n.nodeValue=thNum(n.nodeValue)})}
try{new MutationObserver(ms=>{for(const m of ms){const t=m.target.nodeType===3?m.target.parentElement:m.target;if(!t)continue;dotTime(t);try{tdpEnhance(t.nodeType===1?t:t.parentElement)}catch(e){}try{cselEnhance(t.nodeType===1?t:t.parentElement)}catch(e){}const pp=t.closest&&t.closest('.paper');if(pp)thaiPaper(pp);else m.addedNodes.forEach(x=>{if(x.nodeType===1)thaiPaper(x)})}}).observe(document.documentElement,{subtree:true,childList:true,characterData:true})}catch(e){}
try{dotTime(document.body);tdpEnhance(document.body)}catch(e){}
function mpIssueMemo(sb){const r=rnd(sb.rid);let nm=sb.memo&&S.nums.find(n=>n.id===sb.memo.id&&n.st==='ok');if(nm)return nm;
  nm={id:'n'+Date.now(),type:'memo',no:nextNum('memo'),ry:BE,su:'ขออนุญาตใช้แผนการจัดการเรียนรู้ '+(sb.code||'')+' '+(sb.title||'')+' ภาคเรียนที่ '+r.term,to:'ผู้อำนวยการโรงเรียน',by:sb.by,date:thDate(),dv:TODAY,at:now(),st:'ok',src:'mp'};
  S.nums.unshift(nm);sb.memo={id:nm.id,at:now()};sb.log.push([now(),'ออกเลขบันทึกข้อความ '+numS(nm)+' จากงานธุรการ · ส่งสารบรรณกลางลงรับ']);return nm}
const memoSt=sb=>!sb.memo?'none':sb.memo.rno?'rcv':'wait';
let JSZ=null;const PLANTPL='assets/templates/plan-memo.docx';
async function mpMemo(sb){
  const r=rnd(sb.rid),u=un(sb.by),grp=S.subs.find(x=>x.id===u?.s),head=un(grp?.head),[t,ty]=r.term.split('/');
  const nm=sb.memo&&S.nums.find(n=>n.id===sb.memo.id);if(!nm||!sb.memo.rno){toast('รอสารบรรณกลางลงรับก่อนจึงจะดาวน์โหลดได้');return}
  const d=pd(nm.dv||TODAY),noTxt=nm.no+'/'+nm.ry,rc=sb.memo;
  try{if(!JSZ)JSZ=window.JSZip;
    const z=await JSZ.loadAsync(await (await fetch(PLANTPL)).arrayBuffer());let x=await z.file('word/document.xml').async('string');
    const xe=v=>String(v??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    const M={NO:noTxt,SNO:rc.rno+'/'+rc.ry,SORG:SCHOOL,SDATE:rc.rdate,STIME:(rc.rtime||'').replace(/ น\.$/,''),SBY:short(un(rc.rby)?.n||''),D:d.d,M:MON[d.m-1],Y:d.y,T:t,TY:ty,NAME:u?.n||'',POS:sigTitle(u),GRP:grp?grp.n.replace('กลุ่มสาระการเรียนรู้',''):'',ORD:r.ord||sb.ord||'',GRADE:sb.grade,COURSE:sb.title,CODE:sb.code,CR:sb.cr,HEAD:head?.n||''};Object.keys(M).forEach(k=>M[k]=dotT(M[k]));
    x=x.replace(/\{([A-Z]+)\}/g,(m,k)=>k in M?xe(M[k]):m).replace(/(<w:t[^>]*>)([^<]*)(<\/w:t>)/g,(m,a,b,c)=>a+thNum(b)+c);z.file('word/document.xml',x);
    const blob=await z.generateAsync({type:'blob',mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}),fn=`บันทึกขออนุญาตใช้แผน ${sb.code} ${short(u?.n||'')}.docx`;
    if(DLS){DLS.save({filename:fn,data:blob}).then(()=>toast('ดาวน์โหลดแล้ว'),e=>toast(e&&e.code==='declined'?'ยกเลิกการดาวน์โหลด':'ดาวน์โหลดไม่ได้ ลองใหม่อีกครั้ง'));return}
    const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);toast('ดาวน์โหลดแล้ว')
  }catch(e){toast('สร้างไฟล์ไม่ได้ ลองใหม่อีกครั้ง')}
}
function imemoView(){
  const A=(S.mp?S.mp.subs:[]).filter(x=>x.memo),yrs=[...new Set([BE,...A.map(x=>x.memo.ry||S.nums.find(n=>n.id===x.memo.id)?.ry||BE)])].sort((a,b)=>b-a);if(!yrs.includes(V.imy))V.imy=BE;
  const yOf=x=>x.memo.ry||S.nums.find(n=>n.id===x.memo.id)?.ry||BE,L=A.filter(x=>!x.memo.rno||yOf(x)===V.imy).sort((a,b)=>(!a.memo.rno?0:1)-(!b.memo.rno?0:1)||((b.memo.rno||0)-(a.memo.rno||0))),f=V.imf||'wait',q=(V.imq||'').trim();
  let FL=L.filter(x=>f==='all'||(f==='wait'?!x.memo.rno:!!x.memo.rno));if(q)FL=FL.filter(x=>((un(x.by)?.n||'')+' '+(x.code||'')+' '+(x.title||'')+' '+(x.memo.rno||'')+' '+(S.nums.find(n=>n.id===x.memo.id)?.no||'')).includes(q));
  const PS=20,np=Math.max(1,Math.ceil(FL.length/PS));V.impg=Math.min(V.impg||1,np);const PL=FL.slice((V.impg-1)*PS,V.impg*PS);
  const row=x=>{const nm=S.nums.find(n=>n.id===x.memo.id),r=rnd(x.rid),u=un(x.by);return `<li class="it" style="--sc:${x.memo.rno?'#15803d':'#b45309'};--sb:${x.memo.rno?'#dcfce7':'#fef3c7'};cursor:default"><span class="no">${esc(nm?numS(nm):'')} · ${esc(x.memo.at||'')}</span><span class="sp">${x.memo.rno?'ลงรับแล้ว · เลขรับ '+esc(x.memo.rno+'/'+x.memo.ry):'รอสารบรรณลงรับ'}</span><span class="su">ขออนุญาตใช้แผนการจัดการเรียนรู้ ${esc(x.code||'')} ${esc(x.title||'')}</span><span class="fr">${esc(u?.n||'')} · ภาคเรียนที่ ${esc(r.term)}${x.memo.rno?' · รับเมื่อ '+esc(x.memo.rdate+' '+x.memo.rtime)+' โดย '+esc(short(un(x.memo.rby)?.n||'')):''}</span>${x.memo.rno?'':`<span class="fr" style="margin-top:6px"><button class="btn sm" data-imrcv="${x.id}">ลงรับ · ออกเลขรับ ${nextRno()}/${BE}</button></span>`}</li>`};
  return `<div class="legend">${[['wait','รอสารบรรณลงรับ','#b45309'],['rcv','ลงรับแล้ว','#15803d'],['all','ทั้งหมด','#4b5563']].map(([k,n,c])=>`<button class="lgb" style="--sc:${c}" data-imf="${k}" aria-pressed="${f===k}">${k==='wait'?`<b>${A.filter(x=>!x.memo.rno).length}</b>`:''}<span>${n}</span></button>`).join('')}</div>
  <div class="panel"><div class="ph"><h2>${f==='wait'?'บันทึกภายในรอลงรับ':f==='rcv'?'ประวัติบันทึกภายในที่ลงรับแล้ว':'บันทึกภายในทั้งหมด'}</h2><p>บันทึกที่ครูขอเลขจากงานธุรการแล้ว ลงรับในทะเบียนหนังสือรับเล่มเดียวกับหนังสือภายนอก ไม่ต้องเกษียนเสนอ ผอ. ในระบบ ลงรับแล้วครูดาวน์โหลดบันทึกที่มีตราเลขรับไปเสนอลงนามได้ทันที</p></div><div class="srch"><label class="yrp"><span>ปีทะเบียน (พ.ศ.)</span><select id="imy">${yrs.map(y=>`<option value="${y}"${y===V.imy?' selected':''}>${y}${y===BE?' (ปีปัจจุบัน)':''}</option>`).join('')}</select></label><input type="search" id="imq" value="${esc(V.imq||'')}" placeholder="ค้นหาชื่อครู รายวิชา เลขบันทึก หรือเลขรับ" aria-label="ค้นหาบันทึกภายใน"><span class="hint">${FL.length?`แสดง ${(V.impg-1)*PS+1}–${(V.impg-1)*PS+PL.length} จาก ${FL.length} รายการ`:''}</span></div>
  <ul class="list">${PL.map(row).join('')||'<li class="empty">ไม่มีรายการ</li>'}</ul>${np>1?`<nav class="pager"><button data-impg="${V.impg-1}"${V.impg<=1?' disabled':''}>‹</button><span>${V.impg}/${np}</span><button data-impg="${V.impg+1}"${V.impg>=np?' disabled':''}>›</button></nav>`:''}</div>`;
}
function mpMemoSheet(sb){const m=(sb.subj||'').match(/^(\S*\d\S*)\s+(.+)$/),gr=((sb.cls||'').match(/ม\.\s*(\d)/)||[])[1]||'';
  openSheet(`<div class="ph"><h2 id="sht">ข้อมูลสำหรับบันทึกขออนุญาตใช้แผน</h2><p>งานนี้ส่งก่อนระบบเก็บข้อมูลรายวิชา กรอกให้ครบครั้งเดียว ระบบจะขอเลขบันทึกจากงานธุรการ แล้วส่งสารบรรณกลางลงรับ</p></div><div class="pb" style="display:grid;gap:12px">
  <div class="f2"><label><span>รายวิชา</span><input type="text" id="mm-title" value="${esc(m?m[2]:sb.title)}"></label><label><span>รหัสวิชา</span><input type="text" id="mm-code" value="${esc(sb.code||(m?m[1]:''))}"></label></div>
  <div class="f2"><label><span>ชั้นมัธยมศึกษาปีที่</span><select id="mm-grade"><option value="">— เลือก —</option>${[1,2,3,4,5,6].map(g=>`<option${String(sb.grade||gr)===String(g)?' selected':''}>${g}</option>`).join('')}</select></label><label><span>จำนวนหน่วยกิต</span><select id="mm-cr"><option value="">— เลือก —</option>${['0.5','1.0','1.5','2.0'].map(c=>`<option${sb.cr===c?' selected':''}>${c}</option>`).join('')}</select></label></div>${un(sb.by)?.s?'':`<label><span>กลุ่มสาระการเรียนรู้ของครู</span><select id="mm-grp"><option value="">— เลือก —</option>${S.subs.map(x=>`<option value="${x.id}">${esc(x.n.replace('กลุ่มสาระการเรียนรู้',''))}</option>`).join('')}</select></label>`}</div>
  <div class="act"><button class="btn ghost" data-act="close">ยกเลิก</button><button class="btn" data-mpmsave="${sb.id}">บันทึก ขอเลข และส่งลงรับ</button></div>`)}
function mpRefresh(id){save();if($('ov').classList.contains('on')&&id){const s=S.mp.subs.find(x=>x.id===id);if(s)mpSheet(s);else close()}render()}
function mpSheet(s){openSheet(`<div class="ph"><h2 id="sht">งานที่ส่ง</h2></div><div class="pb">${mpDetail(s,'chk')}</div><div class="act"><button class="btn ghost" data-act="close">ปิด</button></div>`)}
function mpClick(ev,t,a){
  const g=k=>t.closest('[data-'+k+']')?.dataset[k.replace(/-./g,x=>x[1].toUpperCase())];
  let v;
  if((v=g('imrcv'))!==undefined){const x=S.mp.subs.find(y=>y.id===v),n=nextRno();Object.assign(x.memo,{rno:n,ry:BE,rdate:thDate(),rtime:thTime(),rby:ME().id});x.log.push([now(),'สารบรรณกลางลงรับ เลขรับ '+n+'/'+BE]);x.seen=false;alog('ลงรับบันทึกภายใน เลขรับ '+n+'/'+BE);save();toast('ลงรับแล้ว เลขรับ '+n+'/'+BE+' · ครูดาวน์โหลดได้แล้ว');render();return 1}
  if((v=g('imf'))!==undefined){V.imf=v;V.impg=1;render();return 1}
  if((v=g('impg'))!==undefined){V.impg=+v;render();return 1}
  if((v=g('mpdoc'))!==undefined){const sb=S.mp.subs.find(x=>x.id===v),ms=memoSt(sb);if(ms==='rcv'){mpMemo(sb);return 1}if(ms==='wait'){toast('รอสารบรรณกลางลงรับก่อน');return 1}if(!(sb.code&&sb.grade&&sb.cr)){mpMemoSheet(sb);return 1}mpIssueMemo(sb);save();toast('ได้เลขบันทึกข้อความแล้ว ส่งสารบรรณกลางลงรับ');mpRefresh(sb.id);return 1}
  if((v=g('mpmsave'))!==undefined){const sb=S.mp.subs.find(x=>x.id===v),o={title:$('mm-title').value.trim(),code:$('mm-code').value.trim(),grade:$('mm-grade').value,cr:$('mm-cr').value};const miss=[['title','รายวิชา'],['code','รหัสวิชา'],['grade','ชั้น'],['cr','หน่วยกิต']].find(([k])=>!o[k]);if(miss){toast('กรุณากรอก'+miss[1]);return 1}const gs=$('mm-grp');if(gs){if(!gs.value){toast('กรุณาเลือกกลุ่มสาระการเรียนรู้');return 1}const t=un(sb.by);t.s=gs.value;S.subs.forEach(x=>{x.mem=x.mem.filter(i=>i!==t.id);if(x.id===t.s)x.mem.push(t.id)})}Object.assign(sb,o);mpIssueMemo(sb);save();close();toast('ได้เลขบันทึกข้อความแล้ว ส่งสารบรรณกลางลงรับ');render();return 1}
  if((v=g('mtab'))!==undefined){V.mtab=v;V.msel=null;V.mf=null;V.mfb='';render();return 1}
  if((v=g('mr'))!==undefined){V.mrid=v;V.mf=null;render();return 1}
  if((v=g('ms'))!==undefined){V.msel=v;V.mfb='';render();return 1}
  if((v=g('mht'))!==undefined){V.mht=v;render();return 1}
  if((v=g('mcf'))!==undefined){V.mcf=v;V.msel=null;render();return 1}
  if((v=g('mty'))!==undefined){V.mty=v;V.maf='';render();return 1}
  if((v=g('maf'))!==undefined){V.maf=v;render();return 1}
  if((v=g('mrow'))!==undefined){V.mfb='';mpSheet(S.mp.subs.find(x=>x.id===v));return 1}
  if((v=g('mrt'))!==undefined){V.mr.type=v;render();return 1}
  if((v=g('mfdel'))!==undefined){V.mf.files.splice(+v,1);render();return 1}
  if((v=g('mrv'))!==undefined){V.mtab='all';const rr=rnd(v);V.mat=rr.term;V.mty=rr.type;V.maf='';render();scrollTo(0,0);return 1}
  if((v=g('mre'))!==undefined){const r=rnd(v);V.mr={...r};render();scrollTo(0,0);return 1}
  if((v=g('mro'))!==undefined){rnd(v).st='open';alog('เปิดรับ '+rName(rnd(v)));save();toast('เปิดรับแล้ว ครูจะเห็นปุ่มส่ง');render();return 1}
  if((v=g('mrc'))!==undefined){const r=rnd(v);ask('ปิดรับ'+esc(rName(r))+'?','ครูที่ยังไม่ส่งจะส่งไม่ได้ จนกว่าจะเปิดรับอีกครั้ง งานที่ส่งแล้วยังตรวจได้ตามปกติ','ปิดรับ',()=>{r.st='closed';alog('ปิดรับ '+rName(r));save();close();toast('ปิดรับแล้ว');render()});return 1}
  if((v=g('mrd'))!==undefined){const r=rnd(v);ask('ลบรอบ'+esc(rName(r))+'?','รอบนี้ยังไม่มีครูส่งงาน ลบแล้วครูจะไม่เห็นรอบนี้อีก','ลบ',()=>{S.mp.rounds=S.mp.rounds.filter(x=>x!==r);alog('ลบรอบ '+rName(r));save();close();toast('ลบแล้ว');render()});return 1}
  if((v=g('mfw'))!==undefined){const s=S.mp.subs.find(x=>x.id===v);ask('ถอนการส่ง?','งาน “'+esc(s.title)+'” จะถูกถอนออก ส่งใหม่ได้ระหว่างที่รอบยังเปิดรับ','ถอนการส่ง',()=>{S.mp.subs=S.mp.subs.filter(x=>x!==s);save();close();toast('ถอนการส่งแล้ว');render()});return 1}
  const u=ME(),who=short(u.n);
  if((v=g('mok'))!==undefined){const s=S.mp.subs.find(x=>x.id===v),fb=($('mfb')?.value||'').trim();Object.assign(s,{st:'pass',fb,chkBy:u.id,seen:false});s.log.push([now(),'ลงรับ · ผ่าน โดย '+who+(fb?': '+fb:'')]);V.mfb='';toast('ลงรับและให้ผ่านแล้ว');mpRefresh(s.id);return 1}
  if((v=g('mfix'))!==undefined){const s=S.mp.subs.find(x=>x.id===v),fb=($('mfb')?.value||'').trim();if(!fb){toast('กรุณากรอกข้อเสนอแนะให้ครูปรับปรุง');$('mfb').focus();return 1}Object.assign(s,{st:'fix',fb,chkBy:u.id,seen:false});s.log.push([now(),'ให้ปรับปรุง โดย '+who+': '+fb]);V.mfb='';toast('ส่งกลับให้ปรับปรุงแล้ว');mpRefresh(s.id);return 1}
  if((v=g('mundo'))!==undefined){const s=S.mp.subs.find(x=>x.id===v);ask('ยกเลิกผลการตรวจ?','งานนี้จะกลับไปเป็น “รอตรวจรับ” เพื่อตรวจใหม่','ยกเลิกผล',()=>{Object.assign(s,{st:'wait',chkBy:'',seen:true});s.log.push([now(),'ยกเลิกผลการตรวจ โดย '+who]);close();toast('กลับไปรอตรวจรับแล้ว');mpRefresh()});return 1}
  if(a==='mfedit'){const s=S.mp.subs.find(x=>x.id===V.msel&&V.mtab==='hist')||mpOf(V.mrid,u.id);V.mtab='send';V.mrid=s.rid;V.mf={rid:s.rid,title:s.title,subj:s.subj||'',cls:s.cls||'',code:s.code||'',grade:s.grade||'',cr:s.cr||'',ord:s.ord||'',grp:u.s||'',note:'',files:[...s.files],fix:s.st==='fix'};render();scrollTo(0,0);return 1}
  if(a==='mfx'){V.mf=null;render();return 1}
  if(a==='mfsend'){const f=V.mf,r=rnd(f.rid),s=mpOf(f.rid,u.id);
    const need=r.type==='plan'?[['title','รายวิชา'],['code','รหัสวิชา'],['grade','ชั้นมัธยมศึกษาปีที่'],['cr','จำนวนหน่วยกิต'],['grp','กลุ่มสาระการเรียนรู้']]:[['title',r.type==='res'?'ชื่องานวิจัย':r.type==='media'?'ชื่อสื่อ/นวัตกรรม':'ชื่อหน่วย/เรื่อง'],['subj','รายวิชา/รหัสวิชา'],['cls','ระดับชั้น/ห้อง']];
    const miss=need.find(([k])=>!String(f[k]||'').trim());if(miss){toast('กรุณากรอก'+miss[1]);$('mf-'+miss[0])?.focus();return 1}
    if(r.type==='plan'&&f.grp!==u.s){u.s=f.grp;S.subs.forEach(x=>{x.mem=x.mem.filter(i=>i!==u.id);if(x.id===u.s)x.mem.push(u.id)})}if(!f.files.length){toast('กรุณาแนบไฟล์อย่างน้อย 1 ไฟล์');return 1}
    if(r.st!=='open'&&!(s&&(s.st==='fix'||s.ver>1))){toast('รอบนี้ปิดรับแล้ว');return 1}
    const base={title:f.title.trim(),subj:r.type==='plan'?(f.code.trim()+' '+f.title.trim()):f.subj.trim(),cls:r.type==='plan'?'ม.'+f.grade:f.cls.trim(),code:(f.code||'').trim(),grade:f.grade||'',cr:(f.cr||'').trim(),ord:r.ord||'',note:f.note.trim(),files:f.files,d:TODAY,at:now(),st:'wait',seen:true};
    if(s){const fix=s.st==='fix';Object.assign(s,base,{ver:s.ver+1,chkBy:''});s.log.push([now(),fix?'ส่งฉบับปรับปรุง (ฉบับที่ '+s.ver+')':'แก้ไขงานที่ส่ง (ฉบับที่ '+s.ver+')'])}
    else S.mp.subs.push({id:'x'+Date.now(),rid:f.rid,by:u.id,...base,fb:'',chkBy:'',ver:1,log:[[now(),'ส่งงาน']]});
    if(r.type==='plan'){const sb=mpOf(f.rid,u.id);if(sb.memo&&sb.memo.rno&&s)sb.memo=null;mpIssueMemo(sb)}
    V.mf=null;save();toast(r.type==='plan'?'ส่งงานแล้ว · ได้เลขบันทึกข้อความแล้ว รอสารบรรณกลางลงรับ':'ส่งงานแล้ว รอเจ้าหน้าที่ตรวจรับ');render();return 1}
  if(a==='mrsave'){const f=V.mr;if(!f.due){toast('กรุณาเลือกกำหนดส่ง');$('mr-due').focus();return 1}if(f.type==='plan'&&!(f.ord||'').trim()){toast('กรุณาระบุเลขคำสั่งมอบหมายการสอน');$('mr-ord').focus();return 1}
    if(S.mp.rounds.some(r=>r.id!==f.id&&r.type===f.type&&r.term===f.term)){toast('ภาคเรียนนี้มีรอบประเภทนี้แล้ว');return 1}
    if(f.id){Object.assign(rnd(f.id),{type:f.type,term:f.term,due:f.due,title:f.title.trim(),note:f.note.trim(),ord:f.type==='plan'?(f.ord||'').trim():''});alog('แก้ไขรอบ '+rName(f));toast('บันทึกแล้ว')}
    else{S.mp.rounds.push({id:'m'+Date.now(),type:f.type,term:f.term,due:f.due,title:f.title.trim(),note:f.note.trim(),ord:f.type==='plan'?(f.ord||'').trim():'',st:'open',by:u.id});alog('เปิดรับ '+rName(f));toast('เปิดรับการส่งแล้ว ครูจะเห็นปุ่มส่งงาน')}
    V.mr=null;save();render();return 1}
  if(a==='mrx'){V.mr=null;render();return 1}
}

/* ================= ทำเนียบบุคลากร ================= */
const PTYP={exe:'ผู้บริหาร',tch:'ครู',stf:'บุคลากรสนับสนุน'};
const typOf=u=>u.typ||(u.r.includes('dir')||u.r.includes('vice')||/^ผู้ช่วยผู้อำนวยการ/.test(u.title)?'exe':'tch');
const isTch=u=>typOf(u)==='tch'||(typOf(u)==='exe'&&!u.r.includes('dir')&&!u.r.includes('vice'));
const exeRank=u=>u.r.includes('dir')?0:u.r.includes('vice')?1:2;
function pplSecs(){
  const q=(V.pq||'').trim(),L=S.users.filter(u=>u.on&&(!q||(u.n+u.title+(u.rank||'')+(u.tel||'')).includes(q)));
  const ex=L.filter(u=>typOf(u)==='exe').sort((a,b)=>exeRank(a)-exeRank(b)),T=L.filter(isTch),st=L.filter(u=>typOf(u)==='stf');
  return [['exe','ฝ่ายบริหาร','ผู้อำนวยการ รองผู้อำนวยการ ผู้ช่วยผู้อำนวยการ',ex],
   ...S.subs.map(s=>[s.id,s.n,'หัวหน้า: '+(un(s.head)?.n||'—'),T.filter(u=>u.s===s.id).sort((a,b)=>(b.id===s.head)-(a.id===s.head))]),
   ['none','ครูที่ยังไม่ระบุกลุ่มสาระการเรียนรู้','ครูเลือกเองได้ที่ข้อมูลส่วนตัว หรือให้สารบรรณกลางกำหนด',T.filter(u=>!u.s||!S.subs.some(s=>s.id===u.s))],
   ['stf','บุคลากรสนับสนุน','เจ้าหน้าที่ที่ไม่ใช่ครู เช่น ธุรการ นักการ แม่บ้าน',st]];
}
function pPpl(){
  const secs=pplSecs(),f=V.pf2||'',tot=S.users.filter(u=>u.on).length;
  const card=u=>`<button class="pc" data-pp="${u.id}">${avHtml(u,'av pav')}<span class="pt"><b>${esc(u.n)}</b><small>${esc(u.rank||(isTch(u)?'ครู':PTYP[typOf(u)]))}</small><span>${esc(u.title)}</span>${S.subs.some(s=>s.head===u.id)?'<span class="chip">หัวหน้ากลุ่มสาระการเรียนรู้</span>':''}</span></button>`;
  return `<div class="mtitle"><span class="ico">${I.grp}</span><h1>ทำเนียบบุคลากร</h1></div>
  <div class="panel"><div class="pb" style="display:grid;gap:12px">
  <input type="search" id="pq" value="${esc(V.pq||'')}" placeholder="ค้นหาชื่อ ตำแหน่ง หรือเบอร์โทร" aria-label="ค้นหาบุคลากร">
  <div class="legend">${[['','ทั้งหมด',tot],...secs.filter(s=>s[3].length||!V.pq).map(s=>[s[0],s[1].replace('กลุ่มสาระการเรียนรู้',''),s[3].length])].map(([k,n,c])=>`<button class="lgb" style="--sc:var(--wine2)" data-pf2="${k}" aria-pressed="${f===k}"><b>${c}</b><span>${esc(n)}</span></button>`).join('')}</div></div></div>
  ${secs.filter(s=>(!f||s[0]===f)&&(s[3].length||f===s[0])).map(s=>`<section class="psec"><div class="grp">${esc(s[1])} <span class="hint">${s[3].length} คน · ${esc(s[2])}</span></div>${s[3].length?`<div class="pgrid">${s[3].map(card).join('')}</div>`:'<p class="hint">ยังไม่มีรายชื่อ</p>'}</section>`).join('')||'<p class="hint">ไม่พบบุคลากรที่ค้นหา</p>'}`;
}
function pplSheet(u){
  const sb=S.subs.find(s=>s.id===u.s),gs=S.groups.filter(g=>g.mem.includes(u.id)),row=(k,v)=>v?`<div class="pr"><span>${k}</span><b>${v}</b></div>`:'';
  const ed=can('people')||can('users');
  openSheet(`<div class="ph"><h2 id="sht">ข้อมูลบุคลากร</h2></div><div class="pb" style="display:grid;gap:14px">
  <div class="phd">${u.photo?`<img src="${esc(u.photo)}" alt="รูป ${esc(u.n)}">`:avHtml(u,'av pbig')}<div><h3>${esc(u.n)}</h3><p>${esc(u.rank||(isTch(u)?'ครู':PTYP[typOf(u)]))}</p><p>${esc(u.title)}</p><div><span class="chip">${PTYP[typOf(u)]}</span><span class="chip">${esc(dn(u.d))}</span>${sb?`<span class="chip">${esc(sb.n)}</span>`:''}</div></div></div>
  <div class="grp" style="margin:0">ติดต่อ</div>
  <div>${row('เบอร์โทร',u.tel?`<a href="tel:${esc(u.tel.replace(/[^0-9+]/g,''))}">${esc(u.tel)}</a>`:'')}${row('LINE',esc(u.line||''))}${row('อีเมล',u.em?`<a href="mailto:${esc(u.em)}">${esc(u.em)}</a>`:'')}${u.tel||u.line||u.em?'':'<p class="hint" style="margin:0">ยังไม่ได้กรอกข้อมูลติดต่อ</p>'}</div>
  <div class="grp" style="margin:0">ประวัติการศึกษา</div>
  ${(u.edu||[]).length?`<div class="scroll"><table class="stack"><thead><tr><th>ระดับ</th><th>วุฒิ</th><th>สาขาวิชา</th><th>สถาบัน</th><th>ปีที่จบ</th></tr></thead><tbody>${u.edu.map(e=>`<tr><td>${esc(e.lv||'')}</td><td>${esc(e.deg||'')}</td><td>${esc(e.major||'')}</td><td>${esc(e.inst||'')}</td><td>${esc(e.yr||'')}</td></tr>`).join('')}</tbody></table></div>`:'<p class="hint" style="margin:0">ยังไม่ได้กรอกข้อมูล</p>'}
  <details><summary>งานที่รับผิดชอบตามคำสั่ง ${gs.length} งาน</summary><ul style="margin:8px 0 0;padding-left:20px">${gs.map(g=>`<li>${esc(g.n)} <span class="hint">· ${esc(dsh(g.d))}${g.head===u.id?' · หัวหน้า':''}</span></li>`).join('')}</ul></details>
  <div style="display:flex;gap:8px;flex-wrap:wrap">${ed?`<button class="btn" data-pped="${u.id}">แก้ไขข้อมูล</button>`:''}<button class="btn ghost" data-act="close">ปิด</button></div></div>`);
  document.querySelectorAll('#sheet table.stack').forEach(tb=>{const h=[...tb.querySelectorAll('thead th')].map(x=>x.textContent);tb.querySelectorAll('tbody tr').forEach(r=>[...r.cells].forEach((c,i)=>c.dataset.l=h[i]||''))});
}

/* ================= โมดูลหลังบ้าน ================= */
const ATABS=[['check','ตรวจสอบสิทธิ์',['users','roles']],['users','ข้อมูลบุคลากร',['users','people']],['units','ฝ่าย งาน กลุ่มสาระการเรียนรู้',['dept']],['roles','บทบาทและสิทธิ์',['roles']],['deleg','รักษาราชการแทน',['deleg']],['log','บันทึกการเปลี่ยนแปลง',['audit']]];
function pAdm(){
  const e=eff(ME()),tabs=ATABS.filter(t=>t[2].some(p=>e[p]));
  if(!tabs.length){V.page='home';return pHome()}
  if(!tabs.some(t=>t[0]===V.atab))V.atab=tabs[0][0];
  return `<div class="mtitle"><span class="ico">${I.adm}</span><h1>หลังบ้าน · จัดการสิทธิ์</h1></div>
  <nav class="sub" role="tablist">${tabs.map(t=>`<button role="tab" data-atab="${t[0]}" aria-selected="${V.atab===t[0]}">${t[1]}</button>`).join('')}</nav>`+{check:aCheck,users:aUsers,units:aUnits,roles:aRoles,deleg:aDeleg,log:aLog}[V.atab]();
}
function aCheck(){
  const u=un(V.chk)||ME(),m=eff(u),tabs=sarTabs(u);
  return `<div class="two"><div class="panel"><div class="ph"><h2>เลือกผู้ใช้ที่จะตรวจ</h2><p>ดูว่าคนนี้เป็นใคร ทำอะไรได้ และจะเห็นเมนูอะไร</p></div><div class="pb" style="display:grid;gap:12px">
  <select id="chk">${S.users.map(x=>`<option value="${x.id}"${x.id===u.id?' selected':''}>${esc(x.n)} · ${esc(x.title)}${x.on?'':' (ปิดบัญชี)'}</option>`).join('')}</select>
  <div><span class="hint">ตำแหน่งและหน้าที่</span><br><span class="chip b">${esc(u.title)}</span>${u.r.filter(r=>r!=='staff').map(r=>`<span class="chip">${esc(roleLabel(u,r))}</span>`).join('')}${actingFor(u).map(f=>`<span class="chip ok">รักษาราชการแทน${esc(f.title)}</span>`).join('')}${u.on?'':'<span class="chip off">ปิดบัญชี</span>'}</div>
  <div><span class="hint">อยู่ในงาน</span><br>${S.groups.filter(g=>g.mem.includes(u.id)).map(g=>`<span class="chip off">${esc(g.n)}${g.head===u.id?' (หัวหน้า)':''}</span>`).join('')||'—'}</div>
  <div><span class="hint">เมนูสารบรรณที่จะเห็น</span><br>${tabs.map(t=>`<span class="chip g">${t[1]}${t[3]?' · '+t[3]:''}</span>`).join('')||'<span class="hint">ไม่เห็นโมดูลนี้</span>'}</div>
  <div><span class="hint">ลายเซ็นอิเล็กทรอนิกส์</span><br>${m.esig?(u.sig?`<img src="${esc(u.sig)}" alt="ลายเซ็น" style="height:40px">`:'<span class="rt">มีสิทธิ์แต่ยังไม่ได้ตั้งลายเซ็น</span>'):'<span class="hint">ไม่ได้ใช้</span>'}</div>
  ${u.on&&u.id!==S.me?`<button class="btn ghost" data-login="${u.id}">เข้าดูในฐานะผู้ใช้นี้</button>`:''}</div></div>
  <div class="panel"><div class="ph"><h2>สิทธิ์ของ ${esc(u.n)}</h2></div><div class="pb">${PG.slice(0,3).map(([g,ps])=>`<div class="grp">${g}</div>`+ps.map(([id,n])=>`<div class="ck"><span>${n}</span>${m[id]?'<span class="okt">✓ ทำได้</span>':'<span class="wt">ทำไม่ได้</span>'}${m[id]?`<span class="src">${[...new Set(m[id])].map(s=>`<span class="chip${s.startsWith('รักษา')?' ok':''}">จาก ${esc(s)}</span>`).join('')}</span>`:''}</div>`).join('')).join('')}</div></div></div>`;
}
function aUsers(){
  const L=S.users.filter(u=>(!V.q||(u.n+u.title+u.em).includes(V.q))&&(!V.fd||u.d===V.fd)&&(!V.fr||u.r.includes(V.fr)));
  return `<div class="panel"><div class="ph"><h2>ข้อมูลบุคลากร ${S.users.length} คน</h2>${can('users')?'<button class="btn gold sm" data-act="new">+ เพิ่มผู้ใช้</button>':''}<p>นำเข้าจากคำสั่งโรงเรียนที่ 525/2569 ถ้าชื่อหรือตำแหน่งในคำสั่งคลาดเคลื่อน แตะชื่อเพื่อแก้ไขได้เลย</p></div><div class="pb">
  <div class="tools"><input type="search" id="q" placeholder="ค้นหาชื่อ ตำแหน่ง หรืออีเมล" value="${esc(V.q)}" aria-label="ค้นหา">
  <select id="fd" aria-label="กรองฝ่าย"><option value="">ทุกฝ่าย</option>${DEPTS.map(d=>`<option value="${d.id}"${V.fd===d.id?' selected':''}>${d.n}</option>`).join('')}</select>
  <select id="fr" aria-label="กรองหน้าที่"><option value="">ทุกหน้าที่</option>${ROLES.map(r=>`<option value="${r.id}"${V.fr===r.id?' selected':''}>${r.n}</option>`).join('')}</select></div>
  <ul class="users">${L.map(u=>`<li class="u${u.on?'':' off'}" data-u="${u.id}" tabindex="0"><span class="av">${esc(ini(u.n))}</span><span><span class="nmx">${esc(u.n)}</span><span class="sb"> · ${esc(u.title)}${u.rank?' · '+esc(u.rank):''} · ${dn(u.d)}</span></span><span aria-hidden="true" class="sb">›</span><span class="rl">${u.r.filter(r=>r!=='staff').map(r=>`<span class="chip${r==='admin'?' g':''}">${esc(roleLabel(u,r))}</span>`).join('')}${actingFor(u).length?'<span class="chip ok">รักษาราชการแทน</span>':''}${eff(u).esig?`<span class="chip b">${u.sig?'มีลายเซ็น':'ยังไม่มีลายเซ็น'}</span>`:''}${u.on?'':'<span class="chip off">ปิดบัญชี</span>'}</span></li>`).join('')||'<li class="empty">ไม่พบผู้ใช้</li>'}</ul></div></div>`;
}
function aUnits(){
  const opt=(list,sel)=>`<option value="">— ยังไม่กำหนด —</option>`+list.map(u=>`<option value="${u.id}"${sel===u.id?' selected':''}>${esc(u.n)}</option>`).join('');
  const gi=(g,kind)=>`<div class="gi"><div class="top2"><b>${esc(g.n)}</b><span><button class="btn ghost sm" data-gedit="${g.id}">สมาชิก ${g.mem.length} คน</button> <button class="btn danger sm" data-gdelg="${g.id}">ลบ</button></span></div>
   <label><span>หัวหน้า${kind}</span><select data-gh="${g.id}">${opt(g.mem.map(un).filter(Boolean),g.head)}</select></label></div>`;
  const ppl=active();
  return `<div class="panel" style="margin-bottom:16px"><div class="ph"><h2>สารบรรณกลาง</h2><p>คนหลักรับแจ้งเตือนก่อน คนสำรองลงรับแทนได้ทุกเมื่อ เช่น วันที่คนหลักลาป่วย</p></div><div class="pb">${cenOf().map(u=>`<span class="chip${u.id===S.main.cen?' g':''}">${u.id===S.main.cen?'★ หลัก · ':''}${esc(u.n)}${u.id===S.main.cen?'':`<x data-dmain="cen:${u.id}" role="button">ตั้งเป็นหลัก</x>`}<x data-dsx="cen:${u.id}" role="button" aria-label="นำออก">×</x></span>`).join('')}<select data-cenadd="1" style="margin-top:8px"><option value="">+ เพิ่มสารบรรณกลาง…</option>${ppl.filter(u=>!u.r.includes('cen')).map(u=>`<option value="${u.id}">${esc(u.n)}</option>`).join('')}</select></div></div>
  <div class="grp" style="margin-top:0">ฝ่ายและงาน</div><div class="units">${WDEPTS.map(d=>{const gs=S.groups.filter(g=>g.d===d.id);
  return `<div class="panel"><div class="ph"><h2>${d.n}</h2><p>${gs.length} งาน · บุคลากร ${deptMembers(d.id).length} คน</p></div><div class="pb">
  <label><span>รองผู้อำนวยการที่ดูแล</span><select data-dv="${d.id}">${opt(ppl,viceOf(d.id)[0]?.id)}</select></label>
  <label><span>ผู้ช่วยผู้อำนวยการฝ่าย</span><select data-da="${d.id}">${opt(ppl,asstOf(d.id)[0]?.id)}</select></label>
  <div><span class="hint">สารบรรณฝ่าย (มีได้หลายคน)</span><br>${secOf(d.id).map(u=>`<span class="chip${u.id===S.main[d.id]?' g':''}">${u.id===S.main[d.id]?'★ หลัก · ':''}${esc(u.n)}${u.id===S.main[d.id]?'':`<x data-dmain="${d.id}:${u.id}" role="button">ตั้งเป็นหลัก</x>`}<x data-dsx="${d.id}:${u.id}" role="button" aria-label="นำออก">×</x></span>`).join('')||'<span class="chip">ยังไม่มีสารบรรณฝ่าย หนังสือจะค้างที่ขั้นลงรับ</span>'}
  <select data-ds="${d.id}" style="margin-top:6px"><option value="">+ เพิ่มสารบรรณฝ่าย…</option>${ppl.filter(u=>!u.sd.includes(d.id)).map(u=>`<option value="${u.id}">${esc(u.n)}</option>`).join('')}</select></div>
  <details><summary>งานในฝ่าย ${gs.length} งาน</summary><div style="display:grid;gap:8px;margin-top:8px">${gs.map(g=>gi(g,'งาน')).join('')}
  <div class="addg"><input type="text" id="ng-${d.id}" placeholder="ชื่องานใหม่"><button class="btn ghost sm" data-gadd="${d.id}">เพิ่ม</button></div></div></details></div></div>`}).join('')}</div>
  <div class="grp">กลุ่มสาระการเรียนรู้ <span class="hint">คำสั่งระบุเฉพาะหัวหน้ากลุ่มสาระการเรียนรู้ เพิ่มครูในแต่ละสาระได้ที่ปุ่มสมาชิก</span></div><div class="units">${S.subs.map(s=>`<div class="panel"><div class="pb">${gi(s,'กลุ่มสาระการเรียนรู้')}</div></div>`).join('')}
  <div class="panel"><div class="pb"><b>เพิ่มกลุ่มสาระการเรียนรู้</b><div class="addg"><input type="text" id="ng-sub" placeholder="ชื่อกลุ่มสาระการเรียนรู้"><button class="btn ghost sm" data-gadd="sub">เพิ่ม</button></div></div></div></div>`;
}
const mx=()=>PG.slice(0,3).flatMap(g=>g[1]).map(([id,n])=>`<tr><td>${n}</td>${ROLES.map(x=>(S.perm[x.id]||[]).includes(id)?'<td class="y">✓</td>':'<td class="nn">–</td>').join('')}</tr>`).join('');
function aRoles(){
  const r=ROLES.find(x=>x.id===V.role),lock=r.id==='admin',cnt=id=>S.users.filter(u=>u.on&&u.r.includes(id)).length;
  return `<div class="two"><div class="panel"><div class="ph"><h2>บทบาท</h2></div><ul class="roles">${ROLES.map(x=>`<li class="ro" data-role="${x.id}" aria-selected="${V.role===x.id}" tabindex="0"><span><b>${x.n}</b><small>${x.d}</small></span><span class="c">${(S.perm[x.id]||[]).length} สิทธิ์ · ${cnt(x.id)} คน</span></li>`).join('')}</ul></div>
  <div class="panel"><div class="ph"><h2>สิทธิ์ของ “${r.n}”</h2><p>${lock?'ล็อกให้เปิดทั้งหมด เพื่อไม่ให้ทุกคนถูกล็อกออกจากระบบ':r.auto?'ระบบใส่บทบาทนี้ให้อัตโนมัติเมื่อตั้งเป็นหัวหน้าในแท็บหน่วยงาน':r.sc?'มีผลเฉพาะฝ่ายที่ผู้ใช้คนนั้นรับผิดชอบ':'มีผลกับทุกคนในบทบาทนี้ทันที'}</p></div><div class="pb">
  ${PG.map(([g,ps])=>`<div class="grp">${g}</div>`+ps.map(([id,n,d,na])=>`<div class="pm${na?' na':''}"><span>${n}<small>${d}</small></span><label class="sw"><input type="checkbox" data-perm="${id}" aria-label="${n}"${(S.perm[r.id]||[]).includes(id)?' checked':''}${lock||na?' disabled':''}><i></i></label></div>`).join('')).join('')}
  <div class="grp">ภาพรวมทุกบทบาท</div><div class="scroll"><table class="mx"><thead><tr><th>สิทธิ์</th>${ROLES.map(x=>`<th>${x.n}</th>`).join('')}</tr></thead><tbody id="mxb">${mx()}</tbody></table></div>
  <p style="margin-top:12px"><button class="btn ghost" data-act="rdef">คืนค่าเริ่มต้นของบทบาทนี้</button></p></div></div></div>`;
}
function aDeleg(){
  const ppl=active();
  return `<div class="two"><div class="panel"><div class="ph"><h2>ตั้งผู้รักษาราชการแทน</h2><p>ตามคำสั่งโรงเรียน: รองผู้อำนวยการรักษาราชการแทนโดยตำแหน่ง รองลงมาคือผู้ช่วยผู้อำนวยการตามลำดับ</p></div><div class="pb" style="display:grid;gap:10px">
  <label><span>ผู้มอบอำนาจ</span><select id="gf">${ppl.filter(u=>u.r.some(r=>['dir','vice'].includes(r))).map(u=>`<option value="${u.id}">${esc(u.n)} · ${esc(u.title)}</option>`).join('')}</select></label>
  <label><span>ผู้รักษาราชการแทน</span><select id="gt">${ppl.map(u=>`<option value="${u.id}"${u.id==='t01'?' selected':''}>${esc(u.n)} · ${esc(u.title)}</option>`).join('')}</select></label>
  <div class="f2"><label><span>ตั้งแต่วันที่</span><input type="date" id="gs" value="${TODAY}"></label><label><span>ถึงวันที่</span><input type="date" id="ge" value="${add(3)}"></label></div>
  <label><span>เหตุผล</span><input type="text" id="gw" placeholder="เช่น ไปราชการ ลาพักผ่อน"></label>
  <div><button class="btn" data-act="gadd">บันทึกการมอบอำนาจ</button></div></div></div>
  <div class="panel"><div class="ph"><h2>รายการมอบอำนาจ</h2></div><div class="pb"><ul class="dg">${S.del.map(g=>{const st=g.e<TODAY?['off','สิ้นสุดแล้ว']:g.s>TODAY?['g','ยังไม่เริ่ม']:['ok','มีผลอยู่'];return `<li><span><b>${esc(un(g.to)?.n)}</b> รักษาราชการแทน ${esc(un(g.from)?.title)}<br><span class="hint">${thd(g.s)} – ${thd(g.e)}${g.why?' · '+esc(g.why):''}</span></span><span style="text-align:right"><span class="chip ${st[0]}">${st[1]}</span><br><button class="btn danger sm" style="margin-top:6px" data-gdel="${g.id}">ยกเลิก</button></span></li>`}).join('')||'<li class="empty">ยังไม่มีการมอบอำนาจ</li>'}</ul></div></div></div>`;
}
const aLog=()=>`<div class="panel"><div class="ph"><h2>บันทึกการเปลี่ยนแปลง</h2></div><div class="pb"><ol class="tl">${S.log.map(([t,x])=>`<li><time>${esc(t)}</time>${esc(x)}</li>`).join('')}</ol></div></div>`;

/* ================= แผ่นแก้ไขและยืนยัน ================= */
const openSheet=(h,sm)=>{$('sheet').className='sheet'+(sm?' sm':'');$('sheet').innerHTML=h;$('ov').classList.add('on')};
const close=()=>{$('ov').classList.remove('on');V.edit=null;V.gedit=null;V.confirm=null};
function ask(title,msg,ok,fn){V.confirm=fn;openSheet(`<div class="pb"><div class="warn"><span class="ico">${I.warn}</span><div><h3 id="sht" style="font-size:19px;margin-bottom:6px">${title}</h3><p style="margin:0">${msg}</p></div></div></div><div class="act"><button class="btn ghost" data-act="close">ไม่ใช่ กลับไป</button><button class="btn" data-act="okc">${ok}</button></div>`,1)}
function userSheet(u){
  V.edit=u?JSON.parse(JSON.stringify(u)):{id:'n'+Date.now(),n:'',d:'aca',title:'ครู',s:'',r:['staff'],vd:[],sd:[],ad:[],on:true,em:'',sig:''};
  const e=V.edit;
  openSheet(`<div class="ph"><h2 id="sht">${u?'แก้ไขผู้ใช้':'เพิ่มผู้ใช้'}</h2></div><div class="pb">
  <label><span>ชื่อ-นามสกุล</span><input type="text" id="en" value="${esc(e.n)}"></label>
  <label><span>ตำแหน่ง (ใช้ในใบลาและเอกสารทางการ)</span><select id="ep">${POSL.map(x=>`<option${posOf(e)===x?' selected':''}>${x}</option>`).join('')}</select></label>
  <div class="f2"><label><span>วิทยฐานะ</span><input type="text" id="ek" list="ranks" value="${esc(e.rank||'')}" placeholder="เช่น ครูชำนาญการ"><datalist id="ranks">${RANKS.map(r=>`<option value="${r}">`).join('')}</datalist></label>
  <label><span>ตำแหน่งงาน (ใช้แสดงและลงนาม)</span><input type="text" id="et" value="${esc(e.title)}" placeholder="เช่น หัวหน้างานทะเบียน"></label></div>
  <div class="f2"><label><span>ฝ่ายหลัก</span><select id="ed">${DEPTS.map(d=>`<option value="${d.id}"${e.d===d.id?' selected':''}>${d.n}</option>`).join('')}</select></label><label><span>กลุ่มสาระการเรียนรู้</span><select id="es"><option value="">— ไม่สังกัด —</option>${S.subs.map(s=>`<option value="${s.id}"${e.s===s.id?' selected':''}>${esc(s.n)}</option>`).join('')}</select></label></div>
  <div class="f2"><label><span>ประเภทบุคลากร</span><select id="ey">${Object.entries(PTYP).map(([k,n])=>`<option value="${k}"${typOf(e)===k?' selected':''}>${n}${k==='stf'?' (ไม่ใช่ครู เช่น ธุรการ นักการ แม่บ้าน)':k==='exe'?' (ผู้ช่วยฯ แสดงในกลุ่มสาระการเรียนรู้ด้วย)':''}</option>`).join('')}</select></label><label><span>อีเมลสำหรับเข้าสู่ระบบ</span><input type="email" id="ee" value="${esc(e.em)}"></label></div>
  <div${can('users')?'':' hidden'}><span class="hint">หน้าที่ในระบบ (รองฯ สารบรรณฝ่าย ผู้ช่วยฯ ตั้งฝ่ายที่ดูแลได้ที่แท็บหน่วยงาน)</span><div class="rc" id="er">${ROLES.filter(r=>!r.auto).map(r=>`<label><input type="checkbox" value="${r.id}"${e.r.includes(r.id)?' checked':''}>${r.n}</label>`).join('')}</div></div>
  <details><summary>งานที่รับผิดชอบ ${S.groups.filter(g=>g.mem.includes(e.id)).length} งาน (แตะเพื่อแก้ไข)</summary><div class="rc" id="eg" style="margin-top:8px;max-height:260px;overflow:auto">${S.groups.map(g=>`<label><input type="checkbox" value="${g.id}"${g.mem.includes(e.id)?' checked':''}>${esc(g.n)} <span class="hint">· ${esc(dsh(g.d))}</span></label>`).join('')}</div></details>
  <div class="pm"${can('users')?'':' hidden'}><span>เปิดใช้งานบัญชี<small>ปิดแล้วเข้าระบบไม่ได้ และจะไม่ถูกส่งหนังสือถึง</small></span><label class="sw"><input type="checkbox" id="eo"${e.on?' checked':''} aria-label="เปิดใช้งานบัญชี"><i></i></label></div>
  ${u&&u.sig?'<div class="sigbox"><img src="'+esc(u.sig)+'" alt="ลายเซ็น"><button class="btn danger sm" data-act="sigclr">ล้างลายเซ็นของผู้ใช้นี้</button></div>':''}
  <div class="eff" id="ef"></div></div>
  <div class="act"><button class="btn ghost" data-act="close">ปิด</button><button class="btn" data-act="esave">บันทึก</button></div>`);
  showEff();
}
function showEff(){const r=[...document.querySelectorAll('#er input:checked')].map(i=>i.value),m=eff({...V.edit,r,on:true}),k=Object.keys(m);
  $('ef').innerHTML=`<b>สิทธิ์ที่จะได้ ${k.length} รายการ</b><br>${k.map(p=>`<span class="chip">${pName(p)}</span>`).join('')||'<span class="hint">ไม่มีสิทธิ์ใด ๆ</span>'}`}
function memSheet(id){
  const g=gOf(id),sub=isSub(id),cand=active().filter(u=>!u.r.includes('dir'));
  V.gedit=id;
  openSheet(`<div class="ph"><h2 id="sht">สมาชิก${esc(g.n)}</h2><p>${g.mem.length} คน · ค้นหาแล้วติ๊กเลือก</p></div><div class="pb"><input type="search" id="gmq" placeholder="ค้นหาชื่อ"><div class="ppl" id="gm" style="max-height:50vh">${cand.map(p=>`<label class="pp" data-nm="${esc(p.n)}"><input type="checkbox" value="${p.id}"${g.mem.includes(p.id)?' checked':''}><span>${esc(p.n)}<small>${esc(p.title)}</small></span></label>`).join('')}</div></div>
  <div class="act"><button class="btn ghost" data-act="close">ปิด</button><button class="btn" data-act="gmsave">บันทึก</button></div>`);
}
let pad=null;
function sigSheet(){
  const u=ME();
  openSheet(`<div class="ph"><h2 id="sht">ลายเซ็นของฉัน</h2><p>เซ็นด้วยนิ้วหรือเมาส์ในกรอบ หรืออัปโหลดรูปลายเซ็นที่สแกนไว้</p></div><div class="pb"><div class="padw"><canvas id="pad" width="900" height="300" aria-label="กรอบเซ็นชื่อ"></canvas><div class="padg" aria-hidden="true"><span class="padl">บรรทัดชื่อ · เซ็นต่ำกว่าเส้นนี้จะทับชื่อ</span><span class="padn">(${esc(u.n)})</span></div></div>
  <p class="hint" style="margin:4px 0 0">เซ็นให้อยู่ในกรอบประ ส่วนที่เลยขอบกรอบจะถูกตัดออก · ลายเซ็นจะวางบนตราตามตำแหน่งในกรอบนี้</p>
  <div class="drop"><b>อัปโหลดไฟล์ลายเซ็น</b> <span class="hint">PNG หรือ JPG บนพื้นขาว ระบบจะลบพื้นหลังขาวให้</span><input type="file" id="sigf" accept="image/*"></div>
  <p class="hint" style="margin:0">ระบบจริงควรยืนยันตัวตนอีกครั้ง (รหัส PIN หรือ OTP) ก่อนใช้ลายเซ็นทุกครั้ง</p></div>
  <div class="act"><button class="btn ghost" data-act="padclr">ล้างกรอบ</button><span><button class="btn ghost" data-act="close">ปิด</button> <button class="btn" data-act="padsave">บันทึกลายเซ็น</button></span></div>`);
  const c=$('pad'),x=c.getContext('2d');x.lineWidth=5;x.lineCap='round';x.lineJoin='round';x.strokeStyle='#1b2f8a';
  pad={c,x,drawn:false,down:false};
  if(u.sig)drawImg(u.sig);
  const P=ev=>{const b=c.getBoundingClientRect();return [(ev.clientX-b.left)*c.width/b.width,(ev.clientY-b.top)*c.height/b.height]};
  c.addEventListener('pointerdown',ev=>{pad.down=true;c.setPointerCapture(ev.pointerId);const [a,b]=P(ev);x.beginPath();x.moveTo(a,b)});
  c.addEventListener('pointermove',ev=>{if(!pad.down)return;const [a,b]=P(ev);x.lineTo(a,b);x.stroke();pad.drawn=true});
  c.addEventListener('pointerup',()=>{pad.down=false});
}
function drawImg(src,clean){const im=new Image();im.onload=()=>{const {c,x}=pad;x.clearRect(0,0,c.width,c.height);const r=Math.min(c.width/im.width,c.height/im.height)*.85,w=im.width*r,h=im.height*r;x.drawImage(im,(c.width-w)/2,(c.height-h)/2,w,h);
  if(clean){const d=x.getImageData(0,0,c.width,c.height),p=d.data;for(let i=0;i<p.length;i+=4){const l=(p[i]+p[i+1]+p[i+2])/3;if(l>200)p[i+3]=0;else if(l>140)p[i+3]=Math.round((200-l)/60*255)}x.putImageData(d,0,0)}pad.drawn=true};im.src=src}
/* แปลงไฟล์หลักเป็นภาพหน้าแรก */
function loadPdfJs(){return new Promise((res,rej)=>{if(window.pdfjsLib)return res(window.pdfjsLib);const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';s.onload=()=>{const L=window.pdfjsLib;if(!L)return rej();L.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';res(L)};s.onerror=rej;document.head.appendChild(s)})}
async function fileToPage(f){
  if(f.type.startsWith('image/')){const url=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(f)});const im=await new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=url});const c=document.createElement('canvas'),sc=Math.min(1,1100/im.width);c.width=im.width*sc;c.height=im.height*sc;c.getContext('2d').drawImage(im,0,0,c.width,c.height);return {img:c.toDataURL('image/jpeg',.8),pages:1}}
  const L=await loadPdfJs(),pdf=await L.getDocument({data:await f.arrayBuffer(),isEvalSupported:false}).promise,pg=await pdf.getPage(1),v0=pg.getViewport({scale:1}),vp=pg.getViewport({scale:1100/v0.width});
  const c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;return {img:c.toDataURL('image/jpeg',.78),pages:pdf.numPages};
}

/* ================= ลากย้ายตรา ================= */
let drag=null,dragged=false;
let rsz=null;
document.addEventListener('pointerdown',ev=>{
  const h=ev.target.closest('#paper .mv .rsz');
  if(h){const el=h.parentElement,pa=$('paper').getBoundingClientRect();ev.preventDefault();ev.stopPropagation();rsz={el,pa,sx:ev.clientX,w0:el.offsetWidth,min:el.classList.contains('rbox')?18:24,moved:false};h.setPointerCapture(ev.pointerId);return}
  const el=ev.target.closest('#paper .mv');if(!el)return;
  const pa=$('paper').getBoundingClientRect();drag={el,pa,sx:ev.clientX,sy:ev.clientY,ox:el.offsetLeft,oy:el.offsetTop,moved:false};el.setPointerCapture(ev.pointerId);
});
document.addEventListener('pointermove',ev=>{
  if(rsz){const {el,pa}=rsz,dx=ev.clientX-rsz.sx;if(!rsz.moved&&Math.abs(dx)<3)return;rsz.moved=true;const max=100-el.offsetLeft/pa.width*100-.5;const w=Math.round(Math.max(rsz.min,Math.min(max,(rsz.w0+dx)/pa.width*100))*10)/10;el.style.width=w+'cqw';el.style.minWidth='0';el.style.maxWidth='none';rsz.w=w;return}
  if(!drag)return;const dx=ev.clientX-drag.sx,dy=ev.clientY-drag.sy;if(!drag.moved&&Math.hypot(dx,dy)<4)return;
  drag.moved=true;drag.el.classList.add('drag');const {pa,el}=drag;
  const x=Math.max(0,Math.min(100-el.offsetWidth/pa.width*100,(drag.ox+dx)/pa.width*100)),y=Math.max(0,Math.min(100-el.offsetHeight/pa.height*100,(drag.oy+dy)/pa.height*100));
  el.style.left=x+'%';el.style.top=y+'%';drag.x=Math.round(x*10)/10;drag.y=Math.round(y*10)/10;
});
document.addEventListener('pointerup',()=>{
  if(rsz){const {el,moved,w,pa}=rsz;rsz=null;if(!moved)return;dragged=true;setTimeout(()=>dragged=false,50);
    if(el.id==='ghost'){const p=V.place||{x:Math.round(el.offsetLeft/pa.width*1000)/10,y:Math.round(el.offsetTop/pa.height*1000)/10};V.place={x:p.x,y:p.y,w};return}
    const d=D(),s=d&&d.stamps[+el.dataset.si];if(s){s.w=w;save();toast('ปรับความกว้างตราแล้ว')}return}
  if(!drag)return;const {el,moved,x,y}=drag;drag=null;el.classList.remove('drag');if(!moved)return;dragged=true;setTimeout(()=>dragged=false,50);
  if(el.id==='ghost'){V.place={x,y,w:V.place?.w};return}
  const d=D(),s=d&&d.stamps[+el.dataset.si];if(s){s.x=x;s.y=y;save();toast('ย้ายตำแหน่งตราแล้ว')}
});

/* ================= เมนูข้าง ================= */
let COL=innerWidth<900;try{const v=localStorage.getItem('side-col');if(v!==null)COL=v==='1'}catch(e){}
function side(){
  const sh=$('shell'),u=ME();sh.classList.toggle('nosb',V.page==='login'||!u);sh.classList.toggle('col',COL);
  if(V.page==='login'||!u){$('side').innerHTML='';return}
  const e=eff(u),st=sarTabs(u),cnt=sarCount(u);
  const it=(page,ico,label,badge,sub)=>{const on=V.page===page,open=on&&sub&&!V.subc;return `<button class="si" data-go="${page}" ${on?'aria-current="page"':''} title="${label}"${sub?` aria-expanded="${!!open}"`:''}${badge?` data-badge="${badge}"`:''}><span class="in">${I[ico]}<span class="sl">${label}</span>${badge?`<span class="n">${badge}</span>`:''}${sub?`<span class="chv${open?' up':''}" aria-hidden="true">›</span>`:''}</span></button>${open?`<div class="ss">${sub}</div>`:''}`};
  const sub=(k,list,cur)=>list.map(([id,n,c])=>`<button data-side="${k}:${id}" aria-current="${cur===id}">${n}${c?`<span class="n">${c}</span>`:''}</button>`).join('');
  const sarSub=sub('sar',st.map(t=>[t[0],t[1],t[3]]),V.stab);
  const turT=[];if(e.reqno)turT.push(['req','ขอเลข'],['mine','เลขที่ฉันขอ']);if(e.numreg)turT.push(['nreg','ทะเบียนเลข'],['ncfg','ตั้งค่าเลข']);
  const admT=ATABS.filter(t=>t[2].some(p=>e[p])).map(t=>[t[0],t[1]]);
  const pend=S.nums.filter(n=>n.by===u.id&&n.st==='ok'&&!n.file).length;
  $('side').innerHTML=it('home','home','หน้าของฉัน')+it('cal','cal','ปฏิทินกิจกรรม',calAdmin(u)?calPend().length:0)
   +`<div class="sg">ฝ่ายอำนวยการ</div>`+(st.length?it('sar','sar','งานสารบรรณ',cnt,sarSub):'')+(turT.length?it('tur','hash','งานธุรการ',0,sub('tur',turT,V.ttab)):'')
   +`<div class="sg">ฝ่ายบริหารวิชาการ</div>`+(mpTabs(u).length?it('mp','book','แผนการเรียนรู้ สื่อ นวัตกรรม และวิจัย',mpBadge(u),sub('mp',mpTabs(u),V.mtab)):'')+it('tt','tt','ตารางสอน',0,sub('tt',ttTabs(u),V.tttab))+`<div class="sg">ฝ่ายบริหารงานบุคคล</div>`+it('ppl','grp','ทำเนียบบุคลากร')+it('leave','lev','ระบบลา',lvQueue(u).length+lvUnseen(u),sub('leave',[['new','ยื่นใบลา'],['mine','การลาของฉัน',lvUnseen(u)],...(isLvOff(u)||isLvAsst(u)||isLvVice(u)||isLvDir(u)?[['lvq','แฟ้มรอดำเนินการ',lvQueue(u).length]]:[]),...(lvRoleOK(u)?[['lvreg','ทะเบียนการลา']]:[])],V.ltab))
   +`<div class="sg">ฝ่ายบริหารงานงบประมาณ</div><a class="si" href="https://www.schooleasyplus.com/login.php" target="_blank" rel="noopener" title="ระบบงบประมาณ การเงิน และพัสดุ (เปิดหน้าใหม่)"><span class="in">${I.coin}<span class="sl">งบประมาณ การเงิน และพัสดุ</span></span></a>`
   +`<div class="sg">ฝ่ายบริหารทั่วไป</div>`+it('room','room','จองห้องประชุม',(isRoomAp(u)?bPending().length:0)+bUnseen(u),sub('room',[['cal','ปฏิทินการจอง'],['new','จองห้อง'],['mine','การจองของฉัน',bUnseen(u)],...(isRoomAp(u)?[['ap','รออนุมัติ',bPending().length],['ball','จัดการการจอง'],['rcfg','ตั้งค่าห้อง']]:[])],V.rtab))
   +`<div class="sg">งานของฉัน</div>`+it('prof','user','ข้อมูลส่วนตัว')+(e.esig?`<button class="si" data-act="sig" title="ลายเซ็นของฉัน"><span class="in">${I.pen}<span class="sl">ลายเซ็นของฉัน</span></span></button>`:'')
   +`<div class="sg">ระยะถัดไป</div>`+NEXT.map(([i,t])=>`<button class="si" disabled title="${t} (ระยะถัดไป)"><span class="in">${I[i]}<span class="sl">${t}</span></span></button>`).join('')
   +(admT.length?`<div class="sg">ระบบ</div>`+it('adm','adm','หลังบ้าน',0,sub('adm',admT,V.atab)):'')
   +`<div class="stog"><button class="si" data-act="colside" title="${COL?'ขยายเมนู':'หุบเมนู'}"><span class="in"><span style="display:grid;transform:${COL?'rotate(180deg)':'none'}">${I.chev}</span><span class="sl">หุบเมนู</span></span></button></div>`;
}

/* ---------- ปฏิทินเลือกวันที่ ---------- */
/* ================= ตัวเลือกวันที่แบบไทย (ใช้ทั้งระบบ) ================= */
const tdpFmt=v=>{if(!v)return '';const [y,m,d]=v.split('-').map(Number);return d+' '+THM[m-1]+' '+(y+543)};
const TDP={inp:null,ym:null,el:null};
function tdpSync(inp){const b=inp._btn;if(!b)return;b.innerHTML=`<span>${inp.value?esc(tdpFmt(inp.value)):'<i>เลือกวันที่</i>'}</span>`;b.disabled=inp.disabled;b.setAttribute('aria-label',(inp.value?'วันที่ '+tdpFmt(inp.value):'ยังไม่เลือกวันที่')+' · แตะเพื่อเลือกวันที่')}
function tdpEnhance(root){if(!root||!root.querySelectorAll)return;const list=root.matches&&root.matches('input[type=date]')?[root]:root.querySelectorAll('input[type=date]');
  list.forEach(inp=>{if(inp._btn&&inp._btn.isConnected){tdpSync(inp);return}const b=document.createElement('button');b.type='button';b.className='tdp-btn';b.setAttribute('aria-haspopup','dialog');b._inp=inp;inp._btn=b;inp.classList.add('tdp-src');inp.tabIndex=-1;inp.setAttribute('aria-hidden','true');inp.after(b);tdpSync(inp)})}
function tdpClose(){if(TDP.el){TDP.el.remove();TDP.el=null}const b=TDP.inp&&TDP.inp._btn;TDP.inp=null;if(b&&b.isConnected)b.focus({preventScroll:true})}
function tdpOpen(inp){tdpClose();TDP.inp=inp;const v=inp.value||TODAY;TDP.ym=v.slice(0,7);const el=document.createElement('div');el.id='tdp';el.setAttribute('role','dialog');el.setAttribute('aria-label','เลือกวันที่');
  ['click','pointerdown','mousedown','touchstart'].forEach(t=>el.addEventListener(t,e=>e.stopPropagation()));
  el.addEventListener('click',tdpOnClick);el.addEventListener('change',e=>{e.stopPropagation();const [y,m]=TDP.ym.split('-');if(e.target.id==='tdp-m')TDP.ym=y+'-'+String(+e.target.value).padStart(2,'0');if(e.target.id==='tdp-y')TDP.ym=(+e.target.value-543)+'-'+m;tdpDraw()});
  el.addEventListener('input',e=>e.stopPropagation());
  document.body.appendChild(el);TDP.el=el;tdpDraw();tdpPlace();const f=el.querySelector('.sel')||el.querySelector('.td');if(f)f.focus({preventScroll:true})}
function tdpPlace(){const el=TDP.el,b=TDP.inp&&TDP.inp._btn;if(!el||!b)return;const r=b.getBoundingClientRect(),w=el.offsetWidth,h=el.offsetHeight,vw=innerWidth,vh=innerHeight;
  let top=r.bottom+6;if(top+h>vh-8)top=Math.max(8,r.top-h-6);let left=Math.min(Math.max(8,r.left),vw-w-8);el.style.top=top+'px';el.style.left=left+'px'}
function tdpDraw(){const el=TDP.el,inp=TDP.inp;if(!el||!inp)return;const [y,m]=TDP.ym.split('-').map(Number),first=new Date(y,m-1,1),start=new Date(first);start.setDate(1-first.getDay());
  const mn=inp.min||'',mx=inp.max||'',sel=inp.value,cy=new Date().getFullYear(),yrs=[];for(let i=cy-5;i<=cy+5;i++)yrs.push(i);if(!yrs.includes(y))yrs.push(y),yrs.sort();
  let cells='';for(let i=0;i<42;i++){const d=new Date(start);d.setDate(start.getDate()+i);const k=ymd(d),out=d.getMonth()!==m-1,dis=(mn&&k<mn)||(mx&&k>mx);if(i===35&&out)break;
    cells+=`<button type="button" class="td${out?' out':''}${k===TODAY?' today':''}${k===sel?' sel':''}" data-tdpd="${k}"${dis?' disabled':''} aria-label="${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()+543}">${d.getDate()}</button>`}
  el.innerHTML=`<div class="tdp-h"><button type="button" data-tdpm="-1" aria-label="เดือนก่อน">‹</button><select id="tdp-m" aria-label="เดือน">${THM.map((x,i)=>`<option value="${i+1}"${i+1===m?' selected':''}>${x}</option>`).join('')}</select><select id="tdp-y" aria-label="ปี พ.ศ.">${yrs.map(x=>`<option value="${x+543}"${x===y?' selected':''}>${x+543}</option>`).join('')}</select><button type="button" data-tdpm="1" aria-label="เดือนถัดไป">›</button></div>
  <div class="tdp-g">${['อา','จ','อ','พ','พฤ','ศ','ส'].map(x=>`<span>${x}</span>`).join('')}${cells}</div>
  <div class="tdp-f"><button type="button" data-tdpd="${TODAY}"${(mn&&TODAY<mn)||(mx&&TODAY>mx)?' disabled':''}>วันนี้</button><button type="button" data-tdpx="1">ปิด</button></div>`}
function tdpOnClick(e){const t=e.target.closest('button');if(!t||t.disabled)return;
  if(t.dataset.tdpm){const [y,m]=TDP.ym.split('-').map(Number);const d=new Date(y,m-1+(+t.dataset.tdpm),1);TDP.ym=ymd(d).slice(0,7);tdpDraw();return}
  if(t.dataset.tdpx){tdpClose();return}
  if(t.dataset.tdpd){let inp=TDP.inp;if(!inp.isConnected&&inp.id)inp=document.getElementById(inp.id)||inp;inp.value=t.dataset.tdpd;tdpSync(inp);tdpClose();
    inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}))}}
document.addEventListener('click',e=>{const lb=e.target.closest&&e.target.closest('label');if(lb&&!e.target.closest('.tdp-btn')&&!e.target.closest('input,select,textarea,button')){const c=lb.querySelector('input.tdp-src');if(c&&c._btn){e.preventDefault();e.stopPropagation();tdpOpen(c);return}}
  const b=e.target.closest&&e.target.closest('.tdp-btn');if(b){e.preventDefault();e.stopPropagation();if(TDP.el&&TDP.inp===b._inp){tdpClose();return}tdpOpen(b._inp)}},true);
document.addEventListener('pointerdown',e=>{if(TDP.el&&!TDP.el.contains(e.target)&&!(e.target.closest&&e.target.closest('.tdp-btn')))tdpClose()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&TDP.el){e.stopPropagation();tdpClose()}},true);
addEventListener('resize',()=>{if(TDP.el)tdpPlace()});document.addEventListener('scroll',e=>{if(TDP.el&&!TDP.el.contains(e.target))tdpPlace()},true);

/* ---------- ช่องเลือก ---------- */
/* ---------- ช่องเลือกแบบระบบวาดเอง (แทน select ของเบราว์เซอร์) ----------
 * select เดิมยังอยู่ (ซ่อน) เป็นตัวเก็บค่า โค้ดเดิมอ่าน .value และฟัง change ได้เหมือนเดิม
 * เปิดทันที, ค้นหาได้เมื่อรายการ ≥ 8, ใช้คีย์บอร์ด ↑ ↓ Enter Esc ได้
 */
const CS = { sel: null, btn: null, pop: null, items: [], hi: -1 };
function csText(s) { const o = s.options[s.selectedIndex]; return o ? o.textContent : ''; }
function cselSync(s) {
  const b = s._csb; if (!b) return;
  const t = csText(s);
  if (b.firstChild.textContent !== t) b.firstChild.textContent = t;
  b.disabled = s.disabled;
  b.title = t;
}
function cselEnhance(root) {
  if (!root || !root.querySelectorAll) return;
  const list = root.matches && root.matches('select') ? [root] : root.querySelectorAll('select');
  list.forEach(s => {
    if (s._csb || s.multiple || s.dataset.native !== undefined || s.closest('#tdp')) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'cs-btn ' + s.className;
    if (s.getAttribute('style')) b.setAttribute('style', s.getAttribute('style'));
    b.setAttribute('aria-haspopup', 'listbox');
    const lab = s.getAttribute('aria-label'); if (lab) b.setAttribute('aria-label', lab);
    b.innerHTML = '<span class="cs-t"></span><svg class="cs-c" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    b._css = s; s._csb = b;
    s.classList.add('cs-src');
    s.after(b);
    cselSync(s);
  });
}
/* โค้ดที่ตั้ง .value / .selectedIndex ตรง ๆ ให้ปุ่มเปลี่ยนตาม */
(() => {
  const P = HTMLSelectElement.prototype;
  for (const k of ['value', 'selectedIndex']) {
    const d = Object.getOwnPropertyDescriptor(P, k);
    if (!d || !d.set) continue;
    Object.defineProperty(P, k, { configurable: true, enumerable: d.enumerable, get: d.get,
      set(v) { d.set.call(this, v); if (this._csb) cselSync(this); } });
  }
})();
document.addEventListener('change', e => { if (e.target._csb) cselSync(e.target); }, true);

function cselClose(focusBtn) {
  if (!CS.pop) return;
  CS.pop.remove(); CS.pop = null;
  if (CS.btn) { CS.btn.setAttribute('aria-expanded', 'false'); CS.btn.classList.remove('on'); if (focusBtn) CS.btn.focus(); }
  CS.sel = CS.btn = null; CS.items = []; CS.hi = -1;
}
function cselPlace() {
  const p = CS.pop, b = CS.btn; if (!p || !b) return;
  const r = b.getBoundingClientRect(), vw = innerWidth, vh = innerHeight;
  const w = Math.min(Math.max(r.width, 220), 520, vw - 16);
  p.style.width = w + 'px';
  p.style.left = Math.max(8, Math.min(r.left, vw - w - 8)) + 'px';
  const below = vh - r.bottom - 10, above = r.top - 10;
  const up = below < 260 && above > below;
  const mh = Math.max(160, Math.min(380, up ? above : below));
  p.style.maxHeight = mh + 'px';
  p.style.top = up ? '' : (r.bottom + 6) + 'px';
  p.style.bottom = up ? (vh - r.top + 6) + 'px' : '';
}
function cselRender(q) {
  const s = CS.sel, ul = CS.pop.querySelector('.cs-l');
  const qq = (q || '').trim().toLowerCase();
  let h = '', n = 0; CS.items = [];
  const add = (o, grp) => {
    if (o.hidden) return;
    const t = o.textContent;
    if (qq && !t.toLowerCase().includes(qq) && !(grp || '').toLowerCase().includes(qq)) return;
    const i = CS.items.length; CS.items.push(o);
    const on = o.index === s.selectedIndex;
    h += `<li role="option" id="cs-o${i}" data-csi="${i}" class="cs-o${on ? ' sel' : ''}${o.disabled ? ' dis' : ''}" aria-selected="${on}"${o.disabled ? ' aria-disabled="true"' : ''}>${esc(t)}</li>`;
    n++;
  };
  [...s.children].forEach(c => {
    if (c.tagName === 'OPTGROUP') {
      const before = h; const lab = c.label;
      const ghead = `<li class="cs-g" role="presentation">${esc(lab)}</li>`;
      let inner = ''; const save = h; h = '';
      [...c.children].forEach(o => add(o, lab)); inner = h; h = save;
      if (inner) h += ghead + inner;
    } else if (c.tagName === 'OPTION') add(c);
  });
  ul.innerHTML = h || '<li class="cs-e">ไม่พบรายการ</li>';
  CS.hi = CS.items.findIndex(o => o.index === s.selectedIndex);
  if (CS.hi < 0 || qq) CS.hi = CS.items.findIndex(o => !o.disabled);
  cselHi(true);
}
function cselHi(scroll) {
  CS.pop.querySelectorAll('.cs-o.hi').forEach(x => x.classList.remove('hi'));
  const el = CS.pop.querySelector(`[data-csi="${CS.hi}"]`);
  if (el) { el.classList.add('hi'); if (scroll) el.scrollIntoView({ block: 'nearest' }); CS.pop.querySelector('.cs-l').setAttribute('aria-activedescendant', el.id); }
}
function cselPick(i) {
  const o = CS.items[i], s = CS.sel; if (!o || o.disabled) return;
  const changed = s.selectedIndex !== o.index;
  s.selectedIndex = o.index;
  cselClose(true);
  if (changed) { s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true })); }
}
function cselOpen(b) {
  const s = b._css; if (!s || s.disabled) return;
  if (CS.btn === b) { cselClose(true); return; }
  cselClose();
  CS.sel = s; CS.btn = b;
  const many = s.options.length >= 8;
  const p = document.createElement('div');
  p.id = 'csp'; p.className = 'cs-p';
  p.innerHTML = (many ? '<div class="cs-q"><input type="search" placeholder="พิมพ์เพื่อค้นหา…" aria-label="ค้นหารายการ" autocomplete="off"></div>' : '') + '<ul class="cs-l" role="listbox" tabindex="-1"></ul>';
  document.body.appendChild(p); CS.pop = p;
  b.setAttribute('aria-expanded', 'true'); b.classList.add('on');
  cselRender('');
  cselPlace();
  const inp = p.querySelector('input');
  if (inp) {
    if (matchMedia('(pointer:fine)').matches) inp.focus({ preventScroll: true });
    inp.addEventListener('input', () => cselRender(inp.value));
  } else p.querySelector('.cs-l').focus({ preventScroll: true });
  p.addEventListener('keydown', cselKey);
  p.addEventListener('click', e => { const li = e.target.closest('[data-csi]'); if (li) cselPick(+li.dataset.csi); });
  p.addEventListener('pointermove', e => { const li = e.target.closest('[data-csi]'); if (li && +li.dataset.csi !== CS.hi) { CS.hi = +li.dataset.csi; cselHi(false); } });
}
function cselKey(e) {
  if (!CS.pop) return;
  const n = CS.items.length;
  const step = d => { if (!n) return; let i = CS.hi; for (let k = 0; k < n; k++) { i = (i + d + n) % n; if (!CS.items[i].disabled) break; } CS.hi = i; cselHi(true); };
  if (e.key === 'ArrowDown') { e.preventDefault(); step(1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); step(-1); }
  else if (e.key === 'Enter') { e.preventDefault(); if (CS.hi >= 0) cselPick(CS.hi); }
  else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); cselClose(true); }
  else if (e.key === 'Tab') cselClose();
}
document.addEventListener('click', e => {
  const b = e.target.closest && e.target.closest('.cs-btn');
  if (b) { e.preventDefault(); e.stopPropagation(); cselOpen(b); return; }
  // กดที่ข้อความหัวช่อง (label) ให้เปิดรายการด้วย
  const lb = e.target.closest && e.target.closest('label');
  if (lb && !e.target.closest('input,select,textarea,button,a')) {
    const bs = lb.querySelectorAll('.cs-btn');
    if (bs.length === 1 && !lb.querySelector('input:not([type=hidden]),textarea,.tdp-btn')) { e.preventDefault(); cselOpen(bs[0]); }
  }
}, true);
document.addEventListener('keydown', e => {
  const b = e.target.closest && e.target.closest('.cs-btn');
  if (b && (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === ' ' || e.key === 'Enter') && !CS.pop) { e.preventDefault(); cselOpen(b); }
});
document.addEventListener('pointerdown', e => { if (CS.pop && !CS.pop.contains(e.target) && !(e.target.closest && e.target.closest('.cs-btn') === CS.btn)) cselClose(); }, true);
addEventListener('resize', () => cselClose());
addEventListener('scroll', e => { if (CS.pop && !(e.target.nodeType === 1 && CS.pop.contains(e.target))) { if (CS.btn && document.body.contains(CS.btn)) cselPlace(); else cselClose(); } }, true);

/* ---------- ปฏิทินกิจกรรม ---------- */
/* ================= ปฏิทินกิจกรรม ================= */
const CALC={sch:'#9A171D',adm:'#4b2d83',off:'#1f6f8b',aca:'#b45309',bud:'#0f766e',per:'#9d174d',gen:'#2563eb',stu:'#15803d',psn:'#475569'};
const CAUD=[['all','ทั้งโรงเรียนต้องรับรู้'],['dept','เฉพาะฝ่าย'],['person','เฉพาะบุคคล']];
const CKIND=['ไปราชการ','ประชุม/อบรม','ภารกิจอื่น'];
const calDN=id=>id==='sch'?'ทั้งโรงเรียน':dn(id)||id;
const calAdmin=u=>!!u&&u.r.includes('admin');
const calDepts=u=>!u?[]:calAdmin(u)?['sch',...DEPTS.map(d=>d.id)]:u.r.includes('dsec')?(u.sd||[]):[];
const calCan=u=>calDepts(u).length>0;
const calDel=id=>(S.calDel||{})[id]||[];
const calForWho=u=>!u?[]:calAdmin(u)?S.users.filter(x=>x.on).map(x=>x.id):[...new Set([u.id,...S.users.filter(x=>x.on&&(calDel(x.id).includes(u.id)||calDepts(u).some(d=>calInDept(x,d)))).map(x=>x.id)])];
const calMulti=u=>calAdmin(u)||calCan(u);
const calAud=e=>e.aud||'all';
const calCol=e=>calAud(e)==='person'?CALC.psn:(CALC[e.dept]||'#6b7280');
const calInDept=(u,d)=>!!u&&(u.d===d||(u.vd||[]).includes(d)||(u.ad||[]).includes(d)||(u.sd||[]).includes(d));
const calCanEdit=(u,e)=>{if(!u)return false;if(calAdmin(u))return true;if(calAud(e)==='person')return e.by===u.id||(e.who||[]).some(w=>w===u.id||calDel(w).includes(u.id));return calDepts(u).includes(e.dept)};
function calSeed(){const t=new Date(),k=n=>{const d=new Date(t);d.setDate(d.getDate()+n);return ymd(d)};
  return [{id:'e1',aud:'all',title:'ประชุมครูประจำเดือน',d1:k(0),d2:k(0),allday:false,t1:'15.30',t2:'16.30',place:'ห้องประชุมมีบุญมาก',dept:'adm',note:'',by:'',at:'',st:'ok'},
    {id:'e2',aud:'all',title:'สอบกลางภาคเรียนที่ 2',d1:k(3),d2:k(5),allday:true,t1:'',t2:'',place:'',dept:'aca',note:'',by:'',at:'',st:'ok'},
    {id:'e3',aud:'all',title:'กิจกรรมวันขึ้นปีใหม่',d1:k(14),d2:k(14),allday:true,t1:'',t2:'',place:'ลานกิจกรรม',dept:'stu',note:'',by:'',at:'',st:'ok'}]}
const calVis=e=>{const u=ME();if(!u)return false;if(e.st&&e.st!=='ok')return calAdmin(u)||e.by===u.id||calDepts(u).includes(e.dept);
  if(calAud(e)==='dept')return calAdmin(u)||calInDept(u,e.dept)||e.by===u.id;
  if(calAud(e)==='person')return calAdmin(u)||e.by===u.id||(e.who||[]).some(w=>w===u.id||calDel(w).includes(u.id));return true};
const calBk=e=>e&&e.bid?S.books.find(b=>b.id===e.bid):null;
const c2b=t=>(t||'').replace('.',':'),b2c=t=>(t||'').replace(':','.');
const calBkTimes=f=>{if(f.allday)return ['08:00','16:30'];const st=c2b(f.t1);let et=c2b(f.t2);if(!et){const [h,m]=st.split(':').map(Number);et=String(Math.min(h+1,23)).padStart(2,'0')+':'+String(m).padStart(2,'0')}return [st,et]};
const calBkDraft=(f,u)=>{const [st,et]=calBkTimes(f);return {id:f.bid||'',room:f.room,from:f.d1,to:f.d2||f.d1,st,et}};
function calVirt(k){const u=ME();if(!u)return [];const linked=new Set((S.cal||[]).map(e=>e.bid).filter(Boolean));
  return S.books.filter(b=>b.by===u.id&&b.status==='ok'&&!linked.has(b.id)&&b.from<=k&&k<=b.to).map(b=>({id:'bk:'+b.id,virt:b.id,aud:'person',title:b.title,d1:b.from,d2:b.to,allday:false,t1:b2c(b.st),t2:b2c(b.et),place:roomOf(b.room)?.n||'',who:[u.id],kind:'จองห้องประชุม',st:'ok',dept:u.d}))}
const calPend=()=>(S.cal||[]).filter(e=>e.st==='pend');
const calOn=k=>[...(S.cal||[]).filter(e=>e.d1<=k&&k<=e.d2&&calVis(e)),...calVirt(k)].sort((a,b)=>(a.allday?'0':'1'+a.t1).localeCompare(b.allday?'0':'1'+b.t1));
const calTime=e=>e.allday?'ทั้งวัน':`${e.t1}${e.t2?'–'+e.t2:''} น.`;
const calRange=e=>e.d1===e.d2?fullD(e.d1):`${fullD(e.d1)} – ${fullD(e.d2)}`;
const calWho=e=>(e.who||[]).map(i=>un(i)?.n).filter(Boolean).join(', ');
const calScope=e=>{const a=calAud(e);return a==='person'?(e.kind||'ภารกิจ'):a==='dept'?'เฉพาะ'+calDN(e.dept):''};
function calItem(e,u,showDate){const a=calAud(e),bk=calBk(e),rm=bk&&bk.status!=='cancel'&&bk.status!=='no'?roomOf(bk.room)?.n:'',sub=[showDate?calRange(e):'',a==='person'&&!e.virt?calWho(e):'',e.place||rm||'',a==='person'?'':calDN(e.dept)].filter(Boolean).join(' · ');
  const bchip=e.bid?(bk&&bk.status==='ok'?'':bk&&bk.status==='pending'?' <span class="chip devc">รออนุมัติห้อง</span>':' <span class="chip no">ยังไม่มีห้อง</span>'):'';
  return `<div class="cev${e.st&&e.st!=='ok'?' pend':''}" style="--ec:${calCol(e)}" data-cev="${e.id}" role="button" tabindex="0"><div class="cev-t">${esc(calTime(e))}</div><div class="cev-b"><b>${esc(e.title)}${calScope(e)?` <span class="chip cs">${esc(calScope(e))}</span>`:''}${e.st==='pend'?' <span class="chip devc">รออนุมัติ</span>':e.st==='no'?' <span class="chip no">ไม่อนุมัติ</span>':''}${bchip}</b><span>${esc(sub)}</span></div></div>`}
/* หน้าแรก */
function calHome(u){const today=calOn(TODAY),sch=today.filter(e=>calAud(e)==='all'),oth=today.filter(e=>calAud(e)!=='all');
  const nx=new Map();for(let i=1;i<=7;i++){const d=new Date();d.setDate(d.getDate()+i);const k=ymd(d);calOn(k).forEach(e=>{if(!today.includes(e)&&!nx.has(e.id))nx.set(e.id,e)})}
  const up=[...nx.values()].slice(0,6),canAdd=true;
  return `<section class="panel calh"><div class="ph"><div><h2>กิจกรรมวันนี้</h2><p>${esc(fullD(TODAY))}</p></div><div class="ttbar"><button class="btn gold sm" data-act="caladd">+ เพิ่ม</button><button class="btn ghost sm" data-go="cal">ดูปฏิทิน</button></div></div><div class="pb">
  <div class="grp" style="margin-top:0">ทั้งโรงเรียนต้องรับรู้</div>${sch.length?sch.map(e=>calItem(e,u)).join(''):'<p class="empty" style="margin:0 0 6px">วันนี้ไม่มีกิจกรรมของโรงเรียน</p>'}
  ${oth.length?`<div class="grp" style="margin-top:14px">ของฝ่ายฉันและของฉัน</div>${oth.map(e=>calItem(e,u)).join('')}`:''}
  ${up.length?`<div class="grp" style="margin-top:14px">7 วันข้างหน้า</div>${up.map(e=>calItem(e,u,true)).join('')}`:''}</div></section>`}
/* หน้าปฏิทิน */
function pCal(){const u=ME();
  const tabs=[['cal','ปฏิทิน']];if(calCan(u))tabs.push(['mine',calAdmin(u)?'กิจกรรมที่ส่งมา':'กิจกรรมที่ฝ่ายส่ง',calAdmin(u)?calPend().length:0]);tabs.push(['del','ผู้เพิ่มภารกิจแทนฉัน']);if(!tabs.some(t=>t[0]===V.ctab))V.ctab='cal';
  const head=`<div class="mtitle"><span class="ico">${I.cal}</span><h1>ปฏิทินกิจกรรม</h1><span class="chip">ทุกฝ่าย</span></div><nav class="sub" role="tablist">${tabs.map(t=>`<button role="tab" data-ctab="${t[0]}" aria-selected="${V.ctab===t[0]}">${t[1]}${t[2]?`<span class="n">${t[2]}</span>`:''}</button>`).join('')}</nav>`;
  if(V.ctab==='mine')return head+calList(u);
  if(V.ctab==='del')return head+calDelPage(u);
  const cm=V.ccm||TODAY.slice(0,7),[y,m]=cm.split('-').map(Number),first=new Date(y,m-1,1),start=new Date(first);start.setDate(1-first.getDay());
  const day=V.cday||TODAY,cells=[];for(let i=0;i<42;i++){const d=new Date(start);d.setDate(start.getDate()+i);cells.push(d)}
  const last=cells.slice(35).every(d=>d.getMonth()!==m-1)?35:42,f=V.cf||'';
  const on=k=>calOn(k).filter(e=>!f||calAud(e)===f);
  const grid=cells.slice(0,last).map(d=>{const k=ymd(d),es=on(k),out=d.getMonth()!==m-1;
    return `<button class="cd${out?' out':''}${k===TODAY?' today':''}${k===day?' sel':''}" data-cday="${k}" aria-label="${fullD(k)} มี ${es.length} รายการ"><span class="dn">${d.getDate()}</span>${es.slice(0,3).map(e=>`<span class="ce${e.st&&e.st!=='ok'?' pend':''}" style="--rc:${calCol(e)}" title="${esc(e.title)}">${esc(e.title)}</span>`).join('')}${es.length>3?`<span class="more">+${es.length-3}</span>`:''}</button>`}).join('');
  const ag=on(day);
  const leg=`<div class="pick" style="margin-bottom:12px">${[['','ทั้งหมด'],...CAUD].map(([k,t])=>`<button data-cf="${k}" aria-pressed="${f===k}">${t}</button>`).join('')}</div>`;
  return head+leg+`<div class="two rc"><section class="panel"><div class="ph"><h2>${MON[m-1]} ${y+543}</h2><div class="pick"><button data-ccmv="-1" aria-label="เดือนก่อน">‹</button><button data-ccmv="0">วันนี้</button><button data-ccmv="1" aria-label="เดือนถัดไป">›</button></div></div>
  <div class="pb"><div class="cal">${DOW.map(x=>`<span class="dw">${x}</span>`).join('')}${grid}</div><p class="hint" style="margin-bottom:0">สีแถบบอกฝ่ายที่จัด · สีเทาเข้ม = ภารกิจบุคคล · กรอบประ = รอแอดมินอนุมัติ</p></div></section>
  <section class="panel"><div class="ph"><h2>${day===TODAY?'วันนี้ · ':''}${esc(fullD(day))}</h2><button class="btn gold sm" data-act="caladd">+ เพิ่ม</button></div><div class="pb">${ag.length?ag.map(e=>calItem(e,u,e.d1!==e.d2)).join(''):'<p class="empty" style="margin:0">ไม่มีกิจกรรม</p>'}</div></section></div>`}
function calList(u){const adm=calAdmin(u),f=V.cst||'pend';
  const all=(S.cal||[]).filter(e=>calAud(e)!=='person'&&(adm||calDepts(u).includes(e.dept)||e.by===u.id));
  const L=all.filter(e=>f==='all'||(e.st||'ok')===f).sort((a,b)=>f==='pend'?(a.at||'').localeCompare(b.at||''):b.d1.localeCompare(a.d1));
  const n=k=>all.filter(e=>(e.st||'ok')===k).length;const P=ttPage('cal'+f,L,10);
  return `<div class="panel"><div class="ph ttph"><div><h2>${adm?'กิจกรรมที่ฝ่ายส่งมา':'กิจกรรมที่ฝ่ายส่ง'}</h2><p>กิจกรรมที่ทั้งโรงเรียนต้องรับรู้ ต้องให้แอดมินอนุมัติก่อน · กิจกรรมเฉพาะฝ่ายขึ้นทันที</p></div><button class="btn gold sm" data-act="caladd">+ เพิ่มกิจกรรม</button></div><div class="pb">
  <div class="pick" style="margin-bottom:12px">${[['pend','รออนุมัติ'],['ok','อนุมัติแล้ว'],['no','ไม่อนุมัติ'],['all','ทั้งหมด']].map(([k,t])=>`<button data-cst="${k}" aria-pressed="${f===k}">${t} (${k==='all'?all.length:n(k)})</button>`).join('')}</div>
  ${P.items.map(e=>`<div class="calr">${calItem(e,u,true)}${e.st==='no'&&e.why?`<p class="hint" style="margin:-4px 0 8px 6px">เหตุผล: ${esc(e.why)}</p>`:''}${adm&&e.st==='pend'?`<div class="calr-a"><button class="btn sm" data-calok="${e.id}">อนุมัติ</button><button class="btn danger sm" data-calno="${e.id}">ไม่อนุมัติ</button></div>`:''}</div>`).join('')||'<p class="empty" style="margin:0">ไม่มีรายการ</p>'}${P.nav}</div></div>`}
function calDelPage(u){const d=calDel(u.id),q=(V.cdq||'').trim(),mine=S.users.filter(x=>x.on&&calDel(x.id).includes(u.id));
  return `<div class="two tteq"><div class="panel"><div class="ph"><h2>ผู้ที่เพิ่มภารกิจแทนฉันได้</h2><p>เช่น ครูที่เป็นเลขา เพิ่มภารกิจไปราชการหรือประชุมของคุณลงปฏิทินได้</p></div><div class="pb">
  <div class="pick">${d.map(i=>`<button data-cdel="${i}" aria-pressed="true">${esc(un(i)?.n||i)} ✕</button>`).join('')||'<span class="hint">ยังไม่ได้กำหนด</span>'}</div>
  <input type="search" id="cdq" placeholder="พิมพ์ชื่อเพื่อเพิ่ม" value="${esc(q)}" style="margin-top:10px">${q?`<div class="pick" style="margin-top:8px">${S.users.filter(x=>x.on&&x.id!==u.id&&!d.includes(x.id)&&x.n.includes(q)).slice(0,20).map(x=>`<button data-cdel="${x.id}" aria-pressed="false">+ ${esc(x.n)}</button>`).join('')||'<span class="hint">ไม่พบ</span>'}</div>`:''}</div></div>
  <div class="panel"><div class="ph"><h2>ฉันเพิ่มภารกิจแทนได้</h2><p>คนที่กำหนดให้คุณเพิ่มภารกิจแทน</p></div><div class="pb">${mine.length?mine.map(x=>`<div class="tti-r"><span>${esc(x.n)}</span><b>${esc(x.title||'')}</b></div>`).join(''):'<p class="empty" style="margin:0">ยังไม่มี</p>'}</div></div></div>`}
/* ฟอร์ม */
function calForm(e){const u=ME(),ds=calDepts(u),fw=calForWho(u);V.cwq='';
  const bk0=calBk(e),f=V.calf=e?{...e,aud:calAud(e),who:(e.who||[]).slice(),bk:!!(bk0&&bk0.status!=='cancel'&&bk0.status!=='no'),room:bk0?.room||'',ppl:bk0?.ppl||''}:{id:'',aud:ds.length?'all':'person',title:'',d1:V.page==='cal'?(V.cday||TODAY):TODAY,d2:'',allday:false,t1:'08.30',t2:'',place:'',dept:ds[0]||'',note:'',who:calMulti(u)?[]:[u.id],kind:'ไปราชการ'};if(!f.d2)f.d2=f.d1;
  openSheet(`<div class="ph"><h2 id="sht">${e?'แก้ไข':'เพิ่ม'}กิจกรรม/ภารกิจ</h2></div><div class="pb" id="calfb">${calFormBody()}</div>`)}
function calFormBody(){const u=ME(),f=V.calf,ds=calDepts(u),fw=calForWho(u);
  const auds=CAUD.filter(([k])=>k==='person'||ds.length||f.aud===k);
  const tsel=(id,v,opt)=>{const ts=[];for(let h=6;h<=20;h++)for(const mm of ['00','30'])ts.push(String(h).padStart(2,'0')+'.'+mm);return `<select id="${id}"${f.allday?' disabled':''}>${opt?'<option value="">ไม่บังคับ</option>':''}${ts.map(t=>`<option${t===v?' selected':''}>${t}</option>`).join('')}</select>`};
  const note=f.aud==='all'&&!calAdmin(u)?`<p class="place" style="margin:0">${f.id&&f.st==='ok'?'แก้ไขแล้วต้องรอแอดมินอนุมัติอีกครั้ง':'ส่งแล้วรอแอดมินอนุมัติ อนุมัติแล้วจะขึ้นหน้าแรกของทุกคน'}</p>`:f.aud==='dept'?'<p class="hint" style="margin:0">เห็นเฉพาะบุคลากรในฝ่ายนั้น · ขึ้นทันที</p>':f.aud==='person'?'<p class="hint" style="margin:0">เห็นเฉพาะเจ้าของภารกิจ และผู้ที่ได้รับมอบให้เพิ่มแทน · ขึ้นทันที</p>':'';
  return `<div style="display:grid;gap:12px">
  <div><span class="lbl">ประเภท</span><div class="pick">${auds.map(([k,t])=>`<button data-caud="${k}" aria-pressed="${f.aud===k}">${t}</button>`).join('')}</div></div>${note}
  ${f.aud==='person'?(calMulti(u)?`<div><span class="lbl">บุคคล <small>(เลือกได้หลายคน)</small></span><div class="pick" style="margin-bottom:6px">${calDepts(u).filter(d=>d!=='sch').map(d=>`<button class="all" data-cwdept="${d}">+ ทั้ง${esc(dsh(d)?'ฝ่าย'+dsh(d):calDN(d))}</button>`).join('')}${f.who.length?'<button class="all" data-cwclr="1">ล้างที่เลือก</button>':''}</div><div class="pick">${f.who.map(i=>`<button data-cwho="${i}" aria-pressed="true">${esc(un(i)?.n||i)} ✕</button>`).join('')||'<span class="hint">ยังไม่ได้เลือก</span>'}</div>
   <input type="search" id="cal-wq" placeholder="พิมพ์ชื่อเพื่อเพิ่ม" value="${esc(V.cwq||'')}" style="margin-top:8px">${(()=>{const q=(V.cwq||'').trim(),L=fw.filter(i=>!f.who.includes(i)).map(un).filter(x=>x&&(!q||x.n.includes(q)));return `<div class="pick" style="margin-top:8px;max-height:150px;overflow:auto">${L.slice(0,q?30:12).map(x=>`<button data-cwho="${x.id}" aria-pressed="false">+ ${esc(x.n)}</button>`).join('')}${!q&&L.length>12?`<span class="hint">พิมพ์ชื่อเพื่อค้นหาเพิ่ม (${L.length} คน)</span>`:''}</div>`})()}</div><label><span>ภารกิจ</span><select id="cal-kind">${CKIND.map(k=>`<option${f.kind===k?' selected':''}>${k}</option>`).join('')}</select></label>`:`<div class="f2"><label><span>บุคคล</span><select id="cal-who">${fw.map(i=>`<option value="${i}"${f.who[0]===i?' selected':''}>${esc(un(i)?.n||i)}${i===u.id?' (ฉัน)':''}</option>`).join('')}</select></label><label><span>ภารกิจ</span><select id="cal-kind">${CKIND.map(k=>`<option${f.kind===k?' selected':''}>${k}</option>`).join('')}</select></label></div>`)
   :`<label><span>ฝ่ายที่จัด</span><select id="cal-dept">${ds.concat(f.dept&&!ds.includes(f.dept)?[f.dept]:[]).filter(d=>f.aud==='all'||d!=='sch').map(d=>`<option value="${d}"${f.dept===d?' selected':''}>${esc(calDN(d))}</option>`).join('')}</select></label>`}
  <label><span>${f.aud==='person'?'เรื่อง':'ชื่อกิจกรรม'}</span><input type="text" id="cal-title" value="${esc(f.title)}" placeholder="${f.aud==='person'?'เช่น ประชุมผู้บริหาร สพม.':'เช่น ประชุมผู้ปกครอง'}"></label>
  <div class="f2"><label><span>วันที่เริ่ม</span><input type="date" id="cal-d1" value="${f.d1}"></label><label><span>ถึงวันที่</span><input type="date" id="cal-d2" value="${f.d2}" min="${f.d1}"></label></div>
  <label class="chk"><input type="checkbox" id="cal-all"${f.allday?' checked':''}> ทั้งวัน</label>
  <div class="f2${f.allday?' dis':''}" id="cal-tm"><label><span>เวลาเริ่ม</span>${tsel('cal-t1',f.t1)}</label><label><span>เวลาสิ้นสุด</span>${tsel('cal-t2',f.t2,true)}</label></div>
  <div class="calbk"><label class="chk"><input type="checkbox" id="cal-bk"${f.bk?' checked':''}> จองห้องประชุมด้วย</label>
  ${f.bk?(()=>{if(!f.room)f.room=S.rooms[0]?.id;const dr=calBkDraft(f,u),cf=f.d1&&(f.allday||f.t1)?bConflict(dr):null;return `<div class="f2" style="margin-top:8px"><label><span>ห้อง</span><select id="cal-room">${S.rooms.map(r=>`<option value="${r.id}"${f.room===r.id?' selected':''}>${esc(r.n)} (จุ ${r.cap} คน)</option>`).join('')}</select></label><label><span>จำนวนผู้เข้าร่วม</span><input type="number" id="cal-ppl" min="1" value="${esc(String(f.ppl||''))}" placeholder="คน"></label></div>
   <p class="${cf?'fb fix':'hint'}" style="margin:8px 0 0">${cf?`ห้องไม่ว่าง · ชนกับ “${esc(cf.title)}” ${cf.st}–${cf.et} น. (${esc(fullD(cf.from))})`:`✓ ห้องว่าง ${dr.st}–${dr.et} น.${f.allday?' (ทั้งวัน)':''} · ${isRoomAp(u)?'คุณอนุมัติห้องได้ จองแล้วยืนยันทันที':'ส่งคำขอให้หัวหน้างานอาคารสถานที่อนุมัติ'}`}</p>`})():'<p class="hint" style="margin:4px 0 0">การจองจะขึ้นในปฏิทินจองห้องให้ทุกคนเห็นว่าห้องไม่ว่าง ส่วนกิจกรรมยังเห็นเฉพาะคนที่เลือก</p>'}</div>
  <label><span>สถานที่ (ไม่บังคับ)</span><input type="text" id="cal-place" value="${esc(f.place)}" placeholder="${f.bk?'ไม่ต้องกรอก ใช้ชื่อห้องที่จอง':'เช่น ลานกิจกรรม'}"></label>
  <label><span>รายละเอียด (ไม่บังคับ)</span><textarea id="cal-note" rows="3">${esc(f.note||'')}</textarea></label>
  <div style="display:flex;gap:8px;justify-content:space-between;flex-wrap:wrap">${f.id?'<button class="btn danger" data-act="caldel">ลบ</button>':'<span></span>'}<div style="display:flex;gap:8px"><button class="btn ghost" data-act="close">ยกเลิก</button><button class="btn" data-act="calsave">${f.aud==='all'&&!calAdmin(u)?'ส่งให้แอดมินอนุมัติ':'บันทึก'}</button></div></div></div>`}
const calKeep=()=>{const f=V.calf,v=id=>$(id)?.value;if(!f)return;if($('cal-bk'))f.bk=$('cal-bk').checked;['title','place','note','d1','d2','t1','t2','dept','kind','room','ppl'].forEach(k=>{const x=v('cal-'+k);if(x!==undefined)f[k]=x});if($('cal-who'))f.who=[v('cal-who')];if($('cal-all'))f.allday=$('cal-all').checked};
const calRe=()=>{calKeep();const b=$('calfb');if(b)b.innerHTML=calFormBody()};
function calView(e){const u=ME(),by=un(e.by);const row=(k,v)=>`<div class="tti-r"><span>${k}</span><b>${v}</b></div>`;const a=calAud(e);
  openSheet(`<div class="ph ttih"><h2 id="sht">${esc(e.title)}</h2><p>${a==='person'?esc(e.kind||'ภารกิจ')+' · '+esc(calWho(e)):esc(calDN(e.dept))+(a==='dept'?' · เฉพาะฝ่าย':' · ทั้งโรงเรียนต้องรับรู้')}</p></div><div class="pb"><div class="tti">${a==='person'&&e.who?.[0]?`<div class="tti-t">${ttAv(un(e.who[0]))}<div><b>${esc(calWho(e))}</b><span>${esc(sigTitle(un(e.who[0])))}</span></div></div>`:''}${row('วันที่',esc(calRange(e)))}${row('เวลา',esc(calTime(e)))}${e.place?row('สถานที่',esc(e.place)):''}${(()=>{const b=calBk(e);return b?row('ห้องประชุม',esc(roomOf(b.room)?.n||'')+' · '+(b.status==='ok'?'อนุมัติแล้ว':b.status==='pending'?'รออนุมัติ':b.status==='no'?'ไม่อนุมัติ':'ยกเลิกแล้ว')):''})()}${e.note?`<div class="tti-r" style="display:block"><span>รายละเอียด</span><p style="margin:4px 0 0;white-space:pre-wrap">${esc(e.note)}</p></div>`:''}${by?row('เพิ่มโดย',esc(by.n)):''}${e.st&&e.st!=='ok'?row('สถานะ',e.st==='pend'?'รอแอดมินอนุมัติ':'ไม่อนุมัติ'+(e.why?' · '+esc(e.why):'')):''}</div>
  <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px;flex-wrap:wrap">${calAdmin(u)&&e.st==='pend'?`<button class="btn danger" data-calno="${e.id}">ไม่อนุมัติ</button><button class="btn" data-calok="${e.id}">อนุมัติ</button>`:''}${calCanEdit(u,e)?`<button class="btn ghost" data-cedit="${e.id}">แก้ไข</button>`:''}<button class="btn ghost" data-act="close">ปิด</button></div></div>`,true)}
function calClick(ev){const t=ev.target,a=t.closest('[data-act]')?.dataset.act,g=s=>t.closest('['+s+']');let e;
  if(e=g('data-cday')){V.cday=e.dataset.cday;render();return true}
  if(e=g('data-ccmv')){const v=+e.dataset.ccmv;if(!v){V.ccm=TODAY.slice(0,7);V.cday=TODAY}else{const [y,m]=(V.ccm||TODAY.slice(0,7)).split('-').map(Number);const d=new Date(y,m-1+v,1);V.ccm=ymd(d).slice(0,7)}render();return true}
  if(e=g('data-cf')){V.cf=e.dataset.cf;render();return true}
  if(e=g('data-ctab')){V.ctab=e.dataset.ctab;render();return true}
  if(e=g('data-cst')){V.cst=e.dataset.cst;render();return true}
  if(e=g('data-cdel')){const u=ME(),v=e.dataset.cdel;S.calDel=S.calDel||{};const d=calDel(u.id);S.calDel[u.id]=d.includes(v)?d.filter(x=>x!==v):[...d,v];V.cdq='';save();toast('บันทึกแล้ว');render();return true}
  if(e=g('data-cwdept')){calKeep();const d=e.dataset.cwdept,f=V.calf;f.who=[...new Set([...f.who,...S.users.filter(x=>x.on&&calInDept(x,d)).map(x=>x.id)])];calRe();return true}
  if(e=g('data-cwclr')){calKeep();V.calf.who=[];calRe();return true}
  if(e=g('data-cwho')){calKeep();const v=e.dataset.cwho,f=V.calf;f.who=f.who.includes(v)?f.who.filter(x=>x!==v):[...f.who,v];V.cwq='';calRe();return true}
  if(e=g('data-caud')){calKeep();V.calf.aud=e.dataset.caud;const ds=calDepts(ME());if(V.calf.aud!=='person'&&!ds.includes(V.calf.dept))V.calf.dept=ds.find(d=>V.calf.aud==='all'||d!=='sch')||'';if(V.calf.aud==='dept'&&V.calf.dept==='sch')V.calf.dept=ds.find(d=>d!=='sch')||'';calRe();return true}
  if(e=g('data-cev')){const id=e.dataset.cev;if(id.startsWith('bk:')){const b=S.books.find(y=>y.id===id.slice(3));if(b){V.page='room';V.rtab='mine';render()}return true}const x=S.cal.find(y=>y.id===id);if(x)calView(x);return true}
  if(e=g('data-cedit')){const x=S.cal.find(y=>y.id===e.dataset.cedit);if(x&&calCanEdit(ME(),x)){close();calForm(x)}return true}
  if(e=g('data-calok')){const x=S.cal.find(y=>y.id===e.dataset.calok);if(x&&calAdmin(ME())){x.st='ok';x.why='';x.aby=ME().id;x.aat=new Date().toISOString();save();close();toast('อนุมัติแล้ว ขึ้นปฏิทินของทุกคน');render()}return true}
  if(e=g('data-calno')){const x=S.cal.find(y=>y.id===e.dataset.calno);if(!x||!calAdmin(ME()))return true;close();openSheet(`<div class="ph"><h2 id="sht">ไม่อนุมัติ “${esc(x.title)}”</h2></div><div class="pb" style="display:grid;gap:12px"><label><span>เหตุผล (แจ้งให้ฝ่ายที่ส่งทราบ)</span><textarea id="cal-why" rows="3" placeholder="เช่น วันชนกับกิจกรรมอื่น"></textarea></label><div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn ghost" data-act="close">ยกเลิก</button><button class="btn danger" data-calnook="${x.id}">ไม่อนุมัติ</button></div></div>`);return true}
  if(e=g('data-calnook')){const x=S.cal.find(y=>y.id===e.dataset.calnook);const w=$('cal-why').value.trim();if(!w){toast('กรุณาระบุเหตุผล');return true}x.st='no';x.why=w;x.aby=ME().id;x.aat=new Date().toISOString();save();close();toast('ไม่อนุมัติแล้ว');render();return true}
  if(a==='caladd'){calForm(null);return true}
  if(a==='calsave'){calKeep();const f=V.calf,u=ME();f.title=(f.title||'').trim();f.place=(f.place||'').trim();f.note=(f.note||'').trim();if(!f.d2)f.d2=f.d1;if(f.allday){f.t1='';f.t2=''}
    if(!f.title){toast(f.aud==='person'?'กรุณากรอกเรื่อง':'กรุณากรอกชื่อกิจกรรม');return true}if(!f.d1){toast('กรุณาเลือกวันที่');return true}if(f.d2<f.d1){toast('วันที่สิ้นสุดต้องไม่ก่อนวันที่เริ่ม');return true}if(!f.allday&&f.t2&&f.t2<=f.t1){toast('เวลาสิ้นสุดต้องหลังเวลาเริ่ม');return true}
    if(f.aud==='person'){if(!f.who.length){toast('กรุณาเลือกบุคคล');return true}const fw=calForWho(u);if(f.who.some(w=>!fw.includes(w))){toast('คุณเพิ่มภารกิจแทนบุคคลนี้ไม่ได้');return true}f.dept=un(f.who[0])?.d||''}
    else if(!calAdmin(u)&&!calDepts(u).includes(f.dept)){toast('เพิ่มได้เฉพาะกิจกรรมของฝ่ายตัวเอง');return true}
    const st=f.aud==='all'&&!calAdmin(u)?'pend':'ok';
    const old=f.id?S.cal.find(y=>y.id===f.id):null,ob=calBk(old);
    if(f.bk){if(!f.room){toast('กรุณาเลือกห้อง');return true}if(!(+f.ppl>0)){toast('กรุณาระบุจำนวนผู้เข้าร่วม');return true}if(f.d1<TODAY&&!(ob&&ob.from===f.d1)){toast('จองห้องย้อนหลังไม่ได้');return true}
      const dr=calBkDraft({...f,bid:ob&&ob.status!=='cancel'&&ob.status!=='no'?ob.id:''},u),cf=bConflict(dr);if(cf){toast('ห้องไม่ว่าง · ชนกับ “'+cf.title+'” '+cf.st+'–'+cf.et+' น.');return true}
      const unit=f.aud==='person'?(u.d==='adm'?'off':u.d):(f.dept==='sch'?'off':f.dept),ap=isRoomAp(u);
      if(ob&&ob.status!=='cancel'&&ob.status!=='no'){const chg=ob.room!==dr.room||ob.from!==dr.from||ob.to!==dr.to||ob.st!==dr.st||ob.et!==dr.et;Object.assign(ob,{room:dr.room,from:dr.from,to:dr.to,st:dr.st,et:dr.et,title:f.title,ppl:+f.ppl});if(chg&&ob.status==='ok'&&!ap){ob.status='pending';ob.apBy=''}(ob.hist=ob.hist||[]).push([now(),u.n+' แก้ไขจากปฏิทินกิจกรรม'])}
      else{const b={id:'B'+Date.now(),room:dr.room,title:f.title,unit,by:u.id,from:dr.from,to:dr.to,st:dr.st,et:dr.et,ppl:+f.ppl,note:'จองจากปฏิทินกิจกรรม',status:ap?'ok':'pending',apBy:ap?u.id:'',at:now(),hist:[[now(),u.n+' จองจากปฏิทินกิจกรรม']]};S.books.push(b);f.bid=b.id}}
    else if(ob&&ob.status!=='cancel'&&ob.status!=='no'){ob.status='cancel';(ob.hist=ob.hist||[]).push([now(),u.n+' ยกเลิกจากปฏิทินกิจกรรม']);f.bid=''}
    delete f.bk;delete f.room;delete f.ppl;
    if(f.id){const x=S.cal.find(y=>y.id===f.id);if(!calCanEdit(u,x)){toast('ไม่มีสิทธิ์แก้ไข');return true}Object.assign(x,f,{eby:u.id,eat:new Date().toISOString(),st,why:''})}
    else S.cal.push({...f,id:'e'+Date.now().toString(36),by:u.id,at:new Date().toISOString(),st});
    const nb=calBk(f.id?S.cal.find(y=>y.id===f.id):S.cal[S.cal.length-1]);save();close();toast((st==='ok'?'บันทึกแล้ว':'ส่งแล้ว รอแอดมินอนุมัติ')+(nb&&nb.status==='pending'?' · ห้องรออนุมัติ':''));render();return true}
  if(a==='caldel'){const f=V.calf,x=S.cal.find(y=>y.id===f.id);if(!x||!calCanEdit(ME(),x))return true;const bk=calBk(x),live=bk&&bk.status!=='cancel'&&bk.status!=='no';ask('ลบ “'+esc(x.title)+'”?',esc(calRange(x))+(live?'<br>การจอง'+esc(roomOf(bk.room)?.n||'ห้อง')+'จะถูกยกเลิกด้วย':''),'ลบ',()=>{if(live){bk.status='cancel';(bk.hist=bk.hist||[]).push([now(),ME().n+' ยกเลิกจากปฏิทินกิจกรรม'])}S.cal=S.cal.filter(y=>y!==x);save();close();toast('ลบแล้ว');render()});return true}
  return false}
function calChange(t){if(['cal-bk','cal-room','cal-t1','cal-t2','cal-d2'].includes(t.id)){calRe();return true}if(t.id==='cal-all'){['cal-t1','cal-t2'].forEach(i=>{const s=$(i);if(s)s.disabled=t.checked});$('cal-tm')?.classList.toggle('dis',t.checked);if(V.calf){V.calf.allday=t.checked;if(V.calf.bk)calRe()}return true}
  if(t.id==='cal-d1'){const d2=$('cal-d2');if(d2){d2.min=t.value;if(!d2.value||d2.value<t.value){d2.value=t.value;tdpSync(d2)}}if(V.calf&&V.calf.bk)calRe();return true}return false}
function calInput(t){if(t.id==='cal-wq'){V.cwq=t.value;calRe();const i=$('cal-wq');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}return true}if(t.id==='cdq'){V.cdq=t.value;render();const i=$('cdq');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}return true}return false}

/* ---------- ตารางสอน ---------- */
/* ================= ระบบจัดตารางสอน ================= */
const TTD=['จันทร์','อังคาร','พุธ','พฤหัสบดี','ศุกร์'];
const TTDF=['วันจันทร์','วันอังคาร','วันพุธ','วันพฤหัสบดี','วันศุกร์'];
const RTDEF=[['cls','ห้องเรียนปกติ'],['com','ห้องคอมพิวเตอร์'],['sci','ห้องวิทยาศาสตร์'],['bio','ห้องวิทยาศาสตร์ (ชีววิทยา)'],['chem','ห้องวิทยาศาสตร์ (เคมี)'],['phy','ห้องวิทยาศาสตร์ (ฟิสิกส์)'],['voc','ห้องเรียนสายวิชาชีพ'],['pe','ห้องพละ'],['oth','ห้องพิเศษอื่น ๆ']];
const RT=()=>{const T=V.ttx||S.tt;return (T&&T.rtypes)||RTDEF};
const rtN=t=>(RT().find(x=>x[0]===t)||RT()[0])[1];
const TTCOMRE=/คอมพิวเตอร์|โปรแกรม|เกม|กราฟิก|ปัญญาประดิษฐ์|ไซเบอร์|ไอโอที|ภาพเคลื่อนไหว|พาณิชย์อิเล็กทรอนิกส์|ออกแบบ(และ)?เทคโนโลยี/;
const TTSEED={"code": {"t31": "301", "t03": "302", "t14": "303", "t29": "304", "t20": "305", "t39": "306", "t45": "307", "t09": "308", "t37": "309", "t16": "310", "t36": "311", "t18": "312", "t38": "313", "t56": "314"}, "home": {"t31": "112", "t03": "124", "t14": "125", "t29": "123", "t20": "126", "t39": "128", "t45": "127", "t38": "128", "t56": "123"}, "crs": [["ว22204", "ฟิสิกส์สำหรับ ม.ต้น", "t31", ["2/1"], 2, ""], ["ว33106", "วิทยาศาสตร์โลก และอวกาศ 2", "t31", ["6/1", "6/2", "6/3", "6/4", "6/5"], 2, ""], ["ส23228", "การป้องกันการทุจริต 6", "t31", ["3/4"], 1, ""], ["ว21102", "วิทยาศาสตร์ 2", "t03", ["1/1"], 2, ""], ["ว21202", "ทักษะกระบวนการทางวิทยาศาสตร์", "t03", ["1/1"], 2, ""], ["ว31242", "ชีววิทยา 2", "t03", ["4/1", "4/2"], 3, ""], ["ว32244", "ชีววิทยา 4", "t03", ["5/1"], 3, ""], ["ก21905", "แนะแนว", "t03", ["1/2"], 1, ""], ["ว32224", "เคมี 4", "t14", ["5/1"], 3, ""], ["ว33226", "เคมี 6", "t14", ["6/1"], 2, ""], ["ว32104", "วิทยาศาสตร์กายภาพ 2", "t14", ["5/1", "5/2", "5/3", "5/4", "5/5"], 2, ""], ["ว22104", "วิทยาศาสตร์ 4", "t29", ["2/1", "2/2", "2/3", "2/4", "2/5"], 2, ""], ["ก22905", "แนะแนว", "t29", ["2/3"], 1, ""], ["ส21224", "การป้องกันการทุจริต 2", "t29", ["1/2", "1/4", "1/5"], 1, ""], ["ว31102", "วิทยาศาสตร์ชีวภาพ 2", "t20", ["4/1", "4/2", "4/3", "4/4", "4/5", "4/6"], 2, ""], ["ว23206", "สนุกกับโครงงานวิทยาศาสตร์", "t20", ["3/1"], 2, ""], ["ก31904", "แนะแนว", "t20", ["4/2"], 1, ""], ["ว21102", "วิทยาศาสตร์ 2", "t39", ["1/2", "1/3", "1/4", "1/5"], 2, ""], ["ว21202", "ทักษะกระบวนการทางวิทยาศาสตร์", "t39", ["1/3", "1/4"], 2, ""], ["ว33246", "ชีววิทยา 6", "t39", ["6/1"], 2, ""], ["ว33286", "โครงงานคอมพิวเตอร์", "t39", ["6/1"], 2, ""], ["ก31904", "แนะแนว", "t39", ["4/3"], 1, ""], ["ว23106", "วิทยาศาสตร์ 6", "t45", ["3/1", "3/2", "3/3", "3/4"], 2, ""], ["ว31222", "เคมี 2", "t45", ["4/1", "4/2"], 3, ""], ["ว31294", "คอมพิวเตอร์และการบำรุงรักษา", "t09", ["4/4"], 4, ""], ["ว33296", "โครงงานคอมพิวเตอร์", "t09", ["6/3"], 4, ""], ["ว31288", "ปัญญาประดิษฐ์", "t09", ["4/3", "4/5", "4/6"], 2, ""], ["ว22192", "การออกแบบเทคโนโลยี 2", "t09", ["2/1"], 1, ""], ["ว22193", "การออกแบบเทคโนโลยี 3", "t09", ["3/2", "3/3"], 1, ""], ["ว21191", "การออกแบบและเทคโนโลยี 1", "t37", ["1/1", "1/2"], 1, ""], ["ว32298", "เทคโนโลยีระบบสมองกลฝังตัวและไอโอที", "t37", ["5/3"], 4, ""], ["ว32299", "การออกแบบและพัฒนาเกม", "t37", ["5/3"], 4, ""], ["ว33286", "โครงงานคอมพิวเตอร์", "t37", ["6/5"], 2, ""], ["IS20202", "การสื่อสารและการนำเสนอ", "t37", ["2/3"], 2, ""], ["ว22281", "การผลิตเกมคอมพิวเตอร์", "t37", ["2/3"], 2, ""], ["ว22192", "การออกแบบเทคโนโลยี 2", "t37", ["2/3"], 1, ""], ["ว23283", "ปัญญาประดิษฐ์", "t16", ["3/2"], 2, ""], ["ว33299", "การสร้างภาพเคลื่อนไหว", "t16", ["6/3"], 4, ""], ["ว32284", "คอมพิวเตอร์กราฟิก", "t16", ["5/1", "5/2", "5/4", "5/5"], 2, ""], ["ว22193", "การออกแบบเทคโนโลยี 3", "t16", ["3/1"], 1, ""], ["ว22192", "การออกแบบเทคโนโลยี 2", "t16", ["2/4"], 1, ""], ["ว23284", "ความมั่นคงปลอดภัยไซเบอร์เบื้องต้น", "t36", ["3/2"], 2, ""], ["ว31298", "การเขียนโปรแกรมภาษาคอมพิวเตอร์", "t36", ["4/4"], 4, ""], ["ว33283", "พาณิชย์อิเล็กทรอนิกส์", "t36", ["6/3"], 4, ""], ["ว33286", "โครงงานคอมพิวเตอร์", "t36", ["6/4"], 2, ""], ["ว21191", "การออกแบบเทคโนโลยี 1", "t36", ["1/4", "1/5"], 1, ""], ["ว22193", "การออกแบบเทคโนโลยี 3", "t36", ["3/4"], 1, ""], ["ว22192", "การออกแบบเทคโนโลยี 2", "t36", ["2/2"], 1, ""], ["ว31299", "ปัญญาประดิษฐ์", "t18", ["4/4"], 4, ""], ["ว32297", "การออกแบบกราฟิก", "t18", ["5/3"], 4, ""], ["ว21283", "โปรแกรมประมวลผลคำ", "t18", ["1/2"], 2, ""], ["ว31288", "ปัญญาประดิษฐ์", "t18", ["4/1", "4/2"], 2, ""], ["ว21191", "การออกแบบและเทคโนโลยี 1", "t18", ["1/3"], 1, ""], ["ว22192", "การออกแบบเทคโนโลยี 2", "t18", ["2/5"], 1, ""], ["ว31202", "ฟิสิกส์ 2", "t38", ["4/1", "4/2"], 3, ""], ["ว32204", "ฟิสิกส์ 4", "t38", ["5/1"], 3, ""], ["ว21284", "โปรแกรมนำเสนอเบื้องต้น", "t38", ["1/2"], 2, ""], ["ว33286", "โครงงานคอมพิวเตอร์", "t38", ["6/2"], 2, ""], ["ส23228", "การป้องกันการทุจริต 6", "t38", ["3/1"], 1, ""], ["ว33206", "ฟิสิกส์ 6", "t56", ["6/1"], 3, ""], ["ก31904", "แนะแนว", "t56", ["4/1"], 1, "227"]]};
function ttSeed(){
  const sd=TTSEED,rid=n=>'r_'+n;
  const rooms=['112','123','124','125','126','127','128','คอม1','คอม2','คอม3'].map(n=>({id:rid(n),n,s:'s3',t:/คอม/.test(n)?'com':'cls'})).concat([{id:rid('227'),n:'227',s:'',t:'cls'}]);
  const home={};Object.entries(sd.home).forEach(([t,r])=>home[t]=rid(r));home.t37=rid('คอม1');home.t16=rid('คอม3');
  const cls=[];[[1,5],[2,5],[3,4],[4,6],[5,5],[6,5]].forEach(([g,n])=>{for(let i=1;i<=n;i++)cls.push(g+'/'+i)});
  let k=0;const courses=sd.crs.map(([code,name,tid,cl,hrs,rm])=>({id:'c'+(++k),code,name,tid,cls:cl,hrs,room:rm?rid(rm):'',alt:null,fix:false,blk:'auto',s:'s3',need:TTCOMRE.test(name)?'com':''}));
  return {rtypes:RTDEF.map(x=>x.slice()),term:'2/2569',cfg:{per:[['08.30','09.20'],['09.20','10.10'],['10.10','11.00'],['11.00','11.50'],['11.50','12.40'],['12.40','13.30'],['13.30','14.20'],['14.20','15.10'],['15.10','16.00']],use:[1,2,3,4,5,6,7,8],lunch:{low:4,high:5},mgr:[]},
    classes:cls,rooms,tcode:{...sd.code},home,courses,
    locks:[{id:'l1',name:'ชุมนุม',note:'',place:'',who:'all',ids:[],plus:[],days:[3],ps:[7,8]},
      {id:'l2',name:'กิจกรรม',note:'',place:'',who:'all',ids:[],plus:[],days:[4],ps:[8]},
      {id:'l3',name:'PLC',note:'กลุ่มสาระ',place:'มีบุญมาก',who:'sub',ids:['s3'],plus:[],days:[1],ps:[7,8]},
      {id:'l4',name:'PLC',note:'วิชาการ',place:'โสตฯ',who:'dept',ids:['aca'],plus:[],days:[1],ps:[3,4]},
      {id:'l5',name:'PLC',note:'กิจการ',place:'กิจการ',who:'dept',ids:['stu'],plus:['t37'],days:[2],ps:[1,2]}],
    slots:[],pub:null,seq:100};
}
const TT=()=>V.ttx||S.tt;
const ttMgr=u=>!!u&&(u.r.includes('admin')||S.groups.some(g=>g.id==='g4'&&g.head===u.id)||(TT().cfg.mgr||[]).includes(u.id));
const ttSubHead=u=>u?S.subs.filter(s=>s.head===u.id).map(s=>s.id):[];
const ttTeachers=()=>S.users.filter(u=>u.on&&typOf(u)!=='stf'&&!u.r.includes('dir'));
const ttLvl=c=>+String(c).split('/')[0]<=3?'low':'high';
const ttLunch=c=>TT().cfg.lunch[ttLvl(c)];
const ttRoom=id=>TT().rooms.find(r=>r.id===id);
const ttRN=id=>ttRoom(id)?.n||'';
const ttC=id=>TT().courses.find(c=>c.id===id);
const ttTN=id=>{const u=un(id);return u?u.n:'—'};
const ttHome=c=>c.room||TT().home[c.tid]||'';
const ttSubOf=c=>c.s||un(c.tid)?.s||'';
const ttAlt=c=>{if(c.fix)return [];if(Array.isArray(c.alt))return c.alt;const s=ttSubOf(c);return TT().rooms.filter(r=>s&&r.s===s).map(r=>r.id)};
const ttRT=id=>ttRoom(id)?.t||'cls';
const ttHomeOK=c=>{const h=ttHome(c);return h&&(!c.need||ttRT(h)===c.need)?h:''};
const ttRoomsFor=c=>{const h=ttHomeOK(c),hs=new Set(Object.values(TT().home)),sb=ttSubOf(c);let a;
  if(c.need){a=c.fix&&h?[]:(Array.isArray(c.alt)?c.alt.filter(x=>ttRT(x)===c.need):TT().rooms.filter(r=>r.t===c.need).sort((x,y)=>(x.s!==sb)-(y.s!==sb)).map(r=>r.id))}
  else a=ttAlt(c);a=a.filter(x=>x!==h).sort((x,y)=>hs.has(x)-hs.has(y));return h?[h,...a]:a};
const ttBlocks=c=>{const h=+c.hrs||0;if(c.blk==='1')return Array(h).fill(1);if(c.blk==='2'){const b=Array(Math.floor(h/2)).fill(2);if(h%2)b.push(1);return b}if(h<=1)return h?[1]:[];const b=Array(Math.floor(h/2)).fill(2);if(h%2)b.push(1);return b};
const ttLockHitsT=(l,tid)=>{if(l.who==='all')return true;if((l.plus||[]).includes(tid))return true;const u=un(tid);if(!u)return false;if(l.who==='sub')return l.ids.includes(u.s);if(l.who==='dept')return l.ids.includes(u.d);if(l.who==='tch')return l.ids.includes(tid);return false};
const ttLockHitsC=(l,c)=>l.who==='all'||(l.who==='cls'&&l.ids.includes(c))||(l.who==='lvl'&&l.ids.includes(ttLvl(c)));
const ttLockAt=(kind,id,d,p)=>TT().locks.find(l=>l.days.includes(d)&&l.ps.includes(p)&&(kind==='t'?ttLockHitsT(l,id):kind==='c'?ttLockHitsC(l,id):false));
const ttLockDesc=l=>{const w={all:'ทั้งโรงเรียน (ครูและนักเรียน)',sub:'ครูใน '+l.ids.map(i=>S.subs.find(s=>s.id===i)?.n.replace('กลุ่มสาระการเรียนรู้','กลุ่มสาระฯ ')||i).join(', '),dept:'ครูใน '+l.ids.map(i=>DEPTS.find(d=>d.id===i)?.n||i).join(', '),tch:'ครู '+l.ids.map(i=>short(ttTN(i))).join(', '),cls:'ชั้น ม.'+l.ids.join(', ม.'),lvl:l.ids.map(i=>i==='low'?'ม.ต้น':'ม.ปลาย').join(' และ ')}[l.who]||'';return w+((l.plus||[]).length&&l.who!=='tch'&&l.who!=='all'?' และครู '+l.plus.map(i=>short(ttTN(i))).join(', '):'')};
const ttPsTxt=ps=>{const a=ps.slice().sort((x,y)=>x-y),r=[];let s=a[0],e=a[0];for(let i=1;i<=a.length;i++){if(a[i]===e+1){e=a[i];continue}r.push(s===e?''+s:s+'–'+e);s=e=a[i]}return a.length>=TT().cfg.per.length?'ทั้งวัน':'คาบ '+r.join(', ')};

/* ---- ตัวจัดตาราง ---- */
function ttModel(){
  const T=TT(),use=new Set(T.cfg.use),NP=T.cfg.per.length;
  const secs=[];T.courses.forEach(c=>{if(!c.tid||!(+c.hrs))return;c.cls.forEach(cl=>{if(T.classes.includes(cl))secs.push({c,cl,key:c.id+'|'+cl,blocks:ttBlocks(c),rooms:ttRoomsFor(c)})})});
  return {T,use,NP,secs};
}
function ttOcc(M){
  const o={t:{},c:{},r:{}},g=(m,k)=>m[k]||(m[k]={});
  M.T.locks.forEach(l=>l.days.forEach(d=>l.ps.forEach(p=>{
    if(l.who==='all'){ttTeachers().forEach(u=>g(o.t,u.id)[d*10+p]='L');M.T.classes.forEach(c=>g(o.c,c)[d*10+p]='L');return}
    if(l.who==='cls'||l.who==='lvl'){M.T.classes.filter(c=>ttLockHitsC(l,c)).forEach(c=>g(o.c,c)[d*10+p]='L')}
    else ttTeachers().filter(u=>ttLockHitsT(l,u.id)).forEach(u=>g(o.t,u.id)[d*10+p]='L');
    (l.plus||[]).forEach(t=>g(o.t,t)[d*10+p]='L');
  })));
  return o;
}
/* ตรวจตำแหน่ง: คืน {ok,room,why,hit:[slots ที่ขวาง]} */
function ttFit(M,o,sec,n,d,p,ignore){
  const tid=sec.c.tid,cl=sec.cl,lu=ttLunch(cl),why=[],hit=new Set();
  for(let i=0;i<n;i++){const q=p+i;if(q>M.NP||!M.use.has(q))return {ok:false,why:'นอกคาบที่จัดได้'};if(q===lu)return {ok:false,why:'คาบพักกลางวันของ ม.'+cl}
    const k=d*10+q,a=(o.t[tid]||{})[k],b=(o.c[cl]||{})[k];
    if(a==='L')return {ok:false,why:'ครูติดกิจกรรมที่ล็อกไว้'};if(b==='L')return {ok:false,why:'ชั้น ม.'+cl+' ติดกิจกรรมที่ล็อกไว้'};
    if(a&&a!==ignore){hit.add(a);why.push('ครูมีสอนแล้ว')}if(b&&b!==ignore){hit.add(b);why.push('ชั้น ม.'+cl+' มีเรียนแล้ว')}}
  let room='';
  if(sec.c.need&&!sec.rooms.length)return {ok:false,why:'ยังไม่มี'+rtN(sec.c.need)};
  if(sec.rooms.length){room=sec.rooms.find(r=>{for(let i=0;i<n;i++){const x=(o.r[r]||{})[d*10+p+i];if(x&&x!==ignore)return false}return true})||'';
    if(!room){why.push(sec.c.need?rtN(sec.c.need)+'ไม่ว่าง':'ห้องไม่ว่าง');for(let i=0;i<n;i++){const x=(o.r[sec.rooms[0]]||{})[d*10+p+i];if(x&&x!==ignore)hit.add(x)}}}
  return hit.size||why.length?{ok:false,why:[...new Set(why)].join(' · '),hit:[...hit],room}:{ok:true,room};
}
function ttPut(o,s,sec){const g=(m,k)=>m[k]||(m[k]={});for(let i=0;i<s.n;i++){const k=s.d*10+s.p+i;g(o.t,sec.c.tid)[k]=s;g(o.c,sec.cl)[k]=s;if(s.room)g(o.r,s.room)[k]=s}}
function ttTake(o,s,sec){for(let i=0;i<s.n;i++){const k=s.d*10+s.p+i;[[o.t,sec.c.tid],[o.c,sec.cl],[o.r,s.room]].forEach(([m,x])=>{if(x&&m[x]&&m[x][k]===s)delete m[x][k]})}}
function ttSolve(keep,ms){
  const M=ttModel(),secBy={};M.secs.forEach(s=>secBy[s.key]=s);
  const base=(keep||[]).filter(s=>secBy[s.cid+'|'+s.cls]);
  const t0=performance.now(),budget=ms||2500;let best=null;
  for(let run=0;run===0||(performance.now()-t0<budget*0.5&&best.miss>0&&run<6);run++){
    const o=ttOcc(M),slots=new Set(),need=[];
    base.forEach(s0=>{const s={...s0,pin:true},sec=secBy[s.cid+'|'+s.cls];slots.add(s);ttPut(o,s,sec)});
    M.secs.forEach(sec=>{const have=[...slots].filter(s=>s.cid===sec.c.id&&s.cls===sec.cl).map(s=>s.n);const rem=(+sec.c.hrs)-have.reduce((a,n)=>a+n,0);const bl=rem>0?ttBlocks({...sec.c,hrs:rem}):[];bl.forEach(n=>need.push({sec,n,id:Math.random()}))});
    const cnt=b=>{let c=0;for(let d=0;d<5;d++)for(let p=1;p<=M.NP;p++)if(ttFit(M,o,b.sec,b.n,d,p).ok)c++;return c};
    need.forEach(b=>b.f=cnt(b)-b.n*2+Math.random()*(run?4:0.5));need.sort((a,b)=>a.f-b.f);
    const days=sec=>{const m=o.c[sec.cl],r=new Set();if(m)for(const k in m){const v=m[k];if(v&&v!=='L'&&v.cid===sec.c.id)r.add(v.d)}return r};
    const tload=(tid,d)=>{const m=o.t[tid];if(!m)return 0;let c=0;for(let p=1;p<=M.NP;p++){const v=m[d*10+p];if(v&&v!=='L')c++}return c};
    const tlock=(tid,d)=>{const m=o.t[tid];if(!m)return 0;let c=0;for(const p of M.use){if(m[d*10+p]==='L')c++}return c};
    const homes=new Set(Object.values(M.T.home));const rpen=(b,room)=>{if(!room)return 0;const h=ttHomeOK(b.sec.c);if(h)return room===h?0:homes.has(room)?45:30;return homes.has(room)?20:0};
    const score=(b,d,p,used,room)=>{const tid=b.sec.c.tid,tl=tload(tid,d),lk=tlock(tid,d),cap=lk?4:6,fr=M.use.size-lk-tl-b.n;return (used.has(d)?40:0)+rpen(b,room)+tl*2+Math.max(0,tl+b.n-cap)*30+(fr<2?35:0)+(fr<1?200:0)+(p+b.n-1>=8?3:0)+Math.random()*3};
    const queue=need.slice(),fail=[],tabu=new Map(),evc=new Map();let it=0,bestQ=1e9,snap=null;
    const mk=(b,d,p,room)=>{const s={id:'s'+Math.random().toString(36).slice(2,9),cid:b.sec.c.id,cls:b.sec.cl,d,p,n:b.n,room,pin:false,bid:b.id};slots.add(s);ttPut(o,s,b.sec);return s};
    while(queue.length){
      if((++it&63)===0&&performance.now()-t0>budget)break;
      const b=queue.shift(),used=days(b.sec);let pick=null,ps=1e9;
      for(let d=0;d<5;d++)for(let p=1;p<=M.NP;p++){const f=ttFit(M,o,b.sec,b.n,d,p);if(f.ok){const sc=score(b,d,p,used,f.room);if(sc<ps){ps=sc;pick={d,p,room:f.room}}}}
      if(pick){mk(b,pick.d,pick.p,pick.room)}
      else{let opt=null,os=1e9;
        for(let d=0;d<5;d++)for(let p=1;p<=M.NP;p++){const f=ttFit(M,o,b.sec,b.n,d,p);if(f.ok||!f.hit||!f.hit.length||f.hit.length>2||f.hit.some(h=>h.pin))continue;
          let sc=0;f.hit.forEach(h=>{sc+=10+h.n+(evc.get(h.bid)||0)*2;if((tabu.get(h.bid+'>'+b.id)||-1e9)>it-60)sc+=60});sc+=(used.has(d)?8:0)+Math.random()*6;if(sc<os){os=sc;opt={d,p,hit:f.hit}}}
        if(!opt){fail.push(b);continue}
        opt.hit.forEach(h=>{ttTake(o,h,secBy[h.cid+'|'+h.cls]);slots.delete(h);tabu.set(b.id+'>'+h.bid,it);evc.set(h.bid,(evc.get(h.bid)||0)+1);queue.push({sec:secBy[h.cid+'|'+h.cls],n:h.n,id:h.bid})});
        const f=ttFit(M,o,b.sec,b.n,opt.d,opt.p);if(f.ok)mk(b,opt.d,opt.p,f.room);else queue.push(b)}
      if(queue.length+fail.length<bestQ){bestQ=queue.length+fail.length;snap=null}
      if(queue.length+fail.length===bestQ&&!snap&&queue.length<6)snap={slots:[...slots].map(s=>({...s})),left:[...queue,...fail]};
    }
    const left=[...queue,...fail];let res;
    const cur={slots:[...slots].map(s=>({...s})),left};
    const pick=snap&&snap.left.length<cur.left.length?snap:cur;
    let pen=0;const dm={};pick.slots.forEach(s=>{const k=s.cid+'|'+s.cls+'|'+s.d;dm[k]=(dm[k]||0)+1});Object.values(dm).forEach(v=>pen+=v-1);
    res={slots:pick.slots.map(({bid,...s})=>s),fail:pick.left,miss:pick.left.reduce((a,b)=>a+b.n,0),pen,runs:run+1,it};
    if(!best||res.miss<best.miss||(res.miss===best.miss&&res.pen<best.pen))best=res;
    if(best.miss===0)break;
  }
  return best;
}
try{window.__ttdbg={ttSolve,ttCheck,S:()=>S,save:()=>save()}}catch(e){}
/* ตรวจความถูกต้องทั้งตาราง (คำนวณใหม่ทั้งหมด) */
function ttCheck(slots){
  const M=ttModel(),o=ttOcc(M),err=[],warn=[];const g=(m,k)=>m[k]||(m[k]={});
  slots.forEach(s=>{const c=ttC(s.cid);if(!c){err.push('คาบของรายวิชาที่ถูกลบ');return}
    for(let i=0;i<s.n;i++){const q=s.p+i,k=s.d*10+q,lab=`${TTDF[s.d]} คาบ ${q}`;
      if(!M.use.has(q))err.push(`${c.code} ม.${s.cls} อยู่นอกคาบที่จัดได้ (${lab})`);
      if(q===ttLunch(s.cls))err.push(`${c.code} ม.${s.cls} ทับคาบพักกลางวัน (${lab})`);
      const a=g(o.t,c.tid)[k];if(a==='L')err.push(`${short(ttTN(c.tid))} ติดกิจกรรมที่ล็อก แต่มี ${c.code} (${lab})`);else if(a)err.push(`${short(ttTN(c.tid))} สอนซ้อน 2 วิชา (${lab})`);else o.t[c.tid][k]=s;
      const b=g(o.c,s.cls)[k];if(b==='L')err.push(`ม.${s.cls} ติดกิจกรรมที่ล็อก แต่มี ${c.code} (${lab})`);else if(b)err.push(`ม.${s.cls} เรียนซ้อน 2 วิชา (${lab})`);else o.c[s.cls][k]=s;
      if(c.need&&ttRT(s.room)!==c.need&&i===0)err.push(`${c.code} ม.${s.cls} ต้องใช้${rtN(c.need)} แต่อยู่ห้อง ${ttRN(s.room)||'—'} (${lab})`);
      if(s.room){const r=g(o.r,s.room)[k];if(r)err.push(`ห้อง ${ttRN(s.room)} ใช้ซ้อน 2 คาบ (${lab})`);else o.r[s.room][k]=s}}});
  M.secs.forEach(sec=>{const h=slots.filter(s=>s.cid===sec.c.id&&s.cls===sec.cl).reduce((a,s)=>a+s.n,0);if(h<+sec.c.hrs)warn.push({t:'miss',c:sec.c,cl:sec.cl,h});if(h>+sec.c.hrs)err.push(`${sec.c.code} ม.${sec.cl} เกินชั่วโมงที่กำหนด (${h}/${sec.c.hrs})`)});
  return {err:[...new Set(err)],warn};
}

/* ---- ตาราง (กริด) ---- */
function ttCell(kind,id,slots,d,p,edit){
  const T=TT();
  if(kind==='c'&&p===ttLunch(id))return {cls:'lun',h:'พักกลางวัน'};
  const s=slots.find(s=>s.d===d&&p>=s.p&&p<s.p+s.n&&(kind==='t'?ttC(s.cid)?.tid===id:kind==='c'?s.cls===id:s.room===id));
  if(s){const c=ttC(s.cid);if(!c)return {cls:'',h:''};
    const l2=kind==='t'?s.cls:kind==='c'?short(ttTN(c.tid)):s.cls,l3=kind==='r'?short(ttTN(c.tid)):ttRN(s.room);
    return {s,cls:'on'+(edit&&s.pin?' pin':''),h:`<b>${esc(c.code)}</b><span>${esc(l2)}</span>${l3?`<span>${esc(l3)}</span>`:''}`}}
  const l=kind!=='r'&&ttLockAt(kind,id,d,p);
  if(l)return {cls:'lk',h:`<b>${esc(l.name)}</b>${l.note?`<span>${esc(l.note)}</span>`:''}${l.place?`<span>${esc(l.place)}</span>`:''}`};
  if(!T.cfg.use.includes(p))return {cls:'off',h:''};
  return {cls:'',h:''};
}
function ttGrid(kind,id,slots,edit){
  const T=TT(),NP=T.cfg.per.length,sel=edit&&V.ttsel;let ok=null;
  if(sel){ok={};const M=ttModel(),o=ttOcc(M);slots.forEach(s=>{const sc=M.secs.find(x=>x.key===s.cid+'|'+s.cls);if(sc)ttPut(o,s,sc)});const sec=M.secs.find(x=>x.key===sel.cid+'|'+sel.cls);const ig=sel.sid?slots.find(s=>s.id===sel.sid):null;
    if(sec)for(let d=0;d<5;d++)for(let p=1;p<=NP;p++){const f=ttFit(M,o,sec,sel.n,d,p,ig);if(f.ok)ok[d*10+p]=1}}
  const head=`<tr><th class="dh">คาบที่</th>${T.cfg.per.map((_,i)=>`<th>${i+1}</th>`).join('')}</tr><tr><th class="dh">เวลา</th>${T.cfg.per.map(x=>`<th class="tm">${esc(x[0])}–${esc(x[1])}</th>`).join('')}</tr>`;
  const rows=TTD.map((dn,d)=>`<tr><th class="dn">${dn}</th>${Array.from({length:NP},(_,i)=>{const p=i+1,c=ttCell(kind,id,slots,d,p,edit),isSel=sel&&c.s&&c.s.id===sel.sid,tgt=ok&&ok[d*10+p]&&!c.s;
    const lk=!c.s&&c.cls==='lk'&&kind!=='r'?ttLockAt(kind,id,d,p):null;
    const attr=edit?(c.s?` data-tts="${c.s.id}" tabindex="0"`:(tgt?` data-ttd="${d}:${p}" tabindex="0"`:'')):(c.s?` data-tti="${c.s.id}:${p}" tabindex="0" role="button"`:lk?` data-ttli2="${lk.id}:${d}:${p}" tabindex="0" role="button"`:'');
    return `<td class="${c.cls}${isSel?' sel':''}${tgt?' tgt':''}"${attr}>${c.h}</td>`}).join('')}</tr>`).join('');
  return `<div class="scroll"><table class="ttg">${head}${rows}</table></div>`;
}
const ttTitle=(kind,id)=>{const T=TT();if(kind==='t'){const u=un(id);return `ตารางสอน ${T.tcode[id]?T.tcode[id]+'  ':''}${u?u.n:''}`}if(kind==='c')return `ตารางเรียน ชั้นมัธยมศึกษาปีที่ ${id}`;return `ตารางการใช้ห้อง ${ttRN(id)}`};
function ttList(kind,id,slots){const T=TT(),mine=slots.filter(s=>{const c=ttC(s.cid);return c&&(kind==='t'?c.tid===id:kind==='c'?s.cls===id:s.room===id)}),by=new Map();
  mine.forEach(s=>{const c=ttC(s.cid),k=kind==='t'?c.id:c.id+'|'+(kind==='r'?s.cls:'');if(!by.has(k))by.set(k,{c,cls:new Set(),h:0,rooms:new Set()});const x=by.get(k);x.cls.add(s.cls);x.h+=s.n;if(s.room)x.rooms.add(ttRN(s.room))});
  const rows=[...by.values()].sort((a,b)=>a.c.code.localeCompare(b.c.code)).map(x=>({code:x.c.code,name:x.c.name,cls:ttClsTxt([...x.cls].sort((a,b)=>T.classes.indexOf(a)-T.classes.indexOf(b))),tch:ttTN(x.c.tid),room:[...x.rooms].join(', '),per:+x.c.hrs,h:x.h,act:!!ttPrefix(x.c.code)?.act}));
  if(kind!=='r')T.locks.filter(l=>l.who==='all'||(kind==='c'&&ttLockHitsC(l,id))).forEach(l=>{if(rows.some(r=>r.name===l.name))return;rows.push({code:'',name:l.name+(l.note?' '+l.note:''),cls:kind==='t'?'':'',tch:'',room:l.place||'',per:l.days.length*l.ps.length,h:l.days.length*l.ps.length,act:true,lock:true})});
  return rows}
function ttListHtml(kind,id,slots){const L=ttList(kind,id,slots);if(!L.length)return '';const tot=L.reduce((a,r)=>a+r.h,0);
  const hd=kind==='t'?['ที่','รหัสวิชา','ชื่อรายวิชา','ชั้นที่สอน','คาบ/สัปดาห์'] :kind==='c'?['ที่','รหัสวิชา','ชื่อรายวิชา','ครูผู้สอน','คาบ/สัปดาห์']:['ที่','รหัสวิชา','ชื่อรายวิชา','ครูผู้สอน','ชั้น','คาบ/สัปดาห์'];
  return `<div class="ttlh">${kind==='t'?'รายการวิชาและภาระงานสอนที่รับผิดชอบ':kind==='c'?'รายวิชาที่เรียน':'รายวิชาที่ใช้ห้องนี้'}</div><div class="scroll"><table class="ttl"><thead><tr>${hd.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${L.map((r,i)=>`<tr${r.lock?' class="lk"':''}><td>${i+1}</td><td>${esc(r.code||(r.lock?'กิจกรรม':''))}</td><td class="l">${esc(r.name)}</td>${kind==='t'?`<td>${esc(r.cls)}</td>`:kind==='c'?`<td class="l">${esc(r.tch)}</td>`:`<td class="l">${esc(r.tch)}</td><td>${esc(r.cls)}</td>`}<td>${r.h}</td></tr>`).join('')}<tr class="sum"><td colspan="${hd.length-1}">รวม</td><td>${tot}</td></tr></tbody></table></div>`}
const ttPaper=(kind,id,slots)=>`<div class="ttp"><div class="tth"><img src="${LOGO}" alt=""><div>${esc(ttTitle(kind,id))} ภาคเรียนที่ ${esc(TT().term)} ${esc(SCHOOL)}</div></div>${ttGrid(kind,id,slots,false)}${ttListHtml(kind,id,slots)}<div class="tts"><span>ลงชื่อ................................ผู้ช่วยฯ ฝ่ายวิชาการ</span><span>ลงชื่อ..................................ผู้อำนวยการ</span></div></div>`;

/* ---- ดาวน์โหลด PDF แบบเอกสาร (คัดลอกข้อความได้ · หน้าละ 2 ตาราง) ---- */
let ttPdfReady=false;
function ttPdfInit(){if(ttPdfReady||!window.pdfMake)return !!window.pdfMake;pdfMake.vfs=Object.assign(pdfMake.vfs||{},{'sr.ttf':NPW_PDFFONTS.sr,'srb.ttf':NPW_PDFFONTS.srb});pdfMake.fonts={Sarabun:{normal:'sr.ttf',bold:'srb.ttf',italics:'sr.ttf',bolditalics:'srb.ttf'}};ttPdfReady=true;return true}
function ttPdfBlock(kind,id,slots){const T=TT(),NP=T.cfg.per.length,tmp=document.createElement('div'),RH=52,LH=14.5;
  const mid=(n,extra)=>({margin:[0,Math.max(0,(RH-n*LH)/2-2),0,0],...extra});
  const hd=[{text:'คาบที่',bold:true},...T.cfg.per.map((_,i)=>({text:String(i+1),bold:true}))],tm=[{text:'เวลา',bold:true},...T.cfg.per.map(x=>({text:x[0]+'-'+x[1],fontSize:12.5,noWrap:true}))];
  const rows=TTD.map((dn,d)=>[mid(1,{text:dn,bold:true,fontSize:17,noWrap:true}),...Array.from({length:NP},(_,i)=>{const c=ttCell(kind,id,slots,d,i+1);if(c.cls==='lun')return mid(1,{text:'พัก',fillColor:'#eeeeee',color:'#555555'});tmp.innerHTML=c.h;const L=[...tmp.children].map(e=>e.textContent);if(!L.length)return {text:''};return mid(L.length,{stack:L.map((t,k)=>({text:t,bold:k===0&&c.cls.startsWith('on'),noWrap:true})),...(c.cls==='lk'?{fillColor:'#f4f4f4'}:{})})})]);
  const W=535-(NP+1)*2.8,dc=54,pw=(W-dc)/NP,ttl=`${ttTitle(kind,id)}  ภาคเรียนที่ ${T.term}  ${SCHOOL}`,nb=[...ttl].filter(ch=>!/[\u0E31\u0E34-\u0E3A\u0E47-\u0E4E]/.test(ch)).length,tfs=Math.min(19,Math.floor(495/(nb*0.36)*10)/10);
  return [{columns:[{image:LOGO,width:30,height:30},{text:ttl,bold:true,fontSize:tfs,noWrap:true,margin:[8,Math.max(2,4+(19-tfs)/2),0,0]}],columnGap:0,margin:[0,0,0,6]},
    {table:{headerRows:2,widths:[dc,...Array(NP).fill(pw)],heights:r=>r<2?16:RH,body:[hd,tm,...rows]},layout:{hLineWidth:()=>0.8,vLineWidth:()=>0.8,paddingTop:()=>1,paddingBottom:()=>0,paddingLeft:()=>1,paddingRight:()=>1},fontSize:15,lineHeight:0.82,alignment:'center'},
    ...(()=>{const L=ttList(kind,id,slots);if(!L.length)return [];const hd=kind==='t'?['ที่','รหัสวิชา','ชื่อรายวิชา','ชั้นที่สอน','คาบ/สัปดาห์']:kind==='c'?['ที่','รหัสวิชา','ชื่อรายวิชา','ครูผู้สอน','คาบ/สัปดาห์']:['ที่','รหัสวิชา','ชื่อรายวิชา','ครูผู้สอน','ชั้น','คาบ/สัปดาห์'];
      const w=kind==='r'?[22,60,'*',110,90,52]:[22,62,'*',kind==='t'?150:140,56];
      const body=[hd.map(h=>({text:h,bold:true,fillColor:'#f2f2f2'})),...L.map((r,i)=>[String(i+1),r.code||(r.lock?'กิจกรรม':''),{text:r.name,alignment:'left'},...(kind==='t'?[r.cls]:kind==='c'?[{text:r.tch,alignment:'left'}]:[{text:r.tch,alignment:'left'},r.cls]),String(r.h)]),[{text:'รวม',bold:true,colSpan:hd.length-1,alignment:'right'},...Array(hd.length-2).fill(''),{text:String(L.reduce((a,r)=>a+r.h,0)),bold:true}]];
      return [{text:kind==='t'?'รายการวิชาและภาระงานสอนที่รับผิดชอบ':kind==='c'?'รายวิชาที่เรียน':'รายวิชาที่ใช้ห้องนี้',bold:true,fontSize:16,margin:[0,10,0,4]},{table:{headerRows:1,widths:w,body},layout:{hLineWidth:()=>0.6,vLineWidth:()=>0.6,paddingTop:()=>1,paddingBottom:()=>0},fontSize:14,alignment:'center'}]})(),
    {text:'ลงชื่อ..................................ผู้ช่วยฯ ฝ่ายวิชาการ          ลงชื่อ..................................ผู้อำนวยการ',alignment:'center',fontSize:16,margin:[0,16,0,0]}]}
async function ttPdf(list,fn,ctx){
  if(!ttPdfInit()){toast('สร้าง PDF ไม่ได้ ลองโหลดหน้าใหม่');return}
  V.ttx=ctx||null;let content=[];try{list.forEach((it,i)=>{const b=ttPdfBlock(...it);if(i>0)b[0].pageBreak='before';content.push(...b)})}finally{V.ttx=null}
  const dd={pageSize:'A4',pageMargins:[30,28,30,24],content,defaultStyle:{font:'Sarabun',fontSize:15,lineHeight:0.9},info:{title:fn.replace(/\.pdf$/,''),author:SCHOOL}};
  pdfMake.createPdf(dd).getBlob(blob=>{
    if(DLS){DLS.save({filename:fn,data:blob}).then(()=>toast('ดาวน์โหลดแล้ว'),e=>toast(e&&e.code==='declined'?'ยกเลิกการดาวน์โหลด':'ดาวน์โหลดไม่ได้ ลองใหม่อีกครั้ง'));return}
    const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);toast('ดาวน์โหลดแล้ว')});
}
/* ---- ตารางย้อนหลัง ---- */
const ttSnapData=T=>JSON.parse(JSON.stringify({rtypes:T.rtypes,term:T.term,cfg:T.cfg,classes:T.classes,rooms:T.rooms,tcode:T.tcode,home:T.home,courses:T.courses,locks:T.locks}));
function ttArchive(){const T=S.tt;if(!T.pub)return;T.hist=T.hist||[];const v=(T.pubs||[]).find(x=>x.id===T.pub.vid);const e={term:T.term,at:T.pub.at,vid:T.pub.vid||'',data:v?JSON.parse(JSON.stringify(v.data)):ttSnapData(T),slots:JSON.parse(JSON.stringify(T.pub.slots))};const i=T.hist.findIndex(h=>h.term===T.term);if(i>-1)T.hist[i]=e;else T.hist.push(e)}
const ttTermKey=t=>{const [a,b]=String(t).split('/');return (+b||0)*10+(+a||0)};
const ttTerms=()=>[...new Set([S.tt.term,...(S.tt.hist||[]).map(h=>h.term)])].sort((a,b)=>ttTermKey(b)-ttTermKey(a));
function ttCtx(){const t=V.ttterm;if(!t||t===S.tt.term)return null;const h=(S.tt.hist||[]).find(x=>x.term===t);if(!h)return null;return {...h.data,slots:h.slots,pub:{slots:h.slots,at:h.at},hist:[]}}
function ttTermBar(){const ts=ttTerms(),cur=V.ttterm&&ts.includes(V.ttterm)?V.ttterm:S.tt.term,yrs=[...new Set(ts.map(t=>t.split('/')[1]||''))],y=cur.split('/')[1]||'',inY=ts.filter(t=>(t.split('/')[1]||'')===y).sort((a,b)=>ttTermKey(a)-ttTermKey(b));
  return `<div class="ttterm"><label><span>ปีการศึกษา</span><select id="tty">${yrs.map(x=>`<option value="${esc(x)}"${x===y?' selected':''}>${esc(x)}${x===(S.tt.term.split('/')[1]||'')?' (ปัจจุบัน)':''}</option>`).join('')}</select></label>
  <div><span class="lbl">ภาคเรียน</span><div class="pick">${inY.map(t=>`<button data-ttterm="${esc(t)}" aria-pressed="${t===cur}">ภาคเรียนที่ ${esc(t.split('/')[0])}${t===S.tt.term?' (ปัจจุบัน)':''}</button>`).join('')}</div></div></div>${cur!==S.tt.term?`<div class="place" style="margin:0 0 12px">กำลังดูตารางย้อนหลัง ภาคเรียนที่ ${esc(cur)} · ข้อมูลตามที่ประกาศใช้ในภาคเรียนนั้น</div>`:''}`}
/* ---- รายละเอียดคาบ ---- */
function ttAv(u){return u&&u.photo?`<img class="ttav" src="${esc(u.photo)}" alt="">`:`<span class="ttav ini">${esc(u?ini(u.n):'?')}</span>`}
function ttInfo(sid,pp){const T=TT(),sl=(T.pub&&T.pub.slots.find(x=>x.id===sid))||T.slots.find(x=>x.id===sid);if(!sl)return;const c=ttC(sl.cid);if(!c)return;const u=un(c.tid),per=T.cfg.per,e=sl.p+sl.n-1,r=ttRoom(sl.room);
  const row=(k,v)=>`<div class="tti-r"><span>${k}</span><b>${v}</b></div>`;
  const all=(T.pub?T.pub.slots:T.slots).filter(x=>x.cid===c.id&&x.cls===sl.cls).sort((a,b)=>a.d-b.d||a.p-b.p);
  openSheet(`<div class="ph ttih"><h2 id="sht">${esc(c.name)}</h2><p>รหัสวิชา ${esc(c.code)} · ม.${esc(sl.cls)}</p></div><div class="pb"><div class="tti">
   <div class="tti-t">${ttAv(u)}<div><b>${esc(u?u.n:'—')}</b><span>${esc(u?sigTitle(u):'')}${T.tcode[c.tid]?' · รหัสครู '+esc(T.tcode[c.tid]):''}</span></div></div>
   ${row('วัน',TTDF[sl.d])}${row('คาบ',sl.n>1?`${sl.p}–${e}`:sl.p)}${row('เวลา',`${esc(per[sl.p-1][0])}–${esc(per[e-1][1])} น.`)}${row('ห้อง',r?esc(r.n)+' · '+esc(rtN(r.t)):'—')}${row('ชั้น','มัธยมศึกษาปีที่ '+esc(sl.cls))}${row('คาบต่อสัปดาห์',c.hrs+' คาบ')}
   <div class="tti-w"><span>คาบทั้งหมดของวิชานี้ ม.${esc(sl.cls)}</span>${all.map(x=>`<span class="chip${x.id===sl.id?' on':''}">${TTD[x.d]} คาบ ${x.p}${x.n>1?'–'+(x.p+x.n-1):''}</span>`).join('')}</div>
  </div><div style="display:flex;justify-content:flex-end;margin-top:14px"><button class="btn ghost" data-act="close">ปิด</button></div></div>`,true)}
function ttLockInfo(lid,d,p){const T=TT(),l=T.locks.find(x=>x.id===lid);if(!l)return;const per=T.cfg.per,ps=l.ps.slice().sort((a,b)=>a-b);
  const row=(k,v)=>`<div class="tti-r"><span>${k}</span><b>${v}</b></div>`;
  openSheet(`<div class="ph ttih"><h2 id="sht">${esc(l.name)}${l.note?' · '+esc(l.note):''}</h2><p>คาบที่ล็อกไว้ ไม่จัดสอน</p></div><div class="pb"><div class="tti">${row('วัน',l.days.map(x=>TTDF[x]).join(', '))}${row('คาบ',ttPsTxt(l.ps))}${row('เวลา',`${esc(per[ps[0]-1][0])}–${esc(per[ps[ps.length-1]-1][1])} น.`)}${l.place?row('สถานที่',esc(l.place)):''}${row('ใช้กับ',esc(ttLockDesc(l)))}</div><div style="display:flex;justify-content:flex-end;margin-top:14px"><button class="btn ghost" data-act="close">ปิด</button></div></div>`,true)}
/* ---- แบ่งหน้า ---- */
function ttPage(key,list,per){V.ttpg=V.ttpg||{};const N=list.length,np=Math.max(1,Math.ceil(N/per));let pg=Math.min(Math.max(1,V.ttpg[key]||1),np);V.ttpg[key]=pg;
  const items=list.slice((pg-1)*per,pg*per);
  const nav=np>1?`<div class="ttpgw"><span class="hint">แสดง ${(pg-1)*per+1}–${Math.min(N,pg*per)} จาก ${N} รายการ</span><nav class="pager"><button data-ttpg="${key}:${pg-1}"${pg<=1?' disabled':''}>‹ ก่อนหน้า</button>${Array.from({length:np},(_,i)=>i+1).filter(i=>i===1||i===np||Math.abs(i-pg)<=1).map((i,k,a)=>(k&&i-a[k-1]>1?'<span>…</span>':'')+`<button data-ttpg="${key}:${i}" aria-current="${i===pg?'page':'false'}">${i}</button>`).join('')}<button data-ttpg="${key}:${pg+1}"${pg>=np?' disabled':''}>ถัดไป ›</button></nav></div>`:'';
  return {items,nav}}
/* ---- หน้า ---- */
function ttTabs(u){const t=[];const pub=!!TT().pub;
  if(TT().tcode[u.id]||TT().courses.some(c=>c.tid===u.id))t.push(['my','ตารางสอนของฉัน']);
  t.push(['view','ดูตาราง']);
  if(ttMgr(u)||ttSubHead(u).length)t.push(['crs','รายวิชา']);
  if(ttMgr(u))t.push(['gen','จัดตาราง'],['lock','ล็อกคาบ'],['room','ห้องสอน'],['code','รหัสวิชา'],['cfg','ตั้งค่า']);
  return t}
function pTt(){
  const u=ME(),tabs=ttTabs(u);if(!tabs.some(t=>t[0]===V.tttab))V.tttab=tabs[0][0];
  const head=`<div class="mtitle"><span class="ico">${I.tt}</span><h1>ตารางสอน</h1><span class="chip">ฝ่ายบริหารวิชาการ</span><span class="chip">ภาคเรียนที่ ${esc(TT().term)}</span></div>`;
  const nav=head+`<nav class="sub" role="tablist">${tabs.map(t=>`<button role="tab" data-tttab="${t[0]}" aria-selected="${V.tttab===t[0]}">${t[1]}</button>`).join('')}</nav>`;
  if(V.tttab==='my'||V.tttab==='view'){const bar=ttTermBar();V.ttx=ttCtx();try{return nav+bar+{my:ttMy,view:ttView}[V.tttab]()}finally{V.ttx=null}}
  return nav+{crs:ttCrs,gen:ttGen,lock:ttLocks,room:ttRooms,code:ttCodesTab,cfg:ttCfg}[V.tttab]();
}
const ttPubSlots=()=>TT().pub?TT().pub.slots:null;
function ttMy(){const u=ME(),sl=ttPubSlots();if(V.ttx&&!sl.some(s=>ttC(s.cid)?.tid===u.id))return `<div class="panel"><div class="empty">ไม่มีตารางสอนของคุณในภาคเรียนที่ ${esc(TT().term)}</div></div>`;
  if(!sl)return `<div class="panel"><div class="empty">ยังไม่ได้ประกาศใช้ตารางสอนภาคเรียนที่ ${esc(TT().term)} · เมื่อหัวหน้างานหลักสูตรประกาศแล้ว ตารางของคุณจะขึ้นที่นี่</div></div>`;
  const h=sl.filter(s=>ttC(s.cid)?.tid===u.id).reduce((a,s)=>a+s.n,0);
  return `<div class="panel"><div class="ph ttph"><div><h2>ตารางสอนของฉัน</h2><p>สอน ${h} คาบ/สัปดาห์ · ประกาศเมื่อ ${esc(TT().pub.at)}</p></div><button class="btn gold sm" data-ttpdf="t:${u.id}">ดาวน์โหลด PDF</button></div><div class="pb">${ttPaper('t',u.id,sl)}</div></div>`}
function ttView(){
  const u=ME(),mgr=ttMgr(u),T=TT();let sl=ttPubSlots();const draft=mgr&&V.ttdraft&&!V.ttx;if(draft)sl=T.slots;
  if(!sl)return `<div class="panel"><div class="empty">ยังไม่ได้ประกาศใช้ตารางสอนภาคเรียนที่ ${esc(T.term)}${mgr?' · ไปที่แท็บ “จัดตาราง” เพื่อจัดและประกาศใช้':''}</div></div>`;
  const k=V.ttk||'t';const opts=ttOpts(k);if(!opts.some(o=>o[0]===V.ttid))V.ttid=opts[0]?.[0]||'';
  return `<div class="panel"><div class="ph ttph"><div><h2>ดูตาราง</h2><p>${draft?'กำลังดูฉบับร่าง (ยังไม่ประกาศ)':'ฉบับที่ประกาศใช้ เมื่อ '+esc(T.pub.at)}</p></div><div class="ttbar">${mgr&&T.pub&&!V.ttx?`<button class="btn ghost sm" data-act="ttdraft">${draft?'ดูฉบับประกาศ':'ดูฉบับร่าง'}</button>`:''}<button class="btn gold sm" data-ttpdf="${k}:${esc(V.ttid)}">ดาวน์โหลด PDF</button>${mgr?`<button class="btn ghost sm" data-ttpdf="${k}:*">ดาวน์โหลดทั้งหมด (${opts.length})</button>`:''}</div></div>
  <div class="pb"><div class="ttpick"><div class="pick" role="group" aria-label="ประเภทตาราง">${[['t','ครู'],['c','ชั้นเรียน'],['r','ห้อง']].map(([x,n])=>`<button data-ttk="${x}" aria-pressed="${k===x}">${n}</button>`).join('')}</div>
  <select id="ttid" aria-label="เลือก">${opts.map(o=>`<option value="${esc(o[0])}"${o[0]===V.ttid?' selected':''}>${esc(o[1])}</option>`).join('')}</select></div>
  ${V.ttid?ttPaper(k,V.ttid,sl):'<div class="empty">ยังไม่มีข้อมูล</div>'}</div></div>`;
}
function ttOpts(k){const T=TT();
  if(k==='c')return T.classes.map(c=>[c,'ม.'+c]);
  if(k==='r')return T.rooms.map(r=>[r.id,'ห้อง '+r.n]);
  const ids=[...new Set(T.courses.map(c=>c.tid).filter(Boolean))];return ids.map(i=>[i,(T.tcode[i]?T.tcode[i]+' · ':'')+ttTN(i)]).sort((a,b)=>a[1].localeCompare(b[1],'th'))}

/* รายวิชา */
function ttCrs(){
  const u=ME(),T=TT(),mgr=ttMgr(u),mine=ttSubHead(u);
  const subs=mgr?S.subs:S.subs.filter(s=>mine.includes(s.id));if(!subs.some(s=>s.id===V.ttsub))V.ttsub=mgr?'':subs[0]?.id;
  const q=(V.ttq||'').trim(),kf=V.ttkf||'',list=T.courses.filter(c=>(!V.ttsub||ttSubOf(c)===V.ttsub)&&(!kf||(kf==='act')===!!ttPrefix(c.code)?.act)&&(!q||(c.code+c.name+ttTN(c.tid)+c.cls.join(' ')).includes(q)));
  const pl=T.slots,hrsP=c=>pl.filter(s=>s.cid===c.id).reduce((a,s)=>a+s.n,0);
  const tot=list.reduce((a,c)=>a+c.hrs*c.cls.length,0),PG=ttPage('crs',list,20);
  return `<div class="panel"><div class="ph ttph"><div><h2>รายวิชาที่ต้องจัด</h2><p>${list.length} รายการ · รวม ${tot} คาบ/สัปดาห์${mgr?'':' · คุณเพิ่มและแก้ไขได้เฉพาะกลุ่มสาระฯ ของคุณ'}</p></div><div class="ttbar"><button class="btn ghost sm" data-act="ttimport">นำเข้าจาก Excel</button><button class="btn ghost sm" data-act="ttexport">ส่งออก Excel</button><button class="btn gold sm" data-act="ttcadd">+ เพิ่มรายวิชา</button></div></div>
  <div class="pb"><div class="ttpick"><select id="ttsub" aria-label="กลุ่มสาระการเรียนรู้">${mgr?'<option value="">ทุกกลุ่มสาระการเรียนรู้</option>':''}${subs.map(s=>`<option value="${s.id}"${V.ttsub===s.id?' selected':''}>${esc(s.n)}</option>`).join('')}</select><input type="search" id="ttq" placeholder="ค้นหา รหัส ชื่อวิชา ครู ชั้น" value="${esc(V.ttq||'')}"><div class="pick">${[['','ทั้งหมด'],['sub','รายวิชา'],['act','กิจกรรมพัฒนาผู้เรียน']].map(([k,n])=>`<button data-ttkf="${k}" aria-pressed="${kf===k}">${n}</button>`).join('')}</div></div>
  <div class="scroll"><table class="stack ttc"><thead><tr><th>รหัสวิชา</th><th>ชื่อวิชา</th><th>ครูผู้สอน</th><th>ชั้น</th><th>คาบ/สัปดาห์ (ต่อห้อง)</th><th>ห้องสอน</th><th>จัดแล้ว</th><th></th></tr></thead><tbody>
  ${PG.items.map(c=>{const need=c.hrs*c.cls.length,h=hrsP(c),cw=ttCodeWarn(c);return `<tr><td>${esc(c.code)}${cw?` <span class="chip no" title="${esc(cw)}">!</span>`:''}${ttPrefix(c.code)?.act?' <span class="chip cs">กิจกรรม</span>':''}</td><td>${esc(c.name)}</td><td>${esc(short(ttTN(c.tid)))}</td><td>ม.${esc(c.cls.join(', '))}</td><td>${c.hrs}${c.blk==='1'?' · คาบเดี่ยว':c.blk==='2'?' · คาบคู่':''}</td><td>${c.need?`<span class="chip">${rtN(c.need)}</span> `:''}${esc(ttRN(ttHomeOK(c))||(c.need?'':'—'))}${c.fix?' (เท่านั้น)':''}</td><td><span class="chip ${h>=need?'ok':h?'':'no'}">${h}/${need}</span></td><td><div class="nacts"><button class="btn ghost sm" data-ttce="${c.id}">แก้ไข</button><button class="btn danger sm" data-ttcd="${c.id}">ลบ</button></div></td></tr>`}).join('')||'<tr><td colspan="8" class="empty">ยังไม่มีรายวิชา</td></tr>'}</tbody></table></div>${PG.nav}</div></div>`;
}
function ttCrsSheet(c){
  const u=ME(),T=TT(),mgr=ttMgr(u),mine=ttSubHead(u);
  const subs=mgr?S.subs:S.subs.filter(s=>mine.includes(s.id));
  const f=V.ttf=c?{...c,cls:c.cls.slice(),alt:c.alt?c.alt.slice():null}:{id:'',code:'',name:'',tid:'',cls:[],hrs:2,room:'',alt:null,fix:false,blk:'auto',need:'',s:V.ttsub||subs[0]?.id||''};
  openSheet(`<div class="ph"><h2 id="sht">${c?'แก้ไขรายวิชา':'เพิ่มรายวิชา'}</h2></div><div class="pb" id="ttfb">${ttCrsForm()}</div>`);
}
function ttCrsForm(){
  const u=ME(),T=TT(),f=V.ttf,mgr=ttMgr(u),mine=ttSubHead(u),subs=mgr?S.subs:S.subs.filter(s=>mine.includes(s.id));
  const tAll=ttTeachers().sort((a,b)=>a.n.localeCompare(b.n,'th')),tIn=tAll.filter(x=>!f.s||x.s===f.s),tOut=tAll.filter(x=>f.s&&x.s!==f.s);
  const home=T.home[f.tid],gr=T.rooms.filter(r=>r.s===f.s);
  const grades=[1,2,3,4,5,6];
  return `<div style="display:grid;gap:12px">
  <label><span>กลุ่มสาระการเรียนรู้</span><select id="ttf-s">${subs.map(s=>`<option value="${s.id}"${f.s===s.id?' selected':''}>${esc(s.n)}</option>`).join('')}</select></label>
  <div class="f2"><label><span>รหัสวิชา</span><input type="text" id="ttf-code" value="${esc(f.code)}" placeholder="เช่น ว21191"><small class="hint" id="ttf-dec">${esc(ttDecHint(f))}</small></label><label><span>ชื่อวิชา</span><input type="text" id="ttf-name" value="${esc(f.name)}" placeholder="เช่น การออกแบบและเทคโนโลยี 1"></label></div>
  <label><span>ครูผู้สอน</span><select id="ttf-tid"><option value="">— เลือกครู —</option>${(()=>{const o=x=>`<option value="${x.id}"${f.tid===x.id?' selected':''}>${esc(x.n)}${T.tcode[x.id]?' ('+T.tcode[x.id]+')':''}</option>`;return f.s?`<optgroup label="ครูในกลุ่มสาระฯ นี้">${tIn.map(o).join('')}</optgroup><optgroup label="ครูกลุ่มอื่น (สอนข้ามกลุ่ม)">${tOut.map(o).join('')}</optgroup>`:tAll.map(o).join('')})()}</select></label>
  <div><span class="lbl">ชั้นเรียนที่สอน <small>(เลือกได้หลายห้อง แต่ละห้องจัดแยกกัน)</small></span>${grades.map(g=>{const cs=T.classes.filter(c=>c.startsWith(g+'/'));if(!cs.length)return '';const all=cs.every(c=>f.cls.includes(c));return `<div class="ttgr"><button class="btn ghost sm" data-ttfg="${g}">${all?'เอาออกทั้ง':'ทั้ง'} ม.${g}</button><div class="pick">${cs.map(c=>`<button data-ttfc="${c}" aria-pressed="${f.cls.includes(c)}">ม.${c}</button>`).join('')}</div></div>`}).join('')}</div>
  <div class="f2"><label><span>จำนวนคาบต่อสัปดาห์ (ต่อห้อง)</span><select id="ttf-hrs">${[1,2,3,4,5,6].map(h=>`<option${+f.hrs===h?' selected':''}>${h}</option>`).join('')}</select></label>
  <label><span>รูปแบบคาบ</span><select id="ttf-blk"><option value="auto"${f.blk==='auto'?' selected':''}>อัตโนมัติ (คาบคู่ เศษเป็นคาบเดี่ยว)</option><option value="2"${f.blk==='2'?' selected':''}>คาบคู่ติดกัน</option><option value="1"${f.blk==='1'?' selected':''}>คาบเดี่ยวทั้งหมด</option></select></label></div>
  <label><span>ต้องใช้ห้อง</span><select id="ttf-need"><option value="">ห้องใดก็ได้</option>${RT().filter(x=>x[0]!=='cls').map(([v,n])=>`<option value="${v}"${f.need===v?' selected':''}>${n}</option>`).join('')}</select></label>
  ${f.need&&home&&ttRT(home)!==f.need?`<p class="hint" style="margin:-6px 0 0;color:var(--wine2)">ห้องประจำครู (${esc(ttRN(home))}) ไม่ใช่${rtN(f.need)} ระบบจะใช้${rtN(f.need)}แทน</p>`:''}
  <label><span>ห้องสอน</span><select id="ttf-room"><option value="">ห้องประจำครู${home?' ('+esc(ttRN(home))+')':' (ยังไม่กำหนด)'}</option>${T.rooms.filter(r=>!f.need||r.t===f.need).map(r=>`<option value="${r.id}"${f.room===r.id?' selected':''}>ห้อง ${esc(r.n)} · ${rtN(r.t)}</option>`).join('')}</select></label>
  <div><span class="lbl">ถ้าห้องสอนไม่ว่าง</span><div class="pick" role="radiogroup">
   <button data-ttfa="grp" aria-pressed="${!f.fix&&!Array.isArray(f.alt)}">ใช้ห้องอื่นในกลุ่มสาระฯ ได้</button><button data-ttfa="pick" aria-pressed="${!f.fix&&Array.isArray(f.alt)}">เลือกห้องที่ใช้แทนได้</button><button data-ttfa="fix" aria-pressed="${!!f.fix}">ใช้ห้องนี้เท่านั้น</button></div>
   ${!f.fix&&Array.isArray(f.alt)?`<div class="pick" style="margin-top:8px">${T.rooms.map(r=>`<button data-ttfr="${r.id}" aria-pressed="${f.alt.includes(r.id)}">${esc(r.n)}</button>`).join('')}</div>`:!f.fix?`<p class="hint" style="margin:6px 0 0">ห้องในกลุ่มสาระฯ: ${gr.map(r=>esc(r.n)).join(', ')||'ยังไม่มี (เพิ่มได้ที่แท็บห้องสอน)'}</p>`:''}</div>
  <div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn ghost" data-act="close">ยกเลิก</button><button class="btn" data-act="ttcsave">บันทึก</button></div></div>`;
}
const ttfRe=()=>{const b=$('ttfb');if(b)b.innerHTML=ttCrsForm()};

/* จัดตาราง */
function ttLoadWarn(slots){const T=TT(),use=T.cfg.use,tids=[...new Set(T.courses.map(c=>c.tid).filter(Boolean))],out=[];
  tids.forEach(tid=>{for(let d=0;d<5;d++){const tl=slots.filter(s=>s.d===d&&ttC(s.cid)?.tid===tid).reduce((a,s)=>a+s.n,0);if(!tl)continue;const lk=use.filter(p=>ttLockAt('t',tid,d,p)).length,cap=lk?4:6,fr=use.length-lk-tl;
    if(tl>cap||fr<2)out.push({tid,d,tl,lk,fr,txt:`${short(ttTN(tid))} ${TTDF[d]} สอน ${tl} คาบ${lk?` (มีประชุม/กิจกรรม ${lk} คาบ ควรไม่เกิน 4)`:' (ควรไม่เกิน 6)'} · ว่าง ${fr} คาบ${fr<1?' ไม่มีคาบพัก':fr<2?' ควรว่างอย่างน้อย 2':''}`})}});return out}
function ttDecHint(f){if(!f.code)return '';const d=ttDecode(f.code);if(!d.ok)return '⚠ '+d.why;const w=ttCodeWarn({code:f.code,cls:f.cls});return `${d.px.n} · ${d.grade?'ม.'+d.grade:d.lvN+' ทุกชั้น'} · ${d.type}${w?' · ⚠ '+w:''}`}
function ttGen(){
  const T=TT(),chk=ttCheck(T.slots),need=T.courses.reduce((a,c)=>a+(+c.hrs)*c.cls.length,0),put=T.slots.reduce((a,s)=>a+s.n,0);
  const k=V.ttgk||'t',opts=ttOpts(k);if(!opts.some(o=>o[0]===V.ttgid))V.ttgid=opts[0]?.[0]||'';
  const miss=chk.warn.filter(w=>w.t==='miss'),sel=V.ttsel,selS=sel&&sel.sid&&T.slots.find(s=>s.id===sel.sid);
  const missOf=miss.filter(w=>k==='t'?w.c.tid===V.ttgid:k==='c'?w.cl===V.ttgid:true);
  const pieces=[];missOf.forEach(w=>{const have=T.slots.filter(s=>s.cid===w.c.id&&s.cls===w.cl).map(s=>s.n);const rem=w.c.hrs-w.h;(rem>0?ttBlocks({...w.c,hrs:rem}):[]).forEach(n=>pieces.push({c:w.c,cl:w.cl,n}))});
  return `<div class="ttsum"><div class="kpi"><b>${put}/${need}</b><span>คาบที่จัดแล้ว</span></div><div class="kpi ${chk.err.length?'k-bad':'k-ok'}"><b>${chk.err.length?chk.err.length:'✓'}</b><span>${chk.err.length?'จุดที่ชนกัน':'ไม่มีคาบชนกัน'}</span></div><div class="kpi ${miss.length?'k-warn':'k-ok'}"><b>${miss.length}</b><span>วิชา-ห้องที่ยังจัดไม่ครบ</span></div><div class="kpi"><b>${T.pub?'ประกาศแล้ว':'ยังไม่ประกาศ'}</b><span>${T.pub?esc(T.pub.at):'ครูยังไม่เห็นตาราง'}</span></div></div>
  <div class="panel"><div class="ph ttph"><div><h2>จัดตาราง</h2><p>ระบบไม่ยอมให้ครู ชั้นเรียน หรือห้อง ซ้อนกัน · คาบที่ปักหมุดจะไม่ถูกย้ายตอนจัดอัตโนมัติ</p></div>
  <div class="ttbar"><button class="btn" data-act="ttauto">จัดตารางอัตโนมัติ</button><button class="btn danger sm" data-act="ttclear">ล้างตาราง</button><button class="btn gold" data-act="ttpub"${chk.err.length?' disabled':''}>ประกาศใช้</button></div></div>
  <div class="pb">${(()=>{const c=ttCap();return c.length?`<div class="fb fix" style="margin-bottom:10px"><b>ข้อมูลเกินคาบที่มี จัดให้ครบไม่ได้</b> (ลดคาบ ลดการล็อก หรือเพิ่มคาบที่จัดสอนได้)<ul>${c.slice(0,8).map(e=>`<li>${esc(e)}</li>`).join('')}</ul></div>`:''})()}${chk.err.length?`<div class="fb fix" style="margin-bottom:10px"><b>พบคาบชนกัน ${chk.err.length} จุด</b> (ต้องแก้ก่อนประกาศ)<ul>${chk.err.slice(0,8).map(e=>`<li>${esc(e)}</li>`).join('')}</ul></div>`:''}
  ${(()=>{const w=ttLoadWarn(T.slots);return w.length?`<details class="place" style="margin:0 0 10px"><summary><b>ครูสอนหนัก ${w.length} วัน</b> · ระบบพยายามให้สอนไม่เกิน 6 คาบ/วัน (วันที่มีประชุมไม่เกิน 4) และว่างอย่างน้อย 2 คาบ · แตะเพื่อดู</summary><ul style="margin:6px 0 0">${w.slice(0,30).map(x=>`<li>${esc(x.txt)}</li>`).join('')}</ul></details>`:''})()}
  <div class="ttpick"><div class="pick" role="group">${[['t','ครู'],['c','ชั้นเรียน'],['r','ห้อง']].map(([x,n])=>`<button data-ttgk="${x}" aria-pressed="${k===x}">${n}</button>`).join('')}</div><select id="ttgid">${opts.map(o=>{const bad=k==='t'?miss.some(w=>w.c.tid===o[0]):k==='c'?miss.some(w=>w.cl===o[0]):false;return `<option value="${esc(o[0])}"${o[0]===V.ttgid?' selected':''}>${bad?'⚠ ':''}${esc(o[1])}</option>`}).join('')}</select></div>
  <p class="hint">${sel?(selS?'เลือกคาบแล้ว · แตะช่องสีเขียวเพื่อย้ายไป':'แตะช่องสีเขียวเพื่อวางคาบนี้'):'แตะคาบในตารางเพื่อย้าย ปักหมุด หรือเอาออก · ช่องสีเทาคือคาบที่ล็อกหรือพักกลางวัน'}</p>
  ${sel?`<div class="ttselbar"><span>${esc(ttC(sel.cid)?.code||'')} ม.${esc(sel.cls)} · ${sel.n} คาบ${selS?` · ${TTDF[selS.d]} คาบ ${selS.p}${selS.n>1?'–'+(selS.p+selS.n-1):''} · ห้อง ${esc(ttRN(selS.room)||'—')}`:''}</span>${selS?(()=>{const c=ttC(selS.cid),allowed=new Set(ttRoomsFor(c)),busy=r=>T.slots.some(x=>x!==selS&&x.room===r&&x.d===selS.d&&x.p<selS.p+selS.n&&selS.p<x.p+x.n);
   const rs=T.rooms.filter(r=>(!c.need||r.t===c.need)&&(r.id===selS.room||!busy(r.id))).sort((a,b)=>allowed.has(b.id)-allowed.has(a.id));
   const mate=selS.n===1&&T.slots.find(x=>x!==selS&&x.cid===selS.cid&&x.cls===selS.cls&&x.d===selS.d&&x.n===1&&(x.p===selS.p+1||x.p===selS.p-1)&&ttLunch(selS.cls)!==Math.max(x.p,selS.p)-0&&!(Math.min(x.p,selS.p)<ttLunch(selS.cls)&&Math.max(x.p,selS.p)>ttLunch(selS.cls)));
   return `<label class="ttsr"><span>ห้อง</span><select id="ttsroom">${rs.map(r=>`<option value="${r.id}"${r.id===selS.room?' selected':''}>${esc(r.n)}${allowed.has(r.id)?'':' (ห้องอื่น)'}</option>`).join('')}${!selS.room?'<option value="" selected>— ไม่ระบุ —</option>':''}</select></label>${selS.n===2?'<button class="btn ghost sm" data-act="ttsplit">แบ่งเป็นคาบเดี่ยว</button>':''}${mate?'<button class="btn ghost sm" data-act="ttmerge">รวมเป็นคาบคู่</button>':''}<button class="btn ghost sm" data-act="ttpin">${selS.pin?'เลิกปักหมุด':'ปักหมุด'}</button><button class="btn danger sm" data-act="ttrm">เอาออก</button>`})():''}<button class="btn ghost sm" data-act="ttunsel">ยกเลิก</button></div>`:''}
  ${V.ttgid?ttGrid(k,V.ttgid,T.slots,true):'<div class="empty">ยังไม่มีข้อมูล เพิ่มรายวิชาก่อน</div>'}
  ${k!=='r'?`<div class="grp" style="margin-top:14px">คาบที่ยังไม่ได้จัด${pieces.length?' ('+pieces.length+')':''}</div>${pieces.length?`<div class="pick">${pieces.map(x=>`<button data-ttun="${x.c.id}|${x.cl}|${x.n}" aria-pressed="${!!(sel&&!sel.sid&&sel.cid===x.c.id&&sel.cls===x.cl)}">${esc(x.c.code)} ม.${esc(x.cl)}${k==='c'?' · '+esc(short(ttTN(x.c.tid))):''} · ${x.n} คาบ<small>${esc(ttWhy(x))}</small></button>`).join('')}</div><p class="hint">แตะคาบที่ยังไม่ได้จัด แล้วแตะช่องสีเขียวเพื่อวาง · ถ้าไม่มีช่องสีเขียว ให้ย้ายหรือเอาคาบอื่นออกก่อน หรือลดการล็อกคาบ</p>`:'<p class="hint">จัดครบทุกคาบแล้ว</p>'}`:''}
  </div></div>`+ttVerPanel();
}
function ttWhy(x){const M=ttModel(),o=ttOcc(M);TT().slots.forEach(s=>{const sc=M.secs.find(y=>y.key===s.cid+'|'+s.cls);if(sc)ttPut(o,s,sc)});const sec=M.secs.find(y=>y.key===x.c.id+'|'+x.cl);if(!sec)return '';let ok=0,room=0,tc=0;
  for(let d=0;d<5;d++)for(let p=1;p<=M.NP;p++){const f=ttFit(M,o,sec,x.n,d,p);if(f.ok)ok++;else if(f.why==='ห้องไม่ว่าง')room++;else if(f.hit)tc++}
  return ok?'มีช่องว่างให้วาง':room?'ห้องไม่ว่างในคาบที่ครูและชั้นว่าง':'ครูกับชั้นไม่มีคาบว่างตรงกัน'}
function ttCap(){const M=ttModel(),o=ttOcc(M),out=[],nc={},nt={};M.secs.forEach(x=>{nc[x.cl]=(nc[x.cl]||0)+(+x.c.hrs);nt[x.c.tid]=(nt[x.c.tid]||0)+(+x.c.hrs)});
  const free=(m,lu)=>{let c=0;for(let d=0;d<5;d++)for(let p=1;p<=M.NP;p++)if(M.use.has(p)&&p!==lu&&!(m&&m[d*10+p]==='L'))c++;return c};
  Object.entries(nc).forEach(([cl,n])=>{const f=free(o.c[cl],ttLunch(cl));if(n>f)out.push(`ม.${cl} ต้องเรียน ${n} คาบ แต่มีคาบว่างแค่ ${f} คาบ`)});
  const nr={};M.secs.forEach(x=>{if(x.c.need)nr[x.c.need]=(nr[x.c.need]||0)+(+x.c.hrs)});Object.entries(nr).forEach(([t,n])=>{const k=TT().rooms.filter(r=>r.t===t).length,f=k*5*(M.use.size-1);if(n>f)out.push(`วิชาที่ต้องใช้${rtN(t)} รวม ${n} คาบ แต่มีห้องประเภทนี้ ${k} ห้อง รับได้ประมาณ ${f} คาบ`)});
  Object.entries(nt).forEach(([t,n])=>{const f=free(o.t[t],0);if(n>f)out.push(`${short(ttTN(t))} ต้องสอน ${n} คาบ แต่มีคาบว่างแค่ ${f} คาบ (หลังหักคาบที่ล็อก)`)});return out}
function ttVerInUse(v){const T=S.tt;return (T.pub&&T.pub.vid===v.id)||(T.hist||[]).some(h=>h.vid===v.id&&h.term!==T.term)}
function ttVerPanel(){const T=S.tt,all=T.pubs||[],yrs=[...new Set([T.term.split('/')[1],...all.map(v=>v.term.split('/')[1])])].sort((a,b)=>b-a),y=V.ttvy&&yrs.includes(V.ttvy)?V.ttvy:yrs[0];
  const L=all.filter(v=>v.term.split('/')[1]===y).sort((a,b)=>b.id.localeCompare(a.id)),P=ttPage('ver'+y,L,10);
  return `<div class="panel" style="margin-top:16px"><div class="ph ttph"><div><h2>ประวัติการประกาศใช้</h2><p>ดึงฉบับเก่ามาแก้ต่อ ประกาศฉบับเก่าใช้อีกครั้ง หรือลบฉบับที่ไม่ใช้</p></div>${L.some(v=>!ttVerInUse(v))?`<button class="btn danger sm" data-ttvdelyr="${y}">ลบประวัติปีการศึกษา ${y}</button>`:''}</div><div class="pb">
  <label class="yrp" style="max-width:260px"><span>ปีการศึกษา</span><select id="ttvy">${yrs.map(x=>`<option${x===y?' selected':''}>${x}</option>`).join('')}</select></label>
  <div class="scroll"><table class="stack"><thead><tr><th>ภาคเรียน</th><th>ครั้งที่</th><th>ประกาศเมื่อ</th><th>โดย</th><th>คาบ</th><th>สถานะ</th><th></th></tr></thead><tbody>
  ${P.items.map(v=>{const cur=v.term===T.term,use=ttVerInUse(v);const no=all.filter(x=>x.term===v.term).sort((a,b)=>a.id.localeCompare(b.id)).indexOf(v)+1;return `<tr><td>${esc(v.term)}</td><td>${no}</td><td>${esc(v.at)}</td><td>${esc(short(un(v.by)?.n||'—'))}</td><td>${v.slots.reduce((a,x)=>a+x.n,0)}</td><td>${use?'<span class="chip ok">ใช้อยู่</span>':'<span class="chip">ฉบับเก่า</span>'}</td><td><div class="nacts">${cur?`<button class="btn ghost sm" data-ttvdraft="${v.id}">ดึงมาแก้ต่อ</button>`:''}${use?'':`<button class="btn ghost sm" data-ttvpub="${v.id}">ใช้ฉบับนี้</button><button class="btn danger sm" data-ttvdel="${v.id}">ลบ</button>`}</div></td></tr>`}).join('')||'<tr><td colspan="7" class="empty">ยังไม่มีการประกาศใช้ในปีการศึกษานี้</td></tr>'}</tbody></table></div>${P.nav}
  <p class="hint">ฉบับที่ใช้อยู่ลบไม่ได้ ต้องเลือกใช้ฉบับอื่นก่อน · “ดึงมาแก้ต่อ” จะแทนที่ตารางฉบับร่างปัจจุบัน แต่ยังไม่ประกาศจนกว่าจะกดประกาศใช้</p></div></div>`}
/* ล็อกคาบ */
function ttLocks(){const T=TT(),PG=ttPage('lock',T.locks,10);
  return `<div class="panel"><div class="ph ttph"><div><h2>ล็อกคาบ</h2><p>คาบที่ล็อกจะไม่ถูกจัดสอน เช่น ชุมนุม กิจกรรม PLC หรือครูที่ติดภารกิจทั้งวัน</p></div><button class="btn gold sm" data-act="ttladd">+ เพิ่มการล็อกคาบ</button></div><div class="pb">
  <div class="scroll"><table class="stack"><thead><tr><th>กิจกรรม</th><th>ใช้กับ</th><th>วัน</th><th>คาบ</th><th></th></tr></thead><tbody>${PG.items.map(l=>`<tr><td><b>${esc(l.name)}</b>${l.note?' · '+esc(l.note):''}${l.place?' · '+esc(l.place):''}</td><td>${esc(ttLockDesc(l))}</td><td>${l.days.map(d=>TTD[d]).join(', ')}</td><td>${ttPsTxt(l.ps)}</td><td><div class="nacts"><button class="btn ghost sm" data-ttle="${l.id}">แก้ไข</button><button class="btn danger sm" data-ttld="${l.id}">ลบ</button></div></td></tr>`).join('')||'<tr><td colspan="5" class="empty">ยังไม่มีการล็อกคาบ</td></tr>'}</tbody></table></div>${PG.nav}</div></div>`}
function ttLockSheet(l){V.ttl=l?JSON.parse(JSON.stringify(l)):{id:'',name:'',note:'',place:'',who:'all',ids:[],plus:[],days:[],ps:[]};V.ttlq='';openSheet(`<div class="ph"><h2 id="sht">${l?'แก้ไขการล็อกคาบ':'เพิ่มการล็อกคาบ'}</h2></div><div class="pb" id="ttlb">${ttLockForm()}</div>`)}
function ttLockForm(){const f=V.ttl,T=TT(),NP=T.cfg.per.length;
  const idsPick=f.who==='sub'?S.subs.map(s=>[s.id,s.n.replace('กลุ่มสาระการเรียนรู้','')]):f.who==='dept'?DEPTS.filter(d=>d.id!=='adm').map(d=>[d.id,d.n]):f.who==='cls'?T.classes.map(c=>[c,'ม.'+c]):f.who==='lvl'?[['low','ม.ต้น'],['high','ม.ปลาย']]:null;
  const tq=V.ttlq||'',tch=ttTeachers().filter(x=>!tq||x.n.includes(tq)).slice(0,30);
  const tpick=key=>`<div class="pick">${(f[key]).map(i=>`<button data-ttlt="${key}:${i}" aria-pressed="true">${esc(short(ttTN(i)))} ✕</button>`).join('')}</div><input type="search" id="ttlq" placeholder="พิมพ์ชื่อครูเพื่อเพิ่ม" value="${esc(tq)}" style="margin-top:6px">${tq?`<div class="pick" style="margin-top:6px">${tch.filter(x=>!f[key].includes(x.id)).map(x=>`<button data-ttlt="${key}:${x.id}" aria-pressed="false">+ ${esc(x.n)}</button>`).join('')||'<span class="hint">ไม่พบ</span>'}</div>`:''}`;
  return `<div style="display:grid;gap:12px"><div class="f2"><label><span>ชื่อกิจกรรม</span><input type="text" id="ttl-name" value="${esc(f.name)}" placeholder="เช่น PLC ชุมนุม ประชุม"></label><label><span>บรรทัดที่ 2 (ไม่บังคับ)</span><input type="text" id="ttl-note" value="${esc(f.note)}" placeholder="เช่น กลุ่มสาระ วิชาการ"></label></div>
  <label><span>สถานที่ (ไม่บังคับ)</span><input type="text" id="ttl-place" value="${esc(f.place)}" placeholder="เช่น มีบุญมาก โสตฯ"></label>
  <label><span>ใช้กับ</span><select id="ttl-who">${[['all','ทั้งโรงเรียน (ครูและนักเรียนทุกห้อง)'],['sub','ครูในกลุ่มสาระการเรียนรู้'],['dept','ครูในฝ่าย'],['tch','ครูรายบุคคล'],['cls','ชั้นเรียน (นักเรียน)'],['lvl','ระดับชั้น (นักเรียน)']].map(([v,n])=>`<option value="${v}"${f.who===v?' selected':''}>${n}</option>`).join('')}</select></label>
  ${idsPick?`<div><span class="lbl">เลือก</span><div class="pick">${idsPick.map(([v,n])=>`<button data-ttli="${v}" aria-pressed="${f.ids.includes(v)}">${esc(n)}</button>`).join('')}</div></div>`:''}
  ${f.who==='tch'?`<div><span class="lbl">ครูที่ล็อก</span>${tpick('ids')}</div>`:''}
  ${f.who!=='all'&&f.who!=='tch'&&f.who!=='cls'&&f.who!=='lvl'?`<div><span class="lbl">เพิ่มครูรายบุคคล (ไม่บังคับ)</span>${tpick('plus')}</div>`:''}
  <div><span class="lbl">วัน</span><div class="pick">${TTD.map((d,i)=>`<button data-ttlday="${i}" aria-pressed="${f.days.includes(i)}">${d}</button>`).join('')}</div></div>
  <div><span class="lbl">คาบ</span><div class="pick"><button class="all" data-ttlp="all">ทั้งวัน</button>${Array.from({length:NP},(_,i)=>`<button data-ttlp="${i+1}" aria-pressed="${f.ps.includes(i+1)}">${i+1}<small>${esc(T.cfg.per[i][0])}</small></button>`).join('')}</div></div>
  <div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn ghost" data-act="close">ยกเลิก</button><button class="btn" data-act="ttlsave">บันทึก</button></div></div>`}
const ttlRe=()=>{const b=$('ttlb');if(b){const q=document.activeElement?.id==='ttlq';b.innerHTML=ttLockForm();if(q){const i=$('ttlq');i.focus();i.setSelectionRange(i.value.length,i.value.length)}}};
/* ห้องสอน */
function ttRooms(){const T=TT(),grp=[['','ห้องกลาง (ไม่สังกัดกลุ่มสาระฯ)'],...S.subs.map(s=>[s.id,s.n])],rg=V.ttrg??'*',tg=V.tttg??'*';
  const tch=[...new Set([...T.courses.map(c=>c.tid),...Object.keys(T.tcode),...(tg!=='*'?S.users.filter(u=>u.on&&u.s===tg&&typOf(u)!=='stf').map(u=>u.id):[])])].filter(Boolean).map(un).filter(u=>u&&(tg==='*'||u.s===tg)).sort((a,b)=>(T.tcode[a.id]||'999').localeCompare(T.tcode[b.id]||'999')||a.n.localeCompare(b.n,'th'));
  return `<div class="two tteq"><div class="panel"><div class="ph"><h2>ห้องสอน</h2><p>ห้องสังกัดกลุ่มสาระฯ ใช้เป็นห้องสำรองเมื่อห้องประจำไม่ว่าง</p></div><div class="pb">
  ${(()=>{const all=grp.filter(([g])=>rg==='*'||g===rg).flatMap(([g])=>T.rooms.filter(r=>r.s===g));let last=null;const gn=g=>(grp.find(x=>x[0]===g)||['',''])[1];
   return `<div class="ttpick"><select id="ttrg" aria-label="กรองตามกลุ่มสาระ"><option value="*">ทุกกลุ่มสาระฯ</option>${grp.map(([g,n])=>`<option value="${g}"${rg===g?' selected':''}>${esc(n.replace('กลุ่มสาระการเรียนรู้','กลุ่มสาระฯ '))}</option>`).join('')}</select><input type="search" id="ttrq" placeholder="ค้นหาห้อง" value="${esc(V.ttrq||'')}"></div>`+(()=>{const q=(V.ttrq||'').trim(),L=q?all.filter(r=>r.n.includes(q)||rtN(r.t).includes(q)):all,P=ttPage('room',L,10);return `<table class="lstt" style="margin-bottom:8px"><tbody>${P.items.map(r=>{const h=r.s!==last?`<tr><th colspan="3" style="text-align:left">${esc(gn(r.s))}</th></tr>`:'';last=r.s;return h+`<tr><td style="width:30%"><b>${esc(r.n)}</b></td><td><select data-ttrt="${r.id}" aria-label="ประเภทห้อง ${esc(r.n)}">${RT().map(([v,x])=>`<option value="${v}"${(r.t||'cls')===v?' selected':''}>${esc(x)}</option>`).join('')}</select></td><td style="width:1%"><button class="btn danger sm" data-ttrd="${r.id}">ลบ</button></td></tr>`}).join('')||'<tr><td class="empty">ไม่พบห้อง</td></tr>'}</tbody></table>${P.nav}`})()})()}
  <div class="f2" style="align-items:end;margin-top:8px"><label><span>ชื่อห้อง</span><input type="text" id="ttr-n" placeholder="เช่น 221 หรือ คอม4"></label><label><span>ประเภท</span><select id="ttr-t">${RT().map(([v,x])=>`<option value="${v}">${esc(x)}</option>`).join('')}</select></label><label><span>สังกัด</span><select id="ttr-s">${grp.map(([g,n])=>`<option value="${g}">${esc(n.replace('กลุ่มสาระการเรียนรู้','กลุ่มสาระฯ '))}</option>`).join('')}</select></label></div>
  <button class="btn sm" data-act="ttradd" style="margin-top:8px">+ เพิ่มห้อง</button>
  <div class="grp" style="margin-top:18px">ประเภทห้อง</div><table class="lstt"><tbody>${ttPage('rt',RT(),10).items.map(([v,x])=>`<tr><td><input type="text" data-ttrtn="${v}" value="${esc(x)}" aria-label="ชื่อประเภทห้อง"></td><td style="width:1%;white-space:nowrap">${T.rooms.filter(r=>(r.t||'cls')===v).length} ห้อง</td><td style="width:1%">${v==='cls'?'':`<button class="btn danger sm" data-ttrtd="${v}">ลบ</button>`}</td></tr>`).join('')}</tbody></table>${ttPage('rt',RT(),10).nav}
  <div style="display:flex;gap:8px;margin-top:8px"><input type="text" id="ttrt-new" placeholder="ชื่อประเภทห้องใหม่ เช่น ห้องดนตรี"><button class="btn sm" data-act="ttrtadd" style="white-space:nowrap">+ เพิ่มประเภท</button></div></div></div>
  <div class="panel"><div class="ph"><h2>รหัสครูและห้องประจำ</h2><p>รหัสครูแสดงบนหัวตารางสอน · ห้องประจำใช้เป็นห้องแรกที่ระบบเลือก</p></div><div class="pb"><div class="ttpick"><select id="tttg" aria-label="กรองครูตามกลุ่มสาระ"><option value="*">ครูทุกกลุ่มสาระฯ (ที่มีรายวิชา)</option>${S.subs.map(s=>`<option value="${s.id}"${tg===s.id?' selected':''}>${esc(s.n.replace('กลุ่มสาระการเรียนรู้','กลุ่มสาระฯ '))}</option>`).join('')}</select><input type="search" id="tttq" placeholder="ค้นหาชื่อครูหรือรหัส" value="${esc(V.tttq||'')}"></div><div class="scroll"><table class="lstt"><thead><tr><th>ครู</th><th>รหัส</th><th>ห้องประจำ</th></tr></thead><tbody>
  ${ttPage('tch',tch.filter(u=>!(V.tttq||'').trim()||u.n.includes(V.tttq.trim())||(T.tcode[u.id]||'').includes(V.tttq.trim())),10).items.map(u=>`<tr><td>${esc(u.n)}</td><td><input type="text" inputmode="numeric" data-ttcode="${u.id}" value="${esc(T.tcode[u.id]||'')}" style="width:80px"></td><td><select data-tthome="${u.id}"><option value="">— ไม่มี —</option>${T.rooms.map(r=>`<option value="${r.id}"${T.home[u.id]===r.id?' selected':''}>${esc(r.n)}</option>`).join('')}</select></td></tr>`).join('')}</tbody></table></div>${ttPage('tch',tch.filter(u=>!(V.tttq||'').trim()||u.n.includes(V.tttq.trim())||(T.tcode[u.id]||'').includes(V.tttq.trim())),10).nav}<p class="hint">${tg==='*'?'แสดงครูที่มีรายวิชาหรือมีรหัสแล้ว · เลือกกลุ่มสาระฯ เพื่อดูครูทุกคนในกลุ่ม':'แสดงครูทุกคนในกลุ่มสาระฯ นี้'}</p></div></div></div>`}
/* ตั้งค่า */
function ttCfg(){const T=TT(),c=T.cfg,cnt=g=>T.classes.filter(x=>x.startsWith(g+'/')).length;
  return `<div class="two tteq"><div class="panel"><div class="ph"><h2>ภาคเรียนและคาบเรียน</h2></div><div class="pb" style="display:grid;gap:12px">
  ${(()=>{const [cs,cy]=T.term.split('/').map(Number),nx=cs===1?[2,cy]:[1,cy+1],ys=[cy-1,cy,cy+1,cy+2];return `<div><span class="lbl">ภาคเรียนปัจจุบัน: <b style="color:var(--ink)">ภาคเรียนที่ ${cs}/${cy}</b></span>
   <div class="f2" style="align-items:end"><label><span>ภาคเรียน</span><select id="ttc-s">${[1,2].map(x=>`<option value="${x}"${x===nx[0]?' selected':''}>ภาคเรียนที่ ${x}</option>`).join('')}</select></label><label><span>ปีการศึกษา</span><select id="ttc-y">${ys.map(x=>`<option${x===nx[1]?' selected':''}>${x}</option>`).join('')}</select></label></div>
   <button class="btn ghost sm" data-act="ttnewterm" style="margin-top:8px">เริ่มภาคเรียนที่เลือก</button><p class="hint" style="margin:6px 0 0">ตารางที่ประกาศของภาคเรียนเดิมเก็บไว้ดูย้อนหลัง ไม่เปลี่ยนตาม</p></div>`})()}
  <div class="scroll"><table class="lstt"><thead><tr><th>คาบ</th><th>เริ่ม</th><th>สิ้นสุด</th><th>สอนได้</th></tr></thead><tbody>${c.per.map((p,i)=>`<tr><td>${i+1}</td><td><input type="text" data-ttper="${i}:0" value="${esc(p[0])}" style="width:72px;padding:0 8px"></td><td><input type="text" data-ttper="${i}:1" value="${esc(p[1])}" style="width:72px;padding:0 8px"></td><td><input type="checkbox" data-ttuse="${i+1}"${c.use.includes(i+1)?' checked':''} aria-label="คาบ ${i+1} จัดสอนได้"></td></tr>`).join('')}</tbody></table></div>
  <div class="f2"><label><span>พักกลางวัน ม.ต้น (คาบที่)</span><select data-ttlun="low">${c.per.map((_,i)=>`<option${c.lunch.low===i+1?' selected':''}>${i+1}</option>`).join('')}</select></label><label><span>พักกลางวัน ม.ปลาย (คาบที่)</span><select data-ttlun="high">${c.per.map((_,i)=>`<option${c.lunch.high===i+1?' selected':''}>${i+1}</option>`).join('')}</select></label></div></div></div>
  <div class="panel"><div class="ph"><h2>ชั้นเรียนและผู้ดูแล</h2></div><div class="pb" style="display:grid;gap:12px">
  <div class="f2">${[1,2,3,4,5,6].map(g=>`<label><span>ม.${g} จำนวนห้อง</span><select data-ttncls="${g}">${Array.from({length:13},(_,i)=>`<option${cnt(g)===i?' selected':''}>${i}</option>`).join('')}</select></label>`).join('')}</div>
  <div><span class="lbl">ผู้ดูแลเพิ่มเติม <small>(หัวหน้างานพัฒนาหลักสูตรและผู้ดูแลระบบจัดการได้อยู่แล้ว)</small></span>${(()=>{return `<div class="pick">${c.mgr.map(i=>`<button data-ttmg="${i}" aria-pressed="true">${esc(short(ttTN(i)))} ✕</button>`).join('')}</div><input type="search" id="ttmq" placeholder="พิมพ์ชื่อครูเพื่อเพิ่ม" value="${esc(V.ttmq||'')}" style="margin-top:6px">${V.ttmq?`<div class="pick" style="margin-top:6px">${ttTeachers().filter(x=>x.n.includes(V.ttmq)&&!c.mgr.includes(x.id)).slice(0,20).map(x=>`<button data-ttmg="${x.id}" aria-pressed="false">+ ${esc(x.n)}</button>`).join('')}</div>`:''}`})()}</div></div></div></div>`}

/* ---- เหตุการณ์ ---- */
function ttNow(){const d=new Date();return `${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()+543} ${thTime()} น.`}
function ttClick(ev){
  if(ttxClick(ev))return true;
  const t=ev.target,T=TT(),a=t.closest('[data-act]')?.dataset.act,g=s=>t.closest('['+s+']');let e;
  if(e=g('data-tttab')){V.tttab=e.dataset.tttab;V.ttsel=null;render();return true}
  if(e=g('data-tti')){const [sid,p]=e.dataset.tti.split(':');V.ttx=ttCtx();try{ttInfo(sid,+p)}finally{V.ttx=null}return true}
  if(e=g('data-ttli2')){const [lid,d,p]=e.dataset.ttli2.split(':');V.ttx=ttCtx();try{ttLockInfo(lid,+d,+p)}finally{V.ttx=null}return true}
  if(e=g('data-ttkf')){V.ttkf=e.dataset.ttkf;V.ttpg=V.ttpg||{};V.ttpg.crs=1;render();return true}
  if(e=g('data-ttpg')){const [k,n]=e.dataset.ttpg.split(':');V.ttpg=V.ttpg||{};V.ttpg[k]=+n;render();return true}
  if(e=g('data-ttterm')){V.ttterm=e.dataset.ttterm;V.ttid='';render();return true}
  if(e=g('data-ttk')){V.ttk=e.dataset.ttk;V.ttid='';render();return true}
  if(e=g('data-ttgk')){V.ttgk=e.dataset.ttgk;V.ttgid='';V.ttsel=null;render();return true}
  if(e=g('data-ttpdf')){const [k,id]=e.dataset.ttpdf.split(':');const ctx=ttCtx();V.ttx=ctx;const X=TT();const sl=ctx?ctx.slots:(ttMgr(ME())&&V.ttdraft)||!X.pub?X.slots:X.pub.slots;const list=id==='*'?ttOpts(k).map(o=>[k,o[0],sl]):[[k,id,sl]];
    const nm=id==='*'?{t:'ตารางสอนครูทั้งหมด',c:'ตารางเรียนทุกชั้น',r:'ตารางการใช้ห้องทั้งหมด'}[k]:ttTitle(k,id).replace(/\s+/g,' ');const fn=`${nm} ${X.term.replace('/','-')}.pdf`;V.ttx=null;toast('กำลังสร้าง PDF…');ttPdf(list,fn,ctx);return true}
  if(a==='ttdraft'){V.ttdraft=!V.ttdraft;render();return true}
  /* รายวิชา */
  if(a==='ttcadd'){ttCrsSheet(null);return true}
  if(e=g('data-ttce')){ttCrsSheet(ttC(e.dataset.ttce));return true}
  if(e=g('data-ttcd')){const c=ttC(e.dataset.ttcd);ask('ลบรายวิชา '+esc(c.code)+'?',esc(c.name)+' · คาบที่จัดไว้ของวิชานี้จะถูกเอาออกจากตารางด้วย','ลบ',()=>{T.courses=T.courses.filter(x=>x!==c);T.slots=T.slots.filter(s=>s.cid!==c.id);save();close();render()});return true}
  if(e=g('data-ttfc')){const f=V.ttf,c=e.dataset.ttfc;f.cls=f.cls.includes(c)?f.cls.filter(x=>x!==c):[...f.cls,c].sort((x,y)=>T.classes.indexOf(x)-T.classes.indexOf(y));ttfRe();return true}
  if(e=g('data-ttfg')){const f=V.ttf,cs=T.classes.filter(c=>c.startsWith(e.dataset.ttfg+'/')),all=cs.every(c=>f.cls.includes(c));f.cls=all?f.cls.filter(c=>!cs.includes(c)):[...new Set([...f.cls,...cs])].sort((x,y)=>T.classes.indexOf(x)-T.classes.indexOf(y));ttfRe();return true}
  if(e=g('data-ttfa')){const f=V.ttf,v=e.dataset.ttfa;f.fix=v==='fix';f.alt=v==='pick'?(Array.isArray(f.alt)?f.alt:[]):null;ttfRe();return true}
  if(e=g('data-ttfr')){const f=V.ttf,r=e.dataset.ttfr;f.alt=f.alt.includes(r)?f.alt.filter(x=>x!==r):[...f.alt,r];ttfRe();return true}
  if(a==='ttcsave'){const f=V.ttf;f.code=$('ttf-code').value.trim();f.name=$('ttf-name').value.trim();
    if(!f.code||!f.name||!f.tid||!f.cls.length){toast('กรุณากรอก รหัสวิชา ชื่อวิชา ครูผู้สอน และเลือกชั้นเรียน');return true}
    const dup=T.courses.find(c=>c.id!==f.id&&c.code===f.code&&c.cls.some(x=>f.cls.includes(x)));if(dup){toast(`ม.${dup.cls.filter(x=>f.cls.includes(x)).join(', ')} มีวิชา ${f.code} แล้ว (${short(ttTN(dup.tid))})`);return true}
    const cd=ttCodeDup(f);if(cd){toast(cd+' · ใช้ชื่อวิชาเดียวกัน หรือเปลี่ยนรหัส');return true}
    const cw=ttCodeWarn(f);if(cw&&!f._ok){f._ok=1;toast('⚠ '+cw+' · กดบันทึกอีกครั้งเพื่อยืนยัน');return true}delete f._ok;
    if(f.id){const c=ttC(f.id),chg=c.tid!==f.tid||+c.hrs!==+f.hrs||c.blk!==f.blk;Object.assign(c,f);T.slots=T.slots.filter(s=>s.cid!==c.id||(c.cls.includes(s.cls)&&!chg));}
    else T.courses.push({...f,id:'c'+(++T.seq)});
    save();close();toast('บันทึกรายวิชาแล้ว');render();return true}
  /* จัดตาราง */
  if(a==='ttauto'){toast('กำลังจัดตาราง…');setTimeout(()=>{const keep=T.slots.filter(s=>s.pin);const r=ttSolve(keep,2500);T.slots=r.slots;V.ttsel=null;save();render();
    const chk=ttCheck(T.slots);toast(chk.err.length?'พบปัญหา '+chk.err.length+' จุด':r.miss?`จัดได้เกือบครบ เหลือ ${r.miss} คาบที่ลงไม่ได้ ดูรายการด้านล่าง`:'จัดครบทุกคาบ ไม่มีคาบชนกัน')},30);return true}
  if(a==='ttclear'){ask('ล้างตารางฉบับร่าง?','คาบที่จัดไว้ทั้งหมดจะถูกเอาออก รวมคาบที่ปักหมุด · ฉบับที่ประกาศใช้แล้วไม่เปลี่ยน','ล้างตาราง',()=>{T.slots=[];V.ttsel=null;save();close();render()});return true}
  if(a==='ttpub'){const chk=ttCheck(T.slots);if(chk.err.length){toast('ยังมีคาบชนกัน ต้องแก้ก่อนประกาศ');return true}
    const miss=chk.warn.length;ask('ประกาศใช้ตารางสอนภาคเรียนที่ '+esc(T.term)+'?',(miss?`<b>ยังจัดไม่ครบ ${miss} วิชา-ห้อง</b><br>`:'')+'ครูทุกคนจะเห็นตารางสอนของตัวเอง · แก้ไขแล้วประกาศใหม่ได้','ประกาศใช้',()=>{const v={id:'v'+Date.now().toString(36),term:T.term,at:ttNow(),by:ME().id,slots:JSON.parse(JSON.stringify(T.slots)),data:ttSnapData(T)};(T.pubs=T.pubs||[]).push(v);T.pub={slots:JSON.parse(JSON.stringify(T.slots)),at:v.at,vid:v.id};ttArchive();save();close();toast('ประกาศใช้ตารางสอนแล้ว');render()});return true}
  if(e=g('data-tts')){const s=T.slots.find(x=>x.id===e.dataset.tts);if(V.ttsel&&V.ttsel.sid===s.id){V.ttsel=null}else V.ttsel={sid:s.id,cid:s.cid,cls:s.cls,n:s.n};render();return true}
  if(e=g('data-ttun')){const [cid,cl,n]=e.dataset.ttun.split('|');V.ttsel=V.ttsel&&!V.ttsel.sid&&V.ttsel.cid===cid&&V.ttsel.cls===cl?null:{cid,cls:cl,n:+n};render();return true}
  if(e=g('data-ttd')){const [d,p]=e.dataset.ttd.split(':').map(Number),sel=V.ttsel;if(!sel)return true;
    const M=ttModel(),o=ttOcc(M);T.slots.forEach(s=>{const sc=M.secs.find(x=>x.key===s.cid+'|'+s.cls);if(sc)ttPut(o,s,sc)});const sec=M.secs.find(x=>x.key===sel.cid+'|'+sel.cls),old=sel.sid?T.slots.find(s=>s.id===sel.sid):null;
    const f=ttFit(M,o,sec,sel.n,d,p,old);if(!f.ok){toast('วางไม่ได้: '+f.why);return true}
    if(old){old.d=d;old.p=p;old.room=f.room;old.pin=true}else T.slots.push({id:'s'+Math.random().toString(36).slice(2,9),cid:sel.cid,cls:sel.cls,d,p,n:sel.n,room:f.room,pin:true});
    const mv=old||T.slots[T.slots.length-1];V.ttsel={sid:mv.id,cid:mv.cid,cls:mv.cls,n:mv.n};save();toast(`วางที่ ${TTDF[d]} คาบ ${p}${f.room?' ห้อง '+ttRN(f.room):''} · เปลี่ยนห้องได้ที่แถบด้านบน`);render();return true}
  if(a==='ttsplit'){const x=T.slots.find(y=>y.id===V.ttsel?.sid);if(x&&x.n===2){x.n=1;x.pin=true;const y={...x,id:'s'+Math.random().toString(36).slice(2,9),p:x.p+1};T.slots.push(y);V.ttsel={sid:y.id,cid:y.cid,cls:y.cls,n:1};save();toast('แบ่งเป็นคาบเดี่ยว 2 คาบแล้ว · ย้ายคาบที่เลือกไปช่องสีเขียวได้');render()}return true}
  if(a==='ttmerge'){const x=T.slots.find(y=>y.id===V.ttsel?.sid);const m=x&&T.slots.find(y=>y!==x&&y.cid===x.cid&&y.cls===x.cls&&y.d===x.d&&y.n===1&&Math.abs(y.p-x.p)===1);if(m){const p=Math.min(x.p,m.p),room=x.room&&!T.slots.some(z=>z!==x&&z!==m&&z.room===x.room&&z.d===x.d&&z.p<=p+1&&p<z.p+z.n)?x.room:m.room;T.slots=T.slots.filter(y=>y!==m);Object.assign(x,{p,n:2,room,pin:true});V.ttsel={sid:x.id,cid:x.cid,cls:x.cls,n:2};const chk=ttCheck(T.slots);save();toast(chk.err.length?'รวมแล้ว แต่ห้องชนกัน กรุณาเลือกห้อง':'รวมเป็นคาบคู่แล้ว');render()}return true}
  if(e=g('data-ttvdraft')){const v=(T.pubs||[]).find(x=>x.id===e.dataset.ttvdraft);if(!v)return true;ask('ดึงฉบับที่ประกาศเมื่อ '+esc(v.at)+' มาแก้ต่อ?','ตารางฉบับร่างตอนนี้จะถูกแทนที่ด้วยฉบับนี้ · ครูยังเห็นฉบับที่ประกาศอยู่จนกว่าจะกดประกาศใช้','ดึงมาแก้ต่อ',()=>{T.slots=JSON.parse(JSON.stringify(v.slots));V.ttsel=null;save();close();toast('ดึงฉบับเก่ามาเป็นฉบับร่างแล้ว');render()});return true}
  if(e=g('data-ttvpub')){const v=(T.pubs||[]).find(x=>x.id===e.dataset.ttvpub);if(!v)return true;const cur=v.term===T.term;ask('ใช้ฉบับที่ประกาศเมื่อ '+esc(v.at)+'?',cur?'ครูทุกคนจะเห็นตารางฉบับนี้แทนฉบับที่ใช้อยู่ · ตารางฉบับร่างไม่เปลี่ยน':'ตารางย้อนหลังของภาคเรียนที่ '+esc(v.term)+' จะแสดงฉบับนี้','ใช้ฉบับนี้',()=>{if(cur){T.pub={slots:JSON.parse(JSON.stringify(v.slots)),at:v.at,vid:v.id};ttArchive()}else{T.hist=T.hist||[];const h={term:v.term,at:v.at,vid:v.id,data:JSON.parse(JSON.stringify(v.data)),slots:JSON.parse(JSON.stringify(v.slots))};const i=T.hist.findIndex(x=>x.term===v.term);if(i>-1)T.hist[i]=h;else T.hist.push(h)}save();close();toast('เปลี่ยนเป็นฉบับนี้แล้ว');render()});return true}
  if(e=g('data-ttvdel')){const v=(T.pubs||[]).find(x=>x.id===e.dataset.ttvdel);if(!v)return true;if(ttVerInUse(v)){toast('ฉบับที่ใช้อยู่ลบไม่ได้');return true}ask('ลบฉบับที่ประกาศเมื่อ '+esc(v.at)+'?','ลบแล้วกู้คืนไม่ได้','ลบ',()=>{T.pubs=T.pubs.filter(x=>x!==v);save();close();toast('ลบแล้ว');render()});return true}
  if(e=g('data-ttvdelyr')){const y=e.dataset.ttvdelyr,del=(T.pubs||[]).filter(v=>v.term.split('/')[1]===y&&!ttVerInUse(v));ask('ลบประวัติปีการศึกษา '+esc(y)+'?',`ลบฉบับเก่า ${del.length} ฉบับ · ฉบับที่ใช้อยู่ยังเก็บไว้ · ลบแล้วกู้คืนไม่ได้`,'ลบประวัติ',()=>{T.pubs=T.pubs.filter(v=>!del.includes(v));save();close();toast('ลบประวัติแล้ว');render()});return true}
  if(a==='ttpin'){const s=T.slots.find(x=>x.id===V.ttsel?.sid);if(s){s.pin=!s.pin;save();render()}return true}
  if(a==='ttrm'){T.slots=T.slots.filter(x=>x.id!==V.ttsel?.sid);V.ttsel=null;save();render();return true}
  if(a==='ttunsel'){V.ttsel=null;render();return true}
  /* ล็อก */
  if(a==='ttnewterm'){const v=$('ttc-s').value+'/'+$('ttc-y').value;if(v===T.term){toast('ภาคเรียนที่ '+v+' คือภาคเรียนปัจจุบันอยู่แล้ว');return true}
    const had=(T.hist||[]).some(h=>h.term===v);
    ask('เริ่มภาคเรียนที่ '+esc(v)+'?',(T.pub?'ตารางที่ประกาศใช้ของภาคเรียนที่ '+esc(T.term)+' จะเก็บไว้ดูย้อนหลัง · ':'')+'ตารางฉบับร่างจะถูกล้างเพื่อเริ่มจัดใหม่ · รายวิชา ห้อง และการล็อกคาบยังอยู่ แก้ไขได้'+(had?'<br><b>ภาคเรียนที่ '+esc(v)+' เคยประกาศตารางไว้แล้ว ถ้าประกาศใหม่จะแทนฉบับเดิม</b>':''),'เริ่มภาคเรียนใหม่',()=>{ttArchive();T.term=v;T.pub=null;T.slots=[];V.ttterm='';save();close();toast('เริ่มภาคเรียนที่ '+v+' แล้ว');render()});return true}
  if(a==='ttrtadd'){const n=$('ttrt-new').value.trim();if(!n){toast('กรุณากรอกชื่อประเภทห้อง');return true}T.rtypes=T.rtypes||RTDEF.map(x=>x.slice());if(T.rtypes.some(x=>x[1]===n)){toast('มีประเภท '+n+' แล้ว');return true}T.rtypes.push(['t'+(++T.seq),n]);save();toast('เพิ่มประเภท '+n+' แล้ว');render();return true}
  if(e=g('data-ttrtd')){const v=e.dataset.ttrtd,n=rtN(v),nr=T.rooms.filter(r=>r.t===v).length,nc=T.courses.filter(c=>c.need===v).length;ask('ลบประเภทห้อง “'+esc(n)+'”?',(nr?nr+' ห้องจะเปลี่ยนเป็นห้องเรียนปกติ · ':'')+(nc?nc+' รายวิชาที่ต้องใช้ห้องประเภทนี้จะเปลี่ยนเป็น “ห้องใดก็ได้”':''),'ลบ',()=>{T.rtypes=T.rtypes.filter(x=>x[0]!==v);T.rooms.forEach(r=>{if(r.t===v)r.t='cls'});T.courses.forEach(c=>{if(c.need===v)c.need=''});save();close();render()});return true}
  if(a==='ttladd'){ttLockSheet(null);return true}
  if(e=g('data-ttle')){ttLockSheet(T.locks.find(l=>l.id===e.dataset.ttle));return true}
  if(e=g('data-ttld')){const l=T.locks.find(x=>x.id===e.dataset.ttld);ask('ลบการล็อกคาบ “'+esc(l.name)+'”?','คาบนี้จะกลับมาจัดสอนได้','ลบ',()=>{T.locks=T.locks.filter(x=>x!==l);save();close();render()});return true}
  if(e=g('data-ttli')){const f=V.ttl,v=e.dataset.ttli;f.ids=f.ids.includes(v)?f.ids.filter(x=>x!==v):[...f.ids,v];ttlRe();return true}
  if(e=g('data-ttlt')){const f=V.ttl,[k,v]=e.dataset.ttlt.split(':');f[k]=f[k].includes(v)?f[k].filter(x=>x!==v):[...f[k],v];V.ttlq='';ttlRe();return true}
  if(e=g('data-ttlday')){const f=V.ttl,v=+e.dataset.ttlday;f.days=f.days.includes(v)?f.days.filter(x=>x!==v):[...f.days,v].sort();ttlRe();return true}
  if(e=g('data-ttlp')){const f=V.ttl,v=e.dataset.ttlp,NP=T.cfg.per.length;if(v==='all')f.ps=f.ps.length===NP?[]:Array.from({length:NP},(_,i)=>i+1);else{const p=+v;f.ps=f.ps.includes(p)?f.ps.filter(x=>x!==p):[...f.ps,p].sort((x,y)=>x-y)}ttlRe();return true}
  if(a==='ttlsave'){const f=V.ttl;f.name=$('ttl-name').value.trim();f.note=$('ttl-note').value.trim();f.place=$('ttl-place').value.trim();
    if(!f.name){toast('กรุณากรอกชื่อกิจกรรม');return true}if(f.who!=='all'&&!f.ids.length){toast('กรุณาเลือกว่าใช้กับใคร');return true}if(!f.days.length||!f.ps.length){toast('กรุณาเลือกวันและคาบ');return true}
    if(f.id)Object.assign(T.locks.find(l=>l.id===f.id),f);else T.locks.push({...f,id:'l'+(++T.seq)});
    const chk=ttCheck(T.slots),hit=chk.err.filter(x=>x.includes('ล็อก')).length;save();close();toast(hit?`บันทึกแล้ว · มี ${hit} คาบในตารางที่ทับการล็อก กดจัดตารางอัตโนมัติใหม่`:'บันทึกการล็อกคาบแล้ว');render();return true}
  /* ห้อง */
  if(a==='ttradd'){const n=$('ttr-n').value.trim(),s=$('ttr-s').value;if(!n){toast('กรุณากรอกชื่อห้อง');return true}if(T.rooms.some(r=>r.n===n)){toast('มีห้อง '+n+' แล้ว');return true}T.rooms.push({id:'r'+(++T.seq),n,s,t:$('ttr-t').value});save();toast('เพิ่มห้อง '+n+' แล้ว');render();return true}
  if(e=g('data-ttrd')){const r=ttRoom(e.dataset.ttrd),used=T.slots.filter(s=>s.room===r.id).length;ask('ลบห้อง '+esc(r.n)+'?',used?`มี ${used} คาบที่จัดไว้ในห้องนี้ จะถูกเอาออกจากตาราง`:'','ลบ',()=>{T.rooms=T.rooms.filter(x=>x!==r);T.slots=T.slots.filter(s=>s.room!==r.id);Object.keys(T.home).forEach(k=>{if(T.home[k]===r.id)delete T.home[k]});T.courses.forEach(c=>{if(c.room===r.id)c.room='';if(Array.isArray(c.alt))c.alt=c.alt.filter(x=>x!==r.id)});save();close();render()});return true}
  if(e=g('data-ttmg')){const v=e.dataset.ttmg,m=T.cfg.mgr;T.cfg.mgr=m.includes(v)?m.filter(x=>x!==v):[...m,v];V.ttmq='';save();render();return true}
  return false;
}
function ttChange(t){const T=TT();
  if(ttxChange(t))return true;
  if(t.id==='ttrg'||t.id==='tttg'){V[t.id]=t.value;V.ttpg=V.ttpg||{};V.ttpg[t.id==='ttrg'?'room':'tch']=1;render();return true}
  if(t.id==='ttvy'){V.ttvy=t.value;render();return true}
  if(t.id==='ttsroom'){const x=T.slots.find(y=>y.id===V.ttsel?.sid);if(x){x.room=t.value;x.pin=true;save();toast('ย้ายไปห้อง '+(ttRN(t.value)||'—')+' แล้ว (ปักหมุดไว้)');render()}return true}
  if(t.id==='tty'){const ts=ttTerms().filter(x=>(x.split('/')[1]||'')===t.value).sort((a,b)=>ttTermKey(b)-ttTermKey(a));V.ttterm=ts[0]||'';V.ttid='';render();return true}
  if(t.id==='ttid'){V.ttid=t.value;render();return true}
  if(t.id==='ttgid'){V.ttgid=t.value;V.ttsel=null;render();return true}
  if(t.id==='ttsub'){V.ttsub=t.value;render();return true}
  if(t.id==='ttf-s'){V.ttf.s=t.value;ttfRe();return true}
  if(t.id==='ttf-tid'){V.ttf.tid=t.value;const u=un(t.value);if(u&&u.s&&!V.ttf.s)V.ttf.s=u.s;ttfRe();return true}
  if(t.id==='ttf-hrs'){V.ttf.hrs=+t.value;return true}
  if(t.id==='ttf-blk'){V.ttf.blk=t.value;return true}
  if(t.id==='ttf-room'){V.ttf.room=t.value;return true}
  if(t.id==='ttf-need'){V.ttf.need=t.value;if(V.ttf.room&&t.value&&ttRT(V.ttf.room)!==t.value)V.ttf.room='';ttfRe();return true}
  if(t.dataset.ttrtn!==undefined){const v=t.value.trim(),x=T.rtypes.find(y=>y[0]===t.dataset.ttrtn);if(!v){t.value=x[1];return true}x[1]=v;save();toast('บันทึกชื่อประเภทห้องแล้ว');render();return true}
  if(t.dataset.ttrt!==undefined){const r=ttRoom(t.dataset.ttrt);r.t=t.value;save();toast('บันทึกประเภทห้อง '+r.n+' แล้ว');return true}
  if(t.id==='ttl-who'){V.ttl.who=t.value;V.ttl.ids=[];ttlRe();return true}
  if(t.dataset.ttcode!==undefined){const v=t.value.trim();if(v)T.tcode[t.dataset.ttcode]=v;else delete T.tcode[t.dataset.ttcode];save();toast('บันทึกรหัสครูแล้ว');return true}
  if(t.dataset.tthome!==undefined){if(t.value)T.home[t.dataset.tthome]=t.value;else delete T.home[t.dataset.tthome];save();toast('บันทึกห้องประจำแล้ว');return true}

  if(t.dataset.ttper){const [i,j]=t.dataset.ttper.split(':').map(Number);T.cfg.per[i][j]=t.value.trim().replace(':','.');save();return true}
  if(t.dataset.ttuse){const p=+t.dataset.ttuse;T.cfg.use=t.checked?[...T.cfg.use,p].sort((a,b)=>a-b):T.cfg.use.filter(x=>x!==p);save();toast('บันทึกแล้ว');return true}
  if(t.dataset.ttlun){T.cfg.lunch[t.dataset.ttlun]=+t.value;save();toast('บันทึกแล้ว');return true}
  if(t.dataset.ttncls){const g=t.dataset.ttncls,n=+t.value,cur=T.classes.filter(c=>c.startsWith(g+'/'));const keep=T.classes.filter(c=>!c.startsWith(g+'/'));const nw=Array.from({length:n},(_,i)=>g+'/'+(i+1));
    const gone=cur.filter(c=>!nw.includes(c));const doit=()=>{T.classes=[...keep,...nw].sort((a,b)=>{const [x1,y1]=a.split('/').map(Number),[x2,y2]=b.split('/').map(Number);return x1-x2||y1-y2});T.slots=T.slots.filter(s=>!gone.includes(s.cls));T.courses.forEach(c=>c.cls=c.cls.filter(x=>!gone.includes(x)));save();render()};
    if(gone.length&&T.courses.some(c=>c.cls.some(x=>gone.includes(x)))){ask('ลดห้อง ม.'+g+'?','ห้อง ม.'+gone.join(', ม.')+' จะถูกเอาออกจากรายวิชาและตาราง','ยืนยัน',()=>{close();doit()});render();return true}doit();return true}
  return false}
function ttInput(t){
  if(t.id==='ttf-code'){V.ttf.code=t.value;const h=$('ttf-dec');if(h)h.textContent=ttDecHint(V.ttf);return true}
  if(t.id==='ttf-name'){V.ttf.name=t.value;return true}
  if(t.id==='ttl-name'||t.id==='ttl-note'||t.id==='ttl-place'){V.ttl[t.id.slice(4)]=t.value;return true}
  if(t.id==='ttrq'||t.id==='tttq'){V[t.id]=t.value;V.ttpg=V.ttpg||{};V.ttpg[t.id==='ttrq'?'room':'tch']=1;const p=t.selectionStart;render();const i=$(t.id);if(i){i.focus();i.setSelectionRange(p,p)}return true}
  if(t.id==='ttq'){V.ttpg=V.ttpg||{};V.ttpg.crs=1;V.ttq=t.value;const p=t.selectionStart;render();const i=$('ttq');if(i){i.focus();i.setSelectionRange(p,p)}return true}
  if(t.id==='ttlq'){V.ttlq=t.value;ttlRe();return true}
  if(t.id==='ttmq'){V.ttmq=t.value;render();const i=$('ttmq');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length)}return true}
  return false}

/* ---------- รหัสวิชา นำเข้า/ส่งออก Excel ---------- */
/* ================= ตารางสอน: รหัสวิชา · นำเข้า/ส่งออก Excel ================= */
const TTCODEDEF=[['ท','ภาษาไทย','s1',false],['ค','คณิตศาสตร์','s2',false],['ว','วิทยาศาสตร์และเทคโนโลยี','s3',false],['ส','สังคมศึกษา ศาสนา และวัฒนธรรม','s4',false],['พ','สุขศึกษาและพลศึกษา','s5',false],['ศ','ศิลปะ','s6',false],['ง','การงานอาชีพ','s7',false],['อ','ภาษาอังกฤษ','s8',false],['จ','ภาษาจีน','s8',false],['ญ','ภาษาญี่ปุ่น','s8',false],['ก','กิจกรรมพัฒนาผู้เรียน','',true],['IS','การศึกษาค้นคว้าด้วยตนเอง (IS)','',false],['I','การศึกษาค้นคว้าด้วยตนเอง (IS)','',false]];
const ttCodes=()=>{const T=V.ttx||S.tt;return (T&&T.codes)||TTCODEDEF.map(x=>({p:x[0],n:x[1],s:x[2],act:x[3]}))};
const thDig=s=>String(s??'').replace(/[๐-๙]/g,d=>'๐๑๒๓๔๕๖๗๘๙'.indexOf(d));
const ttNormCode=s=>thDig(s).replace(/\s+/g,'').trim();
const ttPrefix=code=>{const c=ttNormCode(code);return ttCodes().slice().sort((a,b)=>b.p.length-a.p.length).find(x=>c.startsWith(x.p))||null};
/* ถอดรหัสวิชา: อักษร + ระดับ(2=ม.ต้น,3=ม.ปลาย) + ปี(0=ไม่ระบุปี) + ประเภท(1=พื้นฐาน,2=เพิ่มเติม,9=กิจกรรม) + ลำดับ 2 หลัก */
function ttDecode(code){const c=ttNormCode(code),px=ttPrefix(c);if(!px)return {ok:false,why:'ไม่รู้จักอักษรนำหน้ารหัส'};const d=c.slice(px.p.length);
  if(!/^\d{5}$/.test(d))return {px,ok:false,why:'หลังอักษรต้องเป็นตัวเลข 5 หลัก'};const lv=+d[0],yr=+d[1],tp=+d[2];
  if(lv!==2&&lv!==3)return {px,ok:false,why:'หลักแรกต้องเป็น 2 (ม.ต้น) หรือ 3 (ม.ปลาย)'};
  const grade=yr?(lv===2?yr:yr+3):0;return {px,ok:true,lv,yr,tp,grade,type:px.act?'กิจกรรมพัฒนาผู้เรียน':tp===1?'พื้นฐาน':tp===2?'เพิ่มเติม':'อื่น ๆ',lvN:lv===2?'ม.ต้น':'ม.ปลาย'}}
function ttCodeDup(c,list){const o=(list||S.tt.courses).find(x=>x!==c&&x.id!==c.id&&ttNormCode(x.code)===ttNormCode(c.code)&&String(x.name).replace(/\s+/g,'')!==String(c.name).replace(/\s+/g,''));return o?`รหัส ${c.code} ใช้กับวิชา “${o.name}” แล้ว`:''}
function ttCodeWarn(c){const d=ttDecode(c.code);if(!d.ok)return d.why;const bad=c.cls.filter(cl=>{const g=+cl.split('/')[0];return d.grade?g!==d.grade:(d.lv===2?g>3:g<4)});
  return bad.length?`รหัสนี้สำหรับ ${d.grade?'ม.'+d.grade:d.lvN} แต่มี ม.${bad.join(', ม.')}`:''}
/* แท็บรหัสวิชา */
function ttCodesTab(){const T=S.tt,L=ttCodes(),q=(V.ttcq||'').trim(),probs=T.courses.map(c=>[c,[ttCodeWarn(c),ttCodeDup(c)].filter(Boolean).join(' · ')]).filter(x=>x[1]);
  return `<div class="two tteq"><div class="panel"><div class="ph"><h2>อักษรนำหน้ารหัสวิชา</h2><p>ใช้แยกกลุ่มสาระฯ และกิจกรรมพัฒนาผู้เรียนอัตโนมัติ ตอนเพิ่มหรือนำเข้ารายวิชา</p></div><div class="pb">
  <div class="scroll"><table class="lstt"><thead><tr><th>อักษร</th><th>หมายถึง</th><th>กลุ่มสาระฯ</th><th>กิจกรรม</th><th></th></tr></thead><tbody>${L.map((x,i)=>`<tr><td><input type="text" data-ttcp="${i}:p" value="${esc(x.p)}" style="width:64px"></td><td><input type="text" data-ttcp="${i}:n" value="${esc(x.n)}"></td><td><select data-ttcp="${i}:s"><option value="">— ไม่สังกัด —</option>${S.subs.map(s=>`<option value="${s.id}"${x.s===s.id?' selected':''}>${esc(s.n.replace('กลุ่มสาระการเรียนรู้',''))}</option>`).join('')}</select></td><td style="text-align:center"><input type="checkbox" data-ttcp="${i}:act"${x.act?' checked':''} aria-label="เป็นกิจกรรมพัฒนาผู้เรียน"></td><td><button class="btn danger sm" data-ttcpd="${i}">ลบ</button></td></tr>`).join('')}</tbody></table></div>
  <button class="btn sm" data-act="ttcpadd" style="margin-top:8px">+ เพิ่มอักษร</button>
  <div class="place" style="margin-top:12px">โครงสร้างรหัส เช่น <b>ว22192</b> = ว (วิทยาศาสตร์ฯ) · 2 ม.ต้น · 2 ปีที่ 2 (ม.2) · 1 พื้นฐาน / 2 เพิ่มเติม · 92 ลำดับ · ปีเป็น 0 หมายถึงเรียนได้ทุกชั้นในระดับนั้น · <b>ก</b> = กิจกรรมพัฒนาผู้เรียน (แนะแนว ชุมนุม ฯลฯ)</div></div></div>
  <div class="panel"><div class="ph"><h2>ตรวจรหัสวิชา</h2><p>รหัสไม่ตรงชั้นที่สอน รูปแบบไม่ถูกต้อง หรือรหัสเดียวกันใช้กับชื่อวิชาต่างกัน</p></div><div class="pb">${probs.length?probs.slice(0,40).map(([c,w])=>`<div class="tti-r"><span>${esc(c.code)} ${esc(c.name)} · ${esc(short(ttTN(c.tid)))}</span><b style="color:#b91c1c">${esc(w)}</b></div>`).join('')+(probs.length>40?`<p class="hint">และอีก ${probs.length-40} รายการ</p>`:''):'<p class="empty" style="margin:0">✓ รหัสวิชาทุกรายการถูกต้อง</p>'}</div></div></div>`}
/* ---- ส่งออก Excel (.xlsx) แบบแบบสำรวจรายวิชาสอน ---- */
const xEsc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const xCol=n=>{let s='';n++;while(n){const m=(n-1)%26;s=String.fromCharCode(65+m)+s;n=Math.floor((n-1)/26)}return s};
const ttClsTxt=cls=>{const by={};cls.forEach(c=>{const [g,r]=c.split('/');(by[g]=by[g]||[]).push(+r)});return Object.entries(by).map(([g,rs])=>{rs.sort((a,b)=>a-b);const run=rs.every((r,i)=>!i||r===rs[i-1]+1);return rs.length===1?`ม.${g}/${rs[0]}`:run?`ม.${g}/${rs[0]}-ม.${g}/${rs[rs.length-1]}`:`ม.${g}/${rs.join(', ')}`}).join(', ')};
function ttSurveyRows(sid,withAct){const T=S.tt,sub=S.subs.find(s=>s.id===sid);
  const tch=[...new Set([...T.courses.filter(c=>(un(c.tid)?.s||c.s)===sid).map(c=>c.tid),...S.users.filter(u=>u.on&&u.s===sid&&typOf(u)!=='stf').map(u=>u.id)])].map(un).filter(Boolean).sort((a,b)=>(T.tcode[a.id]||'999').localeCompare(T.tcode[b.id]||'999')||a.n.localeCompare(b.n,'th'));
  const acts=T.locks.filter(l=>(withAct||[]).includes(l.id)).map(l=>[l.name+(l.note?' '+l.note:''),l.days.length*l.ps.length]);
  return {sub,list:tch.map(u=>{const cs=T.courses.filter(c=>c.tid===u.id).sort((a,b)=>a.code.localeCompare(b.code));return {u,code:T.tcode[u.id]||'',room:ttRN(T.home[u.id])||'',rows:[...cs.map(c=>({room:c.room?ttRN(c.room):'',code:c.code,name:c.name,cls:ttClsTxt(c.cls),hrs:+c.hrs,tot:(+c.hrs)*c.cls.length})),...acts.map(([n,h])=>({code:'',name:n,cls:'',hrs:h,tot:h}))]}})}}
function ttXlsxSheet(sid,withAct){const T=S.tt,{sub,list}=ttSurveyRows(sid,withAct),[sem,yr]=T.term.split('/');
  const rows=[],merges=[],S_=(v,st,t)=>({v,st,t});let r=0;
  const push=cells=>{rows.push(cells);r++};
  push([S_(`แบบสำรวจรายวิชาสอน ภาคเรียนที่ ${sem} ปีการศึกษา ${yr}`,1)]);merges.push('A1:I1');
  push([S_(`${sub?sub.n:''} ${SCHOOL}`,1)]);merges.push('A2:I2');
  push([]);
  push(['ที่','ชื่อ-สกุล','รหัสครูผู้สอน','ห้องที่ใช้สอน','รหัสวิชาที่สอน','ชื่อวิชา','ระดับชั้นที่สอน','จำนวนชั่วโมงสอน','ชั่วโมงรวม'].map(x=>S_(x,2)));
  list.forEach((t,i)=>{const rs=t.rows.length?t.rows:[{code:'',name:'',cls:'',hrs:'',tot:''}];rs.forEach((x,k)=>push([S_(k?'':i+1,3,'n'),S_(k?'':t.u.n,4),S_(k?'':t.code,3,'n'),S_(k?(x.room||''):(x.room||t.room),3,'n'),S_(x.code,3),S_(x.name,4),S_(x.cls,3),S_(x.hrs,3,'n'),S_(x.tot,3,'n')]));
    push([S_('',3),S_('',3),S_('',3),S_('',3),S_('',3),S_('',3),S_('',3),S_('รวม',5),S_(rs.reduce((a,x)=>a+(+x.tot||0),0),5,'n')])});
  const ss=[],si={};const sidx=v=>{v=String(v);if(!(v in si)){si[v]=ss.length;ss.push(v)}return si[v]};
  const xml=rows.map((cells,ri)=>`<row r="${ri+1}"${ri<2?' ht="22" customHeight="1"':''}>${cells.map((c,ci)=>{const ref=xCol(ci)+(ri+1),o=typeof c==='object'&&c?c:{v:c,st:0};const st=o.st||0,v=o.v;
    if(v===''||v===undefined||v===null)return `<c r="${ref}" s="${st}"/>`;if(o.t==='n'&&String(v).trim()!==''&&!isNaN(+v))return `<c r="${ref}" s="${st}"><v>${+v}</v></c>`;return `<c r="${ref}" s="${st}" t="s"><v>${sidx(v)}</v></c>`}).join('')}</row>`).join('');
  const cols=[5,30,12,12,14,38,18,15,11].map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('');
  return {name:(sub?sub.n.replace('กลุ่มสาระการเรียนรู้',''):'รายวิชา').slice(0,31).replace(/[\\/*?:\[\]]/g,' '),xml:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheetViews><sheetView workbookViewId="0"><pane ySplit="4" topLeftCell="A5" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${cols}</cols><sheetData>${xml}</sheetData><mergeCells count="${merges.length}">${merges.map(m=>`<mergeCell ref="${m}"/>`).join('')}</mergeCells><pageSetup paperSize="9" orientation="portrait"/></worksheet>`,ss}}
async function ttXlsxExport(sids,withAct){if(!window.JSZip){toast('ส่งออกไม่ได้ ลองโหลดหน้าใหม่');return}
  const sheets=sids.map(s=>ttXlsxSheet(s,withAct));const ss=[],map=new Map();sheets.forEach(sh=>{sh.ss.forEach(v=>{if(!map.has(v)){map.set(v,ss.length);ss.push(v)}})});
  sheets.forEach(sh=>{sh.xml=sh.xml.replace(/t="s"><v>(\d+)<\/v>/g,(m,i)=>`t="s"><v>${map.get(sh.ss[+i])}</v>`)});
  const z=new JSZip(),F='TH Sarabun New';
  z.file('[Content_Types].xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>${sheets.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/><Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/></Types>`);
  z.file('_rels/.rels',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`);
  z.file('xl/workbook.xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map((s,i)=>`<sheet name="${xEsc(s.name)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`);
  z.file('xl/_rels/workbook.xml.rels',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((_,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/><Relationship Id="rId${sheets.length+2}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml"/></Relationships>`);
  z.file('xl/styles.xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="16"/><name val="${F}"/></font><font><b/><sz val="16"/><name val="${F}"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFD9EAD3"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border><border><left style="thin"/><right style="thin"/><top style="thin"/><bottom style="thin"/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="6"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf><xf numFmtId="0" fontId="1" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf><xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf></cellXfs></styleSheet>`);
  z.file('xl/sharedStrings.xml',`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="${ss.length}" uniqueCount="${ss.length}">${ss.map(v=>`<si><t xml:space="preserve">${xEsc(v)}</t></si>`).join('')}</sst>`);
  sheets.forEach((s,i)=>z.file(`xl/worksheets/sheet${i+1}.xml`,s.xml));
  const blob=await z.generateAsync({type:'blob',mimeType:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
  const [sem,yr]=S.tt.term.split('/'),fn=`แบบสำรวจรายวิชาสอน ${sids.length===1?(S.subs.find(s=>s.id===sids[0])?.n.replace('กลุ่มสาระการเรียนรู้','')||''):'ทุกกลุ่มสาระ'} ${sem}-${yr}.xlsx`;
  if(DLS){DLS.save({filename:fn,data:blob}).then(()=>toast('ดาวน์โหลดแล้ว'),e=>toast(e&&e.code==='declined'?'ยกเลิกการดาวน์โหลด':'ดาวน์โหลดไม่ได้ ลองใหม่อีกครั้ง'));return}
  const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=fn;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);toast('ดาวน์โหลดแล้ว')}
function ttExportSheet(){const u=ME(),mgr=ttMgr(u),subs=mgr?S.subs:S.subs.filter(s=>ttSubHead(u).includes(s.id)),L=S.tt.locks.filter(l=>l.who==='all');V.ttex=V.ttex||{s:V.ttsub||subs[0]?.id||'',acts:L.map(l=>l.id)};V.ttex.acts=V.ttex.acts.filter(id=>L.some(l=>l.id===id));
  openSheet(`<div class="ph"><h2 id="sht">ส่งออก Excel แบบสำรวจรายวิชาสอน</h2><p>รูปแบบเดียวกับแบบสำรวจของกลุ่มสาระฯ แก้ไขแล้วนำเข้ากลับได้</p></div><div class="pb" style="display:grid;gap:12px" id="ttexb">${ttExportBody(subs,mgr,L)}</div>`)}
function ttExportBody(subs,mgr,L){const X=V.ttex,all=L.length&&L.every(l=>X.acts.includes(l.id));
  return `<label><span>กลุ่มสาระการเรียนรู้</span><select id="ttex-s">${mgr?`<option value="*"${X.s==='*'?' selected':''}>ทุกกลุ่มสาระฯ (แยกชีตละกลุ่ม)</option>`:''}${subs.map(s=>`<option value="${s.id}"${X.s===s.id?' selected':''}>${esc(s.n)}</option>`).join('')}</select></label>
  <div><span class="lbl">รวมชั่วโมงกิจกรรมในยอดของครูทุกคน</span>${L.length?`<label class="chk" style="margin-bottom:6px"><input type="checkbox" id="ttex-all"${all?' checked':''}> <b>ทั้งหมด</b></label><div style="display:grid;gap:6px;padding-left:8px">${L.map(l=>`<label class="chk"><input type="checkbox" data-ttexa="${l.id}"${X.acts.includes(l.id)?' checked':''}> ${esc(l.name)}${l.note?' '+esc(l.note):''} <small class="hint">(${l.days.length*l.ps.length} ชม./สัปดาห์)</small></label>`).join('')}</div>`:'<p class="hint" style="margin:0">ยังไม่มีกิจกรรมที่ล็อกทั้งโรงเรียน</p>'}</div>
  <div style="display:flex;gap:8px;justify-content:flex-end"><button class="btn ghost" data-act="close">ยกเลิก</button><button class="btn gold" data-act="ttexgo">ดาวน์โหลด .xlsx</button></div>`}
/* ---- นำเข้า Excel ---- */
async function ttXlsxRead(file){const z=await JSZip.loadAsync(file),P=new DOMParser();
  const ssx=z.file('xl/sharedStrings.xml')?await z.file('xl/sharedStrings.xml').async('string'):'';const ss=ssx?[...P.parseFromString(ssx,'application/xml').getElementsByTagName('si')].map(si=>[...si.getElementsByTagName('t')].map(t=>t.textContent).join('')):[];
  const wb=P.parseFromString(await z.file('xl/workbook.xml').async('string'),'application/xml'),rel=P.parseFromString(await z.file('xl/_rels/workbook.xml.rels').async('string'),'application/xml');
  const rels={};[...rel.getElementsByTagName('Relationship')].forEach(r=>rels[r.getAttribute('Id')]=r.getAttribute('Target'));
  const out=[];for(const sh of wb.getElementsByTagName('sheet')){const rid=sh.getAttribute('r:id')||sh.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id');let t=rels[rid]||'';t=t.replace(/^\//,'');if(!t.startsWith('xl/'))t='xl/'+t;const f=z.file(t);if(!f)continue;
    const doc=P.parseFromString(await f.async('string'),'application/xml'),rows=[];
    for(const row of doc.getElementsByTagName('row')){const ri=+row.getAttribute('r')-1,arr=[];for(const c of row.getElementsByTagName('c')){const ref=c.getAttribute('r'),col=ref.replace(/\d+/g,'').split('').reduce((a,ch)=>a*26+ch.charCodeAt(0)-64,0)-1,tp=c.getAttribute('t'),v=c.getElementsByTagName('v')[0]?.textContent??'';
      arr[col]=tp==='s'?(ss[+v]??''):tp==='inlineStr'?[...c.getElementsByTagName('t')].map(x=>x.textContent).join(''):v}rows[ri]=arr}
    out.push({name:sh.getAttribute('name'),rows})}return out}
const ttNameKey=n=>String(n||'').replace(/\(.*?\)/g,'').replace(/^(ว่าที่\s*ร\.?\s*ต\.?\s*(หญิง)?|นางสาว|นาง|นาย|น\.ส\.|ดร\.|Mr\.|Mrs\.|Ms\.)/,'').replace(/\s+/g,'').trim();
function ttParseCls(s){s=thDig(s).replace(/\s+/g,'');const out=[];let g=null;
  s.split(/[,，]/).forEach(part=>{part=part.replace(/^[.,]+/,'');const m=part.match(/^(?:ม\.?)?(\d)\/(\d+)(?:-(?:ม\.?)?(?:(\d)\/)?(\d+))?$/)||part.match(/^(\d+)(?:-(\d+))?$/);if(!m)return;
    if(m.length===5){g=+m[1];const a=+m[2],b=m[4]?+m[4]:a,g2=m[3]?+m[3]:g;if(g2!==g){out.push(g+'/'+a);return}for(let i=a;i<=b;i++)out.push(g+'/'+i)}else if(g){const a=+m[1],b=m[2]?+m[2]:a;for(let i=a;i<=b;i++)out.push(g+'/'+i)}});
  return [...new Set(out)]}
function ttImportParse(sheets){const T=S.tt,res=[];
  sheets.forEach(sh=>{const R=sh.rows;let hi=-1,col={};
    for(let i=0;i<Math.min(R.length,15);i++){const r=(R[i]||[]).map(x=>String(x||''));const f=k=>r.findIndex(x=>k.test(x.replace(/\s+/g,'')));const ci={name:f(/ชื่อ-?สกุล|ชื่อ$/),code:f(/รหัสวิชา/),title:f(/ชื่อวิชา|รายวิชา/),cls:f(/ชั้น/),hrs:f(/จำนวนชั่วโมง|ชั่วโมงสอน/),tot:f(/ชั่วโมงรวม|^รวม$/),tcode:f(/รหัสครู/),room:f(/ห้อง/)};if(ci.code>-1&&ci.title>-1&&ci.cls>-1){hi=i;col=ci;break}}
    if(hi<0){if(R.filter(r=>r&&r.some(Boolean)).length>3)res.push({sheet:sh.name,err:'ไม่พบหัวตาราง (ต้องมีคอลัมน์ รหัสวิชา ชื่อวิชา และชั้น)',items:[]});return}
    const head=R.slice(0,hi).map(r=>(r||[]).filter(Boolean).join(' ')).join(' ').replace(/\s+/g,'');const subHit=S.subs.find(s=>head.includes(s.n.replace('กลุ่มสาระการเรียนรู้','').replace(/\s+/g,'')));
    let cur=null,curCode='',curRoom='';const items=[];
    for(let i=hi+1;i<R.length;i++){const r=R[i]||[],g=k=>col[k]>-1?String(r[col[k]]??'').trim():'';const nm=g('name');
      if(nm&&!/^รวม$/.test(nm)&&!/^\d+$/.test(thDig(nm))){cur=nm;curCode=thDig(g('tcode'));curRoom=thDig(g('room'))}
      const code=ttNormCode(g('code')),title=g('title');if(!code||!title||!cur)continue;if(!/^[ก-ฮA-Za-z]{1,3}\d{5}$/.test(code))continue;
      const cls=ttParseCls(g('cls'));let per=+thDig(g('hrs'))||0,tot=col.tot>-1?+thDig(g('tot'))||0:0;
      if(col.tot<0&&per&&cls.length>1&&per%cls.length===0)per=per/cls.length;
      const rm=thDig(g('room'))||'';const k=ttNameKey(cur),u=S.users.find(x=>ttNameKey(x.n)===k);
      items.push({tname:cur,tid:u?.id||'',tcode:curCode,home:curRoom,code,name:title,cls,clsRaw:g('cls'),hrs:per,room:rm&&rm!==curRoom?rm:'',warn:[!u?'ไม่พบครูชื่อนี้ในระบบ':'',!cls.length?'อ่านชั้นเรียนไม่ได้':'',!per?'ไม่มีจำนวนชั่วโมง':'',cls.some(c=>!T.classes.includes(c))?'มีชั้นที่ไม่มีในระบบ':'',ttCodeDup({code,name:title},[...T.courses,...items.map(x=>({code:x.code,name:x.name}))])].filter(Boolean)})}
    res.push({sheet:sh.name,sub:subHit?.id||'',items})});return res}
function ttImportSheet(){V.tti=null;openSheet(`<div class="ph"><h2 id="sht">นำเข้ารายวิชาจาก Excel</h2><p>ใช้ไฟล์แบบสำรวจรายวิชาสอนของกลุ่มสาระฯ (.xlsx) แบบเดียวกับที่ส่งออกจากระบบ</p></div><div class="pb" id="ttib">${ttImportBody()}</div>`)}
function ttImportBody(){const I=V.tti,T=S.tt;const shs=I?I.res.filter(r=>r.items.length):[];if(I&&!shs.some(r=>r.sheet===I.sh))I.sh=shs[0]?.sheet;if(!I)return `<label class="ttdrop"><input type="file" id="tti-file" accept=".xlsx"><b>เลือกไฟล์ .xlsx</b><span>คอลัมน์ที่ใช้: ชื่อ-สกุล · รหัสครูผู้สอน · ห้องที่ใช้สอน · รหัสวิชา · ชื่อวิชา · ระดับชั้นที่สอน · จำนวนชั่วโมงสอน</span></label><p class="hint">ยังไม่ได้บันทึกจนกว่าจะกดยืนยันหลังตรวจรายการ</p>`;
  const all=I.res.filter(r=>r.sheet===I.sh).flatMap(r=>r.items),ok=all.filter(x=>!x.warn.length),bad=all.filter(x=>x.warn.length);
  return `${I.res.map(r=>r.err?`<div class="fb fix">ชีต “${esc(r.sheet)}”: ${esc(r.err)}</div>`:'').join('')}
  <div class="ttsum" style="margin:0 0 10px"><div class="kpi"><b>${all.length}</b><span>รายการที่อ่านได้</span></div><div class="kpi k-ok"><b>${ok.length}</b><span>พร้อมนำเข้า</span></div><div class="kpi ${bad.length?'k-warn':'k-ok'}"><b>${bad.length}</b><span>ต้องตรวจ (ข้าม)</span></div></div>
  ${shs.length>1?`<label><span>ชีตที่นำเข้า (ไฟล์มี ${shs.length} ชีต)</span><select id="tti-sh">${shs.map(r=>`<option${r.sheet===I.sh?' selected':''}>${esc(r.sheet)}</option>`).join('')}</select></label>`:''}
  <label><span>กลุ่มสาระฯ ของรายการที่นำเข้า</span><select id="tti-s">${S.subs.map(s=>`<option value="${s.id}"${I.s===s.id?' selected':''}>${esc(s.n)}</option>`).join('')}</select></label>
  <div><span class="lbl">วิธีนำเข้า</span><div class="pick"><button data-ttim="replace" aria-pressed="${I.mode==='replace'}">แทนที่รายวิชาเดิมของครูในไฟล์</button><button data-ttim="add" aria-pressed="${I.mode==='add'}">เพิ่มต่อจากของเดิม</button></div><p class="hint" style="margin:6px 0 0">${I.mode==='replace'?'รายวิชาเดิมของครูที่อยู่ในไฟล์จะถูกลบ (รวมคาบที่จัดไว้ของวิชานั้น) แล้วใช้ตามไฟล์':'รายวิชาที่รหัสและชั้นซ้ำกับของเดิมจะข้าม'}</p></div>
  <label class="chk"><input type="checkbox" id="tti-tc"${I.tc?' checked':''}> อัปเดตรหัสครูและห้องประจำตามไฟล์ด้วย</label>
  <div class="scroll" style="max-height:300px;overflow:auto"><table class="lstt"><thead><tr><th>ครู</th><th>รหัสวิชา</th><th>ชื่อวิชา</th><th>ชั้น</th><th>คาบ/ห้อง</th><th>หมายเหตุ</th></tr></thead><tbody>${all.map(x=>`<tr${x.warn.length?' style="background:#fff5f5"':''}><td>${esc(x.tname)}</td><td>${esc(x.code)}</td><td>${esc(x.name)}</td><td>${esc(x.cls.length?ttClsTxt(x.cls):x.clsRaw)}</td><td>${x.hrs||'—'}</td><td>${x.warn.length?`<span style="color:#b91c1c">${esc(x.warn.join(' · '))}</span>`:(()=>{const w=ttCodeWarn({code:x.code,cls:x.cls});return w?`<span style="color:var(--gold2)">${esc(w)}</span>`:'✓'})()}</td></tr>`).join('')}</tbody></table></div>
  <div style="display:flex;gap:8px;justify-content:space-between;flex-wrap:wrap"><button class="btn ghost" data-act="ttireset">เลือกไฟล์ใหม่</button><div style="display:flex;gap:8px"><button class="btn ghost" data-act="close">ยกเลิก</button><button class="btn gold" data-act="ttigo"${ok.length?'':' disabled'}>นำเข้า ${ok.length} รายการ</button></div></div>`}
function ttImportApply(){const I=V.tti,T=S.tt,ok=I.res.filter(r=>r.sheet===I.sh).flatMap(r=>r.items).filter(x=>!x.warn.length);let add=0,skip=0,del=0;
  const roomId=(n,s)=>{if(!n)return '';let r=T.rooms.find(x=>x.n===n);if(!r){r={id:'r'+(++T.seq),n,s,t:/คอม/.test(n)?'com':'cls'};T.rooms.push(r)}return r.id};
  if(I.mode==='replace'){const tids=new Set(ok.map(x=>x.tid));const gone=T.courses.filter(c=>tids.has(c.tid));del=gone.length;const gid=new Set(gone.map(c=>c.id));T.courses=T.courses.filter(c=>!gid.has(c.id));T.slots=T.slots.filter(s=>!gid.has(s.cid))}
  ok.forEach(x=>{if(I.tc){if(x.tcode)T.tcode[x.tid]=x.tcode;if(x.home)T.home[x.tid]=roomId(x.home,I.s)}
    if(T.courses.some(c=>c.tid===x.tid&&c.code===x.code&&c.cls.some(k=>x.cls.includes(k)))){skip++;return}
    T.courses.push({id:'c'+(++T.seq),code:x.code,name:x.name,tid:x.tid,cls:x.cls.filter(c=>T.classes.includes(c)),hrs:x.hrs,room:x.room?roomId(x.room,I.s):'',alt:null,fix:false,blk:'auto',s:I.s,need:TTCOMRE.test(x.name)?'com':''});add++});
  save();close();toast(`นำเข้าแล้ว ${add} รายการ${skip?` · ข้าม ${skip} รายการที่ซ้ำ`:''}${del?` · ลบรายวิชาเดิม ${del} รายการ`:''}`);render()}
function ttxClick(ev){const t=ev.target,a=t.closest('[data-act]')?.dataset.act,g=s=>t.closest('['+s+']');let e;const T=S.tt;
  if(a==='ttexport'){ttExportSheet();return true}
  if(a==='ttexgo'){V.ttex.s=$('ttex-s').value;const sids=V.ttex.s==='*'?S.subs.map(s=>s.id):[V.ttex.s];close();toast('กำลังสร้างไฟล์…');ttXlsxExport(sids,V.ttex.acts);return true}
  if(a==='ttimport'){ttImportSheet();return true}
  if(a==='ttireset'){V.tti=null;$('ttib').innerHTML=ttImportBody();return true}
  if(e=g('data-ttim')){V.tti.mode=e.dataset.ttim;$('ttib').innerHTML=ttImportBody();return true}
  if(a==='ttigo'){const I=V.tti;I.s=$('tti-s').value;I.tc=$('tti-tc').checked;const n=I.res.filter(r=>r.sheet===I.sh).flatMap(r=>r.items).filter(x=>!x.warn.length).length;if(I.mode==='replace'){ask('แทนที่รายวิชาเดิม?',`รายวิชาเดิมของครูในไฟล์จะถูกลบ แล้วนำเข้า ${n} รายการตามไฟล์ · คาบที่จัดไว้ของวิชาที่ถูกลบจะหายจากตารางฉบับร่าง`,'ยืนยันนำเข้า',ttImportApply)}else ttImportApply();return true}
  if(a==='ttcpadd'){T.codes=ttCodes();T.codes.push({p:'',n:'',s:'',act:false});save();render();return true}
  if(e=g('data-ttcpd')){T.codes=ttCodes();const i=+e.dataset.ttcpd,x=T.codes[i];ask('ลบอักษร “'+esc(x.p)+'”?',esc(x.n),'ลบ',()=>{T.codes.splice(i,1);save();close();render()});return true}
  return false}
function ttxChange(t){const T=S.tt;
  if(t.id==='ttex-all'||t.dataset.ttexa){const L=T.locks.filter(l=>l.who==='all');if(t.id==='ttex-all')V.ttex.acts=t.checked?L.map(l=>l.id):[];else{const id=t.dataset.ttexa;V.ttex.acts=t.checked?[...new Set([...V.ttex.acts,id])]:V.ttex.acts.filter(x=>x!==id)}const u=ME(),mgr=ttMgr(u);V.ttex.s=$('ttex-s').value;$('ttexb').innerHTML=ttExportBody(mgr?S.subs:S.subs.filter(s=>ttSubHead(u).includes(s.id)),mgr,L);return true}
  if(t.id==='tti-file'){const f=t.files[0];if(!f)return true;ttXlsxRead(f).then(sh=>{const res=ttImportParse(sh);const f0=res.find(r=>r.items.length);V.tti={res,mode:'add',sh:f0?.sheet,s:f0?.sub||V.ttsub||S.subs[0].id,tc:true};$('ttib').innerHTML=ttImportBody()}).catch(()=>{V.tti=null;toast('อ่านไฟล์ไม่ได้ ต้องเป็นไฟล์ .xlsx')});return true}
  if(t.id==='tti-sh'&&V.tti){V.tti.sh=t.value;const r=V.tti.res.find(x=>x.sheet===t.value);if(r&&r.sub)V.tti.s=r.sub;$('ttib').innerHTML=ttImportBody();return true}
  if(t.id==='tti-s'&&V.tti){V.tti.s=t.value;return true}
  if(t.id==='tti-tc'&&V.tti){V.tti.tc=t.checked;return true}
  if(t.dataset.ttcp){const [i,k]=t.dataset.ttcp.split(':');T.codes=ttCodes();T.codes[+i][k]=k==='act'?t.checked:t.value.trim();save();toast('บันทึกแล้ว');return true}
  return false}

/* ================= วาดและเหตุการณ์ ================= */
function render(){
  if(V.page!=='login'&&!ME())V.page='login';
  top();side();document.documentElement.style.setProperty('--th',$('top').offsetHeight+'px');
  $('app').innerHTML={login:pLogin,home:pHome,sar:pSar,tur:pTur,leave:pLeave,room:pRoom,prof:pProf,ppl:pPpl,mp:pMp,tt:pTt,cal:pCal,adm:pAdm}[V.page]();
  document.querySelectorAll('table.stack').forEach(tb=>{const h=[...tb.querySelectorAll('thead th')].map(x=>x.textContent);tb.querySelectorAll('tbody tr').forEach(r=>[...r.cells].forEach((c,i)=>c.dataset.l=h[i]||''))});
  rpCount();
  document.querySelectorAll('#paper .stp').forEach(el=>{const W=el.parentElement.clientWidth;if(W&&el.offsetLeft+el.offsetWidth>W-2)el.style.left=Math.max(0,(W-2-el.offsetWidth)/W*100)+'%'});
}
const D=()=>S.docs.find(x=>x.id===V.sel);
const resetPick=()=>{V.pick={u:new Set(),gr:new Set(),to:new Set()};V.place=null;V.upq='';V.xpq=''};
function prefill(d){
  resetPick();if(!d)return;const u=ME();
  if(V.stab==='dir')d.sugg.forEach(x=>V.pick.u.add(x));
  if(V.stab==='vice'){const k=unitFor(d,'vice'),f=d.flow[k];if(f){(f.pgr||[]).forEach(x=>V.pick.gr.add(x));(f.pto||[]).forEach(x=>V.pick.to.add(x))}}
}
function needSig(){if(!ME().sig){toast('กรุณาตั้งลายเซ็นก่อนลงนาม');sigSheet();return true}return false}
function stampNow(d,dept){const s=ghostStamp(d);if(dept)s.dept=dept;d.stamps.push(s);return s}
const done_=(msg)=>{save();toast(msg);V.sel=null;resetPick();render()};
document.addEventListener('click',ev=>{
  if(dragged){ev.preventDefault();return}
  if(ev.target.id==='ov'){close();return}
  {const lp=ev.target.closest('[data-lpers]');if(lp){V.lpers=lp.dataset.lpers||null;render();scrollTo(0,0);return}
   const tm=ev.target.closest('[data-ltm]');if(tm){const to=tm.dataset.ltm;if(to===S.lvcfg.termMode)return;ask(to==='manual'?'เปลี่ยนเป็นกำหนดภาคเรียนเอง?':'เปลี่ยนเป็นภาคเรียนอัตโนมัติ?','สถิติการลาจะจัดกลุ่มตามภาคเรียนแบบใหม่ทันที ใบลาไม่เปลี่ยน','ยืนยัน',()=>{S.lvcfg.termMode=to;if(to==='manual'&&!S.lvcfg.terms.length){const y=new Date().getFullYear();S.lvcfg.terms=[{id:'tm1',name:'1/'+(y+543),from:y+'-05-16',to:y+'-10-10'},{id:'tm2',name:'2/'+(y+543),from:y+'-11-01',to:(y+1)+'-03-31'}]}save();close();render()});return}
   const ld=ev.target.closest('[data-ltd]');if(ld){const t=S.lvcfg.terms.find(x=>x.id===ld.dataset.ltd);ask('ลบภาคเรียน '+esc(t.name)+'?','ใบลาในช่วงนี้จะนับเป็น “นอกภาคเรียน” ใบลาไม่ถูกลบ','ลบ',()=>{S.lvcfg.terms=S.lvcfg.terms.filter(x=>x!==t);save();close();render()});return}}
  {const th=ev.target.closest('[data-thset]');if(th){THEME=th.dataset.thset;try{localStorage.setItem('nbm-theme',THEME)}catch(e){}document.documentElement.dataset.theme=THEME;close();render();return}}
  {const fo=ev.target.closest('[data-fopen]');if(fo){openFile(fo.dataset.fopen,fo.dataset.fname);return}
   const ne=ev.target.closest('[data-nedit]');if(ne){numSheet(S.nums.find(x=>x.id===ne.dataset.nedit));return}
   const ns=ev.target.closest('[data-nesave]');if(ns){const n=S.nums.find(x=>x.id===ns.dataset.nesave),su=$('ne-su').value.trim(),to=$('ne-to').value.trim(),dv=$('ne-dt').value;if(!su||!to){toast('กรุณากรอกเรื่องและผู้รับ');return}
     ask('บันทึกการแก้ไขเลข '+esc(numS(n))+'?','เรื่อง: '+esc(su)+'<br>ผู้รับ: '+esc(to)+'<br>ลงวันที่: '+esc(dv?thd(dv):n.date),'ยืนยันบันทึก',()=>{const ch=[];if(su!==n.su)ch.push('เรื่อง');if(to!==n.to)ch.push('ผู้รับ');if(dv&&dv!==n.dv)ch.push('วันที่');Object.assign(n,{su,to});if(dv){n.dv=dv;n.date=thd(dv)}alog('แก้ไขเลข '+numS(n)+(ch.length?' ('+ch.join(', ')+')':''));save();close();toast('บันทึกการแก้ไขแล้ว');render()});return}
   const ta=ev.target.closest('[data-toadd]');if(ta){const k=ta.dataset.toadd,i=$('toadd-'+k),v=i.value.trim();if(!v){i.focus();return}S.ncfg.to[k]=[...toList(k),v];alog('เพิ่มตัวเลือกผู้รับ '+v);save();toast('เพิ่มแล้ว');render();return}
   const td=ev.target.closest('[data-todel]');if(td){const [k,i]=td.dataset.todel.split(':'),v=toList(k)[+i];ask('ลบตัวเลือก “'+esc(v)+'”?','ครูจะไม่เห็นตัวเลือกนี้ตอนขอเลข เลขที่ขอไปแล้วไม่เปลี่ยน','ลบ',()=>{S.ncfg.to[k]=toList(k).filter((_,j)=>j!==+i);save();close();toast('ลบแล้ว');render()});return}}
  if(calClick(ev))return;
  if(V.page==='tt'&&ttClick(ev))return;
  if(V.page==='mp'||(V.page==='sar'&&V.stab==='imemo')||ev.target.closest('#sheet')){if(mpClick(ev,ev.target,ev.target.closest('[data-act]')?.dataset.act))return}
  {const xp=ev.target.closest('[data-xp]');if(xp){const id=xp.dataset.xp;V.pick.to.has(id)?V.pick.to.delete(id):V.pick.to.add(id);if(!xp.hasAttribute('aria-pressed'))V.xpq='';render();return}}
  {const pp=ev.target.closest('[data-pp]');if(pp){pplSheet(un(pp.dataset.pp));return}
   const pf2=ev.target.closest('[data-pf2]');if(pf2){V.pf2=pf2.dataset.pf2;render();return}
   const pe=ev.target.closest('[data-pped]');if(pe){close();userSheet(un(pe.dataset.pped));return}}
  if(ev.target.classList.contains('scrim')){$('shell').classList.remove('open');return}
  const pa=ev.target.closest('#paper');
  if(pa&&$('ghost')&&!ev.target.closest('.stp')){const b=pa.getBoundingClientRect(),g=$('ghost');let x=(ev.clientX-b.left)/b.width*100-g.offsetWidth/b.width*50,y=(ev.clientY-b.top)/b.height*100-3;x=Math.max(0,Math.min(100-g.offsetWidth/b.width*100,x));y=Math.max(0,Math.min(100-g.offsetHeight/b.height*100,y));V.place={x:Math.round(x),y:Math.round(y),w:V.place?.w};updGhost();return}
  const dsx=ev.target.closest('[data-dsx]');
  const dm=ev.target.closest('[data-dmain]');if(dm){const [d,id]=dm.dataset.dmain.split(':');S.main[d]=id;alog('ตั้ง '+un(id).n+' เป็นสารบรรณหลัก'+(d==='cen'?'กลาง':dn(d)));save();toast('ตั้งเป็นคนหลักแล้ว');render();return}
  if(dsx){const [d,id]=dsx.dataset.dsx.split(':'),u=un(id),lab=d==='cen'?'สารบรรณกลาง':'สารบรรณ'+dn(d);ask('นำออกจาก'+lab+'?',`นำ ${esc(u.n)} ออกจากการเป็น${lab}`,'นำออก',()=>{if(d==='cen')u.r=u.r.filter(r=>r!=='cen');else{u.sd=u.sd.filter(x=>x!==d);if(!u.sd.length)u.r=u.r.filter(r=>r!=='dsec')}if(S.main[d]===id)S.main[d]=(d==='cen'?cenOf():secOf(d))[0]?.id||'';alog('นำ '+u.n+' ออกจาก'+lab);toast('นำออกแล้ว');render()});return}
  const t=ev.target.closest('button,[data-doc],[data-u],[data-role],[data-lv]');if(!t)return;
  const ds=t.dataset,u=ME();
  if(t.id==='reset'){ask('ล้างข้อมูลทั้งหมด?','หนังสือ ลายเซ็น และการตั้งค่าที่ทดลองไว้จะหายทั้งหมด แล้วกลับเป็นข้อมูลเริ่มต้นจากคำสั่งโรงเรียน','ล้างข้อมูล',()=>{const me=S.me;S=seed();syncHeads();S.me=me&&un(me)?me:null;save();V.sel=null;toast('คืนค่าเริ่มต้นแล้ว');render()});return}
  if(ds.side){const [pg,tb]=ds.side.split(':');V.page=pg;V.sel=null;V.flt=null;resetPick();if(pg==='sar'){V.stab=tb;V.sq='';V.pg=1}if(pg==='tur'){V.ttab=tb;V.nq='';V.npg=1;V.lastNum=null}if(pg==='adm')V.atab=tb;if(pg==='leave'){V.ltab=tb;V.lsel=null}if(pg==='room')V.rtab=tb;if(pg==='mp'){V.mtab=tb;V.msel=null;V.mf=null}if(pg==='tt'){V.tttab=tb;V.ttsel=null}$('shell').classList.remove('open');render();scrollTo(0,0);return}
  if(ds.go&&t.closest('#side')&&ds.go===V.page&&t.hasAttribute('aria-expanded')){V.subc=!V.subc;side();return}
  if(ds.go){V.subc=false;$('shell').classList.remove('open');if(ds.go==='prof'){V.pf=null;V.ph=null}V.page=ds.go;V.sel=null;V.flt=null;resetPick();render();scrollTo(0,0);return}
  if(ds.login){S.me=ds.login;save();V.page='home';V.sel=null;V.stab=null;V.atab=null;V.ltab=null;V.lsel=null;V.ttab=null;V.rtab=null;V.lpers=null;V.lterm=null;V.mtab=null;V.msel=null;V.mf=null;V.mr=null;V.flt=null;resetPick();toast('เข้าสู่ระบบเป็น '+un(ds.login).n);render();scrollTo(0,0);return}
  if(ds.st){V.page='sar';V.stab=ds.st;V.sel=null;render();return}
  if(ds.stab){V.stab=ds.stab;V.sel=null;V.flt=null;V.sq='';V.pg=1;resetPick();render();return}
  if(ds.edudel!==undefined){const i=+ds.edudel,e=V.pf.edu[i];ask('ลบวุฒินี้?',esc([e.lv,e.deg,e.major].filter(Boolean).join(' ')),'ลบ',()=>{V.pf.edu.splice(i,1);render()});return}
  if(ds.rtab){V.rtab=ds.rtab;render();return}
  if(ds.rf!==undefined){V.rf=ds.rf&&V.rf!==ds.rf?ds.rf:null;render();return}
  if(ds.cmv!==undefined){const v=+ds.cmv;if(!v){V.cm=TODAY.slice(0,7);V.bday=TODAY}else{const [y,m]=(V.cm||TODAY.slice(0,7)).split('-').map(Number),d=new Date(y,m-1+v,1);V.cm=ymd(d).slice(0,7)}render();return}
  if(ds.bday){V.bday=ds.bday;render();if(innerWidth<900)document.querySelectorAll('.rc .panel')[1]?.scrollIntoView({behavior:'smooth'});return}
  if(ds.bk){bkSheet(S.books.find(b=>b.id===ds.bk));return}
  if(ds.broom){V.bf.room=ds.broom;render();return}
  if(ds.bok){const b=S.books.find(x=>x.id===ds.bok),cf=bConflict(b);if(cf&&cf.status==='ok'){toast('ชนกับการจองที่อนุมัติแล้ว “'+cf.title+'”');return}b.status='ok';b.apBy=u.id;b.seen=0;b.why='';(b.hist=b.hist||[]).push([now(),u.n+' อนุมัติ']);alog('อนุมัติการจอง'+roomOf(b.room).n+' “'+b.title+'”');close();toast('อนุมัติแล้ว แจ้งผู้จองแล้ว');render();return}
  if(ds.bno){const b=S.books.find(x=>x.id===ds.bno),why=($('bwhy')?.value||'').trim();ask('ไม่อนุมัติการจองนี้?',`“${esc(b.title)}” ${esc(roomOf(b.room).n)} ${esc(dRange(b))}${why?'<br>เหตุผล: '+esc(why):''}`,'ไม่อนุมัติ',()=>{const was=b.status;b.status='no';b.why=why;b.apBy=u.id;b.seen=0;(b.hist=b.hist||[]).push([now(),u.n+(was==='ok'?' เปลี่ยนเป็นไม่อนุมัติ':' ไม่อนุมัติ')+(why?' · '+why:'')]);alog('ไม่อนุมัติการจอง “'+b.title+'”');toast('บันทึกแล้ว แจ้งผู้จองแล้ว');render()});return}
  if(ds.bundo){const b=S.books.find(x=>x.id===ds.bundo),w=b.status==='ok'?'การอนุมัติ':'ผลไม่อนุมัติ';ask('ยกเลิก'+w+'?',`“${esc(b.title)}” จะกลับเป็นรออนุมัติ และยังกันเวลาห้องไว้ จนกว่าจะพิจารณาใหม่`,'ยกเลิก'+w,()=>{b.status='pending';b.apBy='';b.why='';(b.hist=b.hist||[]).push([now(),u.n+' ยกเลิก'+w+' (กลับเป็นรออนุมัติ)']);alog('ยกเลิก'+w+' “'+b.title+'”');toast('กลับเป็นรออนุมัติแล้ว');render()});return}
  if(ds.bedit){const b=S.books.find(x=>x.id===ds.bedit);V.bf={room:b.room,title:b.title,unit:b.unit,from:b.from,to:b.to,st:b.st,et:b.et,ppl:b.ppl,note:b.note,editId:b.id};close();V.rtab='new';render();return}
  if(ds.bcancel){const b=S.books.find(x=>x.id===ds.bcancel);ask('ยกเลิกการจองนี้?',`“${esc(b.title)}” ${esc(roomOf(b.room).n)} ${esc(dRange(b))} ${b.st}–${b.et} น. ห้องจะว่างให้คนอื่นจองได้`,'ยกเลิกการจอง',()=>{b.status='cancel';(b.hist=b.hist||[]).push([now(),u.n+' ยกเลิกการจอง']);if(b.by!==u.id)b.seen=0;alog('ยกเลิกการจอง “'+b.title+'”');toast('ยกเลิกการจองแล้ว');render()});return}
  if(ds.ltab){V.ltab=ds.ltab;V.lsel=null;V.lq2='';V.lpg=1;render();return}
  if(ds.lt){V.lf.type=ds.lt;if(!V.lf.de)V.lf.days=countDays(V.lf.from,V.lf.to,ds.lt);render();return}
  if(ds.lv){V.lsel=ds.lv;V.lop=null;const l=S.leaves.find(x=>x.id===ds.lv);if(l.by===S.me&&(l.st==='allow'||l.st==='deny')&&!l.seen){l.seen=1;save()}render();if(innerWidth<900)$('detp')?.scrollIntoView({behavior:'smooth'});return}
  if(ds.lop){V.lop=ds.lop;document.querySelectorAll('[data-lop]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lop===V.lop));return}
  if(ds.lpg){V.lpg=+ds.lpg;render();return}
  if(ds.ttab){V.ttab=ds.ttab;V.nq='';V.npg=1;if(ds.ttab!=='req')V.lastNum=null;render();return}
  if(ds.nt){V.nt=ds.nt;V.nto='';V.lastNum=null;render();return}
  if(ds.nflt!==undefined){V.nflt=ds.nflt||null;V.npg=1;render();return}
  if(ds.npg){V.npg=+ds.npg;render();return}
  if(ds.nvoid){const n=S.nums.find(x=>x.id===ds.nvoid);ask('ยกเลิกเลข '+esc(numS(n))+'?','เลขนี้จะถูกบันทึกว่ายกเลิกในทะเบียน และจะไม่ถูกนำกลับมาใช้ใหม่','ยกเลิกเลข',()=>{n.st='void';n.why='ยกเลิกโดย '+short(ME().n);alog('ยกเลิกเลข'+NTYPE[n.type][0]+' '+numS(n));toast('ยกเลิกเลขแล้ว');render()});return}
  if(ds.pg){V.pg=+ds.pg;render();{const l=document.querySelector('.list');if(l)l.scrollTop=0};return}
  if(ds.flt!==undefined){V.pg=1;V.flt=ds.flt&&V.flt!==ds.flt?ds.flt:null;render();return}
  if(ds.atab){V.atab=ds.atab;render();return}
  if(ds.doc){V.sel=ds.doc;V.cd=null;V.ud=null;prefill(D());render();if(innerWidth<900)$('detp')?.scrollIntoView({behavior:'smooth'});return}
  if(ds.ud){V.ud=ds.ud;prefill(D());render();return}
  if(ds.cd!==undefined){V.cd=ds.cd||null;render();return}
  if(ds.u){userSheet(un(ds.u));return}
  if(ds.role){V.role=ds.role;render();return}
  if(ds.q){const o=$('kt');o.value=ds.q;updGhost();return}
  if(ds.un){V.pick.u.has(ds.un)?V.pick.u.delete(ds.un):V.pick.u.add(ds.un);t.setAttribute('aria-pressed',V.pick.u.has(ds.un));updGhost();pgCount();return}
  if(ds.grp){V.pick.gr.has(ds.grp)?V.pick.gr.delete(ds.grp):V.pick.gr.add(ds.grp);t.setAttribute('aria-pressed',V.pick.gr.has(ds.grp));rpCount();return}
  if(ds.ug!==undefined){document.querySelectorAll('#nu button').forEach(b=>b.setAttribute('aria-pressed',b===t));return}
  if(ds.gedit){memSheet(ds.gedit);return}
  if(ds.gdelg){const g=gOf(ds.gdelg);ask('ลบ '+esc(g.n)+'?','สมาชิก '+g.mem.length+' คนจะไม่อยู่ในกลุ่มนี้อีก หนังสือที่มอบไปแล้วยังอยู่ครบ','ลบ',()=>{S.groups=S.groups.filter(x=>x!==g);S.subs=S.subs.filter(x=>x!==g);syncHeads();alog('ลบ '+g.n);toast('ลบแล้ว');render()});return}
  if(ds.gadd){const i=$('ng-'+ds.gadd),n=i.value.trim();if(!n){i.focus();return}const id=(ds.gadd==='sub'?'s':'g')+Date.now();
    if(ds.gadd==='sub')S.subs.push({id,n,head:'',mem:[]});else S.groups.push({id,n,d:ds.gadd,head:'',mem:[]});alog('เพิ่ม '+n);toast('เพิ่ม '+n+' แล้ว');render();return}
  if(ds.gdel){const g=S.del.find(x=>x.id===ds.gdel);ask('ยกเลิกการมอบอำนาจ?',`${esc(un(g.to)?.n||'')} จะไม่ได้รักษาราชการแทน${esc(un(g.from)?.title||'')} อีก`,'ยกเลิกการมอบอำนาจ',()=>{S.del=S.del.filter(x=>x!==g);alog('ยกเลิกการมอบอำนาจ '+(un(g.from)?.n||'')+' → '+(un(g.to)?.n||''));toast('ยกเลิกแล้ว');render()});return}
  if(ds.sdel!==undefined){const i=+ds.sdel,n=S.senders[i];ask('ลบหน่วยงานนี้?',`“${esc(n)}” จะไม่อยู่ในตัวเลือก “จาก” อีก หนังสือที่ลงรับไปแล้วไม่เปลี่ยน`,'ลบ',()=>{S.senders.splice(i,1);alog('ลบหน่วยงานต้นเรื่อง '+n);toast('ลบแล้ว');render()});return}
  if(ev.target.closest('[data-rnc]')){const e2=ev.target.closest('[data-rnc]');V.rnc=e2.dataset.rnc;const n=$('rn-new')?.value,c=$('rc-new')?.value;render();if($('rn-new')){$('rn-new').value=n||'';$('rc-new').value=c||''}return}
  if(ev.target.closest('[data-rcdel]')){const e2=ev.target.closest('[data-rcdel]');const r=roomOf(e2.dataset.rcdel),fut=S.books.filter(b=>b.room===r.id&&b.to>=TODAY&&(b.status==='ok'||b.status==='pending'));ask('ลบ'+esc(r.n)+'?',fut.length?`มีการจองตั้งแต่วันนี้ ${fut.length} รายการ จะถูกยกเลิกทั้งหมด`:'ห้องนี้จะไม่ให้จองอีก · ประวัติการจองเดิมยังอยู่','ลบห้อง',()=>{fut.forEach(b=>{b.status='cancel';(b.hist=b.hist||[]).push([now(),ME().n+' ลบห้องประชุม'])});r.off=true;S.rooms=S.rooms.filter(x=>x!==r);(S.roomsOff=S.roomsOff||[]).push(r);if(V.rf===r.id)V.rf='';save();close();alog('ลบห้องประชุม '+r.n);toast('ลบห้องแล้ว');render()});return}
  const a=ds.act;if(!a)return;
  if(a==='sig')$('shell').classList.remove('open');
  if(a==='beditx'){V.bf={...V.bf,editId:null,title:'',note:''};V.rtab='mine';render();return}
  if(a==='eduadd'){V.pf.edu.push({lv:'ปริญญาตรี',deg:'',major:'',inst:'',yr:''});$('edu').innerHTML=eduRows(V.pf.edu);return}
  if(a==='pfreset'){V.pf=null;render();return}
  if(a==='pfsave'){const P=V.pf;if(!P.n.trim()){toast('กรุณากรอกชื่อ');$('pf-n').focus();return}Object.assign(u,{n:P.n.trim(),pos:P.pos,rank:P.rank.trim(),title:P.title.trim()||u.title,tel:P.tel.trim(),em:P.em.trim(),line:P.line.trim(),edu:P.edu.filter(e=>e.deg||e.major||e.inst)});if(isTch(u)&&P.s!==(u.s||'')){u.s=P.s;S.subs.forEach(x=>{x.mem=x.mem.filter(i=>i!==u.id);if(x.id===u.s)x.mem.push(u.id)})}save();alog('แก้ไขข้อมูลส่วนตัว');V.pf=null;toast('บันทึกข้อมูลส่วนตัวแล้ว');render();return}
  if(a==='phx'){V.ph=null;render();return}
  if(a==='phsave'){const ph=V.ph;thumbOf(ph.out).then(th=>{u.photo=ph.out;u.cut=!ph.raw;u.thumb=th;V.ph=null;save();toast('บันทึกรูปแล้ว');render()});return}
  if(a==='phdel'){ask('ลบรูปภาพ?','รูปของคุณจะถูกลบออกจากหน้าของฉันและเมนูด้านบน','ลบรูป',()=>{u.photo='';u.thumb='';u.cut=false;save();toast('ลบรูปแล้ว');render()});return}
  if(a==='bnew'){V.bf.editId=null;V.rtab='new';V.bf.from=V.bf.to=V.bday&&V.bday>=TODAY?V.bday:TODAY;if(!V.bf.unit)V.bf.unit=u.d==='adm'?'off':u.d;render();return}
  if(a==='bsubmit'){const f=V.bf;if(!f.unit)f.unit=$('bf-unit').value;if(!f.title.trim()){$('bf-title').focus();toast('กรุณากรอกเรื่อง');return}if(!f.from||!f.to||f.to<f.from){toast('ช่วงวันที่ไม่ถูกต้อง');return}if(f.from<TODAY){toast('จองย้อนหลังไม่ได้');return}if(f.et<=f.st){toast('เวลาสิ้นสุดต้องหลังเวลาเริ่ม');return}if(!(+f.ppl>0)){toast('กรุณาระบุจำนวนผู้เข้าประชุม');return}
    if(f.editId){const b=S.books.find(x=>x.id===f.editId),nb={...b,room:f.room,title:f.title.trim(),unit:f.unit,from:f.from,to:f.to,st:f.st,et:f.et,ppl:+f.ppl,note:f.note.trim()};const cf=bConflict(nb);if(cf){toast('ชนกับ “'+cf.title+'” '+cf.st+'–'+cf.et+' น.');return}
      const was=b.status;Object.assign(b,nb);if(was==='ok'&&b.by===u.id){b.status='pending';b.apBy=''}(b.hist=b.hist||[]).push([now(),u.n+' แก้ไขการจอง'+(was==='ok'&&b.status==='pending'?' (กลับเป็นรออนุมัติ)':'')]);
      V.bf={...V.bf,editId:null,title:'',note:''};V.rtab=isRoomAp(u)&&b.by!==u.id?'ball':'mine';alog('แก้ไขการจอง “'+b.title+'”');toast(b.status==='pending'&&was==='ok'?'บันทึกแล้ว รออนุมัติใหม่':'บันทึกการแก้ไขแล้ว');render();return}
    const b={id:'B'+Date.now(),room:f.room,title:f.title.trim(),unit:f.unit,by:u.id,from:f.from,to:f.to,st:f.st,et:f.et,ppl:+f.ppl,note:f.note.trim(),status:'pending',at:now(),hist:[[now(),u.n+' ส่งคำขอจอง']]};
    const cf=bConflict(b);if(cf){toast('ชนกับ “'+cf.title+'” '+cf.st+'–'+cf.et+' น.');return}
    S.books.push(b);V.bf={...V.bf,title:'',note:''};V.rtab='mine';alog('จอง'+roomOf(b.room).n+' “'+b.title+'”');toast('ส่งคำขอจองแล้ว รอหัวหน้างานอาคารสถานที่อนุมัติ');render();return}
  if(a==='rcadd'){const n=$('rn-new').value.trim(),c=parseInt($('rc-new').value,10);if(!n){toast('กรุณากรอกชื่อห้อง');$('rn-new').focus();return}if(!(c>0)){toast('กรุณากรอกความจุ');$('rc-new').focus();return}if(S.rooms.some(r=>r.n===n)){toast('มีห้อง '+n+' แล้ว');return}const used=S.rooms.map(r=>r.c);S.rooms.push({id:'r'+Date.now().toString(36),n,cap:c,c:V.rnc||RCOL.find(x=>!used.includes(x))||RCOL[0]});V.rnc=null;save();alog('เพิ่มห้องประชุม '+n);toast('เพิ่ม'+n+'แล้ว');render();return}
  if(a==='rcfgsave'){S.rooms.forEach(r=>{const n=$('rn-'+r.id).value.trim(),c=parseInt($('rc-'+r.id).value,10);if(n)r.n=n;if(c>0)r.cap=c});alog('แก้ไขข้อมูลห้องประชุม');toast('บันทึกแล้ว');render();return}
  if(a==='lvsubmit'){const f=V.lf;if(f.type==='other'&&!f.other.trim()){$('lf-other').focus();toast('กรุณาระบุประเภทการลา');return}if(!f.reason.trim()){$('lf-reason').focus();toast('กรุณากรอกเหตุผลการลา');return}if(!f.contact.trim()){$('lf-contact').focus();toast('กรุณากรอกที่อยู่ที่ติดต่อได้ระหว่างลา');return}if(!f.tel.trim()){$('lf-tel').focus();toast('กรุณากรอกเบอร์โทร');return}if(!f.from||!f.to||f.to<f.from){toast('ช่วงวันที่ไม่ถูกต้อง');return}if(!(+f.days>0)){toast('จำนวนวันลาต้องมากกว่า 0');return}if(f.type==='other'&&!f.other.trim()){toast('กรุณาระบุประเภทการลา');return}if(needSig())return;
    const l={id:'L'+Date.now(),by:u.id,type:f.type,other:f.other.trim(),reason:f.reason.trim(),from:f.from,to:f.to,days:+f.days,contact:f.contact.trim(),tel:f.tel.trim(),wd:TODAY,st:'off',sig:u.sig,sub:new Date().toISOString(),log:[[now(),u.n+' ยื่นใบลา'+LT[f.type]+' '+f.days+' วัน']]};
    S.leaves.push(l);V.lf={type:'sick',other:'',reason:'',from:TODAY,to:TODAY,days:1,contact:f.contact,tel:f.tel};V.ltab='mine';V.lsel=l.id;save();toast('ยื่นใบลาแล้ว ส่งถึงงานลา');render();return}
  if(a==='lvrcv'){const l=S.leaves.find(x=>x.id===V.lsel),n=lvNextNo();l.rcv={no:n+'/'+BE,n,y:BE,date:thDate(),by:u.id};l.st='asst';l.log.push([now(),u.n+' ลงรับ เลขรับ '+n+'/'+BE+' เสนอผู้ช่วยฯ']);save();toast('ลงรับแล้ว เสนอผู้ช่วยผู้อำนวยการ');V.lsel=null;render();return}
  if(a==='lvchk'){if(needSig())return;const l=S.leaves.find(x=>x.id===V.lsel);l.stats=lvStats(l);l.chk={by:u.id,at:thDate(),sig:u.sig,title:$('ttl').value};l.st='vice';l.log.push([now(),u.n+' ตรวจสอบสถิติและลงนาม เสนอรองฯ']);save();toast('ลงนามผู้ตรวจสอบแล้ว');V.lsel=null;render();return}
  if(a==='lvvice'||a==='lvdir'){if(!V.lop){toast('กรุณาเลือกอนุญาตหรือไม่อนุญาต');return}if(needSig())return;const l=S.leaves.find(x=>x.id===V.lsel),k=a==='lvvice'?'vice':'dir';
    l[k]={by:u.id,op:V.lop,at:thDate(),sig:u.sig,title:$('ttl').value,note:$('lnote').value.trim()};
    if(k==='vice'){l.st='dir';l.log.push([now(),u.n+' เห็นสมควร'+(V.lop==='allow'?'อนุญาต':'ไม่อนุญาต')+' เสนอ ผอ.'])}
    else{l.st=V.lop;l.log.push([now(),u.n+' สั่ง'+(V.lop==='allow'?'อนุญาต':'ไม่อนุญาต')+' · แจ้งผลถึง '+(un(l.by)?.n||'')])}
    save();toast(k==='vice'?'ลงนามแล้ว เสนอ ผอ.':'ลงนามคำสั่งแล้ว แจ้งผลถึงครูแล้ว');V.lsel=null;V.lop=null;render();return}
  if(a==='lvcancel'){const l=S.leaves.find(x=>x.id===V.lsel);ask('ยกเลิกใบลานี้?','ใบลา'+LT[l.type]+' '+esc(fullD(l.from))+' จะถูกยกเลิก และไม่ส่งต่อให้ผู้พิจารณาอีก','ยกเลิกใบลา',()=>{l.st='cancel';l.log.push([now(),u.n+' ยกเลิกใบลา']);save();toast('ยกเลิกใบลาแล้ว');render()});return}
  if(a==='reqno'){const su=$('nsub').value.trim(),sv=$('ntos').value,to=sv==='__o'?$('nto').value.trim():sv;if(!su){$('nsub').focus();toast('กรุณากรอกเรื่อง');return}if(!to){toast(sv==='__o'?'กรุณาระบุผู้รับ':'กรุณาเลือกเรียน / ถึง');(sv==='__o'?$('nto'):$('ntos')).focus();return}
    const t=V.nt||'memo',no=nextNum(t),dv=$('ndt').value,date=dv?thd(dv):thDate(),n={id:'n'+Date.now(),type:t,no,ry:BE,su,to:to||'-',by:u.id,date,dv:dv||TODAY,at:now(),st:'ok'};
    S.nums.unshift(n);V.lastNum=n.id;V.nto='';alog('ขอเลข'+NTYPE[t][0]+' '+numS(n)+' เรื่อง '+su);toast('ได้เลข '+numS(n)+' แล้ว');render();return}
  if(a==='copyno'){const n=S.nums.find(x=>x.id===V.lastNum);try{navigator.clipboard.writeText(numS(n)).then(()=>toast('คัดลอกแล้ว'),()=>toast('คัดลอกไม่ได้ เลือกข้อความเลขเพื่อคัดลอกเอง'))}catch(e){toast('คัดลอกไม่ได้ เลือกข้อความเลขเพื่อคัดลอกเอง')}return}
  if(a==='theme'){openSheet(`<div class="ph"><h2 id="sht">โหมดการแสดงผล</h2><p>เลือกได้ทุกเครื่อง ค่าจะจำไว้ในเบราว์เซอร์นี้</p></div><div class="pb"><div class="thm">${[['light',I.sun,'สว่าง'],['dark',I.moon,'มืด'],['system',I.sys,'ตามเครื่อง']].map(([k,i,n])=>`<button data-thset="${k}" aria-pressed="${THEME===k}"><i>${i}</i>${n}</button>`).join('')}</div></div><div class="act"><span></span><button class="btn ghost" data-act="close">ปิด</button></div>`,1);return}
  if(a==='lvdl'){const l=S.leaves.find(x=>x.id===V.lsel);if(l)lvDownload(l);return}
  if(a==='lcedit'){V.lcEd=true;render();return}
  if(a==='lcx'){V.lcEd=false;render();return}
  if(a==='lcsave'){const v=parseInt($('lst0').value,10);if(isNaN(v)||v<0){toast('ต้องเป็นตัวเลข 0 ขึ้นไป');return}const mx=Math.max(0,...S.leaves.filter(l=>l.rcv&&l.rcv.y===BE).map(l=>l.rcv.n));
    ask('ยืนยันเลขรับใบลาปี '+BE+'?','เลขสุดท้ายที่ออกไปแล้ว: <b>'+v+'</b><br>เลขรับถัดไปจะเป็น <b>'+(Math.max(v,mx)+1)+'/'+BE+'</b>'+(v<mx?'<br><span class="rt">ในระบบมีเลข '+mx+' แล้ว ระบบจะออกต่อจากเลขสูงสุดเพื่อไม่ให้ซ้ำ</span>':''),'ยืนยันบันทึก',()=>{S.lvcfg.start=S.lvcfg.start||{};S.lvcfg.start[BE]=v;V.lcEd=false;alog('ตั้งเลขรับใบลาปี '+BE+' = '+v);save();close();toast('บันทึกแล้ว');render()});return}
  if(a==='ltadd'){const y=BE-543;S.lvcfg.terms.push({id:'tm'+Date.now(),name:'ภาคเรียนใหม่',from:TODAY,to:TODAY});save();render();return}
  if(a==='rsedit'){V.rsEd=true;render();return}
  if(a==='rsx'){V.rsEd=false;render();return}
  if(a==='rssave'){const v=parseInt($('rst').value,10);if(isNaN(v)||v<0){toast('ต้องเป็นตัวเลข 0 ขึ้นไป');return}const mx=Math.max(0,...S.docs.filter(d=>d.ry===BE).map(d=>d.rno)),nx=Math.max(v,mx)+1;
    ask('ยืนยันเลขทะเบียนรับปี '+BE+'?','เลขรับสุดท้ายที่ออกไปแล้ว: <b>'+v+'</b><br>เลขรับถัดไปจะเป็น <b>'+nx+'/'+BE+'</b>'+(v<mx?'<br><span class="rt">ในระบบมีเลขรับ '+mx+' แล้ว ระบบจะออกต่อจากเลขสูงสุดเพื่อไม่ให้ซ้ำ</span>':''),'ยืนยันบันทึก',()=>{S.rstart=S.rstart||{};S.rstart[BE]=v;V.rsEd=false;alog('ตั้งเลขทะเบียนรับเริ่มต้นปี '+BE+' = '+v);save();close();toast('บันทึกแล้ว');render()});return}
  if(a==='ncedit'){V.ncEd=true;render();return}
  if(a==='ncx'){V.ncEd=false;render();return}
  if(a==='ncsave'){const pre=$('cpre').value.trim()||S.ncfg.prefix,st={};let bad=false;Object.keys(NTYPE).forEach(k=>{const v=parseInt($('cst-'+k).value,10);if(isNaN(v)||v<0)bad=true;st[k]=v});if(bad){toast('เลขเริ่มต้นต้องเป็นตัวเลข 0 ขึ้นไป');return}
    const used=Object.keys(NTYPE).filter(k=>st[k]<Math.max(0,...S.nums.filter(n=>n.type===k&&n.ry===BE).map(n=>n.no)));
    ask('ยืนยันการตั้งค่าเลข?','รหัสหนังสือส่ง: <b>'+esc(pre)+'</b><br>'+Object.entries(NTYPE).map(([k,v])=>v[0]+': ออกต่อเป็น <b>'+(Math.max(st[k],...S.nums.filter(n=>n.type===k&&n.ry===BE).map(n=>n.no))+1)+'</b>').join('<br>')+(used.length?'<br><span class="rt">มีเลขที่ออกในระบบแล้วสูงกว่าค่าที่ตั้ง ระบบจะออกต่อจากเลขสูงสุดเพื่อไม่ให้ซ้ำ</span>':''),'ยืนยันบันทึก',()=>{S.ncfg.prefix=pre;S.ncfg.start=st;V.ncEd=false;alog('ตั้งค่าเลขหนังสือ');save();close();toast('บันทึกแล้ว');render()});return}
  if(a==='cfgsave_old'){const p=$('cpre');if(p)S.ncfg.prefix=p.value.trim()||S.ncfg.prefix;Object.keys(NTYPE).forEach(k=>{const i=$('cst-'+k);if(i){const v=parseInt(i.value,10);if(!isNaN(v)&&v>=0)S.ncfg.start[k]=v}});alog('ตั้งค่าเลขหนังสือ');toast('บันทึกแล้ว');render();return}
  if(a==='menu'){COL=!COL;try{localStorage.setItem('side-col',COL?'1':'0')}catch(e){}side();return}
  if(a==='colside'){COL=!COL;try{localStorage.setItem('side-col',COL?'1':'0')}catch(e){}side();return}
  if(a==='okc'){const f=V.confirm;close();f&&f();return}
  if(a==='sadd'){const i=$('nsend'),n=i.value.trim();if(!n){i.focus();return}if(S.senders.includes(n)){toast('มีชื่อนี้แล้ว');return}S.senders.unshift(n);alog('เพิ่มหน่วยงานต้นเรื่อง '+n);toast('เพิ่มแล้ว');render();return}
  if(a==='newdoc'){V.sel='new';V.nf={main:null,img:null,att:[],pages:0};render();return}
  if(a==='recv'){const su=$('nsu').value.trim();if(!su){$('nsu').focus();toast('กรุณากรอกเรื่อง');return}
    let fr=$('nfr').value;if(fr==='__new'){fr=$('nfr2').value.trim();if(!fr){$('nfr2').focus();toast('กรุณากรอกชื่อหน่วยงาน');return}if(!S.senders.includes(fr))S.senders.unshift(fr)}
    const n=nextRno(),dt=thDate(),tm=thTime(),ug=+document.querySelector('#nu [aria-pressed=true]').dataset.ug,nf=V.nf;
    const d={id:'d'+Date.now(),rno:n,ry:BE,no:$('nno').value.trim()||'-',from:fr,su,date:dt,u:ug,st:'cen',sugg:[],tg:[],flow:{},ack:{},files:{main:nf.main,att:nf.att},img:nf.img,pages:nf.pages,stamps:[{k:'r',...SLOT.rcv,org:SCHOOL,no:n+'/'+BE,date:dt,time:tm,by:u.id}],log:[[now(),u.n+' ลงรับ เลขรับ '+n+'/'+BE]]};
    S.docs.unshift(d);save();V.sel=d.id;V.nf={main:null,img:null,att:[],pages:0};prefill(d);toast('ลงรับเลขที่ '+n+'/'+BE+' แล้ว ต่อไปเกษียนเสนอ ผอ.');render();return}
  if(a==='cen'){if(!can('rcv')||needSig())return;const d=D();if(!V.pick.u.size){toast('เลือกหน่วยงานที่ควรรับผิดชอบอย่างน้อย 1 แห่ง');return}
    stampNow(d);d.sugg=[...V.pick.u];d.st='dir';d.cenBy=u.n;d.log.push([now(),u.n+' เกษียนเสนอ ผอ. เห็นควรมอบ '+unitsLabel()]);done_('ลงนามและเสนอผู้อำนวยการแล้ว');return}
  if(a==='dir'){if(!can('sign')||needSig())return;const d=D();if(!V.pick.u.size){toast('เลือกหน่วยงานที่มอบอย่างน้อย 1 แห่ง');return}
    const ttl=$('ttl').value,kt=$('kt').value.trim();stampNow(d);d.tg=[...V.pick.u];d.dirBy={n:u.n,t:ttl};
    d.tg.forEach(x=>{d.flow[x]=x.startsWith('p:')?{t:'p',st:'done',to:[x.slice(2)],gr:[],ord:kt,by:u.n,byT:ttl}:x==='all'?{t:'all',st:'done',to:active().map(p=>p.id),gr:['ALL'],ord:kt,by:u.n,byT:ttl}:isSub(x)?{t:'s',st:'srcv'}:{t:'d',st:'drcv'}});d.st='out';
    d.log.push([now(),u.n+' ลงนามในตำแหน่ง'+ttl+' มอบ '+unitsLabel()]);done_('ผอ. ลงนามแล้ว ส่งถึง '+d.tg.length+' หน่วยงาน');return}
  if(a==='drcv'){const d=D(),k=unitFor(d,'drcv'),f=d.flow[k],no=nextNo(k);stampNow(d,k);Object.assign(f,{st:'vice',drno:no,pgr:[...V.pick.gr],pto:[...V.pick.to],pnote:$('kt').value.trim(),rcvBy:u.n});
    d.log.push([now(),u.n+' ลงรับเข้า'+dn(k)+' เลขรับ '+no+'/'+BE+' เสนอรองฯ']);done_('ลงรับเลขที่ '+no+'/'+BE+' และเสนอรองฯ แล้ว');return}
  if(a==='vice'){if(!can('vsign')||needSig())return;const d=D(),k=unitFor(d,'vice'),to=picked();if(!to.length){toast('เลือกผู้รับอย่างน้อย 1 คน');return}
    const lbl=recipLabel(),ttl=$('ttl').value;stampNow(d,k);Object.assign(d.flow[k],{st:'done',to,gr:[...V.pick.gr],ord:$('kt').value.trim(),by:u.n,byT:ttl});
    d.log.push([now(),u.n+' ลงนามสั่งการ ('+dn(k)+') มอบ '+lbl+' ('+to.length+' คน)']);done_('รองฯ ลงนามแล้ว ส่งถึงผู้รับ '+to.length+' คน');return}
  if(a==='srcv'){const d=D(),sb=headOfSub(u),to=picked();if(!to.length){toast('เลือกครูอย่างน้อย 1 คน');return}
    const no=nextNo(sb.id);stampNow(d,sb.id);Object.assign(d.flow[sb.id],{st:'done',drno:no,to,gr:[],ord:$('kt').value.trim(),by:u.n,byT:'หัวหน้า'+sb.n,rcvBy:u.n});
    d.log.push([now(),u.n+' ลงรับเข้า'+sb.n+' มอบครู '+to.length+' คน']);done_('มอบครู '+to.length+' คนแล้ว');return}
  if(a==='rall'){const unit=unitFor(D(),V.stab),sb=V.stab==='srcv'?headOfSub(u):null;(sb?sb.mem.map(un).filter(p=>p&&p.on):deptMembers(unit)).forEach(p=>V.pick.to.add(p.id));document.querySelectorAll('#ppl input').forEach(i=>i.checked=V.pick.to.has(i.value));rpCount();return}
  if(a==='gall'||a==='sall'){const unit=unitFor(D(),V.stab),ids=a==='gall'?S.groups.filter(g=>g.d===unit).map(g=>g.id):S.subs.map(s=>s.id),on=ids.every(i=>V.pick.gr.has(i));ids.forEach(i=>on?V.pick.gr.delete(i):V.pick.gr.add(i));document.querySelectorAll('[data-grp]').forEach(b=>b.setAttribute('aria-pressed',V.pick.gr.has(b.dataset.grp)));rpCount();return}
  if(a==='rclr'){V.pick.to.clear();[...V.pick.gr].forEach(g=>{if(g!=='ALL')V.pick.gr.delete(g)});document.querySelectorAll('#ppl input').forEach(i=>i.checked=false);document.querySelectorAll('[data-grp]').forEach(b=>b.setAttribute('aria-pressed',V.pick.gr.has(b.dataset.grp)));rpCount();return}
  if(a==='ack'){const d=D(),at=now();d.ack[u.id]=at;d.log.push([at,u.n+' รับทราบ']);save();toast('บันทึกการรับทราบแล้ว');render();return}
  if(a==='void'){const d=D();ask('ยกเลิกหนังสือฉบับนี้?',`เลขรับ ${rnoS(d)} “${esc(d.su)}” จะหายจากแฟ้มของทุกคน แต่ยังอยู่ในทะเบียนพร้อมบันทึกว่าใครยกเลิก`,'ยกเลิกหนังสือ',()=>{d.st='void';d.log.push([now(),u.n+' ยกเลิกหนังสือ']);save();toast('ยกเลิกหนังสือแล้ว');render()});return}
  if(a==='sig'){sigSheet();return}
  if(a==='padclr'){pad.x.clearRect(0,0,pad.c.width,pad.c.height);pad.drawn=false;return}
  if(a==='padsave'){if(!pad.drawn){toast('กรุณาเซ็นหรืออัปโหลดก่อน');return}const raw=pad.c.toDataURL('image/png');u.sig=raw;save();close();toast('บันทึกลายเซ็นแล้ว');render();sigTrim(raw,'x').then(t=>{if(t!==raw&&u.sig===raw){u.sig=t;save();render()}});return}
  if(a==='sigclr'){const x=un(V.edit.id);ask('ล้างลายเซ็น?',`ลายเซ็นของ ${esc(x.n)} จะถูกลบ ต้องตั้งใหม่ก่อนลงนามครั้งถัดไป (ตราที่ลงไปแล้วไม่เปลี่ยน)`,'ล้างลายเซ็น',()=>{x.sig='';alog('ล้างลายเซ็นของ '+x.n);toast('ล้างลายเซ็นแล้ว');render()});return}
  if(a==='new')userSheet(null);
  if(a==='close')close();
  if(a==='rdef'){S.perm[V.role]=[...DEF[V.role]];alog('คืนค่าเริ่มต้นสิทธิ์ของบทบาท '+rn(V.role));toast('คืนค่าเริ่มต้นแล้ว');render()}
  if(a==='gmsave'){const g=gOf(V.gedit);g.mem=[...document.querySelectorAll('#gm input:checked')].map(i=>i.value);if(g.head&&!g.mem.includes(g.head))g.head='';if(isSub(g.id))S.users.forEach(p=>{if(g.mem.includes(p.id))p.s=g.id;else if(p.s===g.id)p.s=''});syncHeads();alog('แก้สมาชิก '+g.n+' ('+g.mem.length+' คน)');save();close();toast('บันทึกแล้ว');render()}
  if(a==='esave'){const e2=V.edit,n=$('en').value.trim();if(!n){toast('กรุณากรอกชื่อ');$('en').focus();return}
    const r=[...document.querySelectorAll('#er input:checked')].map(i=>i.value),on=$('eo').checked,old=un(e2.id);
    if(old&&old.r.includes('admin')&&old.on&&(!r.includes('admin')||!on)&&S.users.filter(x=>x.on&&x.r.includes('admin')).length<=1){toast('ต้องมีผู้ดูแลระบบอย่างน้อย 1 คน');return}
    const nu={...e2,n,pos:$('ep').value,rank:$('ek').value.trim(),title:$('et').value.trim()||'ครู',d:$('ed').value,s:$('es').value,typ:$('ey').value,em:$('ee').value.trim(),r:can('users')?[...r,...(old?old.r.filter(x=>x==='ghead'||x==='shead'):[])]:(old?old.r:['staff']),on:can('users')?on:(old?old.on:true)};
    const gsel=[...document.querySelectorAll('#eg input:checked')].map(i=>i.value);
    S.groups.forEach(g=>{g.mem=g.mem.filter(x=>x!==nu.id);if(gsel.includes(g.id))g.mem.push(nu.id)});
    S.subs.forEach(s=>{s.mem=s.mem.filter(x=>x!==nu.id);if(s.id===nu.s)s.mem.push(nu.id)});
    if(old){Object.assign(old,nu);alog('แก้ไข '+n)}else{S.users.push(nu);alog('เพิ่มผู้ใช้ '+n)}
    syncHeads();save();close();toast('บันทึกแล้ว');render()}
  if(a==='gadd'){const f=$('gf').value,to=$('gt').value,s=$('gs').value,en=$('ge').value;
    if(!f||!to||f===to){toast('ผู้มอบและผู้รับมอบต้องเป็นคนละคน');return}if(!s||!en||en<s){toast('ช่วงวันที่ไม่ถูกต้อง');return}
    S.del.unshift({id:'q'+Date.now(),from:f,to,s,e:en,why:$('gw').value.trim()});alog('ตั้ง '+un(to).n+' รักษาราชการแทน'+un(f).title+' '+thd(s)+' – '+thd(en));toast('บันทึกการมอบอำนาจแล้ว');render()}
});
document.addEventListener('change',async ev=>{
  const t=ev.target;
  if(calChange(t))return;
  if(V.page==='tt'&&ttChange(t))return;
  if(t.id==='lterm'){V.lterm=t.value;render();return}
  if(t.id==='ntos'){const x=$('pv-to');if(x)x.textContent=t.value==='__o'?($('nto').value.trim()||'—'):(t.value||'—');V.nto=t.value;$('ntow').hidden=t.value!=='__o';if(t.value==='__o')$('nto').focus();return}
  if(t.id==='mf-files'&&V.mf){for(const f of [...t.files])V.mf.files.push(await fileRec(f));render();return}
  if(t.id==='ny'){V.ny=+t.value;V.npg=1;render();return}
  if(t.id==='sy'){V.sy=+t.value;V.pg=1;V.sel=null;render();return}
  if(t.id==='imy'){V.imy=+t.value;V.impg=1;render();return}
  if(t.id==='mat'){V.mat=t.value;V.maf='';render();return}
  if(t.dataset.perm){const p=S.perm[V.role],on=t.checked;S.perm[V.role]=on?[...p,t.dataset.perm]:p.filter(x=>x!==t.dataset.perm);alog((on?'เปิด':'ปิด')+'สิทธิ์ “'+pName(t.dataset.perm)+'” ของบทบาท '+rn(V.role));toast((on?'เปิด':'ปิด')+'สิทธิ์แล้ว');
    document.querySelectorAll('.ro .c').forEach((c,i)=>{const x=ROLES[i];c.textContent=(S.perm[x.id]||[]).length+' สิทธิ์ · '+S.users.filter(u=>u.on&&u.r.includes(x.id)).length+' คน'});if($('mxb'))$('mxb').innerHTML=mx();return}
  if(t.dataset.dv||t.dataset.da){const vice=!!t.dataset.dv,d=t.dataset.dv||t.dataset.da,role=vice?'vice':'asst',key=vice?'vd':'ad';
    S.users.forEach(u=>{if(u[key].includes(d)){u[key]=u[key].filter(x=>x!==d);if(!u[key].length)u.r=u.r.filter(r=>r!==role)}});
    if(t.value){const u=un(t.value);u[key]=[...u[key],d];if(!u.r.includes(role))u.r.push(role);alog('ตั้ง '+u.n+' เป็น'+rn(role)+' '+dn(d))}else alog('ยกเลิก'+rn(role)+' '+dn(d));
    save();toast('บันทึกแล้ว');render();return}
  if(t.dataset.cenadd){if(!t.value)return;const u=un(t.value);u.r.push('cen');if(!S.main.cen)S.main.cen=u.id;alog('เพิ่ม '+u.n+' เป็นสารบรรณกลาง');save();toast('เพิ่มสารบรรณกลางแล้ว');render();return}
  if(t.dataset.ds){if(!t.value)return;const u=un(t.value),d=t.dataset.ds;u.sd=[...u.sd,d];if(!S.main[d])S.main[d]=u.id;if(!u.r.includes('dsec'))u.r.push('dsec');alog('ตั้ง '+u.n+' เป็นสารบรรณ'+dn(d));save();toast('เพิ่มสารบรรณฝ่ายแล้ว');render();return}
  if(t.dataset.gh){const g=gOf(t.dataset.gh);g.head=t.value;syncHeads();alog('ตั้งหัวหน้า'+g.n+' เป็น '+(un(t.value)?.n||'ไม่มี'));save();toast('บันทึกแล้ว');render();return}
  if(t.dataset.sedit!==undefined){const i=+t.dataset.sedit,v=t.value.trim();if(v){alog('แก้ชื่อหน่วยงานต้นเรื่อง '+S.senders[i]+' เป็น '+v);S.senders[i]=v;save();toast('บันทึกแล้ว')}return}
  if(t.id==='nfr'){$('nfr2w').hidden=t.value!=='__new';if(t.value==='__new')$('nfr2').focus();return}
  if(t.id==='nmain'){const f=t.files[0];if(!f)return;V.nf.main=await fileRec(f);V.nf.img=null;$('nprev').textContent='กำลังเปิดไฟล์ '+f.name+' …';
    try{const r=await fileToPage(f);V.nf.img=r.img;V.nf.pages=r.pages;$('nprev').innerHTML=`${esc(f.name)} · ${kb(f.size)} · ${r.pages} หน้า · <span class="okt">แสดงหน้าแรกให้ลงนามได้</span>`}
    catch(e){$('nprev').innerHTML=`${esc(f.name)} · ${kb(f.size)} · <span class="rt">เปิดดูตัวอย่างไม่ได้ จะใช้หน้าจำลองแทน</span>`}return}
  if(t.id==='bf-unit'){V.bf.unit=t.value;return}
  if(t.dataset.edu){const [i,k]=t.dataset.edu.split(':');V.pf.edu[+i][k]=t.value;return}
  if(t.id==='pf-photo'){const f=t.files[0];if(!f)return;const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{V.ph={img:im,raw:true};V.ph.out=plainImg(im);render()};im.onerror=()=>toast('เปิดรูปนี้ไม่ได้');im.src=fr.result};fr.readAsDataURL(f);return}
  if(t.dataset.nfile){const f=t.files[0];if(!f)return;const n=S.nums.find(x=>x.id===t.dataset.nfile);n.file=await fileRec(f);alog('แนบไฟล์ '+f.name+' กับเลข '+numS(n));toast('แนบไฟล์แล้ว');render();return}
  if(t.id==='natt'){const fs=[...t.files];for(const f of fs)V.nf.att.push(await fileRec(f));$('aprev').textContent=V.nf.att.map(f=>f.name).join(', ');return}
  if(t.id==='sigf'){const f=t.files[0];if(!f)return;const fr=new FileReader();fr.onload=()=>drawImg(fr.result,true);fr.readAsDataURL(f);return}
  if(t.id==='chk'){V.chk=t.value;render();return}
  if(t.id==='fd'){V.fd=t.value;render();return}
  if(t.id==='fr'){V.fr=t.value;render();return}
  if(t.id==='ttl'){updGhost();return}
  if(t.closest('#er')){showEff();return}
  if(t.closest('#ppl')){t.checked?V.pick.to.add(t.value):V.pick.to.delete(t.value);rpCount()}
});
document.addEventListener('input',ev=>{
  const t=ev.target;
  if(calInput(t))return;
  if(V.page==='tt'&&ttInput(t))return;
  if(t.id==='kt'){updGhost();return}
  if(t.id==='gmq'){const q=t.value.trim();document.querySelectorAll('#gm .pp').forEach(l=>l.hidden=!!q&&!l.dataset.nm.includes(q));return}
  if(t.id&&t.id.startsWith('pf-')&&V.pf&&t.id!=='pf-photo'&&t.id!=='pf-tol'&&t.id!=='pf-raw'){V.pf[t.id.slice(3)]=t.value;return}
  if(t.dataset.edu){const [i,k]=t.dataset.edu.split(':');V.pf.edu[+i][k]=t.value;return}
  if(t.id&&t.id.startsWith('bf-')){const k=t.id.slice(3),f=V.bf;f[k]=t.value;if(k==='from'&&f.to<f.from){f.to=f.from;const x=$('bf-to');if(x)x.value=f.to}const r=roomOf(f.room);$('bfwarn').innerHTML=bfWarn(f,r,bConflict({...f,id:f.editId||'x'}));if(k==='from'||k==='to')$('bfday').innerHTML=bfDay(f);return}
  if(t.id&&t.id.startsWith('lf-')){const k=t.id.slice(3),f=V.lf;f[k]=t.value;if(k==='days')f.de=1;if((k==='from'||k==='to')&&!f.de){if(k==='from'&&f.to<f.from){f.to=f.from;const x=$('lf-to');if(x)x.value=f.to}f.days=countDays(f.from,f.to,f.type);const x=$('lf-days');if(x)x.value=f.days}const pv=$('lvprev');if(pv)pv.innerHTML=lvDoc(lvDraft());return}
  if(t.id==='lq2'){V.lq2=t.value;V.lpg=1;const p=t.selectionStart;render();const q=$('lq2');q.focus();q.setSelectionRange(p,p);return}
  if(t.id&&t.id.startsWith('mf-')&&t.type!=='file'&&V.mf){V.mf[t.id.slice(3)]=t.value;return}
  if(t.id&&t.id.startsWith('mr-')&&V.mr){V.mr[t.id.slice(3)]=t.value;if(t.id==='mr-term')render();return}
  if(t.id==='mfb'){V.mfb=t.value;return}
  if(t.id==='lsq'){V.lsq=t.value;const p=t.selectionStart;render();const q=$('lsq');q.focus();q.setSelectionRange(p,p);return}
  if(t.dataset.lte){const [id,k]=t.dataset.lte.split(':'),tm=S.lvcfg.terms.find(x=>x.id===id);if(tm){tm[k]=t.value;save()}return}
  if(t.dataset.toedit){const [k,i]=t.dataset.toedit.split(':'),L=[...toList(k)];L[+i]=t.value;S.ncfg.to[k]=L;save();return}
  if(t.id==='nsub'){const x=$('pv-su');if(x)x.textContent=t.value.trim()||'—';return}
  if(t.id==='nto'){const x=$('pv-to');if(x)x.textContent=t.value.trim()||'—';return}
  if(t.id==='ndt'){const x=$('pv-dt');if(x)x.textContent=t.value?fullD(t.value):'—';return}
  if(t.id==='xpq'){V.xpq=t.value;const p=t.selectionStart;render();const q=$('xpq');if(q){q.focus();q.setSelectionRange(p,p)}return}
  if(t.id==='imq'){V.imq=t.value;V.impg=1;const p=t.selectionStart;render();const q=$('imq');if(q){q.focus();q.setSelectionRange(p,p)}return}
  if(t.id==='upq'){V.upq=t.value;const p=t.selectionStart;render();const q=$('upq');if(q){q.focus();q.setSelectionRange(p,p)}return}
  if(t.id==='pq'){V.pq=t.value;const p=t.selectionStart;render();const q=$('pq');q.focus();q.setSelectionRange(p,p);return}
  if(t.id==='nq'){V.nq=t.value;V.npg=1;const p=t.selectionStart;render();const q=$('nq');q.focus();q.setSelectionRange(p,p);return}
  if(t.id==='sq'){V.sq=t.value;V.pg=1;const p=t.selectionStart;render();const q=$('sq');q.focus();q.setSelectionRange(p,p);return}
  if(t.id==='q'||t.id==='lq'){V[t.id]=t.value.trim();const p=t.selectionStart,id=t.id;render();const q=$(id);q.focus();q.setSelectionRange(p,p)}
});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&$('ov').classList.contains('on'))close();if(ev.key==='Enter'&&ev.target.matches('[data-doc],[data-u],[data-role],[data-lv],[data-mr],[data-ms],[data-mrow]'))ev.target.click()});
if(!S.rooms){S.rooms=[{id:'r1',n:'หอประชุม',cap:500,c:'#9A171D'},{id:'r2',n:'ห้องโสตทัศนศึกษา',cap:80,c:'#1d4ed8'},{id:'r3',n:'ห้องมีบุญมาก',cap:40,c:'#0f766e'},{id:'r4',n:'ห้องประชุมเล็ก',cap:15,c:'#a16207'}];S.books=roomSeed();save()}if(S.rooms)S.rooms.forEach(r=>{if(r.c==='#1E3A8A')r.c='#9A171D'});
if(!S.leaves){S.leaves=lvSeed();S.perm.staff=[...new Set([...S.perm.staff,'esig'])];save()}
S.subs.forEach(x=>{if(!x.n.startsWith('กลุ่มสาระการเรียนรู้')&&x.n.startsWith('กลุ่มสาระ'))x.n='กลุ่มสาระการเรียนรู้'+x.n.slice(9);x.n=x.n.replace('สังคมศึกษาฯ','สังคมศึกษา ศาสนา และวัฒนธรรม')});
S.mp&&S.mp.rounds.forEach(r=>{if(r.type==='plan'&&r.ord===undefined)r.ord=r.term==='2/'+BE?'493/'+BE:''});
if(!S.lvcfg){S.lvcfg={start:{},termMode:'auto',terms:[]};save()}
if(!S.ncfg.to){S.ncfg.to=JSON.parse(JSON.stringify(TOL));save()}
if(!S.mp){S.mp=mpSeed();save()}
const STF2569=[["t00","นายยุทธชัย เสริมพงษ์","ผู้อำนวยการโรงเรียน",""],["t01","นายมณูญ เจ็กแตงพะเนาว์","รองผู้อำนวยการโรงเรียน",""],["t02","นางสาวจิราพร พวนกิ่ง","รองผู้อำนวยการโรงเรียน",""],["t03","นายธนวรรธน์ วิชาชาติ","ครูเชี่ยวชาญ","s3"],["t04","นางอภิญญา มนัสพรหม","ครูชำนาญการพิเศษ","s8"],["t05","นายปรีชา เหล็งนุ้ย","ครูชำนาญการพิเศษ","s5"],["t06","นางสาวนงนุศ ดวดกระโทก","ครูชำนาญการพิเศษ","s2"],["t10","นางประพา สุนทรรัตน์","ครูชำนาญการพิเศษ","s2"],["t29","นายนิรันดร์ ก้อกระโทก","ครูชำนาญการพิเศษ","s3"],["t31","นางสาวอรกานต์ ศรีปทุมรัตตกุล","ครูชำนาญการพิเศษ","s3"],["t17","นางสาวสุวรรณา ใคร่กระโทก","ครูชำนาญการพิเศษ","s8"],["t12","นางศุภานัน ตันกระโทก","ครูชำนาญการพิเศษ","s1"],["t15","นางสาวธาดารัตน์ ลีลอย","ครูชำนาญการพิเศษ","s4"],["t07","นางสาวอุมาพร สินปรุ","ครูชำนาญการพิเศษ","s2"],["t39","นางสาววรินทร ปัญญจำนงค์","ครูชำนาญการพิเศษ","s3"],["t28","นางนลินรัตน์ สันติวรวัฒน์","ครูชำนาญการ","s7"],["t54","นางประคอง ใยงูเหลือม","ครูชำนาญการ","s2"],["t56","นายวิฑูรย์ พลแสน","ครูชำนาญการ","s3"],["t26","นางสาวสุปราณี บุญเลิศ","ครูชำนาญการ","s4"],["t47","นางสาวกฤติกา แก้วเขียว","ครูชำนาญการ","s1"],["t32","นายทวีชัย เทียมอ่อน","ครูชำนาญการ","s5"],["t23","นายพินิจ โคตะมะ","ครูชำนาญการ","s8"],["t48","นางสาววรนุช ปัญญาสิทธิ์","ครูชำนาญการ","s4"],["t19","นายชาตรี ล้อมกลาง","ครูชำนาญการ","s8"],["t27","นายชัยกร แพไธสง","ครูชำนาญการ","s6"],["t08","นายณัฐวุฒิ เพลียขุนทด","ครูชำนาญการ","s6"],["t09","นายอาคเนย์ มณีเทียนทอง","ครูชำนาญการ","s3"],["t18","ว่าที่ ร.ต.สุรเทพ แก้วเพชรพงษ์","ครูชำนาญการ","s3"],["t55","นางสาวปรีนัฐญา รากกระโทก","ครูชำนาญการ","s6"],["t38","นางสาวสุพัตรา สืบสีสุก","ครูชำนาญการ","s3"],["t14","นายนภัทร ไชยขันธุ์","ครูชำนาญการ","s3"],["t53","นายจิราวัฒน์ ดุงโคกกรวด","ครู","s6"],["t36","นายชัยภัทร ไชยบิน","ครู","s3"],["t25","นายวรเดช แว่นดำ","ครู","s5"],["t24","นายปฏิภาณ รอดเข็ม","ครู","s7"],["t13","นางสาวมินตรา นนกระโทก","ครู",""],["t33","นางสาวพลอยไพลิน ปลัดศรีช่วย","ครู","s5"],["t67","นายสรรค์ สุดเฉลียว","ครู","s7"],["t49","นางสาววิชุตา อุทธา","ครู","s1"],["t51","นางสาวพัชรี เจิมกระโทก","ครู","s2"],["t50","นางสาวโสภณา ภาเรือง","ครู","s8"],["t30","นายกลศึก พันธุ","ครู","s2"],["t42","นายธราภัท พิธากรณ์","ครู","s1"],["t46","นางสาวสิริยากร อินทร์สอน","ครู","s8"],["t20","นางสาวสุภาวดี ศรฐิติการ","ครู","s3"],["t11","นางสาวภาติยา อารี","ครู","s7"],["t37","นายชานน ชาญประโคน","ครูผู้ช่วย","s3"],["t43","นางสาววนิชา ชูพลกรัง","ครูผู้ช่วย","s4"],["t44","นางสาวเฟื่องฟ้า ลาน้ำเที่ยง","ครูผู้ช่วย","s4"],["t16","นางสาวกุลณดา บุญมี","ครูผู้ช่วย","s3"],["t34","นายธีรไนย รินลา","ครูผู้ช่วย","s5"],["t35","นายปฏิมากร แก่นแก้ว","ครูผู้ช่วย","s5"],["t64","นางปาริชาติ ปร๋อกระโทก","พนักงานราชการ","s6"],["t45","นางอรทัย วิชาชาติ","พนักงานราชการ","s3"],["t40","นายนิวัฒน์ นุชสาย","พนักงานราชการ","s5"],["t52","นางสาวกัญญาณัฐ มหาอุ่ม","ครูอัตราจ้าง","s4"],["t66","นายพสิษฐ์ รุ่งศิริธนวัฒน์","พนักงานธุรการ",""],["t22","Mr.Kelvin Melckzedeck Minja","ครูอัตราจ้าง","s8"],["t21","นางสาวนิภาภัทร ทองโคกกรวด","ครูอัตราจ้าง","s8"],["t65","นายกรวิชญ์ เสริมพงษ์","ครูอัตราจ้าง","s4"],["t41","นายกฤษยาพร ครุฑวิชิต","ครูอัตราจ้าง","s7"],["t58","นายสมชิด ผางกระโทก","ช่างครุภัณฑ์ 3",""],["t57","นายบุญธรรม คล่องใจ","ช่างไม้ 4",""],["t59","นายณรงค์ วงศ์อนุ","ลูกจ้างชั่วคราว",""],["t60","นายกิตติกร ดอกกระโทก","พนักงานขับรถ",""],["t61","นายภานุพงษ์ พรเพ็ง","ยาม",""],["t62","นางสาวสิริลักษณ์ ดวงศรี","แม่บ้าน",""],["t68","นางจำเนียร กล้าหาญ","แม่บ้าน",""]];
if(S.stfv!==2569){const NEWU={t67:{d:'stu',title:'ครู'},t68:{d:'gen',title:'แม่บ้าน'}};
  STF2569.forEach(([id,n,rk,sb])=>{let u=un(id);if(!u){u={id,n,title:NEWU[id].title,d:NEWU[id].d,r:['staff'],vd:[],sd:[],ad:[],s:'',rank:'',on:true,em:id+'@school.ac.th',sig:''};S.users.push(u)}
    u.n=n;const st=/พนักงานธุรการ|ช่าง|ลูกจ้าง|ขับรถ|ยาม|แม่บ้าน/.test(rk),ex=u.r.includes('dir')||u.r.includes('vice');
    if(ex){u.typ='exe'}else if(st){u.typ='stf';u.rank=rk;u.pos=/ธุรการ/.test(rk)?'เจ้าหน้าที่ธุรการ':'นักการภารโรง'}else{u.typ=u.typ==='exe'?'exe':'tch';u.rank=rk;u.pos=['ครูผู้ช่วย','พนักงานราชการ','ครูอัตราจ้าง'].includes(rk)?rk:'ครู'}
    if(!ex&&!st){u.s=sb;S.subs.forEach(x=>{x.mem=x.mem.filter(i=>i!==u.id);if(x.id===sb)x.mem.push(u.id)})}});
  S.stfv=2569;S.typd=1;save()}
if(!S.cal)S.cal=calSeed();
if(S.rooms&&!S.rooms.some(r=>r.n==='โดมอเนกประสงค์'))S.rooms.push({id:'r5',n:'โดมอเนกประสงค์',cap:500,c:'#7c3aed'});
if(!S.tt)S.tt=ttSeed();
if(!S.tt.rtypes)S.tt.rtypes=RTDEF.map(x=>x.slice());
if(!S.tt.rtv){S.tt.rooms.forEach(r=>{if(!r.t)r.t=/คอม/.test(r.n)?'com':'cls'});S.tt.courses.forEach(c=>{if(c.need===undefined)c.need=TTCOMRE.test(c.name)?'com':''});S.tt.rtv=1}
if(S.tt.pub&&!S.tt.pubs){const v={id:'v'+Date.now().toString(36),term:S.tt.term,at:S.tt.pub.at,by:'',slots:JSON.parse(JSON.stringify(S.tt.pub.slots)),data:ttSnapData(S.tt)};S.tt.pubs=[v];S.tt.pub.vid=v.id;const h=(S.tt.hist||[]).find(x=>x.term===S.tt.term);if(h)h.vid=v.id}
if(S.tt.pub&&!(S.tt.hist||[]).some(h=>h.term===S.tt.term))ttArchive();
if(!S.typd){S.users.forEach(u=>{if(['t56','t57','t58','t59','t60','t61','t62','t63','t64','t65','t66'].includes(u.id))u.typ='stf';else if(!u.typ)u.typ=typOf(u)});S.typd=1;save()}
window.NPW={get S(){return S},set S(v){S=v},KEY,me:()=>S.me,render:()=>render(),toast:t=>toast(t),onSave:null};
render();
setTimeout(()=>sigTrimAll().catch(()=>{}),400);
}
