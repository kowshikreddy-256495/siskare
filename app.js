// ==========================================
// KALASALINGAM UNIVERSITY PORTAL - CORE LOGIC
// ==========================================

// --- MOCK DATABASE DEFINITIONS ---
const INITIAL_COURSES = [
  { code: 'CSE301', name: 'Artificial Intelligence & Machine Learning', dept: 'CSE', credits: 4, capacity: 60, enrolled: 45 },
  { code: 'CSE302', name: 'Database Management Systems', dept: 'CSE', credits: 3, capacity: 55, enrolled: 52 },
  { code: 'CSE303', name: 'Design and Analysis of Algorithms', dept: 'CSE', credits: 4, capacity: 50, enrolled: 48 },
  { code: 'CSE304', name: 'Software Engineering & Agile Methodologies', dept: 'CSE', credits: 3, capacity: 60, enrolled: 30 },
  { code: 'MAT301', name: 'Probability and Stochastic Processes', dept: 'MAT', credits: 4, capacity: 80, enrolled: 75 },
  { code: 'PHY301', name: 'Quantum Physics & Semiconductor Devices', dept: 'PHY', credits: 3, capacity: 40, enrolled: 38 },
  { code: 'CSE401', name: 'Cloud Computing & Virtualization', dept: 'CSE', credits: 3, capacity: 50, enrolled: 12 },
  { code: 'CSE402', name: 'Cryptography & Cyber Security', dept: 'CSE', credits: 4, capacity: 45, enrolled: 22 },
];

const INITIAL_STUDENTS = [
  {
    regno: '9921004001',
    name: 'Aditya K. S.',
    email: 'aditya.ks@gmail.com',
    phone: '+91 9876543210',
    password: 'password',
    department: 'B.Tech CSE (AI & DS)',
    year: '3rd Year',
    semester: '5th Semester',
    cgpa: 8.65,
    sgpa: 8.72,
    attendance: 88,
    hostel: 'Bhabha Hostel - Room 402',
    photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200',
    registeredCourses: ['CSE301', 'CSE302', 'CSE303', 'MAT301'],
    aadhar: '739600024469',
    batch: '2023',
    section: '23S07',
    dob: '19/08/2006',
    gender: 'Male',
    caste: '///',
    advisor: 'DR. J. JANE RUBEL ANGELINA (7010950702)',
    address: 'D.mruthyam jaya reddy\nwest godavari district attili road, moyyeru, near old society\nwest godavari district\nandhrapradesh\nIndia - 534134',
    grades: [
      { code: 'CSE201', name: 'Object Oriented Programming', credits: 3, grade: 'A+' },
      { code: 'CSE202', name: 'Data Structures', credits: 4, grade: 'O' },
      { code: 'MAT201', name: 'Discrete Mathematics', credits: 4, grade: 'A' },
      { code: 'ECE205', name: 'Digital Electronics', credits: 3, grade: 'B+' },
    ],
    fees: {
      balance: 24500,
      total: 125000,
      history: [
        { id: 'REC-2026-0041', date: '2026-02-10', amount: 100500, type: 'Tuition Fee Sem 5', status: 'Paid' }
      ]
    },
    gatePasses: [
      { id: 'GP-9912', purpose: 'Weekend Outing to Madurai', departDate: '2026-06-12', returnDate: '2026-06-14', status: 'Pending' },
      { id: 'GP-9854', purpose: 'Medical Checkup', departDate: '2026-05-18', returnDate: '2026-05-18', status: 'Approved' }
    ]
  },
  {
    regno: '9921004052',
    name: 'Priyanka Sen',
    email: 'priyanka.sen@gmail.com',
    phone: '+91 8765432109',
    password: 'password',
    department: 'B.Tech CSE (Cyber Security)',
    year: '3rd Year',
    semester: '5th Semester',
    cgpa: 9.12,
    sgpa: 9.30,
    attendance: 94,
    hostel: 'Kasturba Girls Hostel - Room 108',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    registeredCourses: ['CSE301', 'CSE302', 'CSE402', 'MAT301'],
    aadhar: '882100409823',
    batch: '2023',
    section: '23S08',
    dob: '12/11/2005',
    gender: 'Female',
    caste: 'General / Hindu',
    advisor: 'DR. R. CHITRA (9842100234)',
    address: 'Kasturba Girls Hostel\nAnand Nagar\nSrivilliputtur, Tamil Nadu\nIndia - 626126',
    grades: [
      { code: 'CSE201', name: 'Object Oriented Programming', credits: 3, grade: 'O' },
      { code: 'CSE202', name: 'Data Structures', credits: 4, grade: 'O' },
      { code: 'MAT201', name: 'Discrete Mathematics', credits: 4, grade: 'A+' },
      { code: 'ECE205', name: 'Digital Electronics', credits: 3, grade: 'O' },
    ],
    fees: {
      balance: 0,
      total: 125000,
      history: [
        { id: 'REC-2026-0042', date: '2026-02-12', amount: 125000, type: 'Full Payment Sem 5', status: 'Paid' }
      ]
    },
    gatePasses: [
      { id: 'GP-9905', purpose: 'Hackathon at IIT Madras', departDate: '2026-06-15', returnDate: '2026-06-19', status: 'Pending' }
    ]
  },
  {
    regno: '9921003012',
    name: 'Rohan Sharma',
    email: 'rohan.s@gmail.com',
    phone: '+91 7654321098',
    password: 'password',
    department: 'B.Tech ECE',
    year: '2nd Year',
    semester: '3rd Semester',
    cgpa: 7.42,
    sgpa: 7.50,
    attendance: 72,
    hostel: 'Bhabha Hostel - Room 112',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    registeredCourses: ['MAT301', 'PHY301'],
    aadhar: '662100309912',
    batch: '2024',
    section: '24S02',
    dob: '05/04/2007',
    gender: 'Male',
    caste: 'BC / OBC',
    advisor: 'DR. S. MURUGAN (9443209823)',
    address: 'Bhabha Hostel\nAnand Nagar\nSrivilliputtur, Tamil Nadu\nIndia - 626126',
    grades: [
      { code: 'ECE101', name: 'Basic Electronics', credits: 3, grade: 'B' },
      { code: 'MAT101', name: 'Calculus & Algebra', credits: 4, grade: 'C+' },
    ],
    fees: {
      balance: 45000,
      total: 110000,
      history: [
        { id: 'REC-2026-0012', date: '2026-02-05', amount: 65000, type: 'Partial Tuition Sem 3', status: 'Paid' }
      ]
    },
    gatePasses: []
  }
];

const MESS_MENU = {
  Monday: { breakfast: 'Idli, Sambar, Coconut Chutney', lunch: 'South Indian Meals, Sambar, Rasam, Kootu', snack: 'Samosa, Tea/Coffee', dinner: 'Chappati, Veg Kurma, Rice' },
  Tuesday: { breakfast: 'Pongal, Vada, Chutney', lunch: 'Veg Pulav, Onion Raitha, Potato Fry', snack: 'Puffs, Milk/Tea', dinner: 'Dosa, Tomato Chutney, Sambar' },
  Wednesday: { breakfast: 'Puri Masala, Chana', lunch: 'Egg Biryani (or Paneer Biryani), Raitha', snack: 'Biscuit, Green Tea/Coffee', dinner: 'Parotta, Veg/Chicken Gravy, Curd Rice' },
  Thursday: { breakfast: 'Rava Upma, Coconut Chutney', lunch: 'Rice, Karakuzhambu, Poriyal, Appalam', snack: 'Pakoda, Tea/Coffee', dinner: 'Chappati, Chana Masala, Rice' },
  Friday: { breakfast: 'Idli, Podi, Vadacurry', lunch: 'South Indian Meals, Drumstick Sambar, Curd', snack: 'Sundal, Tea/Coffee', dinner: 'Fried Rice, Gobi Manchurian' },
  Saturday: { breakfast: 'Aloo Paratha, Curd, Pickle', lunch: 'Rice, Tomato Pappu, Rasam, Beetroot Poriyal', snack: 'Bhaji, Tea/Coffee', dinner: 'Dosa, Chutney, Sambar' },
  Sunday: { breakfast: 'Semiya Bath, Chutney', lunch: 'Special Chicken/Paneer Biryani, Sweet, Raitha', snack: 'Cake, Tea/Milk', dinner: 'Chappati, Dal Fry, Rice' }
};

