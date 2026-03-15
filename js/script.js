document.addEventListener('DOMContentLoaded', function() {
  // all pages / sections (mainChat removed)
  const coursePage = document.getElementById('courseChatPage');
  const lecturerPage = document.getElementById('lecturerPage');
  const dynamicPage = document.getElementById('dynamicPage');
  const headerTitle = document.getElementById('globalChannelTitle');
  const headerContext = document.getElementById('headerContext').querySelector('span');
  const editBtn = document.getElementById('editChannelBtn');

  // Check if elements exist (debugging)
  console.log('Elements found:', { 
    coursePage, lecturerPage, dynamicPage, headerTitle, headerContext, editBtn 
  });

  // nav badges
  const navCourse = document.getElementById('nav-course-chat');
  const navLecturer = document.getElementById('nav-lecturer-contacts');

  console.log('Nav elements:', { navCourse, navLecturer });

  // all sidebar items with data-page
  const categoryItems = document.querySelectorAll('.channel-list li[data-page]');
  console.log('Category items found:', categoryItems.length);

  // Helper: hide all content views (only course, lecturer, dynamic)
  function hideAll() {
    if (coursePage) coursePage.classList.remove('active-page');
    if (lecturerPage) lecturerPage.classList.remove('active-page');
    if (dynamicPage) {
      dynamicPage.classList.remove('active-page');
      dynamicPage.innerHTML = '';
    }
  }

  // Show course chatrooms (default)
  function showCourseChat() {
    hideAll();
    if (coursePage) coursePage.classList.add('active-page');
    if (headerTitle) headerTitle.innerText = '# 📚 | course-chatrooms';
    if (headerContext) headerContext.innerText = 'Browse degree course chats';
  }

  // Show lecturer page
  function showLecturerPage() {
    hideAll();
    if (lecturerPage) lecturerPage.classList.add('active-page');
    if (headerTitle) headerTitle.innerText = '# 👩‍🏫 | lecturer contacts';
    if (headerContext) headerContext.innerText = 'Email your lecturers';
  }

  // Show dynamic content
  function showDynamicContent(title, icon, contentHTML) {
    hideAll();
    if (dynamicPage) {
      dynamicPage.classList.add('active-page');
      dynamicPage.innerHTML = `
        <div class="content-card">
          <h2><i class="fas ${icon}"></i> ${title}</h2>
          <div class="dynamic-inner">${contentHTML}</div>
        </div>
      `;
    }
    if (headerTitle) headerTitle.innerText = `# ${title}`;
    if (headerContext) headerContext.innerText = title;
  }

  // content map
  const contentMap = {
    'doc-outlines': { 
  title: 'Course outlines', 
  icon: 'fa-file-pdf', 
  body: '<div style="display: flex; flex-direction: column; gap: 16px;">' +
        '<div style="background: var(--item-bg); border-radius: 16px; padding: 16px;">' +
        '<h4 style="color: var(--text-primary); margin-bottom: 12px;"><i class="fas fa-laptop-code" style="margin-right: 8px;"></i> Computer Science (BCS)</h4>' +
        '<ul style="list-style: none; color: var(--text-muted);">' +
        '<li style="padding: 4px 0;">📄 CS101 - Programming Fundamentals</li>' +
        '<li style="padding: 4px 0;">📄 CS201 - Data Structures</li>' +
        '<li style="padding: 4px 0;">📄 CS301 - Database Systems</li>' +
        '</ul>' +
        '</div>' +
        '<div style="background: var(--item-bg); border-radius: 16px; padding: 16px;">' +
        '<h4 style="color: var(--text-primary); margin-bottom: 12px;"><i class="fas fa-chart-line" style="margin-right: 8px;"></i> Business Administration (BBA)</h4>' +
        '<ul style="list-style: none; color: var(--text-muted);">' +
        '<li style="padding: 4px 0;">📄 BA101 - Principles of Management</li>' +
        '<li style="padding: 4px 0;">📄 BA201 - Marketing Fundamentals</li>' +
        '<li style="padding: 4px 0;">📄 BA301 - Business Ethics</li>' +
        '</ul>' +
        '</div>' +
        '<div style="background: var(--item-bg); border-radius: 16px; padding: 16px;">' +
        '<h4 style="color: var(--text-primary); margin-bottom: 12px;"><i class="fas fa-cogs" style="margin-right: 8px;"></i> Mechanical Engineering (BME)</h4>' +
        '<ul style="list-style: none; color: var(--text-muted);">' +
        '<li style="padding: 4px 0;">📄 ME101 - Engineering Mechanics</li>' +
        '<li style="padding: 4px 0;">📄 ME201 - Thermodynamics</li>' +
        '<li style="padding: 4px 0;">📄 ME301 - Fluid Dynamics</li>' +
        '</ul>' +
        '</div>' +
        '<div style="background: var(--item-bg); border-radius: 16px; padding: 16px;">' +
        '<h4 style="color: var(--text-primary); margin-bottom: 12px;"><i class="fas fa-flask" style="margin-right: 8px;"></i> Safety & Health (BSH)</h4>' +
        '<ul style="list-style: none; color: var(--text-muted);">' +
        '<li style="padding: 4px 0;">📄 SH101 - Occupational Safety</li>' +
        '<li style="padding: 4px 0;">📄 SH201 - Health Risk Assessment</li>' +
        '<li style="padding: 4px 0;">📄 SH301 - Industrial Hygiene</li>' +
        '</ul>' +
        '</div>' +
        '<div style="background: var(--item-bg); border-radius: 16px; padding: 16px;">' +
        '<h4 style="color: var(--text-primary); margin-bottom: 12px;"><i class="fas fa-calculator" style="margin-right: 8px;"></i> Accountancy (BAC)</h4>' +
        '<ul style="list-style: none; color: var(--text-muted);">' +
        '<li style="padding: 4px 0;">📄 AC101 - Financial Accounting</li>' +
        '<li style="padding: 4px 0;">📄 AC201 - Managerial Accounting</li>' +
        '<li style="padding: 4px 0;">📄 AC301 - Taxation</li>' +
        '</ul>' +
        '</div>' +
        '</div>' 
},
    'doc-assign': { title: 'Assignment sheets', icon: 'fa-file-word', body: '<div class="doc-grid"><div class="doc-item"><i class="fas fa-file-word"></i><div><h4>Essay 1 – draft</h4><p>due 31 March</p></div></div><div class="doc-item"><i class="fas fa-file-word"></i><div><h4>Lab report template</h4><p>download .docx</p></div></div></div>' },
    'doc-reading': { title: 'Reading lists', icon: 'fa-file-alt', body: '<div><p>• Brown (2024) CH1-3<br>• Smith et al. (2023)<br>• Weekly readings pack</p></div>' },
    'nav-map': { 
      title: 'Campus map', 
      icon: 'fa-map', 
      body: '<div style="text-align: center;">' +
            '<img src="images/campus-map.jpeg" alt="Shuttle Map" style="width: 100%; max-width: 1200px; border-radius: 16px; border: 2px solid var(--badge-border); margin-bottom: 20px;">' +
            '<div style="background: var(--badge-bg); padding: 15px; border-radius: 12px; display: inline-block;"></div>' +
            '</div>' 
    },
    'nav-build': { 
    title: 'Building directory', 
    icon: 'fa-building', 
    body: '<div style="display: flex; flex-direction: column; gap: 20px;">' +
            '<div style="background: var(--item-bg); padding: 16px; border-radius: 16px;">' +
            '<h4 style="color: var(--text-primary); margin-bottom: 8px;">07a - LTC</h4>' +
            '<p style="color: var(--text-muted);">Lecture Theatre C</p>' +
            '</div>' +
            '<div style="background: var(--item-bg); padding: 16px; border-radius: 16px;">' +
            '<h4 style="color: var(--text-primary); margin-bottom: 8px;">07 - CL1, CL2, CL3, CL4 / R701, R702, R703</h4>' +
            '<p style="color: var(--text-muted);">Computer Labs & Rooms</p>' +
            '</div>' +
            '<div style="background: var(--item-bg); padding: 16px; border-radius: 16px;">' +
            '<h4 style="color: var(--text-primary); margin-bottom: 8px;">13 - CL5, BMR</h4>' +
            '<p style="color: var(--text-muted);">Computer Lab 5</p>' +
            '</div>' +
            '<div style="background: var(--item-bg); padding: 16px; border-radius: 16px;">' +
            '<h4 style="color: var(--text-primary); margin-bottom: 8px;">04a - LTA, LTB</h4>' +
            '<p style="color: var(--text-muted);">Lecture Theatres A & B</p>' +
            '</div>' +
            '</div>' 
    },
    'nav-shuttle': { 
      title: 'Shuttle times', 
      icon: 'fa-bus', 
      body: '<div style="text-align: center;">' +
            '<img src="images/shuttle.jpeg" alt="Shuttle Map" style="width: 100%; max-width: 1200px; border-radius: 16px; border: 2px solid var(--badge-border); margin-bottom: 20px;">' +
            '<div style="background: var(--badge-bg); padding: 15px; border-radius: 12px; display: inline-block;"></div>' +
            '</div>' 
    },
    'tt-week': { title: 'Weekly schedule', icon: 'fa-calendar-alt', body: '<div>Mon 10am CS lecture<br>Tue 2pm Tutorial<br>Wed 9am Lab</div>' },
    'tt-room': { 
  title: 'Room bookings', 
  icon: 'fa-door-open', 
  body: '<div style="display: flex; flex-direction: column; gap: 24px;">' +
        '<div style="background: var(--badge-bg); padding: 16px; border-radius: 16px;">' +
        '<h4 style="color: var(--text-primary); margin-bottom: 12px;"><i class="fas fa-calendar-plus"></i> Book a Room</h4>' +
        '<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">' +
        '<select style="background: var(--input-bg); color: var(--text-primary); border: 1px solid var(--input-border); padding: 10px; border-radius: 8px;">' +
        '<option>Select Room</option>' +
        '<option>Room 201</option>' +
        '<option>Room 202</option>' +
        '<option>Lab 4</option>' +
        '<option>Lab 5</option>' +
        '<option>Seminar Hall A</option>' +
        '</select>' +
        '<input type="date" style="background: var(--input-bg); color: var(--text-primary); border: 1px solid var(--input-border); padding: 10px; border-radius: 8px;">' +
        '</div>' +
        '<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 12px;">' +
        '<input type="time" placeholder="Start" style="background: var(--input-bg); color: var(--text-primary); border: 1px solid var(--input-border); padding: 10px; border-radius: 8px;">' +
        '<input type="time" placeholder="End" style="background: var(--input-bg); color: var(--text-primary); border: 1px solid var(--input-border); padding: 10px; border-radius: 8px;">' +
        '</div>' +
        '<button style="background: #4CAF50; color: white; border: none; padding: 12px; border-radius: 8px; margin-top: 16px; width: 100%; font-weight: bold; cursor: pointer;">' +
        '<i class="fas fa-check-circle"></i> Request Booking' +
        '</button>' +
        '</div>' +

        '<h4 style="color: var(--text-primary); margin-top: 8px;">Current Bookings</h4>' +

        '<div style="background: var(--card-bg); border-left: 8px solid #4CAF50; border-radius: 12px; padding: 16px; border: 1px solid var(--card-border);">' +
        '<div style="display: flex; justify-content: space-between; align-items: center;">' +
        '<div>' +
        '<h4 style="color: var(--text-primary); font-size: 1.2rem;">Room 201</h4>' +
        '<p style="color: var(--text-muted);"><i class="fas fa-clock"></i> Monday, 3:00 PM - 5:00 PM</p>' +
        '<p style="color: var(--text-muted);"><i class="fas fa-user"></i> Dr. Ahmad (CS Department)</p>' +
        '</div>' +
        '<div style="text-align: right;">' +
        '<span style="background: #4CAF50; color: white; padding: 6px 16px; border-radius: 30px; font-weight: bold; display: inline-block;">' +
        '<i class="fas fa-circle" style="font-size: 0.6rem; margin-right: 4px;"></i> APPROVED' +
        '</span>' +
        '<p style="color: var(--text-muted); font-size: 0.8rem; margin-top: 8px;">Booking confirmed</p>' +
        '</div>' +
        '</div>' +
        '</div>' +

        '<div style="background: var(--card-bg); border-left: 8px solid #f44336; border-radius: 12px; padding: 16px; border: 1px solid var(--card-border);">' +
        '<div style="display: flex; justify-content: space-between; align-items: center;">' +
        '<div>' +
        '<h4 style="color: var(--text-primary); font-size: 1.2rem;">Lab 4</h4>' +
        '<p style="color: var(--text-muted);"><i class="fas fa-clock"></i> Tuesday, 10:00 AM - 12:00 PM</p>' +
        '<p style="color: var(--text-muted);"><i class="fas fa-user"></i> Student Group (BCS Year 2)</p>' +
        '</div>' +
        '<div style="text-align: right;">' +
        '<span style="background: #f44336; color: white; padding: 6px 16px; border-radius: 30px; font-weight: bold; display: inline-block;">' +
        '<i class="fas fa-circle" style="font-size: 0.6rem; margin-right: 4px;"></i> REJECTED' +
        '</span>' +
        '<p style="color: #ff8a80; font-size: 0.85rem; margin-top: 8px; max-width: 200px;">' +
        '<i class="fas fa-exclamation-triangle"></i> Cause: Lab reserved for final exams (until 15 May)' +
        '</p>' +
        '</div>' +
        '</div>' +
        '</div>' +

        '<div style="background: var(--card-bg); border-left: 8px solid #4CAF50; border-radius: 12px; padding: 16px; border: 1px solid var(--card-border);">' +
        '<div style="display: flex; justify-content: space-between; align-items: center;">' +
        '<div>' +
        '<h4 style="color: var(--text-primary); font-size: 1.2rem;">Room 202</h4>' +
        '<p style="color: var(--text-muted);"><i class="fas fa-clock"></i> Wednesday, 2:00 PM - 4:00 PM</p>' +
        '<p style="color: var(--text-muted);"><i class="fas fa-user"></i> Prof. Lim (Mathematics)</p>' +
        '</div>' +
        '<div style="text-align: right;">' +
        '<span style="background: #4CAF50; color: white; padding: 6px 16px; border-radius: 30px; font-weight: bold; display: inline-block;">' +
        '<i class="fas fa-circle" style="font-size: 0.6rem; margin-right: 4px;"></i> APPROVED' +
        '</span>' +
        '<p style="color: var(--text-muted); font-size: 0.8rem; margin-top: 8px;">Tutorial session</p>' +
        '</div>' +
        '</div>' +
        '</div>' +

        '<div style="background: var(--card-bg); border-left: 8px solid #f44336; border-radius: 12px; padding: 16px; border: 1px solid var(--card-border);">' +
        '<div style="display: flex; justify-content: space-between; align-items: center;">' +
        '<div>' +
        '<h4 style="color: var(--text-primary); font-size: 1.2rem;">Lab 5</h4>' +
        '<p style="color: var(--text-muted);"><i class="fas fa-clock"></i> Thursday, 9:00 AM - 11:00 AM</p>' +
        '<p style="color: var(--text-muted);"><i class="fas fa-user"></i> Engineering Society</p>' +
        '</div>' +
        '<div style="text-align: right;">' +
        '<span style="background: #f44336; color: white; padding: 6px 16px; border-radius: 30px; font-weight: bold; display: inline-block;">' +
        '<i class="fas fa-circle" style="font-size: 0.6rem; margin-right: 4px;"></i> REJECTED' +
        '</span>' +
        '<p style="color: #ff8a80; font-size: 0.85rem; margin-top: 8px; max-width: 200px;">' +
        '<i class="fas fa-exclamation-triangle"></i> Cause: Maintenance (AC repair) until Friday' +
        '</p>' +
        '</div>' +
        '</div>' +
        '</div>' +

        '<div style="background: var(--card-bg); border-left: 8px solid #FFC107; border-radius: 12px; padding: 16px; border: 1px solid var(--card-border);">' +
        '<div style="display: flex; justify-content: space-between; align-items: center;">' +
        '<div>' +
        '<h4 style="color: var(--text-primary); font-size: 1.2rem;">Lecture Hall A</h4>' +
        '<p style="color: var(--text-muted);"><i class="fas fa-clock"></i> Friday, 1:00 PM - 3:00 PM</p>' +
        '<p style="color: var(--text-muted);"><i class="fas fa-user"></i> Student Council</p>' +
        '</div>' +
        '<div style="text-align: right;">' +
        '<span style="background: #FFC107; color: black; padding: 6px 16px; border-radius: 30px; font-weight: bold; display: inline-block;">' +
        '<i class="fas fa-circle" style="font-size: 0.6rem; margin-right: 4px;"></i> PENDING' +
        '</span>' +
        '<p style="color: var(--text-muted); font-size: 0.8rem; margin-top: 8px;">Awaiting approval</p>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '</div>' 
},
    'tt-exam': { 
  title: 'Master timetable', 
  icon: 'fa-chalkboard-teacher', 
  body: '<div style="display: flex; flex-direction: column; gap: 16px;">' +
        '<div style="background: var(--badge-bg); padding: 16px; border-radius: 12px; text-align: center;">' +
        '<p style="color: var(--text-primary);"><i class="fas fa-info-circle"></i> Official Master Timetable 2025/2026</p>' +
        '</div>' +
        '<div style="width: 100%; height: 600px; border-radius: 16px; overflow: hidden; border: 2px solid var(--badge-border); background: var(--card-bg);">' +
        '<iframe src="pdf/master_timetable_2025_2026.pdf" ' +
        'width="100%" height="100%" style="border: none;" ' +
        'title="Exam Timetable PDF"></iframe>' +
        '</div>' +
        '<p style="color: var(--text-muted); font-size: 0.9rem; text-align: center;">' +
        '<i class="fas fa-download"></i> If PDF doesn\'t load, <a href="path/to/your/exam-timetable.pdf" style="color: var(--text-primary);" download>click here to download</a>' +
        '</p>' +
        '</div>' 
},
    'info-addr': { title: 'Change address', icon: 'fa-address-card', body: '<form><input placeholder="new address" style="width:100%;padding:12px;border-radius:30px; background:var(--input-bg); border:1px solid var(--input-border); color:var(--text-primary); font-size:1rem;"></form><p style="color:var(--text-muted);">submit request (demo)</p>' },
    'info-emerg': { title: 'Emergency contact', icon: 'fa-phone-alt', body: '<p>Current: Jane Doe +12345678<br><button style="background:var(--badge-bg); border:1px solid var(--badge-border); padding:10px 24px; border-radius:30px; color:var(--text-primary); font-size:1rem; cursor:pointer;">Update</button></p>' },
    'info-prog': { title: 'Program transfer', icon: 'fa-user-graduate', body: '<p>Request transfer form (demo)</p>' },
    'comp-acad': { title: 'Academic issue', icon: 'fa-exclamation-triangle', body: '<p>report grading concern</p><textarea placeholder="describe" style="width:100%; background:var(--input-bg); border:1px solid var(--input-border); border-radius:16px; padding:12px; color:var(--text-primary); font-size:1rem;"></textarea>' },
    'comp-facil': { title: 'Facilities', icon: 'fa-wifi', body: '<p>Report broken projector / WiFi</p>' },
    'comp-other': { title: 'Other feedback', icon: 'fa-hand', body: '<p>general feedback form</p>' }
  };

  // Add click listeners to category items
  if (categoryItems.length > 0) {
    categoryItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.stopPropagation();
        const pageKey = item.dataset.page;
        if (contentMap[pageKey]) {
          const data = contentMap[pageKey];
          showDynamicContent(data.title, data.icon, data.body);
        } else {
          showDynamicContent(item.innerText.trim(), 'fa-folder', '<p>Content preview demo</p>');
        }
      });
    });
  } else {
    console.error('No category items found with selector: .channel-list li[data-page]');
  }

  // navigation
  if (navCourse) {
    navCourse.addEventListener('click', () => showCourseChat());
  } else {
    console.error('nav-course-chat element not found');
  }
  
  if (navLecturer) {
    navLecturer.addEventListener('click', () => showLecturerPage());
  } else {
    console.error('nav-lecturer-contacts element not found');
  }

  // default
  showCourseChat();

  // edit button feedback
  if (editBtn) {
    editBtn.addEventListener('click', () => {
      alert('Edit channel demo – ' + (headerTitle ? headerTitle.innerText : 'unknown'));
    });
  } else {
    console.error('editChannelBtn not found');
  }

  // ---------- THEME TOGGLE ----------
  const themeToggle = document.getElementById('themeToggleBtn');
  
  if (themeToggle) {
    const body = document.body;

    function updateThemeIcon() {
      if (body.classList.contains('dark')) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>'; // sun to switch to light
      } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>'; // moon to switch to dark
      }
    }
