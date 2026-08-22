// Dayflow Enterprise HRMS - Employee Notifications View

import { state } from '../../state.js';
import { toast } from '../../components/toast.js';

export const employeeNotificationsView = {
  activeTab: 'all',

  render() {
    const allNotifs = state.getNotifications();
    const filteredNotifs = this.activeTab === 'all' 
      ? allNotifs 
      : allNotifs.filter(n => n.category === this.activeTab);

    return `
      <div class="space-y-6 animate-fade-in max-w-4xl mx-auto">
        
        <!-- Header Ribbon -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card">
          <div>
            <h2 class="text-xl font-heading font-bold text-slate-900">Notifications & Alerts</h2>
            <p class="text-xs text-slate-500">System updates, approvals, payroll notifications, and team broadcasts</p>
          </div>

          <div class="flex items-center gap-3">
            <button id="mark-all-read-page-btn" class="px-3.5 py-2 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl transition-colors flex items-center gap-2 border border-slate-200">
              <i data-lucide="check-check" class="w-4 h-4 text-brand-600"></i>
              <span>Mark All as Read</span>
            </button>
          </div>
        </div>

        <!-- Filter Tabs -->
        <div class="flex items-center gap-2 overflow-x-auto pb-1">
          <button class="notif-tab px-4 py-2 rounded-xl text-xs font-semibold transition-all ${this.activeTab === 'all' ? 'bg-brand-600 text-white shadow-sm' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'}" data-tab="all">
            All (${allNotifs.length})
          </button>
          <button class="notif-tab px-4 py-2 rounded-xl text-xs font-semibold transition-all ${this.activeTab === 'leave' ? 'bg-brand-600 text-white shadow-sm' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'}" data-tab="leave">
            Leaves
          </button>
          <button class="notif-tab px-4 py-2 rounded-xl text-xs font-semibold transition-all ${this.activeTab === 'payroll' ? 'bg-brand-600 text-white shadow-sm' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'}" data-tab="payroll">
            Payroll
          </button>
          <button class="notif-tab px-4 py-2 rounded-xl text-xs font-semibold transition-all ${this.activeTab === 'announcement' ? 'bg-brand-600 text-white shadow-sm' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'}" data-tab="announcement">
            Announcements
          </button>
          <button class="notif-tab px-4 py-2 rounded-xl text-xs font-semibold transition-all ${this.activeTab === 'attendance' ? 'bg-brand-600 text-white shadow-sm' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'}" data-tab="attendance">
            Attendance
          </button>
        </div>

        <!-- Notifications List -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden divide-y divide-slate-100">
          ${filteredNotifs.length > 0 ? filteredNotifs.map(n => `
            <div class="p-4 sm:p-5 flex items-start gap-4 hover:bg-slate-50 transition-colors ${n.read ? 'opacity-75' : 'bg-brand-50/20'}">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                n.category === 'leave' ? 'bg-indigo-50 text-brand-600' :
                n.category === 'payroll' ? 'bg-emerald-50 text-emerald-600' :
                n.category === 'announcement' ? 'bg-purple-50 text-purple-600' : 'bg-amber-50 text-amber-600'
              }">
                <i data-lucide="${
                  n.category === 'leave' ? 'calendar-days' :
                  n.category === 'payroll' ? 'credit-card' :
                  n.category === 'announcement' ? 'megaphone' : 'clock'
                }" class="w-5 h-5"></i>
              </div>

              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between gap-2">
                  <h4 class="text-sm font-semibold text-slate-900">${n.title}</h4>
                  <span class="text-xs text-slate-400 whitespace-nowrap">${n.date}</span>
                </div>
                <p class="text-xs text-slate-600 mt-1 leading-relaxed">${n.message}</p>
                <div class="mt-3 flex items-center gap-3">
                  <a href="${n.actionUrl || '#/'}" class="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1">
                    <span>View details</span>
                    <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                  </a>
                  ${!n.read ? `
                    <button class="text-[11px] text-slate-400 hover:text-slate-600 font-medium" onclick="window.dayflowMarkRead('${n.id}')">
                      Mark as read
                    </button>
                  ` : ''}
                </div>
              </div>
            </div>
          `).join('') : `
            <div class="py-12 text-center text-slate-400">
              <i data-lucide="inbox" class="w-10 h-10 mx-auto text-slate-300 mb-2"></i>
              <p class="text-sm font-medium">No notifications in this category</p>
            </div>
          `}
        </div>

      </div>
    `;
  },

  mount() {
    if (window.lucide) window.lucide.createIcons();

    window.dayflowMarkRead = (id) => {
      state.markNotificationRead(id);
      toast.info('Notification marked as read.');
      window.location.reload();
    };

    document.getElementById('mark-all-read-page-btn')?.addEventListener('click', () => {
      state.markAllNotificationsRead();
      toast.success('All notifications marked as read.');
      window.location.reload();
    });

    document.querySelectorAll('.notif-tab').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.activeTab = e.currentTarget.dataset.tab;
        window.location.reload();
      });
    });
  }
};
