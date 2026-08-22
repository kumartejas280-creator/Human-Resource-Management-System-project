// Dayflow Enterprise HRMS - Employee Dashboard View

import { state } from '../../state.js';
import { chartHelper } from '../../components/charts.js';
import { toast } from '../../components/toast.js';
import { modal } from '../../components/modal.js';

export const employeeDashboardView = {
  render() {
    const user = state.getCurrentUser();
    const isCheckedIn = user.checkInStatus?.isCheckedIn;
    const checkInTime = user.checkInStatus?.checkInTime || '--:--';
    const totalRemainingLeaves = Object.values(user.leaveBalances || {}).reduce((acc, curr) => acc + (curr.remaining || 0), 0);
    const announcements = state.getAnnouncements().slice(0, 3);
    const holidays = state.getHolidays().slice(0, 4);

    return `
      <div class="space-y-6 animate-fade-in">
        
        <!-- Welcome Banner -->
        <div class="relative overflow-hidden rounded-2xl bg-gradient-to-r from-navy-900 via-navy-850 to-indigo-950 p-6 text-white border border-slate-800 shadow-card">
          <div class="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div class="flex items-center gap-2">
                <h2 class="text-2xl font-heading font-bold">Good day, ${user.name.split(' ')[0]}! 👋</h2>
                <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-500/20 text-brand-300 border border-brand-500/30">
                  ${user.designation}
                </span>
              </div>
              <p class="text-slate-300 text-sm mt-1">Here is your daily attendance, leave balances, and company updates for today.</p>
            </div>

            <div class="flex items-center gap-3">
              <a href="#/employee/leave" class="px-4 py-2 text-xs font-semibold bg-white/10 hover:bg-white/20 text-white rounded-xl backdrop-blur-sm border border-white/20 transition-all flex items-center gap-2">
                <i data-lucide="plus-circle" class="w-4 h-4 text-brand-300"></i>
                <span>Apply for Leave</span>
              </a>
              <a href="#/employee/payroll" class="px-4 py-2 text-xs font-semibold bg-brand-600 hover:bg-brand-500 text-white rounded-xl shadow-lg shadow-brand-600/30 transition-all flex items-center gap-2">
                <i data-lucide="receipt" class="w-4 h-4"></i>
                <span>View Payslip</span>
              </a>
            </div>
          </div>
        </div>

        <!-- 4 Key Metrics Overview -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <!-- Metric 1: Monthly Attendance -->
          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all">
            <div class="flex items-center justify-between">
              <span class="text-xs font-medium text-slate-500">Monthly Attendance</span>
              <div class="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <i data-lucide="check-circle-2" class="w-4 h-4"></i>
              </div>
            </div>
            <div class="mt-2 flex items-baseline gap-2">
              <span class="text-2xl font-heading font-bold text-slate-900">96.4%</span>
              <span class="text-xs font-medium text-emerald-600 flex items-center">
                <i data-lucide="trending-up" class="w-3 h-3 mr-0.5"></i> +2.1%
              </span>
            </div>
            <div class="mt-3 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div class="bg-emerald-500 h-full rounded-full" style="width: 96.4%"></div>
            </div>
            <div class="mt-2 text-[11px] text-slate-400">22 of 23 working days present</div>
          </div>

          <!-- Metric 2: Leave Balance -->
          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all">
            <div class="flex items-center justify-between">
              <span class="text-xs font-medium text-slate-500">Total Leave Balance</span>
              <div class="w-8 h-8 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <i data-lucide="calendar" class="w-4 h-4"></i>
              </div>
            </div>
            <div class="mt-2 flex items-baseline gap-2">
              <span class="text-2xl font-heading font-bold text-slate-900">${totalRemainingLeaves}</span>
              <span class="text-xs font-medium text-slate-500">Days Available</span>
            </div>
            <div class="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
              <span class="px-1.5 py-0.5 rounded bg-slate-100 font-mono text-slate-700">PL: ${user.leaveBalances?.pl?.remaining || 0}</span>
              <span class="px-1.5 py-0.5 rounded bg-slate-100 font-mono text-slate-700">CL: ${user.leaveBalances?.cl?.remaining || 0}</span>
              <span class="px-1.5 py-0.5 rounded bg-slate-100 font-mono text-slate-700">SL: ${user.leaveBalances?.sl?.remaining || 0}</span>
            </div>
            <div class="mt-2 text-[11px] text-brand-600 font-medium">
              <a href="#/employee/leave" class="hover:underline">Apply or check breakdown →</a>
            </div>
          </div>

          <!-- Metric 3: Next Payslip -->
          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all">
            <div class="flex items-center justify-between">
              <span class="text-xs font-medium text-slate-500">Next Estimated Pay</span>
              <div class="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                <i data-lucide="dollar-sign" class="w-4 h-4"></i>
              </div>
            </div>
            <div class="mt-2 flex items-baseline gap-2">
              <span class="text-2xl font-heading font-bold text-slate-900">$${(user.salary?.netPay || 10325).toLocaleString()}</span>
              <span class="text-xs font-medium text-slate-400">Net Pay</span>
            </div>
            <div class="mt-3 flex items-center justify-between text-[11px]">
              <span class="text-slate-500">Disbursement in:</span>
              <span class="font-bold text-brand-600 px-2 py-0.5 rounded-full bg-brand-50">9 Days (Aug 31)</span>
            </div>
            <div class="mt-2 text-[11px] text-slate-400">Direct Deposit • ACH Active</div>
          </div>

          <!-- Metric 4: Next Public Holiday -->
          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all">
            <div class="flex items-center justify-between">
              <span class="text-xs font-medium text-slate-500">Upcoming Holiday</span>
              <div class="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <i data-lucide="sparkles" class="w-4 h-4"></i>
              </div>
            </div>
            <div class="mt-2">
              <h4 class="text-base font-heading font-bold text-slate-900 truncate">Labor Day</h4>
              <p class="text-xs text-amber-700 font-semibold mt-0.5">Mon, Sep 07, 2026</p>
            </div>
            <div class="mt-3 text-[11px] text-slate-500 flex items-center justify-between">
              <span>Status: Mandatory Off</span>
              <span class="text-slate-400">16 days away</span>
            </div>
            <div class="mt-2 text-[11px] text-slate-400">Offices closed globally</div>
          </div>

        </div>

        <!-- Middle Section: Punch Card + Weekly Attendance Chart -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <!-- Live Punch / Session Card -->
          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-card flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between pb-4 border-b border-slate-100">
                <div>
                  <h3 class="font-heading font-bold text-slate-900 text-base">Today's Attendance</h3>
                  <p class="text-xs text-slate-500">Real-time attendance punch</p>
                </div>
                <span class="px-2.5 py-1 rounded-full text-xs font-semibold ${
                  isCheckedIn ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-600'
                }">
                  ${isCheckedIn ? '● In Office' : '○ Not Checked In'}
                </span>
              </div>

              <div class="py-6 text-center">
                <div class="inline-flex items-center justify-center w-24 h-24 rounded-full ${
                  isCheckedIn ? 'bg-emerald-50 ring-8 ring-emerald-50/50' : 'bg-slate-100 ring-8 ring-slate-50'
                } mb-4">
                  <i data-lucide="${isCheckedIn ? 'user-check' : 'clock'}" class="w-10 h-10 ${
                    isCheckedIn ? 'text-emerald-600' : 'text-slate-400'
                  }"></i>
                </div>

                <div class="text-xs text-slate-500 uppercase tracking-wider font-semibold">Active Session</div>
                <div id="dash-punch-timer" class="text-3xl font-heading font-bold text-slate-900 mt-1">
                  ${isCheckedIn ? '05:42:19' : '00:00:00'}
                </div>
                <p class="text-xs text-slate-400 mt-1">
                  ${isCheckedIn ? `Checked in at <span class="font-semibold text-slate-700">${checkInTime}</span>` : 'Click below to record your check-in'}
                </p>
              </div>

              <div class="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200/60 mb-4">
                <div>
                  <span class="text-slate-400">Punch In:</span>
                  <p class="font-semibold text-slate-800">${checkInTime}</p>
                </div>
                <div>
                  <span class="text-slate-400">Punch Out:</span>
                  <p class="font-semibold text-slate-800">${user.checkInStatus?.checkOutTime || '--:--'}</p>
                </div>
              </div>
            </div>

            <button id="dash-toggle-punch-btn" class="w-full py-3 rounded-xl text-sm font-semibold transition-all shadow-md flex items-center justify-center gap-2 ${
              isCheckedIn 
                ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-rose-600/20' 
                : 'bg-brand-600 hover:bg-brand-700 text-white shadow-brand-600/20'
            }">
              <i data-lucide="${isCheckedIn ? 'log-out' : 'log-in'}" class="w-4 h-4"></i>
              <span>${isCheckedIn ? 'Clock Out for the Day' : 'Clock In Now'}</span>
            </button>
          </div>

          <!-- Weekly Attendance Chart -->
          <div class="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-card flex flex-col justify-between">
            <div class="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 class="font-heading font-bold text-slate-900 text-base">Weekly Working Hours</h3>
                <p class="text-xs text-slate-500">Log of daily logged hours vs standard 8h target</p>
              </div>
              <div class="flex items-center gap-3 text-xs">
                <span class="flex items-center gap-1 text-slate-500">
                  <span class="w-2.5 h-2.5 rounded-full bg-brand-500"></span> Standard (>=8h)
                </span>
                <span class="flex items-center gap-1 text-slate-500">
                  <span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Incomplete
                </span>
              </div>
            </div>

            <div class="h-64 mt-4 relative">
              <canvas id="weekly-attendance-chart"></canvas>
            </div>

            <div class="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Weekly Total: <strong class="text-slate-800">41.3 hours</strong></span>
              <a href="#/employee/attendance" class="font-semibold text-brand-600 hover:underline">View full attendance log →</a>
            </div>
          </div>

        </div>

        <!-- Bottom Grid: Announcements & Upcoming Holidays -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          <!-- Company Announcements -->
          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-card">
            <div class="flex items-center justify-between pb-4 border-b border-slate-100">
              <div class="flex items-center gap-2">
                <div class="w-8 h-8 rounded-lg bg-brand-50 text-brand-600 flex items-center justify-center">
                  <i data-lucide="megaphone" class="w-4 h-4"></i>
                </div>
                <div>
                  <h3 class="font-heading font-bold text-slate-900 text-base">Company Announcements</h3>
                  <p class="text-xs text-slate-500">Latest updates from People Ops</p>
                </div>
              </div>
              <span class="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">${announcements.length} updates</span>
            </div>

            <div class="divide-y divide-slate-100 mt-2">
              ${announcements.map(ann => `
                <div class="py-3.5 space-y-1">
                  <div class="flex items-center justify-between">
                    <span class="px-2 py-0.5 rounded text-[10px] font-bold ${
                      ann.badge === 'Event' ? 'bg-purple-100 text-purple-700' :
                      ann.badge === 'Benefit' ? 'bg-emerald-100 text-emerald-700' : 'bg-brand-100 text-brand-700'
                    }">${ann.badge}</span>
                    <span class="text-[11px] text-slate-400">${ann.date}</span>
                  </div>
                  <h4 class="text-sm font-semibold text-slate-900">${ann.title}</h4>
                  <p class="text-xs text-slate-600 leading-relaxed">${ann.content}</p>
                  <p class="text-[10px] text-slate-400 pt-0.5">— Posted by ${ann.author}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Upcoming Holidays Calendar -->
          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-card">
            <div class="flex items-center justify-between pb-4 border-b border-slate-100">
              <div class="flex items-center gap-2">
                <div class="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                  <i data-lucide="calendar" class="w-4 h-4"></i>
                </div>
                <div>
                  <h3 class="font-heading font-bold text-slate-900 text-base">Upcoming 2026 Holidays</h3>
                  <p class="text-xs text-slate-500">Official company recognized days off</p>
                </div>
              </div>
              <span class="text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">2026 Calendar</span>
            </div>

            <div class="divide-y divide-slate-100 mt-2">
              ${holidays.map(hol => `
                <div class="py-3 flex items-center justify-between">
                  <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex flex-col items-center justify-center text-slate-800">
                      <span class="text-[9px] uppercase font-bold text-slate-400">${hol.date.split('-')[1] === '01' ? 'JAN' : hol.date.split('-')[1] === '02' ? 'FEB' : hol.date.split('-')[1] === '05' ? 'MAY' : 'JUN'}</span>
                      <span class="text-sm font-heading font-bold leading-none">${hol.date.split('-')[2]}</span>
                    </div>
                    <div>
                      <h4 class="text-xs font-semibold text-slate-900">${hol.name}</h4>
                      <p class="text-[11px] text-slate-500">${hol.day} • ${hol.date}</p>
                    </div>
                  </div>
                  <span class="px-2 py-1 rounded-md text-[10px] font-semibold ${
                    hol.type === 'Mandatory' ? 'bg-slate-100 text-slate-700 border border-slate-200' : 'bg-sky-50 text-sky-700 border border-sky-200'
                  }">
                    ${hol.type}
                  </span>
                </div>
              `).join('')}
            </div>

            <div class="pt-3 border-t border-slate-100 text-center">
              <a href="#/employee/leave" class="text-xs font-semibold text-brand-600 hover:underline">View leave guidelines & balance →</a>
            </div>
          </div>

        </div>

      </div>
    `;
  },

  mount() {
    if (window.lucide) window.lucide.createIcons();

    // Render Weekly Attendance Bar Chart
    setTimeout(() => {
      chartHelper.renderWeeklyAttendance('weekly-attendance-chart');
    }, 50);

    // Punch Toggle Button
    const punchBtn = document.getElementById('dash-toggle-punch-btn');
    punchBtn?.addEventListener('click', async () => {
      punchBtn.disabled = true;
      punchBtn.classList.add('opacity-75', 'cursor-wait');
      try {
        const user = state.getCurrentUser();
        const result = await state.togglePunchSupabase(user.id);
        if (result?.success) {
          toast.success(result.action === 'punch_in' ? 'Checked in successfully! Recorded in Supabase.' : 'Checked out successfully! Recorded in Supabase.');
        }
        window.location.reload();
      } catch (err) {
        console.error('Punch action failed on dashboard:', err);
        toast.error(`Punch error: ${err.message || err}`);
        punchBtn.disabled = false;
        punchBtn.classList.remove('opacity-75', 'cursor-wait');
      }
    });
  }
};