const TODAY_SCHEDULE = [
  { time: '09:00 AM', subject: 'Artificial Intelligence & ML', code: 'CSE301', room: 'B301 (B-Block)' },
  { time: '11:00 AM', subject: 'Database Management Systems', code: 'CSE302', room: 'B304 (B-Block)' },
  { time: '01:30 PM', subject: 'Design and Analysis of Algorithms', code: 'CSE303', room: 'Lab 5 (C-Block)' },
  { time: '03:30 PM', subject: 'Probability & Stochastic Processes', code: 'MAT301', room: 'B102 (B-Block)' }
];

// --- APP STATE ---
let currentSession = null; // { user: Object, role: 'student'|'admin' }
let studentsDb = [];
let coursesDb = [];

// ==========================================
// INITIALIZATION AND SYNC
// ==========================================
function initDb() {
  if (!localStorage.getItem('kare_students')) {
    localStorage.setItem('kare_students', JSON.stringify(INITIAL_STUDENTS));
  }
  if (!localStorage.getItem('kare_courses')) {
    localStorage.setItem('kare_courses', JSON.stringify(INITIAL_COURSES));
  }
  
  studentsDb = JSON.parse(localStorage.getItem('kare_students'));
  coursesDb = JSON.parse(localStorage.getItem('kare_courses'));
}

function saveDb() {
  localStorage.setItem('kare_students', JSON.stringify(studentsDb));
  localStorage.setItem('kare_courses', JSON.stringify(coursesDb));
}

// ==========================================
// TOAST NOTIFICATIONS MODULE
// ==========================================
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  let icon = '';
  if (type === 'success') {
    icon = `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`;
  } else if (type === 'error') {
    icon = `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`;
  } else if (type === 'warning') {
    icon = `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>`;
  } else {
    icon = `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`;
  }

  toast.innerHTML = `${icon} <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideOut 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3500);
}

// Add CSS for slideOut if not added in stylesheet
const styleElement = document.createElement('style');
styleElement.innerHTML = `
@keyframes slideOut {
  to { transform: translateX(120%); opacity: 0; }
}
`;
document.head.appendChild(styleElement);

// ==========================================
// SPA ROUTER / VIEW CHANGER
// ==========================================
function switchPortal(portalName) {
  const loginSection = document.getElementById('loginSection');
  const studentPortal = document.getElementById('studentPortal');
  const adminPortal = document.getElementById('adminPortal');

  loginSection.style.display = 'none';
  studentPortal.style.display = 'none';
  adminPortal.style.display = 'none';

  if (portalName === 'login') {
    loginSection.style.display = 'flex';
    document.title = 'KARE - Portal Login';
  } else if (portalName === 'student') {
    studentPortal.style.display = 'flex';
    document.title = 'KARE - Student Portal';
    renderStudentView();
  } else if (portalName === 'admin') {
    adminPortal.style.display = 'flex';
    document.title = 'KARE - Admin Control Panel';
    renderAdminView();
  }
}

function initNavigation() {
  // Student Navigation Links
  document.querySelectorAll('#studentPortal .nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const tabId = link.getAttribute('data-tab');
      activateTab('student', tabId, link);
    });
  });

  // Admin Navigation Links
  document.querySelectorAll('#adminPortal .nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const tabId = link.getAttribute('data-tab');
      activateTab('admin', tabId, link);
    });
  });
}

function activateTab(portal, tabId, navElement) {
  // Deactivate all content tabs of the portal
  document.querySelectorAll(`#${portal}Portal .tab-content`).forEach(tab => {
    tab.classList.remove('active');
  });
  // Deactivate all links
  document.querySelectorAll(`#${portal}Portal .nav-link`).forEach(link => {
    link.classList.remove('active');
  });

  // Activate targets
  document.getElementById(`${portal}-${tabId}`).classList.add('active');
  navElement.classList.add('active');

  // Page title change
  const titleMap = {
    dashboard: 'Dashboard Overview',
    academics: 'Academics & Grades',
    courses: 'Course Registration',
    billing: 'Fee Payments',
    hostel: 'Hostel & Amenities',
    profile: 'Student Profile & Digital ID',
    analytics: 'Analytics & Insights',
    directory: 'Student Directory',
    adminCourses: 'University Course Catalog',
    gatepass: 'Outing Gate Pass Approvals',
    adminGrades: 'Semester Grade Manager'
  };
  
  const headerTitle = document.querySelector(`#${portal}Portal .page-title-area h1`);
  if (headerTitle && titleMap[tabId]) {
    headerTitle.textContent = titleMap[tabId];
  }

  // Trigger sub-renderers if needed
  if (portal === 'student') {
    if (tabId === 'courses') renderStudentCourses();
    if (tabId === 'billing') renderStudentBilling();
    if (tabId === 'hostel') renderStudentHostel();
    if (tabId === 'profile') renderStudentProfile();
  } else if (portal === 'admin') {
    if (tabId === 'analytics') renderAdminAnalytics();
    if (tabId === 'directory') renderAdminDirectory();
    if (tabId === 'adminCourses') renderAdminCourses();
    if (tabId === 'gatepass') renderAdminGatepasses();
    if (tabId === 'adminGrades') renderAdminGrades();
  }
}

// ==========================================
// AUTHENTICATION MODULE
// ==========================================
function setupAuth() {
  const loginForm = document.getElementById('loginForm');
  const roleButtons = document.querySelectorAll('.login-tab-btn');
  let selectedRole = 'student';

  roleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      roleButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedRole = btn.getAttribute('data-role');
      
      const userInputLabel = document.querySelector('label[for="username"]');
      const userInput = document.getElementById('username');
      if (selectedRole === 'student') {
        userInputLabel.textContent = 'Student Register Number';
        userInput.placeholder = 'e.g., 9921004001';
      } else {
        userInputLabel.textContent = 'Admin Email Address';
        userInput.placeholder = 'e.g., admin@kalasalingam.ac.in';
      }
    });
  });

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('username').value.trim();
    const pass = document.getElementById('password').value;

    if (!user || !pass) {
      showToast('Please fill in all details', 'error');
      return;
    }

    // Trigger fake loading spinner
    const loader = document.getElementById('loadingOverlay');
    loader.classList.add('active');

    setTimeout(() => {
      loader.classList.remove('active');
      if (selectedRole === 'student') {
        const student = studentsDb.find(s => s.regno === user && s.password === pass);
        if (student) {
          currentSession = { user: student, role: 'student' };
          showToast(`Welcome back, ${student.name}!`, 'success');
          switchPortal('student');
        } else {
          showToast('Invalid student credentials', 'error');
        }
      } else {
        if (user === 'admin@kalasalingam.ac.in' && pass === 'admin') {
          currentSession = { user: { name: 'Portal Admin', email: user }, role: 'admin' };
          showToast('Authorized: Admin Session Started', 'success');
          switchPortal('admin');
        } else {
          showToast('Invalid administrator credentials', 'error');
        }
      }
    }, 1200);
  });

  // Demo badges clicking
  document.querySelectorAll('.demo-badge').forEach(badge => {
    badge.addEventListener('click', () => {
      const u = badge.getAttribute('data-u');
      const p = badge.getAttribute('data-p');
      const r = badge.getAttribute('data-r');
      
      // Auto toggle tabs
      const tabBtn = document.querySelector(`.login-tab-btn[data-role="${r}"]`);
      if (tabBtn) tabBtn.click();

      document.getElementById('username').value = u;
      document.getElementById('password').value = p;
    });
  });

  // Logouts
  document.querySelectorAll('.logout-trigger').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      currentSession = null;
      showToast('Successfully logged out', 'info');
      switchPortal('login');
      // Reset inputs
      document.getElementById('password').value = '';
    });
  });
}

