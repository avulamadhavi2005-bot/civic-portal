// ─── SHARED DATA STORE ───
const CIVICVOICE = (() => {

  const CATEGORIES = ['Road Issue','Water Problem','Electricity','Sanitation','Public Safety','Garbage','Park / Recreation','Other'];
  const DEPARTMENTS = ['Public Works','Water Authority','Electricity Board','Sanitation Dept','Police Dept','Waste Management','Parks & Recreation','General Administration'];

  const DEFAULT_COMPLAINTS = [
    {id:'CMP-001',title:'Pothole on Main Street near Bus Stop',cat:'Road Issue',desc:'Large pothole causing vehicle damage, approximately 50cm wide and 15cm deep. Dangerous for two-wheelers and has been present for 3 weeks.',loc:'Main Street, Sector 5',status:'In Progress',priority:'High',userId:1,user:'Arun Kumar',dept:'Public Works',date:'2026-03-10',updated:'2026-03-14',img:null,
      timeline:[
        {event:'Complaint Filed',time:'Mar 10, 9:12 AM',icon:'📝',bg:'#E8F1F8'},
        {event:'Assigned to Public Works',time:'Mar 11, 10:30 AM',icon:'📋',bg:'#E8F1F8'},
        {event:'Field inspection completed',time:'Mar 13, 2:00 PM',icon:'🔍',bg:'#F5EDE0'},
        {event:'Repair work started',time:'Mar 14, 8:00 AM',icon:'🔨',bg:'#E8F5EE'},
      ]},
    {id:'CMP-002',title:'Water supply disruption in Colony B',cat:'Water Problem',desc:'No water supply for 2 days in blocks 12-18 of Colony B. Residents severely affected, especially elderly and children.',loc:'Colony B, Blocks 12-18',status:'Pending',priority:'High',userId:2,user:'Priya Sharma',dept:null,date:'2026-03-12',updated:'2026-03-12',img:null,
      timeline:[{event:'Complaint Filed',time:'Mar 12, 7:45 AM',icon:'📝',bg:'#E8F1F8'}]},
    {id:'CMP-003',title:'Street lights not working on Gandhi Road',cat:'Electricity',desc:'5 consecutive street lights non-functional on Gandhi Road creating unsafe conditions at night for pedestrians and vehicles.',loc:'Gandhi Road, near Temple',status:'Resolved',priority:'Medium',userId:3,user:'Rahul Verma',dept:'Electricity Board',date:'2026-03-05',updated:'2026-03-13',img:null,
      timeline:[
        {event:'Complaint Filed',time:'Mar 5, 6:30 PM',icon:'📝',bg:'#E8F1F8'},
        {event:'Assigned to Electricity Board',time:'Mar 6, 9:00 AM',icon:'📋',bg:'#E8F1F8'},
        {event:'Inspection done',time:'Mar 8, 11:00 AM',icon:'🔍',bg:'#F5EDE0'},
        {event:'Lights repaired and resolved',time:'Mar 13, 4:00 PM',icon:'✅',bg:'#E8F5EE'},
      ]},
    {id:'CMP-004',title:'Overflowing sewage near Central Market',cat:'Sanitation',desc:'Sewage overflow near central market entrance causing serious health hazard and foul smell. Affecting business and pedestrian traffic.',loc:'Central Market, Entry Gate',status:'Pending',priority:'High',userId:4,user:'Meena Joshi',dept:null,date:'2026-03-14',updated:'2026-03-14',img:null,
      timeline:[{event:'Complaint Filed',time:'Mar 14, 11:20 AM',icon:'📝',bg:'#E8F1F8'}]},
    {id:'CMP-005',title:'Garbage pile-up in Sector 7 Block C',cat:'Garbage',desc:'Garbage not collected for past 4 days causing hygiene issues and attracting stray animals. Multiple resident complaints.',loc:'Sector 7, Block C',status:'In Progress',priority:'Medium',userId:1,user:'Arun Kumar',dept:'Waste Management',date:'2026-03-11',updated:'2026-03-15',img:null,
      timeline:[
        {event:'Complaint Filed',time:'Mar 11, 3:00 PM',icon:'📝',bg:'#E8F1F8'},
        {event:'Assigned to Waste Management',time:'Mar 12, 10:00 AM',icon:'📋',bg:'#E8F1F8'},
        {event:'Partial collection done',time:'Mar 15, 8:30 AM',icon:'🔨',bg:'#F5EDE0'},
      ]},
    {id:'CMP-006',title:'Broken playground equipment at City Park',cat:'Park / Recreation',desc:'Swings and slides in children\'s park are damaged and broken, posing safety risks for children.',loc:'City Park, Sector 3',status:'Resolved',priority:'Low',userId:2,user:'Priya Sharma',dept:'Parks & Recreation',date:'2026-03-08',updated:'2026-03-12',img:null,
      timeline:[
        {event:'Complaint Filed',time:'Mar 8, 10:00 AM',icon:'📝',bg:'#E8F1F8'},
        {event:'Assigned to Parks & Recreation',time:'Mar 9, 9:00 AM',icon:'📋',bg:'#E8F1F8'},
        {event:'Equipment repaired and resolved',time:'Mar 12, 1:00 PM',icon:'✅',bg:'#E8F5EE'},
      ]},
  ];

  const DEFAULT_USERS = [
    {id:1,name:'Arun Kumar',email:'arun@email.com',phone:'9876543210',role:'citizen',joined:'Jan 2026',initials:'AK'},
    {id:2,name:'Priya Sharma',email:'priya@email.com',phone:'9812345678',role:'citizen',joined:'Feb 2026',initials:'PS'},
    {id:3,name:'Rahul Verma',email:'rahul@email.com',phone:'9823456789',role:'citizen',joined:'Mar 2026',initials:'RV'},
    {id:4,name:'Meena Joshi',email:'meena@email.com',phone:'9834567890',role:'citizen',joined:'Mar 2026',initials:'MJ'},
  ];

  // LocalStorage helpers
  function load(key, def) {
    try { const v = localStorage.getItem('cv_'+key); return v ? JSON.parse(v) : def; }
    catch(e){ return def; }
  }
  function save(key, val) {
    try { localStorage.setItem('cv_'+key, JSON.stringify(val)); } catch(e){}
  }

  return {
    CATEGORIES, DEPARTMENTS,
    getComplaints: () => load('complaints', DEFAULT_COMPLAINTS),
    saveComplaints: (c) => save('complaints', c),
    getUsers: () => load('users', DEFAULT_USERS),
    saveUsers: (u) => save('users', u),
    getSession: () => load('session', null),
    setSession: (u) => save('session', u),
    clearSession: () => localStorage.removeItem('cv_session'),
    getNotifCount: () => load('notifCount', 3),
    setNotifCount: (n) => save('notifCount', n),

    // Helpers
    statusBadge(s) {
      const map = {'Pending':'badge-pending','In Progress':'badge-progress','Resolved':'badge-resolved'};
      return `<span class="badge ${map[s]||'badge-pending'}"><span class="dot"></span>${s}</span>`;
    },
    priorityBadge(p) {
      const map = {'High':'badge-high','Medium':'badge-medium','Low':'badge-low'};
      return `<span class="badge ${map[p]||'badge-medium'}">${p}</span>`;
    },
    catClass(cat) {
      const map = {'Road Issue':'cat-road','Water Problem':'cat-water','Electricity':'cat-elec','Sanitation':'cat-san','Garbage':'cat-san','Park / Recreation':'cat-san','Public Safety':'cat-road'};
      return map[cat]||'cat-other';
    },
    catSelect() {
      return this.CATEGORIES.map(c=>`<option value="${c}">${c}</option>`).join('');
    },
    deptSelect(current='') {
      return `<option value="">Select department...</option>` + this.DEPARTMENTS.map(d=>`<option value="${d}" ${current===d?'selected':''}>${d}</option>`).join('');
    },
    now() {
      return new Date().toLocaleString('en-IN',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'});
    },
    today() {
      return new Date().toISOString().split('T')[0];
    },
    nextId(complaints) {
      const nums = complaints.map(c=>parseInt(c.id.replace('CMP-',''))||0);
      return 'CMP-' + String(Math.max(...nums,0)+1).padStart(3,'0');
    }
  };
})();

// ─── SHARED UI UTILITIES ───
function showToast(msg, duration=2800) {
  let t = document.getElementById('globalToast');
  if(!t){ t=document.createElement('div'); t.id='globalToast'; t.className='toast'; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(()=>t.classList.remove('show'), duration);
}

function buildSidebar(activePage, userRole, userName, userInitials) {
  const isAdmin = userRole === 'admin';
  const avatar = isAdmin ? 'avatar-green' : 'avatar-blue';
  const roleLabel = isAdmin ? 'Administrator' : 'Citizen';
  const notifCount = CIVICVOICE.getNotifCount();
  const pendingCount = CIVICVOICE.getComplaints().filter(c=>c.status==='Pending').length;

  const navItems = isAdmin ? `
    <div class="nav-section">Overview</div>
    <a href="admin-dashboard.html" class="nav-item ${activePage==='admin-dashboard'?'active':''}">
      <svg viewBox="0 0 16 16" fill="currentColor"><path d="M1 9L8 2l7 7v5a1 1 0 01-1 1H2a1 1 0 01-1-1V9z"/></svg>Dashboard
    </a>
    <div class="nav-section">Management</div>
    <a href="admin-complaints.html" class="nav-item ${activePage==='admin-complaints'?'active':''}">
      <svg viewBox="0 0 16 16" fill="currentColor"><path d="M2 2h12v9H9l-3 3v-3H2V2z"/></svg>All Complaints
      ${pendingCount>0?`<span class="nav-badge">${pendingCount}</span>`:''}
    </a>
    <a href="admin-users.html" class="nav-item ${activePage==='admin-users'?'active':''}">
      <svg viewBox="0 0 16 16" fill="currentColor"><path d="M5 7a3 3 0 100-6 3 3 0 000 6zm8 4v1H2v-1c0-2.2 3-3 5-3s3 .8 3 3zM11 4a2 2 0 110 4 2 2 0 010-4zm3 7v1h-2v-1c0-.8-.3-1.5-.8-2A3 3 0 0114 11z"/></svg>Users
    </a>
    <div class="nav-section">System</div>
    <a href="notifications.html" class="nav-item ${activePage==='notifications'?'active':''}">
      <svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1a5 5 0 00-5 5v2l-2 2v1h14v-1l-2-2V6A5 5 0 008 1zm-1 13h2a1 1 0 01-2 0z"/></svg>Notifications
      ${notifCount>0?`<span class="nav-badge">${notifCount}</span>`:''}
    </a>
    <a href="submit-complaint.html" class="nav-item ${activePage==='submit-complaint'?'active':''}">
      <svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1v14M1 8h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>New Complaint
    </a>
  ` : `
    <div class="nav-section">Citizen Portal</div>
    <a href="user-dashboard.html" class="nav-item ${activePage==='user-dashboard'?'active':''}">
      <svg viewBox="0 0 16 16" fill="currentColor"><path d="M1 9L8 2l7 7v5a1 1 0 01-1 1H2a1 1 0 01-1-1V9z"/></svg>My Dashboard
    </a>
    <a href="submit-complaint.html" class="nav-item ${activePage==='submit-complaint'?'active':''}">
      <svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1v14M1 8h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>Submit Complaint
    </a>
    <div class="nav-section">Account</div>
    <a href="notifications.html" class="nav-item ${activePage==='notifications'?'active':''}">
      <svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1a5 5 0 00-5 5v2l-2 2v1h14v-1l-2-2V6A5 5 0 008 1zm-1 13h2a1 1 0 01-2 0z"/></svg>Notifications
      ${notifCount>0?`<span class="nav-badge">${notifCount}</span>`:''}
    </a>
  `;

  return `
  <div class="sidebar" id="sidebar">
    <div class="sidebar-brand">
      <div class="brand-icon">
        <svg viewBox="0 0 24 24"><path d="M12 2L3 9v12h7v-6h4v6h7V9L12 2z"/></svg>
      </div>
      <div class="brand-name">CivicVoice</div>
      <div class="brand-tag">Complaint Management Portal</div>
    </div>
    <div class="sidebar-nav">${navItems}</div>
    <div class="sidebar-footer">
      <div class="user-pill">
        <div class="avatar ${avatar}">${userInitials}</div>
        <div class="avatar-text">
          <div class="avatar-name">${userName}</div>
          <div class="avatar-role">${roleLabel}</div>
        </div>
      </div>
      <div class="nav-item" onclick="logout()" style="color:var(--red)">
        <svg viewBox="0 0 16 16" fill="currentColor" width="16" height="16"><path d="M10 3l4 5-4 5M14 8H6M6 1H2v14h4" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>
        Sign Out
      </div>
    </div>
  </div>
  <div class="sidebar-overlay" id="sidebarOverlay" onclick="closeSidebar()"></div>`;
}

function buildTopbar(title, userInitials, userRole) {
  const notifCount = CIVICVOICE.getNotifCount();
  const avatar = userRole === 'admin' ? 'avatar-green' : 'avatar-blue';
  return `
  <div class="topbar">
    <div class="topbar-left">
      <button id="menuToggle" onclick="toggleSidebar()" aria-label="Menu">
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" width="16" height="16">
          <path d="M2 4h12M2 8h12M2 12h12"/>
        </svg>
      </button>
      <div class="topbar-title">${title}</div>
    </div>
    <div class="topbar-actions">
      <a href="notifications.html" class="notif-btn" title="Notifications">
        <svg viewBox="0 0 16 16" fill="currentColor" width="16" height="16"><path d="M8 1a5 5 0 00-5 5v2l-2 2v1h14v-1l-2-2V6A5 5 0 008 1zm-1 13h2a1 1 0 01-2 0z"/></svg>
        ${notifCount>0?`<span class="notif-badge">${notifCount}</span>`:''}
      </a>
      <div class="avatar ${avatar}" style="cursor:default">${userInitials}</div>
    </div>
  </div>`;
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('mobile-open');
  document.getElementById('sidebarOverlay').classList.toggle('show');
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('mobile-open');
  document.getElementById('sidebarOverlay').classList.remove('show');
}
function logout() {
  CIVICVOICE.clearSession();
  window.location.href = 'index.html';
}
function requireAuth(expectedRole) {
  const session = CIVICVOICE.getSession();
  if(!session) { window.location.href='index.html'; return null; }
  if(expectedRole && session.role !== expectedRole) {
    window.location.href = session.role==='admin' ? 'admin-dashboard.html' : 'user-dashboard.html';
    return null;
  }
  return session;
}
