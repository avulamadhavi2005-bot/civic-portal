# CivicVoice – Public Complaint Management Portal

A fully client-side HTML/CSS/JavaScript web application for managing public complaints.
No server or installation required — just open in a browser!

---

## 📁 File Structure

```
civicvoice/
├── index.html               ← Login & Registration page (START HERE)
├── user-dashboard.html      ← Citizen dashboard
├── submit-complaint.html    ← Submit new complaint
├── complaint-detail.html    ← View complaint details & timeline
├── admin-dashboard.html     ← Admin overview dashboard
├── admin-complaints.html    ← Admin complaint management
├── admin-users.html         ← Admin user management
├── notifications.html       ← Notifications center
├── css/
│   └── style.css            ← All styles
└── js/
    ├── app.js               ← Data, utilities, localStorage DB
    └── layout.js            ← Sidebar & topbar layout component
```

---

## 🚀 How to Run

### Option 1 — Direct open (simplest)
Double-click `index.html` to open in your browser.

### Option 2 — Local server (recommended for best experience)
If you have Python installed:
```bash
cd civicvoice
python -m http.server 8080
```
Then open: http://localhost:8080

If you have Node.js:
```bash
npx serve civicvoice
```

---

## 🔐 Demo Credentials

### Citizen Login
- Click **Sign In** tab → **Citizen** role
- Email: `arun@email.com` (or any email)
- Password: any password

### Admin Login
- Click **Sign In** tab → **Administrator** role
- Email: any email
- Password: any password

---

## ✅ Features Included

### 1. User Authentication
- Login page with role selection (Citizen / Admin)
- Registration form (Name, Email, Phone, Password)
- Password validation & confirmation
- Forgot password flow
- Session persistence via localStorage

### 2. Citizen Dashboard
- Stats: Total, Pending, In Progress, Resolved
- Full complaint history table
- Status tracking with color badges
- Recent notifications

### 3. Complaint Submission
- Title, Category (8 types), Priority
- Detailed description, Location
- Image/document upload preview
- Auto-generated date & time
- Form validation

### 4. Admin Dashboard
- Overview stats (total, pending, in progress, resolved)
- Complaints by category with progress bars
- High priority alerts
- Recent activity table

### 5. Admin Complaint Management
- View ALL complaints in a sortable table
- Filter by status, category, priority
- Full-text search
- Update complaint status with notes
- Assign to departments (8 departments)
- Archive/delete complaints
- Inline action buttons

### 6. Complaint Detail View
- Full complaint info with metadata
- Status + timeline history
- Admin actions: Update Status, Assign Dept, Archive
- Auto-updated timeline entries

### 7. Admin User Management
- View all registered citizens
- Complaint count per user (total, pending, resolved)
- Click to view user's complaints inline

### 8. Notification Center
- Unread/read notification states
- Mark all as read
- Notification preference toggles
- Different icons per notification type

---

## 💾 Data Storage

All data is stored in the browser's **localStorage**:
- `cv_complaints` — complaint records
- `cv_users` — registered users
- `cv_session` — current login session

Data persists between page refreshes. To reset all data:
Open browser DevTools → Application → Local Storage → Clear All

---

## 🎨 Tech Stack

- **HTML5** — semantic structure
- **CSS3** — custom properties, grid, flexbox, animations
- **Vanilla JavaScript** — no frameworks, no dependencies
- **localStorage** — client-side database
- **Google Fonts** — Fraunces (serif) + DM Sans

---

## 📱 Responsive Design

- ✅ Desktop (1200px+)
- ✅ Tablet (768px)
- ✅ Mobile (480px)
- Collapsible sidebar on mobile