// ========== CHATBOX FUNCTIONALITY ==========
const chatboxWidget = document.getElementById('chatboxWidget');
const chatboxHeader = document.getElementById('chatboxHeader');
const chatboxMinimizeBtn = document.getElementById('chatboxMinimizeBtn');
const chatboxToggleBtn = document.getElementById('chatboxToggleBtn');
const chatboxBody = document.getElementById('chatboxBody');
const chatboxMessages = document.getElementById('chatboxMessages');
const chatboxInput = document.getElementById('chatboxInput');
const chatboxSendBtn = document.getElementById('chatboxSendBtn');
const quickActionBtns = document.querySelectorAll('.quick-action-btn');

let isMinimized = false;
let messageCount = 1;

// Bot responses based on site features
const botResponses = {
  course: "📚 **Course Information**\n\nWe offer several degree programs:\n• BCS - Computer Science\n• BBA - Business Administration\n• BME - Mechanical Engineering\n• BSH - Safety & Health\n• BAC - Accountancy\n\nClick on 'Degree course chatrooms' in the sidebar to join course-specific chats!",
  
  lecturer: "👨‍🏫 **Lecturer Contacts**\n\nHere are your lecturers:\n• Dr. Tanalachimi A/P Ganapathy - tanalachimi@uts.edu.my\n• Mr. Liew Kah Soon - liew@uts.edu.my\n• Mr. Cheng Haw Yih - chenghawyih@uts.edu.my\n\nYou can find them in the 'Contact lecturers' section!",
  
  room: "🚪 **Room Booking Status**\n\nCurrent bookings:\n• Room 201: ✅ APPROVED (Today 3-5pm)\n• Lab 4: ❌ REJECTED - Reserved for exams\n• Room 202: ✅ APPROVED (Wed 2-4pm)\n• Lab 5: ❌ REJECTED - Maintenance\n\nGo to 'Room bookings' to request a new booking!",
  
  exam: "📅 **Exam Timetable**\n\nUpcoming exams:\n• CS101: 5 May 2025\n• MATH202: 8 May 2025\n• BA201: 12 May 2025\n• ME301: 15 May 2025\n\nFull timetable available in the 'Exam timetable' section!",
  
  complaint: "⚠️ **File a Complaint**\n\nYou can submit complaints for:\n• Academic issues (grading, course content)\n• Facilities (broken equipment, WiFi)\n• General feedback\n\nVisit the 'Complaint Form' section in the sidebar to get started!",
  
  document: "📄 **Documents Available**\n\n• Course outlines for all programs\n• Assignment sheets and templates\n• Reading lists and materials\n\nCheck the 'Documents' section in the sidebar!",
  
  map: "🗺️ **Campus Navigation**\n\n• Interactive campus map available\n• Building directory with room numbers\n• Shuttle times and routes\n\nFind everything in the 'Navigation' section!",
  
  info: "👤 **Student Information**\n\nYou can update:\n• Address and contact details\n• Emergency contact information\n• Request program transfer\n\nVisit 'Updating Student Info' in the sidebar!",
  
  default: "I can help you with:\n• 📚 Course information\n• 👨‍🏫 Lecturer contacts\n• 🚪 Room bookings\n• 📅 Exam schedules\n• ⚠️ Complaints\n• 📄 Documents\n• 🗺️ Campus navigation\n• 👤 Student info\n\nJust type your question or click a quick action button above!"
};

