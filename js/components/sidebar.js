// Dayflow Enterprise HRMS - Sidebar Component (Desktop Persistent + Mobile Drawer)

import { state } from '../state.js';

export const sidebar = {
  isMobileOpen: false,

  render(currentPath) {
    const role = state.getCurrentRole();
    const user = state.getCurrentUser();
    const unreadNotifs = state.getUnreadNotificationsCount();
    const pendingLeaves = state.getPendingLeavesCount();
    const totalEmployees = state.getEmployees().length;

    // Nav Items definition
    const employeeNav = [
      { id: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard', href: '#/employee/dashboard' },
      { id: 'profile', label: 'My Profile', icon: 'user', href: '#/employee/profile' },
      { id: 'attendance', label: 'Attendance', icon: 'clock', href: '#/employee/attendance' },
      { id: 'leave', label: 'Leave Requests', icon: 'calendar-days', href: '#/employee/leave' },
      { id: 'payroll', label: 'My Payroll', icon: 'receipt', href: '#/employee/payroll' },
      { id: 'notifications', label: 'Notifications', icon: 'bell', href: '#/employee/notifications', badge: unreadNotifs > 0 ? unreadNotifs : null, badgeColor: 'bg-brand-500 text-white' },
      { id: 'ai-assistant', label: 'AI HR Assistant', icon: 'sparkles', href: '#/employee/ai-assistant', pillBadge: 'Copilot', pillColor: 'bg-gradient-to-r from-brand-500 to-sky-400 text-white' }
    ];

    const adminNav = [
      { id: 'dashboard', label: 'Overview Dashboard', icon: 'layout-dashboard', href: '#/admin/dashboard' },
      { id: 'employees', label: 'Employee Directory', icon: 'users', href: '#/admin/employees', badge: totalEmployees, badgeColor: 'bg-slate-800 text-slate-300' },
      { id: 'attendance', label: 'Team Attendance', icon: 'clock', href: '#/admin/attendance' },
      { id: 'leave', label: 'Leave Approvals', icon: 'calendar-check-2', href: '#/admin/leave', badge: pendingLeaves > 0 ? pendingLeaves : null, badgeColor: 'bg-amber-500 text-slate-950 font-bold' },
      { id: 'payroll', label: 'Company Payroll', icon: 'receipt', href: '#/admin/payroll' },
      { id: 'notifications', label: 'Announcements', icon: 'bell', href: '#/admin/notifications', badge: unreadNotifs > 0 ? unreadNotifs : null, badgeColor: 'bg-brand-500 text-white' }
    ];

    const navItems = role === 'admin' ? adminNav : employeeNav;

    return `
      <!-- Mobile Backdrop Overlay -->
      <div id="mobile-sidebar-backdrop" class="fixed inset-0 bg-navy-950/70 backdrop-blur-sm z-30 transition-opacity duration-300 ${this.isMobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'} md:hidden"></div>

      <!-- Sidebar Element -->
      <aside id="main-sidebar" class="fixed md:sticky top-0 left-0 z-40 h-screen w-72 bg-navy-900 border-r border-slate-800/80 flex flex-col justify-between transition-transform duration-300 ease-in-out ${this.isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} select-none">
        
        <!-- Top Section: Brand & User Snippet -->
        <div class="p-5">
          <!-- Logo & Brand Header -->
          <div class="flex items-center justify-between pb-5 border-b border-slate-800/80">
            <a href="#/${role}/dashboard" class="flex items-center gap-3 group">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 via-indigo-500 to-sky-400 flex items-center justify-center text-white font-heading font-bold text-xl shadow-lg shadow-brand-600/30 group-hover:scale-105 transition-transform">
                <i data-lucide="layers" class="w-5 h-5"></i>
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="font-heading font-bold text-white text-lg tracking-tight">Dayflow</span>
                  <span class="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-brand-900/60 text-brand-300 border border-brand-700/50">HRMS</span>
                </div>
                <span class="text-xs text-slate-400 font-medium">Enterprise People OS</span>
              </div>
            </a>

            <!-- Mobile Close Hamburger -->
            <button id="mobile-close-sidebar-btn" class="md:hidden text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <!-- Logged In User Card Snippet -->
          <div class="mt-4 p-3 rounded-xl bg-navy-850/90 border border-slate-800 flex items-center gap-3">
            <div class="relative flex-shrink-0">
              <img src="${user.avatar}" alt="${user.name}" class="w-10 h-10 rounded-xl object-cover ring-2 ring-brand-500/30">
              <span class="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-navy-900"></span>
            </div>
            <div class="flex-1 min-w-0">
              <h4 class="text-sm font-semibold text-white truncate">${user.name}</h4>
              <div class="flex items-center gap-1.5 mt-0.5">
                <span class="text-[11px] font-medium px-2 py-0.5 rounded-full ${role === 'admin' ? 'bg-purple-950/80 text-purple-300 border border-purple-800/60' : 'bg-brand-950/80 text-brand-300 border border-brand-800/60'}">
                  ${role === 'admin' ? 'HR / Admin' : 'Employee'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Middle Section: Navigation Links -->
        <div class="flex-1 overflow-y-auto px-4 py-2 space-y-1 sidebar-scroll">
          <div class="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2">
            ${role === 'admin' ? 'Administration' : 'Self-Service Portal'}
          </div>

          ${navItems.map(item => {
            const isActive = currentPath.includes(item.id) || (currentPath === '' && item.id === 'dashboard');
            return `
              <a href="${item.href}" class="nav-item flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive 
                  ? 'nav-link-active text-white shadow-sm' 
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
              }">
                <div class="flex items-center gap-3">
                  <i data-lucide="${item.icon}" class="w-4 h-4 ${isActive ? 'text-brand-400' : 'text-slate-400'}"></i>
                  <span>${item.label}</span>
                </div>
                
                <div class="flex items-center gap-1.5">
                  ${item.pillBadge ? `
                    <span class="text-[10px] font-bold px-1.5 py-0.5 rounded-md shadow-sm ${item.pillColor}">
                      ${item.pillBadge}
                    </span>
                  ` : ''}
                  ${item.badge ? `
                    <span class="text-xs px-2 py-0.5 rounded-full ${item.badgeColor}">
                      ${item.badge}
                    </span>
                  ` : ''}
                </div>
              </a>
            `;
          }).join('')}
        </div>

        <!-- Bottom Section: Role Switcher & System Actions -->
        <div class="p-4 border-t border-slate-800/80 bg-navy-950/60 space-y-3">
          <!-- Role Switcher Quick Pill Button -->
          <div class="bg-navy-850 p-1.5 rounded-xl border border-slate-800 flex items-center justify-between">
            <span class="text-xs text-slate-400 pl-2 font-medium">Role Mode:</span>
            <button id="sidebar-role-toggle-btn" class="flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-lg ${
              role === 'admin' 
                ? 'bg-purple-600 text-white hover:bg-purple-700' 
                : 'bg-brand-600 text-white hover:bg-brand-700'
            } transition-all shadow-sm">
              <i data-lucide="repeat" class="w-3.5 h-3.5"></i>
              <span>Switch to ${role === 'admin' ? 'Employee' : 'Admin'}</span>
            </button>
          </div>

          <!-- Logout Link -->
          <a href="#/login" class="flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium text-slate-400 hover:text-rose-400 hover:bg-rose-950/30 transition-colors">
            <i data-lucide="log-out" class="w-4 h-4"></i>
            <span>Log out session</span>
          </a>
        </div>
      </aside>
    `;
  },

  bindEvents() {
    // Mobile hamburger toggles
    const backdrop = document.getElementById('mobile-sidebar-backdrop');
    const closeBtn = document.getElementById('mobile-close-sidebar-btn');
    const roleToggleBtn = document.getElementById('sidebar-role-toggle-btn');

    backdrop?.addEventListener('click', () => {
      this.isMobileOpen = false;
      this.refresh();
    });

    closeBtn?.addEventListener('click', () => {
      this.isMobileOpen = false;
      this.refresh();
    });

    roleToggleBtn?.addEventListener('click', () => {
      const currentRole = state.getCurrentRole();
      const newRole = currentRole === 'admin' ? 'employee' : 'admin';
      state.setRole(newRole);
      window.location.hash = `#/${newRole}/dashboard`;
    });
  },

  toggleMobile() {
    this.isMobileOpen = !this.isMobileOpen;
    const sidebarEl = document.getElementById('main-sidebar');
    const backdrop = document.getElementById('mobile-sidebar-backdrop');

    if (sidebarEl && backdrop) {
      if (this.isMobileOpen) {
        sidebarEl.classList.remove('-translate-x-full');
        sidebarEl.classList.add('translate-x-0');
        backdrop.classList.remove('opacity-0', 'pointer-events-none');
        backdrop.classList.add('opacity-100');
      } else {
        sidebarEl.classList.remove('translate-x-0');
        sidebarEl.classList.add('-translate-x-full');
        backdrop.classList.remove('opacity-100');
        backdrop.classList.add('opacity-0', 'pointer-events-none');
      }
    }
  },

  refresh() {
    // Re-render sidebar if needed
    const currentHash = window.location.hash || '';
    const sidebarContainer = document.getElementById('sidebar-container');
    if (sidebarContainer) {
      sidebarContainer.innerHTML = this.render(currentHash);
      this.bindEvents();
      if (window.lucide) window.lucide.createIcons();
    }
  }
};
