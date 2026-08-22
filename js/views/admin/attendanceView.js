// Dayflow Enterprise HRMS - HR / Admin Team Attendance View

import { state } from '../../state.js';
import { modal } from '../../components/modal.js';
import { toast } from '../../components/toast.js';
import { departmentsList } from '../../data/employees.js';

export const adminAttendanceView = {
  activeDept: 'All Departments',
  selectedDate: '2026-08-22',

  render() {
    let attendance = state.getAttendanceRecords().filter(a => a.date === this.selectedDate);
    if (this.activeDept !== 'All Departments') {
      attendance = attendance.filter(a => a.department === this.activeDept);
    }

    const totalRecords = attendance.length;
    const presentCount = attendance.filter(a => a.status === 'Present').length;
    const lateCount = attendance.filter(a => a.status === 'Late').length;
    const onLeaveCount = attendance.filter(a => a.status === 'On Leave').length;

    return `
      <div class="space-y-6 animate-fade-in">
        
        <!-- Header Ribbon -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card">
          <div>
            <h2 class="text-xl font-heading font-bold text-slate-900">Company-wide Attendance</h2>
            <p class="text-xs text-slate-500">Real-time presence, punch-in timestamps, and regularization overrides</p>
          </div>

          <div class="flex items-center gap-3">
            <input
              type="date"
              id="admin-att-date-picker"
              value="${this.selectedDate}"
              class="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button id="admin-override-punch-btn" class="px-4 py-2 text-xs font-semibold bg-purple-600 hover:bg-purple-700 text-white rounded-xl shadow-sm transition-all flex items-center gap-2">
              <i data-lucide="edit" class="w-4 h-4"></i>
              <span>Manual Override</span>
            </button>
          </div>
        </div>

        <!-- 4 Team Attendance Metrics -->
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-card">
            <span class="text-xs font-medium text-slate-500">Present (On-Time)</span>
            <div class="mt-2 text-2xl font-heading font-bold text-emerald-600">${presentCount} Staff</div>
            <div class="text-[11px] text-emerald-700 font-medium mt-1">91.6% Compliance</div>
          </div>
          <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-card">
            <span class="text-xs font-medium text-slate-500">Late Arrivals</span>
            <div class="mt-2 text-2xl font-heading font-bold text-amber-600">${lateCount} Staff</div>
            <div class="text-[11px] text-amber-700 font-medium mt-1">Logged after 09:30 AM</div>
          </div>
          <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-card">
            <span class="text-xs font-medium text-slate-500">On Approved Leave</span>
            <div class="mt-2 text-2xl font-heading font-bold text-sky-600">${onLeaveCount} Staff</div>
            <div class="text-[11px] text-sky-700 font-medium mt-1">Rachel Adams (Sales)</div>
          </div>
          <div class="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-card">
            <span class="text-xs font-medium text-slate-500">Unaccounted / Absent</span>
            <div class="mt-2 text-2xl font-heading font-bold text-slate-400">0 Staff</div>
            <div class="text-[11px] text-slate-500 font-medium mt-1">100% Accounted</div>
          </div>
        </div>

        <!-- Filter Bar -->
        <div class="flex items-center gap-1.5 overflow-x-auto pb-1 bg-white p-3 rounded-2xl border border-slate-200/80 shadow-card">
          <span class="text-xs font-semibold text-slate-400 uppercase tracking-wider px-2">Department:</span>
          ${departmentsList.map(dept => `
            <button class="att-dept-btn whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              this.activeDept === dept ? 'bg-purple-600 text-white shadow-xs' : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/80'
            }" data-dept="${dept}">
              ${dept}
            </button>
          `).join('')}
        </div>

        <!-- Master Attendance Log Table -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200/80">
                <tr>
                  <th class="px-6 py-3.5">EMPLOYEE</th>
                  <th class="px-6 py-3.5">DEPARTMENT</th>
                  <th class="px-6 py-3.5">CHECK-IN</th>
                  <th class="px-6 py-3.5">CHECK-OUT</th>
                  <th class="px-6 py-3.5">TOTAL HOURS</th>
                  <th class="px-6 py-3.5">LOCATION</th>
                  <th class="px-6 py-3.5">STATUS</th>
                  <th class="px-6 py-3.5 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 text-slate-700">
                ${attendance.map(att => `
                  <tr class="hover:bg-slate-50/80 transition-colors">
                    <td class="px-6 py-3.5">
                      <div class="font-heading font-semibold text-slate-900 text-sm">${att.employeeName}</div>
                      <div class="font-mono text-[10px] text-slate-400">${att.employeeId}</div>
                    </td>
                    <td class="px-6 py-3.5">
                      <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">${att.department}</span>
                    </td>
                    <td class="px-6 py-3.5 font-mono">${att.checkIn}</td>
                    <td class="px-6 py-3.5 font-mono">${att.checkOut}</td>
                    <td class="px-6 py-3.5 font-semibold text-slate-800">${att.hours}</td>
                    <td class="px-6 py-3.5">
                      <span class="inline-flex items-center gap-1 text-[11px] text-slate-600">
                        <i data-lucide="${att.location.includes('Remote') ? 'home' : 'building'}" class="w-3.5 h-3.5 text-slate-400"></i>
                        ${att.location}
                      </span>
                    </td>
                    <td class="px-6 py-3.5">
                      <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        att.status === 'Present' ? 'badge-present' :
                        att.status === 'Late' ? 'badge-late' :
                        att.status === 'On Leave' ? 'badge-wfh' : 'badge-absent'
                      }">
                        ${att.status}
                      </span>
                    </td>
                    <td class="px-6 py-3.5 text-right">
                      <button class="text-purple-600 hover:text-purple-700 font-semibold hover:underline text-[11px]" onclick="alert('Editing attendance record for ${att.employeeName}')">
                        Edit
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

    // Date picker
    document.getElementById('admin-att-date-picker')?.addEventListener('change', (e) => {
      this.selectedDate = e.target.value;
      window.location.reload();
    });

    // Dept buttons
    document.querySelectorAll('.att-dept-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.activeDept = e.currentTarget.dataset.dept;
        window.location.reload();
      });
    });

    // Manual Override Modal
    document.getElementById('admin-override-punch-btn')?.addEventListener('click', () => {
      this.openOverrideModal();
    });
  },

  openOverrideModal() {
    const employees = state.getEmployees();

    const contentHtml = `
      <form id="override-att-form" class="space-y-3 text-xs">
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Select Employee</label>
          <select id="ov-emp-id" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none">
            ${employees.map(e => `<option value="${e.id}">${e.name} (${e.id} • ${e.department})</option>`).join('')}
          </select>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Date</label>
            <input type="date" id="ov-date" value="2026-08-22" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none" required>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Status</label>
            <select id="ov-status" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none">
              <option value="Present">Present (Office)</option>
              <option value="Present">Present (Remote / WFH)</option>
              <option value="Late">Late Mark</option>
              <option value="On Leave">On Leave</option>
            </select>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Punch In Time</label>
            <input type="time" id="ov-in" value="09:00" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none" required>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Punch Out Time</label>
            <input type="time" id="ov-out" value="18:00" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none" required>
          </div>
        </div>

        <div>
          <label class="block font-semibold text-slate-700 mb-1">Admin Audit Reason</label>
          <input type="text" id="ov-reason" placeholder="e.g. Approved biometric regularization by Sarah Jenkins" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none" required>
        </div>
      </form>
    `;

    const footerHtml = `
      <button id="cancel-ov-btn" class="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50">Cancel</button>
      <button id="submit-ov-btn" class="px-4 py-2 text-xs font-semibold text-white bg-purple-600 hover:bg-purple-700 rounded-xl shadow-sm">Save Override</button>
    `;

    modal.open({
      title: 'Manual Attendance Override & Log',
      contentHtml,
      footerHtml
    });

    document.getElementById('cancel-ov-btn')?.addEventListener('click', () => modal.close());
    document.getElementById('submit-ov-btn')?.addEventListener('click', () => {
      modal.close();
      toast.success('Attendance record updated and logged to audit trail.');
      window.location.reload();
    });
  }
};