// ==========================================
// STUDENT VIEWS RENDERERS
// ==========================================
function renderStudentView() {
  const student = currentSession.user;
  
  // Header User Bindings
  document.querySelectorAll('.student-name-bind').forEach(el => el.textContent = student.name);
  document.querySelectorAll('.student-reg-bind').forEach(el => el.textContent = student.regno);
  document.querySelectorAll('.student-dept-bind').forEach(el => el.textContent = student.department);
  document.querySelectorAll('.student-avatar-bind').forEach(el => el.src = student.photo);

  // 1. Dashboard Overview Metrics
  document.getElementById('cgpaValue').textContent = student.cgpa.toFixed(2);
  document.getElementById('sgpaValue').textContent = student.sgpa.toFixed(2);
  document.getElementById('attendanceVal').textContent = student.attendance + '%';
  document.getElementById('feeDueVal').textContent = '₹' + student.fees.balance.toLocaleString('en-IN');

  // Personal Details Bindings
  const safeBind = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val || '-';
  };
  safeBind('dbRegno', student.regno);
  safeBind('dbAadhar', student.aadhar);
  safeBind('dbName', student.name);
  safeBind('dbDept', student.department);
  safeBind('dbBatch', student.batch);
  safeBind('dbSection', student.section);
  safeBind('dbAdvisor', student.advisor);
  safeBind('dbDob', student.dob);
  safeBind('dbGender', student.gender);
  safeBind('dbCaste', student.caste);
  
  const addressEl = document.getElementById('dbAddress');
  if (addressEl) {
    addressEl.innerHTML = (student.address || '').replace(/\n/g, '<br>');
  }

  // Animate circular attendance
  const radialFill = document.querySelector('.radial-fill');
  if (radialFill) {
    const circumference = 377; // 2 * pi * r (r=60)
    const offset = circumference - (student.attendance / 100) * circumference;
    radialFill.style.strokeDashoffset = offset;
    
    // Color thresholds
    if (student.attendance < 75) {
      radialFill.style.stroke = 'var(--danger)';
    } else if (student.attendance < 85) {
      radialFill.style.stroke = 'var(--warning)';
    } else {
      radialFill.style.stroke = 'var(--success)';
    }
  }

  // Today's schedule rendering
  const scheduleList = document.getElementById('todayScheduleList');
  if (scheduleList) {
    scheduleList.innerHTML = TODAY_SCHEDULE.map(item => `
      <div class="schedule-item">
        <div class="schedule-time">${item.time}</div>
        <div class="schedule-details">
          <div class="schedule-subject">${item.subject} (${item.code})</div>
          <div class="schedule-room">${item.room}</div>
        </div>
      </div>
    `).join('');
  }

  // Current semester course lists
  const currentCoursesTbody = document.getElementById('currentCoursesTable');
  if (currentCoursesTbody) {
    const activeCourses = coursesDb.filter(c => student.registeredCourses.includes(c.code));
    if (activeCourses.length === 0) {
      currentCoursesTbody.innerHTML = `<tr><td colspan="4" style="text-align: center; color: var(--text-muted);">No registered courses found for this semester.</td></tr>`;
    } else {
      currentCoursesTbody.innerHTML = activeCourses.map(course => `
        <tr>
          <td><strong style="color: var(--primary);">${course.code}</strong></td>
          <td>${course.name}</td>
          <td>${course.credits} Credits</td>
          <td><span class="badge badge-success">Active</span></td>
        </tr>
      `).join('');
    }
  }

  // 2. Academics & Grades Tab
  const academicGradesTbody = document.getElementById('academicGradesTable');
  if (academicGradesTbody) {
    if (student.grades.length === 0) {
      academicGradesTbody.innerHTML = `<tr><td colspan="4" style="text-align: center;">No academic history record loaded.</td></tr>`;
    } else {
      academicGradesTbody.innerHTML = student.grades.map(grade => `
        <tr>
          <td>${grade.code}</td>
          <td>${grade.name}</td>
          <td>${grade.credits}</td>
          <td><strong style="color: ${grade.grade === 'O' || grade.grade.includes('+') ? 'var(--success)' : 'var(--text-primary)'}">${grade.grade}</strong></td>
        </tr>
      `).join('');
    }
  }
}

// Course registration system (Student)
function renderStudentCourses() {
  const student = currentSession.user;
  const listContainer = document.getElementById('availableRegistrationCourses');
  if (!listContainer) return;

  // Render sum of registered credits
  const studentCourses = coursesDb.filter(c => student.registeredCourses.includes(c.code));
  const currentCredits = studentCourses.reduce((sum, c) => sum + c.credits, 0);
  document.getElementById('currentRegisteredCreditsCount').textContent = currentCredits;
  
  // Course search / render available ones
  const searchVal = document.getElementById('regCourseSearch').value.toLowerCase();
  const filteredCourses = coursesDb.filter(course => 
    course.name.toLowerCase().includes(searchVal) || course.code.toLowerCase().includes(searchVal)
  );

  listContainer.innerHTML = filteredCourses.map(course => {
    const isRegistered = student.registeredCourses.includes(course.code);
    const btnClass = isRegistered ? 'btn-danger' : '';
    const btnText = isRegistered ? 'Drop Course' : 'Register';
    const action = isRegistered ? `dropCourse('${course.code}')` : `registerCourse('${course.code}')`;
    const progressPerc = Math.round((course.enrolled / course.capacity) * 100);

    return `
      <div class="course-card-item">
        <div class="course-card-info">
          <h4>${course.name}</h4>
          <div class="course-card-meta">
            <span><strong style="color: var(--secondary);">${course.code}</strong></span>
            <span>Credits: <strong>${course.credits}</strong></span>
            <span>Department: <strong>${course.dept}</strong></span>
            <span>Seats: <strong>${course.enrolled}/${course.capacity} (${progressPerc}% Full)</strong></span>
          </div>
        </div>
        <div>
          <button class="btn btn-sm ${btnClass}" onclick="${action}">${btnText}</button>
        </div>
      </div>
    `;
  }).join('');
}

window.registerCourse = function(courseCode) {
  const student = currentSession.user;
  const course = coursesDb.find(c => c.code === courseCode);
  if (!course) return;

  // Validation: Already registered
  if (student.registeredCourses.includes(courseCode)) {
    showToast('Already registered for this course', 'warning');
    return;
  }

  // Validation: Max credits (e.g. 26)
  const registeredObjList = coursesDb.filter(c => student.registeredCourses.includes(c.code));
  const currentCredits = registeredObjList.reduce((sum, c) => sum + c.credits, 0);
  if (currentCredits + course.credits > 26) {
    showToast('Credit limit exceeded (Max 26 credits allowed)', 'error');
    return;
  }

  // Validation: Course capacity
  if (course.enrolled >= course.capacity) {
    showToast('This course section is full!', 'error');
    return;
  }

  // Success
  student.registeredCourses.push(courseCode);
  course.enrolled++;
  saveDb();
  renderStudentCourses();
  renderStudentView();
  showToast(`Successfully registered: ${course.name}`, 'success');
};

