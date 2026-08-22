// Dayflow Enterprise HRMS - Employee Attendance View

import { state } from '../../state.js';
import { modal } from '../../components/modal.js';
import { toast } from '../../components/toast.js';

export const employeeAttendanceView = {
  render() {
    const user = state.getCurrentUser();
    const attendanceList = state.getAttendanceRecords().filter(a => a.employeeId === user.id);
    const isCheckedIn = user.checkInStatus?.isCheckedIn;
    const checkInTime = user.checkInStatus?.checkInTime || '--:--';

    return `
      <div class="space-y-6 animate-fade-in">
        
        <!-- Header Ribbon with Quick Regularize Action -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card">
          <div>
            <h2 class="text-xl font-heading font-bold text-slate-900">My Attendance Log</h2>
            <p class="text-xs text-slate-500">Track check-ins, working hours, and regularization requests for August 2026</p>
          </div>

          <div class="flex items-center gap-3">
            <button id="regularize-btn" class="px-3.5 py-2 text-xs font-semibold bg-slate-100 hover:bg-slate-200/80 text-slate-800 rounded-xl transition-colors flex items-center gap-2 border border-slate-200">
              <i data-lucide="file-edit" class="w-4 h-4 text-slate-500"></i>
              <span>Request Regularization</span>
            </button>
            <button id="att-punch-btn" class="px-4 py-2 text-xs font-semibold rounded-xl text-white transition-all shadow-sm flex items-center gap-2 ${
              isCheckedIn ? 'bg-rose-600 hover:bg-rose-700' : 'bg-brand-600 hover:bg-brand-700'
            }">
              <i data-lucide="${isCheckedIn ? 'log-out' : 'log-in'}" class="w-4 h-4"></i>
              <span>${isCheckedIn ? `Punch Out (${checkInTime})` : 'Punch In Now'}</span>
            </button>
          </div>
        </div>

        <!-- 4 Attendance Metric Cards -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-card">
            <span class="text-xs font-medium text-slate-500">Total Working Days</span>
            <div class="mt-2 text-2xl font-heading font-bold text-slate-900">23 Days</div>
            <div class="text-[11px] text-slate-400 mt-1">August 2026 calendar</div>
          </div>
          <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-card">
            <span class="text-xs font-medium text-slate-500">Present Days</span>
            <div class="mt-2 text-2xl font-heading font-bold text-emerald-600">22 Days</div>
            <div class="text-[11px] text-emerald-700 font-medium mt-1">95.6% On-time compliance</div>
          </div>
          <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-card">
            <span class="text-xs font-medium text-slate-500">Late Marks</span>
            <div class="mt-2 text-2xl font-heading font-bold text-amber-600">2 Marks</div>
            <div class="text-[11px] text-amber-700 font-medium mt-1">Within permissible limit (3)</div>
          </div>
          <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-card">
            <span class="text-xs font-medium text-slate-500">Avg. Daily Hours</span>
            <div class="mt-2 text-2xl font-heading font-bold text-brand-600">8.9 hrs</div>
            <div class="text-[11px] text-brand-700 font-medium mt-1">Above target 8.0h / day</div>
          </div>
        </div>

        <!-- Monthly Attendance Log Table -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 class="font-heading font-bold text-slate-900 text-base">August 2026 Punch History</h3>
              <p class="text-xs text-slate-500">Biometric & Web Check-in Logs</p>
            </div>
            
            <div class="flex items-center gap-2">
              <span class="text-xs text-slate-400">Filter Status:</span>
              <select id="attendance-status-filter" class="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-brand-500">
                <option value="All">All Statuses</option>
                <option value="Present">Present</option>
                <option value="Late">Late</option>
                <option value="Remote">Remote / WFH</option>
              </select>
            </div>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200/80">
                <tr>
                  <th class="px-6 py-3.5">DATE</th>
                  <th class="px-6 py-3.5">CHECK-IN</th>
                  <th class="px-6 py-3.5">CHECK-OUT</th>
                  <th class="px-6 py-3.5">WORKING HOURS</th>
                  <th class="px-6 py-3.5">LOCATION</th>
                  <th class="px-6 py-3.5">STATUS</th>
                  <th class="px-6 py-3.5 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 text-slate-700" id="attendance-table-body">
                ${attendanceList.map(item => `
                  <tr class="hover:bg-slate-50/80 transition-colors">
                    <td class="px-6 py-3.5 font-medium text-slate-900 font-mono">${item.date}</td>
                    <td class="px-6 py-3.5">${item.checkIn}</td>
                    <td class="px-6 py-3.5">${item.checkOut}</td>
                    <td class="px-6 py-3.5 font-semibold text-slate-800">${item.hours}</td>
                    <td class="px-6 py-3.5">
                      <span class="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] ${
                        item.location.includes('Remote') ? 'bg-sky-50 text-sky-700 border border-sky-200' : 'bg-slate-100 text-slate-700'
                      }">
                        <i data-lucide="${item.location.includes('Remote') ? 'home' : 'building'}" class="w-3 h-3"></i>
                        ${item.location}
                      </span>
                    </td>
                    <td class="px-6 py-3.5">
                      <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        item.status === 'Present' ? 'badge-present' :
                        item.status === 'Late' ? 'badge-late' : 'badge-absent'
                      }">
                        ${item.status}
                      </span>
                    </td>
                    <td class="px-6 py-3.5 text-right">
                      <button class="text-brand-600 hover:text-brand-700 font-medium hover:underline text-[11px]" onclick="alert('Regularization requested for ${item.date}')">
                        Regularize
                      </button>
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

    const user = state.getCurrentUser();

    // Sync latest attendance from Supabase on mount
    state.syncAttendanceFromSupabase(user.id).then(() => {
      if (window.lucide) window.lucide.createIcons();
    });

    // Punch button handler with Supabase persistence
    const punchBtn = document.getElementById('att-punch-btn');
    punchBtn?.addEventListener('click', async () => {
      punchBtn.disabled = true;
      punchBtn.classList.add('opacity-75', 'cursor-wait');

      try {
        const isCheckedIn = state.getCurrentUser().checkInStatus?.isCheckedIn;
        const result = await state.togglePunchSupabase(user.id);

        if (result?.success) {
          toast.success(result.action === 'punch_in' ? 'Punched in successfully! Recorded in Supabase.' : 'Punched out successfully! Recorded in Supabase.');
        }

        // Refresh UI
        window.location.reload();
      } catch (err) {
        console.error('Punch action failed:', err);
        toast.error(`Attendance action error: ${err.message || err}`);
        punchBtn.disabled = false;
        punchBtn.classList.remove('opacity-75', 'cursor-wait');
      }
    });

    // Status filter handler
    const filterSelect = document.getElementById('attendance-status-filter');
    filterSelect?.addEventListener('change', (e) => {
      const selected = e.target.value;
      const rows = document.querySelectorAll('#attendance-table-body tr');
      rows.forEach(row => {
        if (selected === 'All') {
          row.style.display = '';
        } else if (selected === 'Remote') {
          const isRemote = row.innerText.includes('Remote');
          row.style.display = isRemote ? '' : 'none';
        } else {
          const hasStatus = row.innerText.includes(selected);
          row.style.display = hasStatus ? '' : 'none';
        }
      });
    });

    // Regularize button modal
    document.getElementById('regularize-btn')?.addEventListener('click', () => {
      this.openRegularizeModal();
    });
  },

  openRegularizeModal() {
    const contentHtml = `
      <form id="regularize-form" class="space-y-4 text-xs">
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Select Date for Regularization</label>
          <input type="date" value="2026-08-18" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none" required>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Correct Check-In</label>
            <input type="time" value="09:00" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none" required>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Correct Check-Out</label>
            <input type="time" value="18:00" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none" required>
          </div>
        </div>
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Reason for Regularization</label>
          <textarea rows="3" placeholder="e.g. Biometric scanner issue / On-site client meeting in morning..." class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none" required></textarea>
        </div>
      </form>
    `;

    const footerHtml = `
      <button id="cancel-reg-btn" class="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50">Cancel</button>
      <button id="submit-reg-btn" class="px-4 py-2 text-xs font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-xl shadow-sm">Submit to Manager</button>
    `;

    modal.open({
      title: 'Attendance Regularization Request',
      contentHtml,
      footerHtml
    });

    document.getElementById('cancel-reg-btn')?.addEventListener('click', () => modal.close());
    document.getElementById('submit-reg-btn')?.addEventListener('click', () => {
      modal.close();
      toast.success('Regularization request submitted to Marcus Vance.');
    });
  }
};