// Add message to chat
function addMessage(text, isUser = false) {
  const messageDiv = document.createElement('div');
  messageDiv.className = `chat-message ${isUser ? 'user-message' : 'bot-message'}`;
  
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  
  messageDiv.innerHTML = `
    <div class="message-avatar">
      <i class="fas ${isUser ? 'fa-user' : 'fa-robot'}"></i>
    </div>
    <div class="message-content">
      <div class="message-sender">${isUser ? 'You' : 'UniHub Bot'}</div>
      <div class="message-text">${text.replace(/\n/g, '<br>')}</div>
      <div class="message-time">${time}</div>
    </div>
  `;
  
  chatboxMessages.appendChild(messageDiv);
  
  // Scroll to bottom
  chatboxMessages.scrollTop = chatboxMessages.scrollHeight;
  
  // Update badge if minimized
  if (isMinimized && !isUser) {
    messageCount++;
    document.querySelector('.chatbox-toggle-badge').textContent = messageCount;
  }
}

// Show typing indicator
function showTypingIndicator() {
  const indicator = document.createElement('div');
  indicator.className = 'typing-indicator';
  indicator.id = 'typingIndicator';
  indicator.innerHTML = '<span></span><span></span><span></span>';
  chatboxMessages.appendChild(indicator);
  chatboxMessages.scrollTop = chatboxMessages.scrollHeight;
}

