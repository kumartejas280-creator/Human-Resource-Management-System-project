// Dayflow Enterprise HRMS - Main Router & App Controller
import { supabase } from './supabase.js';
import { state } from './state.js';
import { sidebar } from './components/sidebar.js';
import { navbar } from './components/navbar.js';
import { searchModal } from './components/searchModal.js';
import { authView } from './views/authView.js';

// Employee Views
import { employeeDashboardView } from './views/employee/dashboardView.js';
import { employeeProfileView } from './views/employee/profileView.js';
import { employeeAttendanceView } from './views/employee/attendanceView.js';
import { employeeLeaveView } from './views/employee/leaveView.js';
import { employeePayrollView } from './views/employee/payrollView.js';
import { employeeNotificationsView } from './views/employee/notificationsView.js';
import { employeeAiAssistantView } from './views/employee/aiAssistantView.js';

// Admin Views
import { adminDashboardView } from './views/admin/dashboardView.js';
import { adminEmployeesView } from './views/admin/employeesView.js';
import { adminAttendanceView } from './views/admin/attendanceView.js';
import { adminLeaveView } from './views/admin/leaveView.js';
import { adminPayrollView } from './views/admin/payrollView.js';
import { adminNotificationsView } from './views/admin/notificationsView.js';

class App {
  constructor() {
    this.root = document.getElementById('app-root');
    this.currentView = null;
  }

  init() {
    searchModal.init();
    window.addEventListener('hashchange', () => this.handleRoute());
    
    // Subscribe to state changes
    state.subscribe((event) => {
      if (event === 'role_changed' || event === 'user_changed') {
        const role = state.getCurrentRole();
        const hash = window.location.hash;
        if (!hash.includes(role) && hash !== '#/login') {
          window.location.hash = `#/${role}/dashboard`;
        } else {
          this.handleRoute();
        }
      }
    });

    this.handleRoute();
  }

  handleRoute() {
    const rawHash = window.location.hash || '';
    const hash = rawHash.split('?')[0]; // strip query params for routing
    const role = state.getCurrentRole();

    if (!hash || hash === '#' || hash === '#/') {
      window.location.hash = `#/${role}/dashboard`;
      return;
    }

    if (hash === '#/login') {
      this.renderAuthView();
      return;
    }

    // Role-based route definitions
    const routes = {
      // Employee routes
      '#/employee/dashboard': {
        title: 'Employee Dashboard',
        subtitle: 'Daily attendance, leave balance, next payslip & announcements',
        view: employeeDashboardView
      },
      '#/employee/profile': {
        title: 'My Profile',
        subtitle: 'Personal details, employment record, skills & reporting manager',
        view: employeeProfileView
      },
      '#/employee/attendance': {
        title: 'Attendance Log',
        subtitle: 'Daily check-in / check-out timestamps and regularization',
        view: employeeAttendanceView
      },
      '#/employee/leave': {
        title: 'Leave Management',
        subtitle: 'Time-off balance meters, apply for leave & history',
        view: employeeLeaveView
      },
      '#/employee/payroll': {
        title: 'My Payroll & Payslips',
        subtitle: 'Monthly compensation breakdown and printable salary slips',
        view: employeePayrollView
      },
      '#/employee/notifications': {
        title: 'Notifications',
        subtitle: 'Categorized system notifications and approval alerts',
        view: employeeNotificationsView
      },
      '#/employee/ai-assistant': {
        title: 'Dayflow Copilot — AI HR Assistant',
        subtitle: 'Instant answers on policies, leave rules, insurance & payroll',
        view: employeeAiAssistantView
      },

      // Admin routes
      '#/admin/dashboard': {
        title: 'People Operations Dashboard',
        subtitle: 'Organization headcount, attendance analytics & pending queues',
        view: adminDashboardView
      },
      '#/admin/employees': {
        title: 'Employee Directory',
        subtitle: 'Workforce records, department filters, and onboarding',
        view: adminEmployeesView
      },
      '#/admin/attendance': {
        title: 'Team Attendance Master',
        subtitle: 'Daily company-wide presence and regularization overrides',
        view: adminAttendanceView
      },
      '#/admin/leave': {
        title: 'Leave Approval Queue',
        subtitle: 'Review, approve, or reject employee time-off requests',
        view: adminLeaveView
      },
      '#/admin/payroll': {
        title: 'Company Payroll Operations',
        subtitle: 'Disbursement run execution and master salary roster',
        view: adminPayrollView
      },
      '#/admin/notifications': {
        title: 'Announcements & Broadcasts',
        subtitle: 'Publish company announcements and review system audit log',
        view: adminNotificationsView
      }
    };

    let targetRoute = routes[hash];

    // Fallback if mismatched role in route
    if (!targetRoute) {
      if (hash.startsWith('#/employee') && role === 'admin') {
        state.setRole('employee');
        window.location.hash = hash;
        return;
      } else if (hash.startsWith('#/admin') && role === 'employee') {
        state.setRole('admin');
        window.location.hash = hash;
        return;
      } else {
        window.location.hash = `#/${role}/dashboard`;
        return;
      }
    }

    this.renderLayout(targetRoute, hash);
  }

  renderAuthView() {
    this.root.innerHTML = authView.render();
    authView.mount();
  }

  renderLayout(route, currentHash) {
    // Structure: Persistent Sidebar + (Navbar + Main Content)
    this.root.innerHTML = `
      <div class="min-h-screen flex bg-slate-50">
        
        <!-- Sidebar Container -->
        <div id="sidebar-container">
          ${sidebar.render(currentHash)}
        </div>

        <!-- Main Content Area -->
        <div class="flex-1 flex flex-col min-w-0">
          
          <!-- Top Navbar Container -->
          <div id="navbar-container">
            ${navbar.render(route.title, route.subtitle)}
          </div>

          <!-- Page Content View -->
          <main id="main-content-view" class="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
            ${route.view.render()}
          </main>

          <!-- Subtle Footer -->
          <footer class="px-8 py-4 border-t border-slate-200/60 text-center text-xs text-slate-400">
            Dayflow HRMS • Modern Enterprise People OS • Demo Environment
          </footer>
        </div>

      </div>
    `;

    // Bind component events
    sidebar.bindEvents();
    navbar.bindEvents();
    route.view.mount();

    // Refresh icons
    if (window.lucide) window.lucide.createIcons();
    window.scrollTo(0, 0);
  }
}

// Initialize Application on DOM Ready
document.addEventListener('DOMContentLoaded', async () => {
  const app = new App();
  app.init();

  // Test Supabase connection
  const { data, error } = await supabase
    .from('employees')
    .select('*')
    .limit(1);

  if (error) {
    console.error('Supabase connection error:', error);
  } else {
    console.log('✅ Supabase connected successfully!');
    console.log('Employees:', data);
  }
});