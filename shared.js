/* ════════════════════════════════════════
   AuditPro — Shared Data & Utilities
   Include this in every page
════════════════════════════════════════ */

// ── SHIFTS ──
const SHIFTS=[
  {name:'Shift 1',time:'6:00 AM – 2:00 PM',incharge:'Rajesh Kumar'},
  {name:'Shift 2',time:'2:00 PM – 10:00 PM',incharge:'Venkat Subbu'},
  {name:'Shift 3',time:'10:00 PM – 6:00 AM',incharge:'Murugan A.'}
];

// ── MACHINE MASTER DATA ──
const MACHINE_DB={};
const L1=[1,3,5,7,9,11,13,15,17,19,21,23,25,27,29,31,33,35,37,39];
const L1_SETTERS=['Ganesh R.','Ganesh R.','Ganesh R.','Ganesh R.','Ganesh R.','Selvam K.','Selvam K.','Selvam K.','Selvam K.','Selvam K.','Prabhu M.','Prabhu M.','Prabhu M.','Prabhu M.','Prabhu M.','Dinesh A.','Dinesh A.','Dinesh A.','Dinesh A.','Dinesh A.'];
const L1_OPS=['Kumar M.','Kumar M.','Ravi T.','Ravi T.','Mani S.','Mani S.','Sathish K.','Sathish K.','Babu N.','Babu N.','Pradeep R.','Pradeep R.','Vinoth M.','Vinoth M.','Suresh V.','Suresh V.','Arun P.','Arun P.','Deepak S.','Deepak S.'];
L1.forEach((m,i)=>MACHINE_DB[m]={grp:'Group 1',line:'Line 1',cat:'Hision VMC',setter:L1_SETTERS[i],op:L1_OPS[i]});

const L2=[2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40];
const L2_SETTERS=['Arun B.','Arun B.','Arun B.','Arun B.','Arun B.','Siva C.','Siva C.','Siva C.','Siva C.','Siva C.','Nanda K.','Nanda K.','Nanda K.','Nanda K.','Nanda K.','Harish T.','Harish T.','Harish T.','Harish T.','Harish T.'];
const L2_OPS=['Moorthy K.','Moorthy K.','Natarajan S.','Natarajan S.','Kannan M.','Kannan M.','Selvakumar P.','Selvakumar P.','Periyasamy R.','Periyasamy R.','Anbarasan K.','Anbarasan K.','Sugumar T.','Sugumar T.','Pandi S.','Pandi S.','Manikandan R.','Manikandan R.','Palani S.','Palani S.'];
L2.forEach((m,i)=>MACHINE_DB[m]={grp:'Group 2',line:'Line 2',cat:'Hision VMC',setter:L2_SETTERS[i],op:L2_OPS[i]});

const L3=[41,43,45,47,49,51,53,55,57,59,61,63,65,67,69];
const L3_SETTERS=['Raja M.','Raja M.','Raja M.','Raja M.','Raja M.','Senthil P.','Senthil P.','Senthil P.','Senthil P.','Senthil P.','Gokul R.','Gokul R.','Gokul R.','Gokul R.','Gokul R.'];
const L3_OPS=['Sekar M.','Sekar M.','Sundaram K.','Sundaram K.','Saravanan P.','Saravanan P.','Chelladurai R.','Chelladurai R.','Thangavel S.','Thangavel S.','Velmurugan M.','Velmurugan M.','Subramani K.','Subramani K.','Palanivel S.'];
L3.forEach((m,i)=>MACHINE_DB[m]={grp:'Group 2',line:'Line 3',cat:'Union MT',setter:L3_SETTERS[i],op:L3_OPS[i]});

const L4=[42,44,46,48,50,52,54,56,58,60,62,64,66,68,70];
const L4_SETTERS=['Karthik S.','Karthik S.','Karthik S.','Karthik S.','Karthik S.','Ramesh V.','Ramesh V.','Ramesh V.','Ramesh V.','Ramesh V.','Suresh P.','Suresh P.','Suresh P.','Suresh P.','Suresh P.'];
const L4_OPS=['Ramasamy T.','Ramasamy T.','Sundaresan P.','Sundaresan P.','Arockiam K.','Arockiam K.','Muthu S.','Muthu S.','Aravind K.','Aravind K.','Murugan T.','Murugan T.','Vijay R.','Vijay R.','Siva M.'];
L4.forEach((m,i)=>MACHINE_DB[m]={grp:'Group 1',line:'Line 4',cat:'Union MT',setter:L4_SETTERS[i],op:L4_OPS[i]});

const RD_G1=[73,76,78,79,81,84,85,87,88,89];
RD_G1.forEach((m,i)=>MACHINE_DB[m]={grp:'Group 1',line:'Robodrill',cat:'Robodrill',setter:i<5?'Vijay N.':'Mohan T.',op:'Balaji P.'});

const RD_G2=[71,72,74,75,77,80,82,83,86,90];
RD_G2.forEach((m,i)=>MACHINE_DB[m]={grp:'Group 2',line:'Robodrill',cat:'Robodrill',setter:i<5?'Pradeep R.':'Vinoth M.',op:'Gopi S.'});