window.dropCourse = function(courseCode) {
  const student = currentSession.user;
  const course = coursesDb.find(c => c.code === courseCode);
  if (!course) return;

  const idx = student.registeredCourses.indexOf(courseCode);
  if (idx > -1) {
    student.registeredCourses.splice(idx, 1);
    course.enrolled = Math.max(0, course.enrolled - 1);
    saveDb();
    renderStudentCourses();
    renderStudentView();
    showToast(`Dropped course: ${course.name}`, 'info');
  }
};

// Fee billing portal
function renderStudentBilling() {
  const student = currentSession.user;
  document.getElementById('billingDueAmount').textContent = '₹' + student.fees.balance.toLocaleString('en-IN');
  
  const billingTbody = document.getElementById('billingHistoryTable');
  if (billingTbody) {
    if (student.fees.history.length === 0) {
      billingTbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-muted);">No payment records found.</td></tr>`;
    } else {
      billingTbody.innerHTML = student.fees.history.map(rec => `
        <tr>
          <td><strong style="color: var(--secondary);">${rec.id}</strong></td>
          <td>${rec.date}</td>
          <td>${rec.type}</td>
          <td>₹${rec.amount.toLocaleString('en-IN')}</td>
          <td>
            <button class="btn btn-sm btn-outline" style="gap:0.25rem;" onclick="viewReceipt('${rec.id}')">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" style="width:14px;height:14px;"><path stroke-linecap="round" stroke-linejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
              Invoice
            </button>
          </td>
        </tr>
      `).join('');
    }
  }
}

// Payment Checkout Process
function setupPayments() {
  const payBtn = document.getElementById('payFeesActionBtn');
  const modal = document.getElementById('paymentModal');
  const payForm = document.getElementById('checkoutPaymentForm');

  if (payBtn) {
    payBtn.addEventListener('click', () => {
      const student = currentSession.user;
      if (student.fees.balance <= 0) {
        showToast('Your outstanding balance is ₹0. No payment required.', 'success');
        return;
      }
      document.getElementById('checkoutPayableAmt').textContent = '₹' + student.fees.balance.toLocaleString('en-IN');
      modal.classList.add('active');
    });
  }

  // Tabs within Checkout Payment
  const checkTabs = document.querySelectorAll('.payment-tab-btn');
  checkTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      checkTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      const method = tab.getAttribute('data-method');
      const fields = document.getElementById('cardFields');
      const qrcode = document.getElementById('upiQRBox');
      
      if (method === 'card') {
        fields.style.display = 'block';
        qrcode.style.display = 'none';
        document.querySelectorAll('#cardFields input').forEach(input => input.required = true);
      } else {
        fields.style.display = 'none';
        qrcode.style.display = 'flex';
        document.querySelectorAll('#cardFields input').forEach(input => input.required = false);
      }
    });
  });

  if (payForm) {
    payForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const student = currentSession.user;
      const amountPaid = student.fees.balance;

      const loader = document.getElementById('loadingOverlay');
      modal.classList.remove('active');
      loader.classList.add('active');

      setTimeout(() => {
        loader.classList.remove('active');
        
        // Update user balances
        const receiptId = 'REC-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);
        const newReceipt = {
          id: receiptId,
          date: new Date().toISOString().split('T')[0],
          amount: amountPaid,
          type: 'Semester Fees Online Payment',
          status: 'Paid'
        };
        
        student.fees.history.unshift(newReceipt);
        student.fees.balance = 0;
        
        // Sync student in primary database
        const dbIdx = studentsDb.findIndex(s => s.regno === student.regno);
        if (dbIdx > -1) {
          studentsDb[dbIdx] = student;
          saveDb();
        }
        
        showToast(`Payment of ₹${amountPaid.toLocaleString('en-IN')} Successful!`, 'success');
        renderStudentBilling();
        renderStudentView();
        
        // Auto open printed receipt
        viewReceipt(receiptId);
      }, 2000);
    });
  }
}

window.viewReceipt = function(receiptId) {
  const student = currentSession.user;
  const receipt = student.fees.history.find(r => r.id === receiptId);
  if (!receipt) {
    showToast('Receipt details not found', 'error');
    return;
  }

  const invoiceModal = document.getElementById('invoiceModal');
  const invoiceBody = document.getElementById('invoiceModalBody');
  if (!invoiceModal || !invoiceBody) return;

  invoiceBody.innerHTML = `
    <div class="receipt-container printable-area">
      <div class="receipt-header">
        <div class="receipt-title">Kalasalingam Academy of Research and Education</div>
        <div class="receipt-sub">(Deemed to be University), Anand Nagar, Krishnankoil, Tamil Nadu</div>
        <div style="font-weight:700;margin-top:0.5rem;text-transform:uppercase;">OFFICIAL FEE RECEIPT</div>
      </div>
      <div class="receipt-grid">
        <div class="receipt-field"><span class="receipt-field-label">Receipt Number</span><span class="receipt-field-val">${receipt.id}</span></div>
        <div class="receipt-field"><span class="receipt-field-label">Payment Date</span><span class="receipt-field-val">${receipt.date}</span></div>
        <div class="receipt-field"><span class="receipt-field-label">Register Number</span><span class="receipt-field-val">${student.regno}</span></div>
        <div class="receipt-field"><span class="receipt-field-label">Student Name</span><span class="receipt-field-val">${student.name}</span></div>
        <div class="receipt-field"><span class="receipt-field-label">Branch/Degree</span><span class="receipt-field-val">${student.department}</span></div>
        <div class="receipt-field"><span class="receipt-field-label">Description</span><span class="receipt-field-val">${receipt.type}</span></div>
      </div>
      <table style="width:100%;border-collapse:collapse;margin-top:1.5rem;font-size:0.9rem;border-top:1.5px solid #000;border-bottom:1.5px solid #000;">
        <thead>
          <tr style="border-bottom:1px solid #000;text-align:left;">
            <th style="padding:0.5rem 0;">S.No</th>
            <th style="padding:0.5rem 0;">Description</th>
            <th style="padding:0.5rem 0;text-align:right;">Amount Charged</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding:0.5rem 0;">1</td>
            <td style="padding:0.5rem 0;">${receipt.type}</td>
            <td style="padding:0.5rem 0;text-align:right;">₹${receipt.amount.toLocaleString('en-IN')}.00</td>
          </tr>
          <tr style="border-top:1.5px solid #000;font-weight:700;">
            <td colspan="2" style="padding:0.5rem 0;text-align:right;">Grand Total Paid:</td>
            <td style="padding:0.5rem 0;text-align:right;">₹${receipt.amount.toLocaleString('en-IN')}.00</td>
          </tr>
        </tbody>
      </table>
      <div style="margin-top:3rem;display:flex;justify-content:space-between;align-items:flex-end;">
        <div style="font-size:0.75rem;color:#4b5563;">* This is a computer generated invoice and requires no physical signature.</div>
        <div style="text-align:center;width:150px;border-top:1px solid #000;padding-top:0.25rem;font-weight:600;font-size:0.8rem;">Cashier Signature</div>
      </div>
    </div>
  `;

  invoiceModal.classList.add('active');
};

