// Dayflow Enterprise HRMS - HR / Admin Leave Requests Approval Queue View

import { state } from '../../state.js';
import { modal } from '../../components/modal.js';
import { toast } from '../../components/toast.js';

export const adminLeaveView = {
  activeTab: 'Pending',

  render() {
    const allLeaves = state.getLeaveRequests();
    const pendingCount = allLeaves.filter(l => l.status === 'Pending').length;
    const approvedCount = allLeaves.filter(l => l.status === 'Approved').length;
    const rejectedCount = allLeaves.filter(l => l.status === 'Rejected').length;

    const displayedLeaves = this.activeTab === 'All' 
      ? allLeaves 
      : allLeaves.filter(l => l.status === this.activeTab);

    return `
      <div class="space-y-6 animate-fade-in">
        
        <!-- Header Ribbon -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card">
          <div>
            <h2 class="text-xl font-heading font-bold text-slate-900">Leave Approval Queue</h2>
            <p class="text-xs text-slate-500">Review, approve, or reject employee time-off requests across all teams</p>
          </div>

          <div class="flex items-center gap-2">
            <span class="text-xs text-slate-400 font-medium">Pending Decisions:</span>
            <span class="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
              ${pendingCount} Applications
            </span>
          </div>
        </div>

        <!-- Filter Status Tabs -->
        <div class="flex items-center gap-2 overflow-x-auto pb-1">
          <button class="leave-admin-tab px-4 py-2 rounded-xl text-xs font-semibold transition-all ${this.activeTab === 'Pending' ? 'bg-purple-600 text-white shadow-xs' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'}" data-tab="Pending">
            Pending Review (${pendingCount})
          </button>
          <button class="leave-admin-tab px-4 py-2 rounded-xl text-xs font-semibold transition-all ${this.activeTab === 'Approved' ? 'bg-purple-600 text-white shadow-xs' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'}" data-tab="Approved">
            Approved (${approvedCount})
          </button>
          <button class="leave-admin-tab px-4 py-2 rounded-xl text-xs font-semibold transition-all ${this.activeTab === 'Rejected' ? 'bg-purple-600 text-white shadow-xs' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'}" data-tab="Rejected">
            Rejected (${rejectedCount})
          </button>
          <button class="leave-admin-tab px-4 py-2 rounded-xl text-xs font-semibold transition-all ${this.activeTab === 'All' ? 'bg-purple-600 text-white shadow-xs' : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'}" data-tab="All">
            All History (${allLeaves.length})
          </button>
        </div>

        <!-- Leave Requests Table / Cards -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
          ${displayedLeaves.length > 0 ? `
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs">
                <thead class="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200/80">
                  <tr>
                    <th class="px-6 py-3.5">APPLICANT</th>
                    <th class="px-6 py-3.5">LEAVE TYPE</th>
                    <th class="px-6 py-3.5">DATE RANGE</th>
                    <th class="px-6 py-3.5">DAYS</th>
                    <th class="px-6 py-3.5">REASON</th>
                    <th class="px-6 py-3.5">STATUS</th>
                    <th class="px-6 py-3.5 text-right">DECISION / ACTIONS</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100 text-slate-700">
                  ${displayedLeaves.map(l => `
                    <tr class="hover:bg-slate-50/80 transition-colors">
                      <td class="px-6 py-3.5">
                        <div class="flex items-center gap-3">
                          <img src="${l.avatar}" alt="${l.employeeName}" class="w-9 h-9 rounded-xl object-cover ring-1 ring-slate-200">
                          <div>
                            <div class="font-heading font-semibold text-slate-900 text-sm">${l.employeeName}</div>
                            <div class="text-[11px] text-slate-400 font-mono">${l.employeeId} • ${l.department}</div>
                          </div>
                        </div>
                      </td>
                      <td class="px-6 py-3.5">
                        <span class="font-medium text-slate-900">${l.leaveType}</span>
                        ${l.isHalfDay ? '<span class="block text-[10px] text-amber-600 font-medium">Half-Day</span>' : ''}
                      </td>
                      <td class="px-6 py-3.5 font-mono text-slate-600">
                        ${l.startDate} ${l.startDate !== l.endDate ? `→ ${l.endDate}` : ''}
                      </td>
                      <td class="px-6 py-3.5 font-bold text-slate-800">${l.daysCount} d</td>
                      <td class="px-6 py-3.5 max-w-xs truncate text-slate-600" title="${l.reason}">${l.reason}</td>
                      <td class="px-6 py-3.5">
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                          l.status === 'Approved' ? 'badge-approved' :
                          l.status === 'Pending' ? 'badge-pending' : 'badge-rejected'
                        }">
                          ${l.status}
                        </span>
                      </td>
                      <td class="px-6 py-3.5 text-right">
                        ${l.status === 'Pending' ? `
                          <div class="flex items-center justify-end gap-2">
                            <button class="px-2.5 py-1 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors" onclick="window.dayflowRejectLeaveModal('${l.id}', '${l.employeeName}')">
                              Reject
                            </button>
                            <button class="px-3 py-1 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm transition-all" onclick="window.dayflowApproveLeave('${l.id}')">
                              Approve
                            </button>
                          </div>
                        ` : `
                          <div class="text-[11px] text-slate-400">
                            ${l.remarks ? `<span class="italic text-slate-500" title="${l.remarks}">"${l.remarks.substring(0,25)}..."</span>` : 'Decision recorded'}
                          </div>
                        `}
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          ` : `
            <div class="py-12 text-center text-slate-400">
              <i data-lucide="check-circle-2" class="w-10 h-10 mx-auto text-emerald-400 mb-2"></i>
              <p class="text-sm font-medium text-slate-600">No ${this.activeTab.toLowerCase()} leave requests</p>
              <p class="text-xs text-slate-400 mt-1">Check other tabs to inspect historical applications.</p>
            </div>
          `}
        </div>

      </div>
    `;
  },

  mount() {
    if (window.lucide) window.lucide.createIcons();

    // Tab buttons
    document.querySelectorAll('.leave-admin-tab').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.activeTab = e.currentTarget.dataset.tab;
        window.location.reload();
      });
    });

    // Global approve handler
    window.dayflowApproveLeave = (leaveId) => {
      state.updateLeaveStatus(leaveId, 'Approved', 'Approved by Sarah Jenkins (People Ops)');
      toast.success(`Leave request ${leaveId} approved! Employee notified.`);
      if (window.confetti) window.confetti({ particleCount: 50, spread: 60 });
      window.location.reload();
    };

    // Global reject handler with modal
    window.dayflowRejectLeaveModal = (leaveId, name) => {
      const remarks = prompt(`Reason for rejecting leave request for ${name}:`, 'Team bandwidth constraints / sprint milestone');
      if (remarks !== null) {
        state.updateLeaveStatus(leaveId, 'Rejected', remarks);
        toast.info(`Leave request ${leaveId} rejected.`);
        window.location.reload();
      }
    };
  }
};