function getMachineData(num){
  const n=parseInt(num);
  const d=MACHINE_DB[n]||{grp:'Unknown',line:'—',cat:'—',setter:'TBD',op:'TBD'};
  const hour=new Date().getHours();
  const shiftIdx=hour>=6&&hour<14?0:hour>=14&&hour<22?1:2;
  const shift=SHIFTS[shiftIdx];
  return{grp:d.grp,lineNo:d.line,cat:d.cat,setter:d.setter,op:d.op,shift};
}

// ── USERS ──
const USERS={
  admin:{name:'Ravi Shankar',role:'Plant Manager',initials:'RS',av:'av-b',email:'admin@acmemfg.in'},
  auditor:{name:'Rajesh Kumar',role:'6S Auditor · Shift 1',initials:'RK',av:'av-p',email:'auditor@acmemfg.in'}
};

// ── SESSION STATE (shared via sessionStorage) ──
function getSession(){try{return JSON.parse(sessionStorage.getItem('ap_session')||'{}')}catch{return{}}}
function setSession(data){sessionStorage.setItem('ap_session',JSON.stringify({...getSession(),...data}))}
function getAuditStore(){try{return JSON.parse(sessionStorage.getItem('ap_audits')||'{}')}catch{return{}}}
function saveAudit(mKey,data){const s=getAuditStore();s[mKey]=data;sessionStorage.setItem('ap_audits',JSON.stringify(s));}

// ── TOAST ──
let _toastT;
function toast(msg,type){
  let el=document.getElementById('_toast');
  if(!el){el=document.createElement('div');el.id='_toast';el.className='toast';document.body.appendChild(el);}
  el.textContent=msg;el.className='toast '+(type||'');
  clearTimeout(_toastT);
  requestAnimationFrame(()=>el.classList.add('show'));
  _toastT=setTimeout(()=>el.classList.remove('show'),3200);
}

// ── MODAL ──
function openMo(id){document.getElementById(id).classList.add('show')}
function closeMo(id){document.getElementById(id).classList.remove('show')}

// ── LAYOUT HELPERS ──
function buildSidebar(activePage){
  const sess=getSession();
  const user=USERS[sess.role]||USERS.admin;
  const pages=[
    {id:'dash',label:'Dashboard',icon:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',href:'dashboard.html'},
    {id:'audit',label:'New 6S Audit',icon:'<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',href:'audit.html'},
    {id:'machines',label:'Machine Map',icon:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',href:'machines.html',badge:'90',badgeCls:'g'},
    {id:'reports',label:'Reports',icon:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',href:'reports.html'},
    {id:'analytics',label:'Analytics',icon:'<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',href:'analytics.html'},
    {id:'issues',label:'Issues',icon:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/>',href:'issues.html',badge:'5'},
  ];
  const adminPages=[
    {id:'users',label:'Users & Roles',icon:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',href:'users.html'},
    {id:'settings',label:'Settings',icon:'<circle cx="12" cy="12" r="3"/><path d="M19.07 4.93l-1.41 1.41M4.93 4.93l1.41 1.41M12 2v2M12 20v2M2 12h2M20 12h2"/>',href:'settings.html'},
  ];
  const navItem=(p)=>`<a href="${p.href}" class="ni${p.id===activePage?' active':''}" style="text-decoration:none">
    <svg viewBox="0 0 24 24" style="width:15px;height:15px;flex-shrink:0;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round">${p.icon}</svg>
    ${p.label}
    ${p.badge?`<span class="ni-badge${p.badgeCls?' '+p.badgeCls:''}">${p.badge}</span>`:''}
  </a>`;
  const el=document.getElementById('sidebar');
  if(!el)return;
  el.innerHTML=`
    <div class="sb-brand">
      <div class="sb-logo"><svg viewBox="0 0 24 24" style="width:18px;height:18px;stroke:#fff;fill:none;stroke-width:2;stroke-linecap:round"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg></div>
      <div><div class="sb-name">AuditPro</div><div class="sb-ver">6S Factory · DEMO</div></div>
    </div>
    <div class="sb-nav">
      <div class="sb-sec">Main</div>
      ${pages.map(navItem).join('')}
      <div class="sb-sec">Admin</div>
      ${adminPages.map(navItem).join('')}
    </div>
    <div class="sb-foot">
      <div class="sb-user">
        <div class="av ${user.av}">${user.initials}</div>
        <div><div class="u-name">${user.name}</div><div class="u-role">${user.role}</div></div>
      </div>
    </div>`;
}

function buildMobileNav(activePage){
  const pages=[
    {id:'dash',label:'Home',icon:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',href:'dashboard.html'},
    {id:'audit',label:'Audit',icon:'<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',href:'audit.html'},
    {id:'machines',label:'Machines',icon:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',href:'machines.html'},
    {id:'reports',label:'Reports',icon:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',href:'reports.html'},
    {id:'issues',label:'Issues',icon:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/>',href:'issues.html'},
  ];
  const el=document.getElementById('mob-nav');
  if(!el)return;
  el.innerHTML=pages.map(p=>`
    <a href="${p.href}" class="mn-item${p.id===activePage?' active':''}" style="text-decoration:none">
      <svg viewBox="0 0 24 24" style="width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round">${p.icon}</svg>
      ${p.label}
    </a>`).join('');
}

// ── CHECK AUTH — redirect to login if not logged in ──
function requireAuth(){
  if(!getSession().role){window.location.href='index.html';return false;}
  return true;
}