// Hostel & Amenities tab
function renderStudentHostel() {
  const student = currentSession.user;
  document.getElementById('hostelRoomDetails').textContent = student.hostel || 'Day Scholar (Not Enrolled)';

  // Render Mess Menu
  const currentDay = new Date().toLocaleDateString('en-US', { weekday: 'long' });
  const messContainer = document.getElementById('messMenuCardsGrid');
  if (messContainer) {
    messContainer.innerHTML = Object.keys(MESS_MENU).map(day => {
      const menu = MESS_MENU[day];
      const isToday = day === currentDay;
      const highlight = isToday ? 'style="border-color: var(--primary); background: rgba(5,150,105,0.06);"' : '';
      return `
        <div class="mess-day-card" ${highlight}>
          <div class="mess-day-title">${day} ${isToday ? '(Today)' : ''}</div>
          <div class="mess-meal"><span class="mess-meal-label">Breakfast:</span><br>${menu.breakfast}</div>
          <div class="mess-meal"><span class="mess-meal-label">Lunch:</span><br>${menu.lunch}</div>
          <div class="mess-meal"><span class="mess-meal-label">Snacks:</span><br>${menu.snack}</div>
          <div class="mess-meal"><span class="mess-meal-label">Dinner:</span><br>${menu.dinner}</div>
        </div>
      `;
    }).join('');
  }

  // Render student gate pass requests
  renderStudentGatepasses();
}

function renderStudentGatepasses() {
  const student = currentSession.user;
  const tbody = document.getElementById('gatePassStatusTable');
  if (!tbody) return;

  if (student.gatePasses.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-muted);">No outing requests submitted.</td></tr>`;
  } else {
    tbody.innerHTML = student.gatePasses.map(gp => {
      let statusBadge = '';
      if (gp.status === 'Approved') statusBadge = `<span class="badge badge-success">Approved</span>`;
      else if (gp.status === 'Rejected') statusBadge = `<span class="badge badge-danger">Rejected</span>`;
      else statusBadge = `<span class="badge badge-warning">Pending Review</span>`;

      return `
        <tr>
          <td><strong style="color:var(--primary);">${gp.id}</strong></td>
          <td>${gp.purpose}</td>
          <td>${gp.departDate}</td>
          <td>${gp.returnDate}</td>
          <td>${statusBadge}</td>
        </tr>
      `;
    }).join('');
  }
}

function setupOutingRequests() {
  const form = document.getElementById('outingRequestForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const student = currentSession.user;
      
      const purpose = document.getElementById('outingPurpose').value.trim();
      const departDate = document.getElementById('outingDepart').value;
      const returnDate = document.getElementById('outingReturn').value;

      if (!purpose || !departDate || !returnDate) {
        showToast('Please fill out all outing application fields', 'warning');
        return;
      }

      const passId = 'GP-' + Math.floor(1000 + Math.random() * 9000);
      const newPass = {
        id: passId,
        purpose,
        departDate,
        returnDate,
        status: 'Pending'
      };

      student.gatePasses.unshift(newPass);
      
      // Update global DB
      const dbIdx = studentsDb.findIndex(s => s.regno === student.regno);
      if (dbIdx > -1) {
        studentsDb[dbIdx] = student;
        saveDb();
      }

      showToast(`Outing Request ${passId} submitted for approval!`, 'success');
      form.reset();
      renderStudentHostel();
    });
  }
}

// Student Profile / ID Card flipper
function renderStudentProfile() {
  const student = currentSession.user;
  
  // Fill profile fields
  document.getElementById('profEmail').value = student.email;
  document.getElementById('profPhone').value = student.phone;
  document.getElementById('profHostel').value = student.hostel;

  // Bind Virtual ID Card front details
  document.getElementById('idCardName').textContent = student.name;
  document.getElementById('idCardReg').textContent = student.regno;
  document.getElementById('idCardDept').textContent = student.department;
  document.getElementById('idCardPhoto').src = student.photo;
  
  // Bind Virtual ID Card back details
  document.getElementById('idCardBackEmail').textContent = student.email;
  document.getElementById('idCardBackPhone').textContent = student.phone;
  document.getElementById('idCardBackHostel').textContent = student.hostel;
}

function setupProfileActions() {
  const card = document.querySelector('.flip-card');
  const flipTriggers = document.querySelectorAll('.card-flip-trigger');
  
  flipTriggers.forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      card.classList.toggle('flipped');
    });
  });

  const photoOverlay = document.getElementById('idCardPhotoOverlay');
  if (photoOverlay) {
    photoOverlay.addEventListener('click', () => {
      const newUrl = prompt('Enter image URL for digital ID photo:', currentSession.user.photo);
      if (newUrl && newUrl.trim()) {
        const student = currentSession.user;
        student.photo = newUrl;
        
        // Sync db
        const dbIdx = studentsDb.findIndex(s => s.regno === student.regno);
        if (dbIdx > -1) {
          studentsDb[dbIdx] = student;
          saveDb();
        }
        
        renderStudentProfile();
        renderStudentView();
        showToast('Profile photo updated successfully', 'success');
      }
    });
  }

  const profileForm = document.getElementById('profileDetailsForm');
  if (profileForm) {
    profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const student = currentSession.user;
      
      student.email = document.getElementById('profEmail').value.trim();
      student.phone = document.getElementById('profPhone').value.trim();
      student.hostel = document.getElementById('profHostel').value.trim();

      // Sync db
      const dbIdx = studentsDb.findIndex(s => s.regno === student.regno);
      if (dbIdx > -1) {
        studentsDb[dbIdx] = student;
        saveDb();
      }

      renderStudentProfile();
      renderStudentView();
      showToast('Profile credentials updated', 'success');
    });
  }
}

