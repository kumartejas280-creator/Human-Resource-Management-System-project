// Dayflow Enterprise HRMS - HR / Admin Announcements & Alerts View

import { state } from '../../state.js';
import { modal } from '../../components/modal.js';
import { toast } from '../../components/toast.js';

export const adminNotificationsView = {
  render() {
    const announcements = state.getAnnouncements();
    const notifications = state.getNotifications();

    return `
      <div class="space-y-6 animate-fade-in max-w-5xl mx-auto">
        
        <!-- Header Ribbon with Create Announcement CTA -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card">
          <div>
            <h2 class="text-xl font-heading font-bold text-slate-900">Company Announcements & Broadcasts</h2>
            <p class="text-xs text-slate-500">Publish organization-wide updates, policy amendments, and event notices</p>
          </div>

          <button id="create-announcement-btn" class="px-4 py-2.5 text-xs font-semibold bg-purple-600 hover:bg-purple-700 text-white rounded-xl shadow-md shadow-purple-600/20 transition-all flex items-center gap-2">
            <i data-lucide="plus-circle" class="w-4 h-4"></i>
            <span>Broadcast New Announcement</span>
          </button>
        </div>

        <!-- Active Announcements Feed -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 class="font-heading font-bold text-slate-900 text-base">Active Broadcasts (${announcements.length})</h3>
            <span class="text-xs text-slate-400">Visible to all employees</span>
          </div>

          <div class="divide-y divide-slate-100 p-6 space-y-4">
            ${announcements.map(ann => `
              <div class="p-4 rounded-xl bg-slate-50 border border-slate-200/60 space-y-2">
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-2">
                    <span class="px-2.5 py-0.5 rounded text-[10px] font-bold ${
                      ann.badge === 'Event' ? 'bg-purple-100 text-purple-700' :
                      ann.badge === 'Benefit' ? 'bg-emerald-100 text-emerald-700' : 'bg-brand-100 text-brand-700'
                    }">${ann.badge}</span>
                    <span class="text-xs text-slate-400">• Published on ${ann.date}</span>
                  </div>
                  <span class="text-[11px] text-slate-500 font-medium">Author: ${ann.author}</span>
                </div>

                <h4 class="text-base font-heading font-bold text-slate-900">${ann.title}</h4>
                <p class="text-xs text-slate-600 leading-relaxed">${ann.content}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Admin Alerts & Audit Stream -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 class="font-heading font-bold text-slate-900 text-base">Admin Audit Log & System Notifications</h3>
            <span class="text-xs text-slate-400">Real-time trace</span>
          </div>

          <div class="divide-y divide-slate-100">
            ${notifications.map(n => `
              <div class="px-6 py-3.5 flex items-center justify-between text-xs hover:bg-slate-50">
                <div class="flex items-center gap-3">
                  <i data-lucide="${n.category === 'leave' ? 'calendar' : n.category === 'payroll' ? 'credit-card' : 'bell'}" class="w-4 h-4 text-slate-400"></i>
                  <div>
                    <span class="font-semibold text-slate-800">${n.title}</span>
                    <span class="text-slate-500 pl-2">${n.message}</span>
                  </div>
                </div>
                <span class="text-[10px] text-slate-400 whitespace-nowrap pl-4">${n.date}</span>
              </div>
            `).join('')}
          </div>
        </div>

      </div>
    `;
  },

  mount() {
    if (window.lucide) window.lucide.createIcons();

    document.getElementById('create-announcement-btn')?.addEventListener('click', () => {
      this.openCreateModal();
    });
  },

  openCreateModal() {
    const contentHtml = `
      <form id="create-ann-form" class="space-y-3 text-xs">
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Announcement Title</label>
          <input type="text" id="ann-title" placeholder="e.g. Q3 Town Hall & Product Roadmap..." class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none" required>
        </div>

        <div>
          <label class="block font-semibold text-slate-700 mb-1">Category / Tag</label>
          <select id="ann-badge" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none">
            <option value="General">General Announcement</option>
            <option value="Event">Company Event / Offsite</option>
            <option value="Policy">Policy / Compliance</option>
            <option value="Benefit">Employee Benefit & Stipend</option>
          </select>
        </div>

        <div>
          <label class="block font-semibold text-slate-700 mb-1">Announcement Content</label>
          <textarea id="ann-content" rows="4" placeholder="Write your full message here..." class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none" required></textarea>
        </div>
      </form>
    `;

    const footerHtml = `
      <button id="cancel-ann-btn" class="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50">Cancel</button>
      <button id="submit-ann-btn" class="px-4 py-2 text-xs font-semibold text-white bg-purple-600 hover:bg-purple-700 rounded-xl shadow-sm">Publish to All</button>
    `;

    modal.open({
      title: 'Broadcast New Company Announcement',
      contentHtml,
      footerHtml
    });

    document.getElementById('cancel-ann-btn')?.addEventListener('click', () => modal.close());
    document.getElementById('submit-ann-btn')?.addEventListener('click', () => {
      const title = document.getElementById('ann-title')?.value;
      const badge = document.getElementById('ann-badge')?.value;
      const content = document.getElementById('ann-content')?.value;

      if (!title || !content) {
        toast.warning('Please fill in title and message.');
        return;
      }

      state.addAnnouncement({ title, badge, content });
      modal.close();
      toast.success('Company announcement published successfully!');
      window.location.reload();
    });
  }
};
