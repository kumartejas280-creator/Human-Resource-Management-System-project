// Dayflow Enterprise HRMS - Employee Leave Requests View

import { state } from '../../state.js';
import { modal } from '../../components/modal.js';
import { toast } from '../../components/toast.js';

export const employeeLeaveView = {
  render() {
    const user = state.getCurrentUser();
    const leaves = state.getLeaveRequests().filter(l => l.employeeId === user.id);
    const balances = user.leaveBalances || {};

    return `
      <div class="space-y-6 animate-fade-in">
        
        <!-- Header & Apply Leave CTA -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card">
          <div>
            <h2 class="text-xl font-heading font-bold text-slate-900">Leave Management</h2>
            <p class="text-xs text-slate-500">View remaining leave balances, apply for time off, and track approval status</p>
          </div>

          <button id="apply-leave-btn" class="px-4 py-2.5 text-xs font-semibold bg-brand-600 hover:bg-brand-700 text-white rounded-xl shadow-md shadow-brand-600/20 transition-all flex items-center gap-2">
            <i data-lucide="plus-circle" class="w-4 h-4"></i>
            <span>Apply for Time Off</span>
          </button>
        </div>

        <!-- 4 Leave Balance Cards with Visual Meters -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <!-- Paid Leave (PL) -->
          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all">
            <div class="flex items-center justify-between">
              <span class="text-xs font-semibold text-slate-500">Paid Leave (PL)</span>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-50 text-brand-700">Annual</span>
            </div>
            <div class="mt-2 flex items-baseline gap-2">
              <span class="text-3xl font-heading font-bold text-brand-600">${balances.pl?.remaining || 0}</span>
              <span class="text-xs text-slate-400">/ ${balances.pl?.total || 18} days</span>
            </div>
            <div class="mt-3 w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div class="bg-brand-600 h-full rounded-full" style="width: ${((balances.pl?.remaining || 0) / (balances.pl?.total || 18)) * 100}%"></div>
            </div>
            <div class="mt-2 text-[11px] text-slate-400 flex justify-between">
              <span>Used: ${balances.pl?.used || 0} days</span>
              <span>Accrued monthly</span>
            </div>
          </div>

          <!-- Casual Leave (CL) -->
          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all">
            <div class="flex items-center justify-between">
              <span class="text-xs font-semibold text-slate-500">Casual Leave (CL)</span>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-50 text-sky-700">Personal</span>
            </div>
            <div class="mt-2 flex items-baseline gap-2">
              <span class="text-3xl font-heading font-bold text-sky-600">${balances.cl?.remaining || 0}</span>
              <span class="text-xs text-slate-400">/ ${balances.cl?.total || 8} days</span>
            </div>
            <div class="mt-3 w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div class="bg-sky-500 h-full rounded-full" style="width: ${((balances.cl?.remaining || 0) / (balances.cl?.total || 8)) * 100}%"></div>
            </div>
            <div class="mt-2 text-[11px] text-slate-400 flex justify-between">
              <span>Used: ${balances.cl?.used || 0} days</span>
              <span>Max 2 in a row</span>
            </div>
          </div>

          <!-- Sick Leave (SL) -->
          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all">
            <div class="flex items-center justify-between">
              <span class="text-xs font-semibold text-slate-500">Sick Leave (SL)</span>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700">Medical</span>
            </div>
            <div class="mt-2 flex items-baseline gap-2">
              <span class="text-3xl font-heading font-bold text-emerald-600">${balances.sl?.remaining || 0}</span>
              <span class="text-xs text-slate-400">/ ${balances.sl?.total || 10} days</span>
            </div>
            <div class="mt-3 w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div class="bg-emerald-500 h-full rounded-full" style="width: ${((balances.sl?.remaining || 0) / (balances.sl?.total || 10)) * 100}%"></div>
            </div>
            <div class="mt-2 text-[11px] text-slate-400 flex justify-between">
              <span>Used: ${balances.sl?.used || 0} days</span>
              <span>Doctor note > 2d</span>
            </div>
          </div>

          <!-- Compensatory Off -->
          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all">
            <div class="flex items-center justify-between">
              <span class="text-xs font-semibold text-slate-500">Compensatory Off</span>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-50 text-amber-700">Earned</span>
            </div>
            <div class="mt-2 flex items-baseline gap-2">
              <span class="text-3xl font-heading font-bold text-amber-600">${balances.compOff?.remaining || 0}</span>
              <span class="text-xs text-slate-400">/ ${balances.compOff?.total || 3} days</span>
            </div>
            <div class="mt-3 w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div class="bg-amber-500 h-full rounded-full" style="width: ${((balances.compOff?.remaining || 0) / (balances.compOff?.total || 3)) * 100}%"></div>
            </div>
            <div class="mt-2 text-[11px] text-slate-400 flex justify-between">
              <span>Used: ${balances.compOff?.used || 0} days</span>
              <span>Expires in 90 days</span>
            </div>
          </div>

        </div>

        <!-- Leave Requests History Table -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 class="font-heading font-bold text-slate-900 text-base">My Leave History</h3>
              <p class="text-xs text-slate-500">All submitted applications and review statuses</p>
            </div>
            <span class="text-xs text-slate-400 font-mono">${leaves.length} records</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200/80">
                <tr>
                  <th class="px-6 py-3.5">REQUEST ID</th>
                  <th class="px-6 py-3.5">LEAVE TYPE</th>
                  <th class="px-6 py-3.5">DURATION</th>
                  <th class="px-6 py-3.5">DAYS</th>
                  <th class="px-6 py-3.5">REASON</th>
                  <th class="px-6 py-3.5">STATUS</th>
                  <th class="px-6 py-3.5">APPROVER</th>
                  <th class="px-6 py-3.5 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 text-slate-700">
                ${leaves.map(l => `
                  <tr class="hover:bg-slate-50/80 transition-colors">
                    <td class="px-6 py-3.5 font-mono font-medium text-slate-900">${l.id}</td>
                    <td class="px-6 py-3.5">
                      <span class="font-medium text-slate-900">${l.leaveType}</span>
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
                    <td class="px-6 py-3.5 text-slate-600">${l.approver}</td>
                    <td class="px-6 py-3.5 text-right">
                      ${l.status === 'Pending' ? `
                        <button class="text-rose-600 hover:text-rose-700 font-semibold text-[11px] hover:underline" onclick="window.dayflowCancelLeave('${l.id}')">
                          Cancel
                        </button>
                      ` : `
                        <span class="text-slate-400 text-[11px]">—</span>
                      `}
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    `;
  },

  mount() {
    if (window.lucide) window.lucide.createIcons();

    // Bind cancel leave global handler
    window.dayflowCancelLeave = (leaveId) => {
      if (confirm(`Are you sure you want to cancel leave request ${leaveId}?`)) {
        state.cancelLeave(leaveId);
        toast.info('Leave request cancelled.');
        window.location.reload();
      }
    };

    document.getElementById('apply-leave-btn')?.addEventListener('click', () => {
      this.openApplyModal();
    });
  },

  openApplyModal() {
    const user = state.getCurrentUser();
    const balances = user.leaveBalances || {};

    const contentHtml = `
      <form id="apply-leave-form" class="space-y-4 text-xs">
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Select Leave Type</label>
          <select id="leave-type-select" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none" required>
            <option value="pl|Paid Leave (PL)">Paid Leave (PL) — ${balances.pl?.remaining || 0} days remaining</option>
            <option value="cl|Casual Leave (CL)">Casual Leave (CL) — ${balances.cl?.remaining || 0} days remaining</option>
            <option value="sl|Sick Leave (SL)">Sick Leave (SL) — ${balances.sl?.remaining || 0} days remaining</option>
            <option value="compOff|Compensatory Off">Compensatory Off — ${balances.compOff?.remaining || 0} days remaining</option>
          </select>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Start Date</label>
            <input type="date" id="leave-start-date" value="2026-08-28" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none" required>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">End Date</label>
            <input type="date" id="leave-end-date" value="2026-08-29" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none" required>
          </div>
        </div>

        <div class="flex items-center gap-2 pt-1">
          <input type="checkbox" id="leave-half-day" class="rounded text-brand-600 focus:ring-brand-500 border-slate-300">
          <label for="leave-half-day" class="text-xs text-slate-700 font-medium cursor-pointer">This is a Half-Day Leave (0.5 day)</label>
        </div>

        <div>
          <label class="block font-semibold text-slate-700 mb-1">Reason for Leave</label>
          <textarea id="leave-reason" rows="3" placeholder="Provide a brief explanation for your absence..." class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none" required></textarea>
        </div>

        <div class="p-3 bg-brand-50 rounded-xl border border-brand-100 flex items-center justify-between text-xs text-brand-900">
          <span>Approver: <strong>${user.manager?.name || 'Sarah Jenkins'}</strong></span>
          <span class="font-mono text-brand-700">Auto-routed</span>
        </div>
      </form>
    `;

    const footerHtml = `
      <button id="cancel-leave-modal-btn" class="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50">Cancel</button>
      <button id="submit-leave-modal-btn" class="px-4 py-2 text-xs font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-xl shadow-sm">Submit Application</button>
    `;

    modal.open({
      title: 'Apply for Leave / Time Off',
      contentHtml,
      footerHtml
    });

    document.getElementById('cancel-leave-modal-btn')?.addEventListener('click', () => modal.close());
    document.getElementById('submit-leave-modal-btn')?.addEventListener('click', () => {
      const typeVal = document.getElementById('leave-type-select')?.value || 'pl|Paid Leave (PL)';
      const [typeKey, leaveType] = typeVal.split('|');
      const startDate = document.getElementById('leave-start-date')?.value;
      const endDate = document.getElementById('leave-end-date')?.value;
      const isHalfDay = document.getElementById('leave-half-day')?.checked;
      const reason = document.getElementById('leave-reason')?.value;

      if (!reason) {
        toast.warning('Please enter a reason for your leave.');
        return;
      }

      // Calculate days count
      let daysCount = 1;
      if (isHalfDay) {
        daysCount = 0.5;
      } else if (startDate && endDate) {
        const d1 = new Date(startDate);
        const d2 = new Date(endDate);
        const diffTime = Math.abs(d2 - d1);
        daysCount = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      }

      state.applyLeave({
        leaveType,
        typeKey,
        startDate,
        endDate,
        daysCount,
        isHalfDay,
        reason
      });

      modal.close();
      toast.success('Leave application submitted for approval!');
      window.location.reload();
    });
  }
};