// Digital Hall Ticket printable
function setupHallTicket() {
  const trigger = document.getElementById('generateHallTicketBtn');
  const modal = document.getElementById('hallTicketModal');
  const body = document.getElementById('hallTicketModalBody');

  if (trigger && modal && body) {
    trigger.addEventListener('click', () => {
      const student = currentSession.user;
      const activeCourses = coursesDb.filter(c => student.registeredCourses.includes(c.code));

      body.innerHTML = `
        <div class="hallticket-container printable-area">
          <div class="hallticket-header">
            <div class="hallticket-title">Kalasalingam Academy of Research and Education</div>
            <div class="hallticket-sub">Anand Nagar, Krishnankoil, Srivilliputtur, Tamil Nadu</div>
            <div style="font-weight:700;margin-top:0.5rem;text-transform:uppercase;letter-spacing:1px;">END SEMESTER EXAMINATIONS HALL TICKET</div>
          </div>
          
          <div style="display:flex;gap:2rem;margin-bottom:1.5rem;align-items:center;">
            <img src="${student.photo}" style="width:100px;height:100px;border-radius:var(--radius-sm);object-fit:cover;border:2px solid #000;" />
            <div class="hallticket-grid" style="flex:1;margin-bottom:0;">
              <div class="hallticket-field"><span class="hallticket-field-label">Student Name</span><span class="hallticket-field-val">${student.name}</span></div>
              <div class="hallticket-field"><span class="hallticket-field-label">Register Number</span><span class="hallticket-field-val">${student.regno}</span></div>
              <div class="hallticket-field"><span class="hallticket-field-label">Branch</span><span class="hallticket-field-val">${student.department}</span></div>
              <div class="hallticket-field"><span class="hallticket-field-label">Exam Session</span><span class="hallticket-field-val">April/May 2026 (Regular)</span></div>
            </div>
          </div>

          <table style="width:100%;border-collapse:collapse;font-size:0.85rem;border-top:1.5px solid #000;border-bottom:1.5px solid #000;margin-top:1rem;">
            <thead>
              <tr style="border-bottom:1px solid #000;text-align:left;font-weight:700;">
                <th style="padding:0.4rem 0;">S.No</th>
                <th style="padding:0.4rem 0;">Course Code</th>
                <th style="padding:0.4rem 0;">Course Name</th>
                <th style="padding:0.4rem 0;">Date & Session</th>
                <th style="padding:0.4rem 0;text-align:center;">Signature</th>
              </tr>
            </thead>
            <tbody>
              ${activeCourses.map((c, i) => `
                <tr>
                  <td style="padding:0.4rem 0;">${i+1}</td>
                  <td style="padding:0.4rem 0;font-weight:600;">${c.code}</td>
                  <td style="padding:0.4rem 0;">${c.name}</td>
                  <td style="padding:0.4rem 0;">2026-06-${15 + i*2} (FN)</td>
                  <td style="padding:0.4rem 0;border-bottom:1px dashed #ccc;"></td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          <div style="margin-top:2.5rem;display:flex;justify-content:space-between;align-items:flex-end;">
            <div style="font-size:0.75rem;line-height:1.4;">
              <strong>Instructions to Candidate:</strong><br>
              1. Candidate must bring college ID card along with Hall Ticket.<br>
              2. Mobile phones or smart watches are strictly prohibited in the exam hall.
            </div>
            <div style="text-align:center;width:150px;border-top:1px solid #000;padding-top:0.25rem;font-weight:600;font-size:0.8rem;">Controller of Exams</div>
          </div>
        </div>
      `;

      modal.classList.add('active');
    });
  }
}

// ==========================================
// ADMIN VIEWS RENDERERS
// ==========================================
function renderAdminView() {
  // Update admin header bindings
  document.querySelectorAll('.admin-name-bind').forEach(el => el.textContent = currentSession.user.name);
  
  // Calculate metric aggregates
  const studentCount = studentsDb.length;
  const avgGpa = studentsDb.reduce((sum, s) => sum + s.cgpa, 0) / studentCount;
  const pendingPassesCount = studentsDb.reduce((count, s) => count + s.gatePasses.filter(g => g.status === 'Pending').length, 0);
  
  let feesCollected = 0;
  studentsDb.forEach(s => {
    s.fees.history.forEach(invoice => {
      if (invoice.status === 'Paid') feesCollected += invoice.amount;
    });
  });

  // Render metric aggregates
  document.getElementById('adminTotalStudents').textContent = studentCount;
  document.getElementById('adminAvgCgpa').textContent = avgGpa.toFixed(2);
  document.getElementById('adminPendingOutings').textContent = pendingPassesCount;
  document.getElementById('adminFeesCollected').textContent = '₹' + (feesCollected / 100000).toFixed(2) + 'L';

  // Toggle warning badge on side nav if pending passes > 0
  const passBadge = document.getElementById('outingsPendingBadge');
  if (passBadge) {
    if (pendingPassesCount > 0) {
      passBadge.textContent = pendingPassesCount;
      passBadge.style.display = 'inline-block';
    } else {
      passBadge.style.display = 'none';
    }
  }

  // Draw dashboard performance summary chart
  renderAdminAnalytics();
}

function renderAdminAnalytics() {
  const canvas = document.getElementById('analyticsPerformanceChart');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Clear previous draws
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Group CGPA ranges
  const ranges = { '9+': 0, '8-9': 0, '7-8': 0, '<7': 0 };
  studentsDb.forEach(s => {
    if (s.cgpa >= 9.0) ranges['9+']++;
    else if (s.cgpa >= 8.0) ranges['8-9']++;
    else if (s.cgpa >= 7.0) ranges['7-8']++;
    else ranges['<7']++;
  });

  const data = Object.values(ranges);
  const labels = Object.keys(ranges);
  
  // Drawing configurations
  const width = canvas.width;
  const height = canvas.height;
  const padding = 40;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;
  const maxVal = Math.max(...data, 4); // minimum ceiling to prevent layout break

  // Y-Axis lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.fillStyle = '#94a3b8';
  ctx.font = '10px sans-serif';
  
  const yTicks = 4;
  for (let i = 0; i <= yTicks; i++) {
    const y = padding + chartHeight - (i / yTicks) * chartHeight;
    const labelVal = Math.round((i / yTicks) * maxVal);
    ctx.fillText(labelVal, 10, y + 4);
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(width - padding, y);
    ctx.stroke();
  }

  // Bar sizes
  const barCount = data.length;
  const barGap = 20;
  const totalGapsWidth = barGap * (barCount - 1);
  const barWidth = (chartWidth - totalGapsWidth) / barCount;

  // Draw bars
  data.forEach((val, index) => {
    const barHeight = (val / maxVal) * chartHeight;
    const x = padding + index * (barWidth + barGap);
    const y = padding + chartHeight - barHeight;

    // Gradient bar coloring
    const grad = ctx.createLinearGradient(x, y, x, y + barHeight);
    grad.addColorStop(0, '#10b981'); // Emerald
    grad.addColorStop(1, '#047857');
    ctx.fillStyle = grad;
    
    // Draw rounded rect bar
    ctx.beginPath();
    ctx.roundRect(x, y, barWidth, barHeight, [4, 4, 0, 0]);
    ctx.fill();

    // Draw value text on top of the bar
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(val, x + barWidth / 2, y - 6);

    // Draw X axis label
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px sans-serif';
    ctx.fillText(labels[index], x + barWidth / 2, padding + chartHeight + 16);
  });
}

// Student Directory (Admin)
function renderAdminDirectory() {
  const tbody = document.getElementById('adminDirectoryTable');
  if (!tbody) return;

  const query = document.getElementById('adminDirSearch').value.toLowerCase();
  const filtered = studentsDb.filter(s => 
    s.name.toLowerCase().includes(query) || s.regno.toLowerCase().includes(query) || s.department.toLowerCase().includes(query)
  );

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;">No students matched search filters.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(s => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:0.75rem;">
          <img src="${s.photo}" style="width:36px;height:36px;border-radius:50%;object-fit:cover;border:1px solid var(--border-color);" />
          <div>
            <div style="font-weight:600;">${s.name}</div>
            <div style="font-size:0.75rem;color:var(--text-muted);">${s.email}</div>
          </div>
        </div>
      </td>
      <td><strong style="color:var(--secondary);font-family:monospace;">${s.regno}</strong></td>
      <td>${s.department}</td>
      <td>${s.year}</td>
      <td><strong style="color:var(--primary);">${s.cgpa.toFixed(2)}</strong></td>
      <td>
        <button class="btn btn-sm btn-outline" style="padding:0.25rem 0.5rem;" onclick="adminEditStudent('${s.regno}')">Edit</button>
        <button class="btn btn-sm btn-danger" style="padding:0.25rem 0.5rem;" onclick="adminDeleteStudent('${s.regno}')">Delete</button>
      </td>
    </tr>
  `).join('');
}

window.adminEditStudent = function(regno) {
  const student = studentsDb.find(s => s.regno === regno);
  if (!student) return;

  const name = prompt('Edit Student Name:', student.name);
  if (name === null) return;
  const dept = prompt('Edit Department:', student.department);
  if (dept === null) return;
  const cgpa = parseFloat(prompt('Edit CGPA:', student.cgpa));
  if (isNaN(cgpa) || cgpa < 0 || cgpa > 10) {
    showToast('Invalid GPA rating (Enter number between 0 and 10)', 'error');
    return;
  }

  student.name = name;
  student.department = dept;
  student.cgpa = cgpa;

  saveDb();
  renderAdminDirectory();
  renderAdminView();
  showToast(`Profile of student ${regno} updated!`, 'success');
};

window.adminDeleteStudent = function(regno) {
  if (!confirm(`Are you sure you want to remove student ${regno} from university databases?`)) return;

  const idx = studentsDb.findIndex(s => s.regno === regno);
  if (idx > -1) {
    studentsDb.splice(idx, 1);
    saveDb();
    renderAdminDirectory();
    renderAdminView();
    showToast(`Student ${regno} successfully deleted.`, 'info');
  }
};

function setupAddStudentForm() {
  const form = document.getElementById('addNewStudentForm');
  const modal = document.getElementById('addStudentModal');
  const trigger = document.getElementById('adminOpenAddStudentModal');

  if (trigger && modal) {
    trigger.addEventListener('click', () => modal.classList.add('active'));
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const regno = document.getElementById('newRegNo').value.trim();
      const name = document.getElementById('newName').value.trim();
      const email = document.getElementById('newEmail').value.trim();
      const dept = document.getElementById('newDept').value.trim();
      const year = document.getElementById('newYear').value;
      const cgpa = parseFloat(document.getElementById('newCgpa').value);

      // Validate existence
      if (studentsDb.some(s => s.regno === regno)) {
        showToast('Student with this register number already exists', 'error');
        return;
      }

      const newStudent = {
        regno,
        name,
        email,
        phone: '+91 9999999999',
        password: 'password',
        department: dept,
        year,
        semester: '1st Semester',
        cgpa: isNaN(cgpa) ? 8.0 : cgpa,
        sgpa: isNaN(cgpa) ? 8.0 : cgpa,
        attendance: 100,
        hostel: 'Unallocated',
        photo: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
        registeredCourses: [],
        grades: [],
        fees: {
          balance: 125000,
          total: 125000,
          history: []
        },
        gatePasses: []
      };

      studentsDb.push(newStudent);
      saveDb();
      
      modal.classList.remove('active');
      form.reset();
      
      renderAdminDirectory();
      renderAdminView();
      showToast(`Student ${name} successfully enrolled!`, 'success');
    });
  }
}