// Remove typing indicator
function removeTypingIndicator() {
  const indicator = document.getElementById('typingIndicator');
  if (indicator) {
    indicator.remove();
  }
}

// Process user message
function processMessage(userMessage) {
  const message = userMessage.toLowerCase();
  
  if (message.includes('course') || message.includes('program') || message.includes('degree')) {
    return botResponses.course;
  } else if (message.includes('lecturer') || message.includes('teacher') || message.includes('professor') || message.includes('email')) {
    return botResponses.lecturer;
  } else if (message.includes('room') || message.includes('book') || message.includes('booking') || message.includes('lab')) {
    return botResponses.room;
  } else if (message.includes('exam') || message.includes('test') || message.includes('timetable') || message.includes('schedule')) {
    return botResponses.exam;
  } else if (message.includes('complaint') || message.includes('issue') || message.includes('problem') || message.includes('feedback')) {
    return botResponses.complaint;
  } else if (message.includes('document') || message.includes('outline') || message.includes('syllabus') || message.includes('assignment')) {
    return botResponses.document;
  } else if (message.includes('map') || message.includes('campus') || message.includes('building') || message.includes('shuttle') || message.includes('navigation')) {
    return botResponses.map;
  } else if (message.includes('info') || message.includes('student') || message.includes('address') || message.includes('emergency') || message.includes('transfer')) {
    return botResponses.info;
  } else if (message.includes('hi') || message.includes('hello') || message.includes('hey')) {
    return "Hello! 👋 How can I help you with the university portal today?";
  } else if (message.includes('thank')) {
    return "You're welcome! 😊 Let me know if you need anything else!";
  } else {
    return botResponses.default;
  }
}

