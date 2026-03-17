// ============================================
//  CivicVoice - Layout Components
// ============================================

function renderLayout(pageId, pageTitle, contentHtml) {
  const db = loadDB();
  const user = db.session;
  if (!user) { window.location.href = 'index.html'; return; }

  const isAdmin = user.role === 'admin';
  const complaints = db.complaints;
  const pendingCount = complaints.filter(c => c.status === 'Pending').length;

  const adminNav = `
    <div class="nav-section">Overview</div>
    <a class="nav-item" href="admin-dashboard.html">
      <svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1L1 7h2v7h4v-4h2v4h4V7h2L8 1z"/></svg>
      Dashboard
    </a>
    <div class="nav-section">Management</div>
    <a class="nav-item" href="admin-complaints.html">
      <svg viewBox="0 0 16 16" fill="currentColor"><path d="M2 2h12v9H9l-3 3v-3H2V2z"/></svg>
      All Complaints
      ${pendingCount > 0 ? `<span class="nav-badge">${pendingCount}</span>` : ''}
    </a>
    <a class="nav-item" href="admin-users.html">
      <svg viewBox="0 0 16 16" fill="currentColor"><path d="M5 7a3 3 0 100-6 3 3 0 000 6zm8 4v1H2v-1c0-2.2 3-3 5-3s3 .8 3 3zM11 4a2 2 0 110 4 2 2 0 010-4zm3 7v1h-2v-1c0-.8-.3-1.5-.8-2A3 3 0 0114 11z"/></svg>
      User Management
    </a>
    <div class="nav-section">System</div>
    <a class="nav-item" href="notifications.html">
      <svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1a5 5 0 00-5 5v2l-2 2v1h14v-1l-2-2V6A5 5 0 008 1zm-1 13h2a1 1 0 01-2 0z"/></svg>
      Notifications
      <span class="nav-badge">3</span>
    </a>
  `;

  const citizenNav = `
    <div class="nav-section">Citizen Portal</div>
    <a class="nav-item" href="user-dashboard.html">
      <svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1L1 7h2v7h4v-4h2v4h4V7h2L8 1z"/></svg>
      My Dashboard
    </a>
    <a class="nav-item" href="submit-complaint.html">
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M8 2v12M2 8h12"/></svg>
      Submit Complaint
    </a>
    <div class="nav-section">Account</div>
    <a class="nav-item" href="notifications.html">
      <svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1a5 5 0 00-5 5v2l-2 2v1h14v-1l-2-2V6A5 5 0 008 1zm-1 13h2a1 1 0 01-2 0z"/></svg>
      Notifications
      <span class="nav-badge">2</span>
    </a>
  `;

  const avatarInitials = user.avatar || user.name.split(' ').map(x => x[0]).join('').toUpperCase();

  document.body.innerHTML = `
    <div class="app">
      <div class="sidebar-overlay" id="sidebar-overlay" onclick="closeSidebar()"></div>
      <nav class="sidebar" id="sidebar">
        <div class="sidebar-brand">
          <div class="brand-icon">
            <svg viewBox="0 0 24 24" fill="white" width="20" height="20"><path d="M12 2L3 9v12h7v-6h4v6h7V9L12 2z"/></svg>
          </div>
          <div class="brand-name">CivicVoice</div>
          <div class="brand-tag">Complaint Management Portal</div>
        </div>
        <div class="sidebar-nav">
          ${isAdmin ? adminNav : citizenNav}
        </div>
        <div class="sidebar-footer">
          <div class="user-pill">
            <div class="avatar ${isAdmin ? 'avatar-green' : 'avatar-blue'}">${avatarInitials}</div>
            <div class="avatar-text">
              <div class="avatar-name">${user.name}</div>
              <div class="avatar-role">${isAdmin ? 'Administrator' : 'Citizen'}</div>
            </div>
          </div>
          <a class="nav-item" href="index.html" onclick="localStorage.removeItem('cv_session')">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M10 3l4 5-4 5M14 8H6M6 1H2v14h4"/></svg>
            Sign out
          </a>
        </div>
      </nav>

      <div class="main">
        <div class="topbar">
          <div style="display:flex;align-items:center;gap:12px">
            <button class="icon-btn" onclick="toggleSidebar()" title="Menu">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" width="14" height="14"><path d="M1 4h14M1 8h14M1 12h14"/></svg>
            </button>
            <div class="topbar-title">${pageTitle}</div>
          </div>
          <div class="topbar-actions">
            <a href="notifications.html" class="icon-btn" title="Notifications">
              <svg viewBox="0 0 16 16" fill="currentColor" width="14" height="14"><path d="M8 1a5 5 0 00-5 5v2l-2 2v1h14v-1l-2-2V6A5 5 0 008 1zm-1 13h2a1 1 0 01-2 0z"/></svg>
            </a>
            <div class="avatar avatar-blue" title="${user.name}" style="cursor:default">${avatarInitials}</div>
          </div>
        </div>
        <div id="page-content">
          ${contentHtml}
        </div>
      </div>
    </div>
    <div class="toast" id="toast"></div>
  `;

  setActiveNav();
}