// Course catalog manager (Admin)
function renderAdminCourses() {
  const tbody = document.getElementById('adminCoursesTableBody');
  if (!tbody) return;

  tbody.innerHTML = coursesDb.map(c => `
    <tr>
      <td><strong style="color:var(--primary);">${c.code}</strong></td>
      <td>${c.name}</td>
      <td>${c.dept}</td>
      <td>${c.credits}</td>
      <td>${c.enrolled} / ${c.capacity}</td>
      <td>
        <button class="btn btn-sm btn-danger" style="padding:0.25rem 0.5rem;" onclick="adminRemoveCourse('${c.code}')">Retire</button>
      </td>
    </tr>
  `).join('');
}

window.adminRemoveCourse = function(courseCode) {
  if (!confirm(`Are you sure you want to remove the course ${courseCode}?`)) return;

  const idx = coursesDb.findIndex(c => c.code === courseCode);
  if (idx > -1) {
    coursesDb.splice(idx, 1);
    saveDb();
    renderAdminCourses();
    showToast(`Course ${courseCode} deleted.`, 'info');
  }
};

function setupAddCourseForm() {
  const trigger = document.getElementById('adminOpenAddCourseModal');
  const modal = document.getElementById('addCourseModal');
  const form = document.getElementById('addNewCourseForm');

  if (trigger && modal) {
    trigger.addEventListener('click', () => modal.classList.add('active'));
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const code = document.getElementById('newCourseCode').value.trim().toUpperCase();
      const name = document.getElementById('newCourseName').value.trim();
      const dept = document.getElementById('newCourseDept').value.trim().toUpperCase();
      const credits = parseInt(document.getElementById('newCourseCredits').value);
      const capacity = parseInt(document.getElementById('newCourseCapacity').value);

      if (coursesDb.some(c => c.code === code)) {
        showToast('Course code already exists', 'error');
        return;
      }

      const newCourse = {
        code,
        name,
        dept,
        credits,
        capacity,
        enrolled: 0
      };

      coursesDb.push(newCourse);
      saveDb();

      modal.classList.remove('active');
      form.reset();

      renderAdminCourses();
      showToast(`Course ${code}: ${name} added!`, 'success');
    });
  }
}

// Outing passes list manager (Admin)
function renderAdminGatepasses() {
  const tbody = document.getElementById('adminGatePassesTableBody');
  if (!tbody) return;

  // Flatten outings list with student back-references
  let allOutings = [];
  studentsDb.forEach(s => {
    s.gatePasses.forEach(gp => {
      allOutings.push({
        studentReg: s.regno,
        studentName: s.name,
        id: gp.id,
        purpose: gp.purpose,
        departDate: gp.departDate,
        returnDate: gp.returnDate,
        status: gp.status
      });
    });
  });

  // Sort: Pending passes first
  allOutings.sort((a, b) => {
    if (a.status === 'Pending' && b.status !== 'Pending') return -1;
    if (a.status !== 'Pending' && b.status === 'Pending') return 1;
    return 0;
  });

  if (allOutings.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;">No outing passes found in records.</td></tr>`;
    return;
  }

  tbody.innerHTML = allOutings.map(o => {
    let statusClass = '';
    let actions = '';

    if (o.status === 'Approved') {
      statusClass = 'badge-success';
    } else if (o.status === 'Rejected') {
      statusClass = 'badge-danger';
    } else {
      statusClass = 'badge-warning';
      actions = `
        <button class="btn btn-sm btn-outline text-success" onclick="adminResolveOuting('${o.studentReg}', '${o.id}', 'Approved')">Approve</button>
        <button class="btn btn-sm btn-outline text-danger" onclick="adminResolveOuting('${o.studentReg}', '${o.id}', 'Rejected')">Reject</button>
      `;
    }

    return `
      <tr>
        <td><strong>${o.studentName}</strong><br><span style="font-size:0.75rem;color:var(--text-muted);">${o.studentReg}</span></td>
        <td><strong style="color:var(--primary);">${o.id}</strong></td>
        <td>${o.purpose}</td>
        <td>${o.departDate}</td>
        <td>${o.returnDate}</td>
        <td><span class="badge ${statusClass}">${o.status}</span></td>
        <td><div style="display:flex;gap:0.25rem;">${actions || '-'}</div></td>
      </tr>
    `;
  }).join('');
}

window.adminResolveOuting = function(studentReg, passId, resolution) {
  const student = studentsDb.find(s => s.regno === studentReg);
  if (!student) return;

  const gp = student.gatePasses.find(g => g.id === passId);
  if (gp) {
    gp.status = resolution;
    saveDb();
    
    renderAdminGatepasses();
    renderAdminView();
    showToast(`Gate Pass ${passId} was ${resolution}!`, resolution === 'Approved' ? 'success' : 'warning');
  }
};

// Grades Updating Panel (Admin)
function renderAdminGrades() {
  const tbody = document.getElementById('adminGradesTableBody');
  if (!tbody) return;

  // List students and their registered courses
  let rows = [];
  studentsDb.forEach(s => {
    s.registeredCourses.forEach(cCode => {
      const cObj = coursesDb.find(c => c.code === cCode);
      rows.push({
        regno: s.regno,
        name: s.name,
        courseCode: cCode,
        courseName: cObj ? cObj.name : 'Unknown Course'
      });
    });
  });

  if (rows.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;">No students are registered in courses for this semester.</td></tr>`;
    return;
  }

  tbody.innerHTML = rows.map(r => `
    <tr>
      <td><strong>${r.name}</strong><br><span style="font-size:0.75rem;color:var(--text-muted);">${r.regno}</span></td>
      <td><strong style="color:var(--secondary);">${r.courseCode}</strong></td>
      <td>${r.courseName}</td>
      <td>
        <button class="btn btn-sm btn-primary" onclick="adminSubmitGrade('${r.regno}', '${r.courseCode}', '${r.courseName}')">Post Grade</button>
      </td>
    </tr>
  `).join('');
}