// Send message
function sendMessage() {
  const message = chatboxInput.value.trim();
  if (!message) return;
  
  // Add user message
  addMessage(message, true);
  chatboxInput.value = '';
  chatboxSendBtn.disabled = true;
  
  // Show typing indicator
  showTypingIndicator();
  
  // Simulate bot response after delay
  setTimeout(() => {
    removeTypingIndicator();
    const response = processMessage(message);
    addMessage(response);
    chatboxSendBtn.disabled = false;
  }, 1500);
}

// Quick action buttons
quickActionBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const query = btn.dataset.query;
    let response = '';
    
    switch(query) {
      case 'course':
        response = botResponses.course;
        break;
      case 'lecturer':
        response = botResponses.lecturer;
        break;
      case 'room':
        response = botResponses.room;
        break;
      case 'exam':
        response = botResponses.exam;
        break;
      case 'complaint':
        response = botResponses.complaint;
        break;
      default:
        response = botResponses.default;
    }
    
    addMessage(response);
  });
});

// Toggle minimize
function minimizeChatbox() {
  isMinimized = true;
  chatboxWidget.classList.add('minimized');
  chatboxToggleBtn.style.display = 'flex';
  messageCount = 0;
  document.querySelector('.chatbox-toggle-badge').textContent = '0';
}

