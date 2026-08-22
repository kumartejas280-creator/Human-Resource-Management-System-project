// Dayflow Enterprise HRMS - Top Navbar Component

import { state } from '../state.js';
import { sidebar } from './sidebar.js';
import { searchModal } from './searchModal.js';
import { toast } from './toast.js';

export const navbar = {
  isNotifOpen: false,
  isProfileOpen: false,

  render(title = 'Dashboard', subtitle = 'Welcome to Dayflow Enterprise HRMS') {
    const user = state.getCurrentUser();
    const role = state.getCurrentRole();
    const isCheckedIn = user.checkInStatus?.isCheckedIn;
    const checkInTime = user.checkInStatus?.checkInTime;
    const unreadCount = state.getUnreadNotificationsCount();
    const notifications = state.getNotifications().slice(0, 5);

    const now = new Date();
    const dateFormatted = now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });

    return `
      <header class="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 py-3 flex items-center justify-between transition-all">
        
        <!-- Left Side: Mobile Hamburger & Page Title -->
        <div class="flex items-center gap-3 sm:gap-4">
          <button id="nav-mobile-toggle-btn" class="md:hidden p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors">
            <i data-lucide="menu" class="w-5 h-5"></i>
          </button>
          
          <div>
            <div class="flex items-center gap-2">
              <h1 class="text-lg sm:text-xl font-heading font-bold text-slate-900 tracking-tight">${title}</h1>
              <span class="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 text-slate-600 border border-slate-200">
                ${role === 'admin' ? 'HR Operations' : 'Employee Self-Service'}
              </span>
            </div>
            <p class="text-xs text-slate-500 hidden sm:block">${subtitle}</p>
          </div>
        </div>

        <!-- Right Side: Search, Quick Punch, Clock, Notifications, Profile -->
        <div class="flex items-center gap-2 sm:gap-4">
          
          <!-- Search Bar Trigger (Ctrl+K) -->
          <button id="nav-search-trigger" class="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/70 text-slate-500 hover:text-slate-800 text-xs font-medium border border-slate-200/60 transition-colors">
            <i data-lucide="search" class="w-3.5 h-3.5"></i>
            <span class="hidden sm:inline">Search anything...</span>
            <kbd class="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-mono font-medium text-slate-400 bg-white border border-slate-200 rounded shadow-2xs">Ctrl K</kbd>
          </button>

          <!-- Live Date & Clock Widget -->
          <div class="hidden lg:flex flex-col items-end px-3 py-1 bg-slate-50 rounded-xl border border-slate-200/60">
            <div id="live-clock-time" class="font-mono text-xs font-semibold text-slate-800">00:00:00</div>
            <div class="text-[10px] text-slate-500">${dateFormatted}</div>
          </div>

          <!-- Quick Punch In/Out Button -->
          <button id="nav-punch-btn" class="flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all shadow-xs ${
            isCheckedIn 
              ? 'bg-emerald-50 text-emerald-700 border border-emerald-300 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-300 group' 
              : 'bg-brand-600 text-white hover:bg-brand-700'
          }">
            <span class="w-2 h-2 rounded-full ${isCheckedIn ? 'bg-emerald-500 group-hover:bg-rose-500 animate-pulse' : 'bg-white'}"></span>
            <span class="hidden sm:inline">${isCheckedIn ? `In since ${checkInTime}` : 'Punch In'}</span>
            <span class="sm:hidden">${isCheckedIn ? 'In' : 'Punch'}</span>
          </button>

          <!-- Notifications Dropdown Trigger -->
          <div class="relative">
            <button id="nav-notif-btn" class="relative p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors">
              <i data-lucide="bell" class="w-5 h-5"></i>
              ${unreadCount > 0 ? `
                <span class="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-600 ring-2 ring-white"></span>
              ` : ''}
            </button>

            <!-- Notifications Dropdown Menu -->
            <div id="nav-notif-menu" class="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-dropdown border border-slate-200/90 overflow-hidden z-50 hidden animate-fade-in">
              <div class="px-4 py-3 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <span class="font-heading font-semibold text-slate-900 text-sm">Notifications</span>
                  ${unreadCount > 0 ? `<span class="px-2 py-0.5 text-[10px] font-bold rounded-full bg-brand-100 text-brand-700">${unreadCount} new</span>` : ''}
                </div>
                <button id="nav-mark-read-btn" class="text-xs text-brand-600 hover:text-brand-700 font-medium">Mark all read</button>
              </div>

              <div class="max-h-72 overflow-y-auto divide-y divide-slate-100">
                ${notifications.length > 0 ? notifications.map(n => `
                  <a href="${n.actionUrl || '#/'}" class="block px-4 py-3 hover:bg-slate-50 transition-colors ${n.read ? 'opacity-70' : 'bg-brand-50/20'}">
                    <div class="flex items-start justify-between gap-2">
                      <h4 class="text-xs font-semibold text-slate-900">${n.title}</h4>
                      <span class="text-[10px] text-slate-400 whitespace-nowrap">${n.date}</span>
                    </div>
                    <p class="text-xs text-slate-600 mt-0.5 line-clamp-2">${n.message}</p>
                  </a>
                `).join('') : `
                  <div class="py-6 text-center text-slate-400 text-xs">No notifications yet</div>
                `}
              </div>

              <a href="#/${role}/notifications" class="block py-2.5 bg-slate-50 text-center text-xs font-semibold text-brand-600 hover:text-brand-700 border-t border-slate-100">
                View all notifications →
              </a>
            </div>
          </div>

          <!-- User Avatar & Profile Dropdown -->
          <div class="relative">
            <button id="nav-profile-btn" class="flex items-center gap-2 p-1 pl-1.5 rounded-xl hover:bg-slate-100 transition-colors border border-transparent hover:border-slate-200">
              <img src="${user.avatar}" alt="${user.name}" class="w-8 h-8 rounded-lg object-cover ring-1 ring-slate-200">
              <i data-lucide="chevron-down" class="w-3.5 h-3.5 text-slate-400 hidden sm:block"></i>
            </button>

            <!-- Profile Dropdown Menu -->
            <div id="nav-profile-menu" class="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-dropdown border border-slate-200/90 overflow-hidden z-50 hidden animate-fade-in divide-y divide-slate-100">
              <div class="p-4 bg-slate-50/70">
                <div class="font-semibold text-sm text-slate-900">${user.name}</div>
                <div class="text-xs text-slate-500 truncate">${user.email}</div>
                <div class="mt-2 flex items-center justify-between">
                  <span class="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-brand-100 text-brand-700'}">
                    ${role === 'admin' ? 'HR Administrator' : 'Employee IC'}
                  </span>
                  <span class="text-[11px] font-mono text-slate-400">${user.id}</span>
                </div>
              </div>

              <div class="py-1">
                <a href="#/employee/profile" class="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors">
                  <i data-lucide="user" class="w-4 h-4 text-slate-400"></i>
                  <span>My Profile Details</span>
                </a>
                <button id="profile-role-toggle-item" class="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-brand-700 hover:bg-brand-50 transition-colors">
                  <i data-lucide="shuffle" class="w-4 h-4 text-brand-500"></i>
                  <span>Switch to ${role === 'admin' ? 'Employee Role' : 'HR Admin Role'}</span>
                </button>
              </div>

              <div class="py-1">
                <button id="profile-reset-demo-btn" class="w-full flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 transition-colors">
                  <i data-lucide="refresh-cw" class="w-4 h-4 text-slate-400"></i>
                  <span>Reset Demo Data</span>
                </button>
                <a href="#/login" class="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors">
                  <i data-lucide="log-out" class="w-4 h-4 text-rose-500"></i>
                  <span>Log Out Session</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </header>
    `;
  },

  bindEvents() {
    // Mobile Hamburger
    document.getElementById('nav-mobile-toggle-btn')?.addEventListener('click', () => {
      sidebar.toggleMobile();
    });

    // Search Trigger
    document.getElementById('nav-search-trigger')?.addEventListener('click', () => {
      searchModal.open();
    });

    // Quick Punch Button
    const punchNavBtn = document.getElementById('nav-punch-btn');
    punchNavBtn?.addEventListener('click', async () => {
      punchNavBtn.disabled = true;
      try {
        const user = state.getCurrentUser();
        const result = await state.togglePunchSupabase(user.id);
        if (result?.success) {
          toast.success(result.action === 'punch_in' ? 'Checked in successfully!' : 'Checked out successfully!');
        }
        this.refreshNavbar();
      } catch (err) {
        console.error('Navbar punch error:', err);
        toast.error(`Punch error: ${err.message || err}`);
        punchNavBtn.disabled = false;
      }
    });

    // Notifications Dropdown Toggle
    const notifBtn = document.getElementById('nav-notif-btn');
    const notifMenu = document.getElementById('nav-notif-menu');
    notifBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.isNotifOpen = !this.isNotifOpen;
      notifMenu?.classList.toggle('hidden', !this.isNotifOpen);
      if (this.isNotifOpen) {
        this.isProfileOpen = false;
        document.getElementById('nav-profile-menu')?.classList.add('hidden');
      }
    });

    // Mark all read button
    document.getElementById('nav-mark-read-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      state.markAllNotificationsRead();
      toast.info('All notifications marked as read.');
      this.refreshNavbar();
    });

    // Profile Dropdown Toggle
    const profileBtn = document.getElementById('nav-profile-btn');
    const profileMenu = document.getElementById('nav-profile-menu');
    profileBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      this.isProfileOpen = !this.isProfileOpen;
      profileMenu?.classList.toggle('hidden', !this.isProfileOpen);
      if (this.isProfileOpen) {
        this.isNotifOpen = false;
        document.getElementById('nav-notif-menu')?.classList.add('hidden');
      }
    });

    // Close dropdowns on outside click
    document.addEventListener('click', () => {
      if (this.isNotifOpen) {
        this.isNotifOpen = false;
        notifMenu?.classList.add('hidden');
      }
      if (this.isProfileOpen) {
        this.isProfileOpen = false;
        profileMenu?.classList.add('hidden');
      }
    });

    // Role switcher in profile dropdown
    document.getElementById('profile-role-toggle-item')?.addEventListener('click', () => {
      const currentRole = state.getCurrentRole();
      const newRole = currentRole === 'admin' ? 'employee' : 'admin';
      state.setRole(newRole);
      window.location.hash = `#/${newRole}/dashboard`;
    });

    // Reset Demo Data
    document.getElementById('profile-reset-demo-btn')?.addEventListener('click', () => {
      if (confirm('Are you sure you want to reset all data back to the default sample dataset?')) {
        state.resetToDefaults();
        toast.success('Sample dataset has been reset.');
        window.location.reload();
      }
    });

    // Start Live Clock
    this.startClock();
  },

  startClock() {
    if (this.clockInterval) clearInterval(this.clockInterval);
    const updateTime = () => {
      const clockEl = document.getElementById('live-clock-time');
      if (clockEl) {
        clockEl.textContent = new Date().toLocaleTimeString('en-US', { hour12: false });
      }
    };
    updateTime();
    this.clockInterval = setInterval(updateTime, 1000);
  },

  refreshNavbar() {
    // Re-render navbar snippet
    const container = document.getElementById('navbar-container');
    if (container) {
      // Keep title if stored or default
      const currentTitle = document.querySelector('header h1')?.textContent || 'Dashboard';
      const currentSubtitle = document.querySelector('header p')?.textContent || 'Welcome to Dayflow';
      container.innerHTML = this.render(currentTitle, currentSubtitle);
      this.bindEvents();
      if (window.lucide) window.lucide.createIcons();
    }
  }
};