window.adminSubmitGrade = function(regno, courseCode, courseName) {
  const student = studentsDb.find(s => s.regno === regno);
  if (!student) return;

  const grade = prompt(`Enter letter grade (O, A+, A, B+, B, C, F) for ${student.name} in ${courseCode}:`);
  if (!grade) return;
  
  const formattedGrade = grade.trim().toUpperCase();
  const validGrades = ['O', 'A+', 'A', 'B+', 'B', 'C', 'F'];
  if (!validGrades.includes(formattedGrade)) {
    showToast('Invalid Grade Letter code! (Use O, A+, A, B+, B, C, F)', 'error');
    return;
  }

  // Find course credits
  const course = coursesDb.find(c => c.code === courseCode);
  const credits = course ? course.credits : 3;

  // Add to student grades array
  student.grades.unshift({
    code: courseCode,
    name: courseName,
    credits,
    grade: formattedGrade
  });

  // Remove from registered courses list (since it is graded now)
  const idx = student.registeredCourses.indexOf(courseCode);
  if (idx > -1) {
    student.registeredCourses.splice(idx, 1);
  }

  // Dynamic GPA recalculation
  recalculateGpa(student);

  saveDb();
  renderAdminGrades();
  renderAdminView();
  showToast(`Posted Grade ${formattedGrade} for ${student.name}`, 'success');
};

function recalculateGpa(student) {
  const gradePointsMap = { 'O': 10, 'A+': 9, 'A': 8, 'B+': 7, 'B': 6, 'C': 5, 'F': 0 };
  
  if (student.grades.length === 0) return;

  let totalPoints = 0;
  let totalCredits = 0;

  student.grades.forEach(g => {
    const pts = gradePointsMap[g.grade] !== undefined ? gradePointsMap[g.grade] : 8;
    totalPoints += pts * g.credits;
    totalCredits += g.credits;
  });

  const rawGpa = totalPoints / totalCredits;
  student.sgpa = parseFloat(rawGpa.toFixed(2));
  
  // Calculate average of previous grades + this semester
  student.cgpa = parseFloat(((student.cgpa * 3 + student.sgpa) / 4).toFixed(2));
}

// ==========================================
// MODAL GENERAL TOGGLES
// ==========================================
function initModalToggles() {
  document.querySelectorAll('.modal-close, .modal-cancel-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.classList.remove('active');
      });
    });
  });

  // Close modals clicking on backdrop overlay
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  });
}

// Mobile sidebar drawer menu toggle
function initMobileToggle() {
  const toggleBtn = document.getElementById('mobileMenuToggleBtn');
  const sidebar = document.querySelector('.sidebar');
  const body = document.querySelector('.main-content');

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      sidebar.classList.toggle('mobile-open');
    });

    body.addEventListener('click', () => {
      sidebar.classList.remove('mobile-open');
    });
  }
}

// Theme toggler (Light/Dark mode switcher)
function setupThemeToggler() {
  const toggler = document.getElementById('themeToggleBtn');
  if (!toggler) return;

  toggler.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    
    // Toggle Icon SVG content inside button
    const isLight = document.body.classList.contains('light-theme');
    if (isLight) {
      toggler.innerHTML = `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" style="width:20px;height:20px;"><path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>`;
      showToast('Switched to Light Theme', 'info');
    } else {
      toggler.innerHTML = `<svg fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" style="width:20px;height:20px;"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" /></svg>`;
      showToast('Switched to Dark Theme', 'info');
    }

    // Re-draw canvas colors if active
    if (currentSession && currentSession.role === 'admin') {
      renderAdminAnalytics();
    }
  });
}

// ==========================================
// SIMULATED BIOMETRIC FINGERPRINT SCANNERS
// ==========================================
function setupBiometrics() {
  const trigger = document.getElementById('fingerprintLoginBtn');
  const modal = document.getElementById('biometricModal');
  const scanner = document.getElementById('biometricScannerBtn');
  const scanBar = document.querySelector('.biometric-scan-bar');
  const scanText = document.getElementById('biometricStatusText');
  const percentText = document.getElementById('biometricPercentText');

  if (!trigger || !modal || !scanner) return;

  trigger.addEventListener('click', () => {
    modal.classList.add('active');
    resetScanner();
  });

  let scanInterval = null;
  let scanProgress = 0;

  function resetScanner() {
    scanProgress = 0;
    scanText.textContent = 'Hold down to scan fingerprint';
    percentText.textContent = '0%';
    if (scanBar) scanBar.style.transform = 'translateY(-100%)';
    scanner.classList.remove('scanning', 'success', 'error');
  }

  // Handle Scan Start
  const startScan = (e) => {
    e.preventDefault();
    if (scanner.classList.contains('success')) return;

    scanner.classList.add('scanning');
    scanText.textContent = 'Scanning biometric template...';
    
    scanInterval = setInterval(() => {
      scanProgress += 4;
      if (scanProgress > 100) scanProgress = 100;
      percentText.textContent = `${scanProgress}%`;
      if (scanBar) {
        scanBar.style.transform = `translateY(${scanProgress - 100}%)`;
      }

      if (scanProgress === 100) {
        clearInterval(scanInterval);
        handleScanSuccess();
      }
    }, 50);
  };

  // Handle Scan End
  const stopScan = (e) => {
    if (scanner.classList.contains('success')) return;
    scanner.classList.remove('scanning');
    if (scanInterval) {
      clearInterval(scanInterval);
    }
    if (scanProgress < 100) {
      resetScanner();
      scanText.textContent = 'Scan failed: Press and hold continuously!';
      scanner.classList.add('error');
      setTimeout(() => {
        if (!scanner.classList.contains('scanning') && !scanner.classList.contains('success')) {
          scanner.classList.remove('error');
          scanText.textContent = 'Hold down to scan fingerprint';
        }
      }, 1500);
    }
  };

  function handleScanSuccess() {
    scanner.classList.remove('scanning');
    scanner.classList.add('success');
    scanText.textContent = 'Biometric Match Confirmed!';
    
    setTimeout(() => {
      modal.classList.remove('active');
      
      // Trigger login for Aditya K. S.
      const loader = document.getElementById('loadingOverlay');
      if (loader) {
        loader.classList.add('active');
        const spinnerLabel = loader.querySelector('p');
        if (spinnerLabel) spinnerLabel.textContent = 'Verifying Biometrics...';
      }

      setTimeout(() => {
        if (loader) loader.classList.remove('active');
        
        // Log in Aditya K. S. (Register No: 9921004001)
        const aditya = studentsDb.find(s => s.regno === '9921004001');
        if (aditya) {
          currentSession = { user: aditya, role: 'student' };
          showToast(`Biometric Access Granted: Welcome ${aditya.name}!`, 'success');
          switchPortal('student');
          
          // Redirect immediately to profile & ID Card tab!
          const profileLink = document.querySelector('#studentPortal .nav-link[data-tab="profile"]');
          if (profileLink) {
            profileLink.click();
          }
        } else {
          showToast('Fingerprint signature template not linked to database.', 'error');
        }
      }, 1500);
    }, 800);
  }

  // Mouse Listeners
  scanner.addEventListener('mousedown', startScan);
  window.addEventListener('mouseup', stopScan);

  // Touch Listeners (Mobile compatibility)
  scanner.addEventListener('touchstart', startScan);
  window.addEventListener('touchend', stopScan);
}

// ==========================================
// RUN ON PAGE LOAD
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initDb();
  initNavigation();
  initModalToggles();
  initMobileToggle();
  setupAuth();
  setupPayments();
  setupOutingRequests();
  setupProfileActions();
  setupHallTicket();
  setupAddStudentForm();
  setupAddCourseForm();
  setupThemeToggler();
  setupBiometrics();

  // Search box listeners
  const regSearch = document.getElementById('regCourseSearch');
  if (regSearch) {
    regSearch.addEventListener('input', renderStudentCourses);
  }

  const dirSearch = document.getElementById('adminDirSearch');
  if (dirSearch) {
    dirSearch.addEventListener('input', renderAdminDirectory);
  }

  // Handle ESC key to close modal panels
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('active'));
    }
  });

  // Default to Login portal view
  switchPortal('login');
});