function maximizeChatbox() {
  isMinimized = false;
  chatboxWidget.classList.remove('minimized');
  chatboxToggleBtn.style.display = 'none';
}

chatboxMinimizeBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  minimizeChatbox();
});

chatboxHeader.addEventListener('click', (e) => {
  if (e.target === chatboxMinimizeBtn || e.target.closest('.chatbox-minimize-btn')) return;
  
  if (isMinimized) {
    maximizeChatbox();
  }
});

chatboxToggleBtn.addEventListener('click', () => {
  maximizeChatbox();
});

// Send message on button click
chatboxSendBtn.addEventListener('click', sendMessage);

// Send message on Enter key
chatboxInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

// Enable/disable send button based on input
chatboxInput.addEventListener('input', () => {
  chatboxSendBtn.disabled = !chatboxInput.value.trim();
});

// Initialize
chatboxSendBtn.disabled = true;
    // initial icon
    updateThemeIcon();

    themeToggle.addEventListener('click', () => {
      if (body.classList.contains('dark')) {
        body.classList.remove('dark');
        body.classList.add('light');
      } else {
        body.classList.remove('light');
        body.classList.add('dark');
      }
      updateThemeIcon();  // update button icon after toggling
    });
  } else {
    console.error('themeToggleBtn not found');
  }
});