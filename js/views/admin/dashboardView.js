// Dayflow Enterprise HRMS - HR / Admin Dashboard View

import { state } from '../../state.js';
import { chartHelper } from '../../components/charts.js';
import { toast } from '../../components/toast.js';
import { modal } from '../../components/modal.js';

export const adminDashboardView = {
  render() {
    const employees = state.getEmployees();
    const leaves = state.getLeaveRequests();
    const pendingLeaves = leaves.filter(l => l.status === 'Pending');
    const totalEmployees = employees.length;
    const presentTodayCount = employees.filter(e => e.checkInStatus?.isCheckedIn).length;
    const presentRate = Math.round((presentTodayCount / totalEmployees) * 100);

    const totalMonthlyPayroll = employees.reduce((acc, curr) => acc + (curr.salary?.monthlyGross || 12000), 0);

    return `
      <div class="space-y-6 animate-fade-in">
        
        <!-- Admin Welcome Banner -->
        <div class="relative overflow-hidden rounded-2xl bg-gradient-to-r from-navy-950 via-slate-900 to-purple-950 p-6 text-white border border-slate-800 shadow-card">
          <div class="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div class="flex items-center gap-2">
                <h2 class="text-2xl font-heading font-bold">People Operations Dashboard 📊</h2>
                <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  Sarah Jenkins • Admin
                </span>
              </div>
              <p class="text-slate-300 text-sm mt-1">Company-wide workforce analytics, attendance overview, and pending approval queues.</p>
            </div>

            <div class="flex items-center gap-3">
              <a href="#/admin/employees" class="px-4 py-2 text-xs font-semibold bg-white/10 hover:bg-white/20 text-white rounded-xl backdrop-blur-sm border border-white/20 transition-all flex items-center gap-2">
                <i data-lucide="user-plus" class="w-4 h-4 text-purple-300"></i>
                <span>Add Employee</span>
              </a>
              <a href="#/admin/payroll" class="px-4 py-2 text-xs font-semibold bg-purple-600 hover:bg-purple-500 text-white rounded-xl shadow-lg shadow-purple-600/30 transition-all flex items-center gap-2">
                <i data-lucide="credit-card" class="w-4 h-4"></i>
                <span>Process Payroll</span>
              </a>
            </div>
          </div>
        </div>

        <!-- 4 Organization KPI Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <!-- KPI 1: Total Employees -->
          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all">
            <div class="flex items-center justify-between">
              <span class="text-xs font-medium text-slate-500">Total Workforce</span>
              <div class="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                <i data-lucide="users" class="w-4 h-4"></i>
              </div>
            </div>
            <div class="mt-2 flex items-baseline gap-2">
              <span class="text-2xl font-heading font-bold text-slate-900">${totalEmployees}</span>
              <span class="text-xs font-medium text-emerald-600 flex items-center">
                <i data-lucide="trending-up" class="w-3 h-3 mr-0.5"></i> +2 this month
              </span>
            </div>
            <div class="mt-3 flex items-center gap-2 text-[11px] text-slate-400">
              <span>6 Active Departments</span>
              <span>•</span>
              <a href="#/admin/employees" class="text-purple-600 font-medium hover:underline">Directory →</a>
            </div>
          </div>

          <!-- KPI 2: Today's Attendance Rate -->
          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all">
            <div class="flex items-center justify-between">
              <span class="text-xs font-medium text-slate-500">Today's Present Rate</span>
              <div class="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <i data-lucide="check-circle-2" class="w-4 h-4"></i>
              </div>
            </div>
            <div class="mt-2 flex items-baseline gap-2">
              <span class="text-2xl font-heading font-bold text-slate-900">${presentRate}%</span>
              <span class="text-xs font-medium text-slate-500">(${presentTodayCount}/${totalEmployees} online)</span>
            </div>
            <div class="mt-3 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div class="bg-emerald-500 h-full rounded-full" style="width: ${presentRate}%"></div>
            </div>
            <div class="mt-2 text-[11px] text-slate-400">1 on approved vacation</div>
          </div>

          <!-- KPI 3: Pending Approvals -->
          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all">
            <div class="flex items-center justify-between">
              <span class="text-xs font-medium text-slate-500">Pending Leave Queue</span>
              <div class="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                <i data-lucide="clock" class="w-4 h-4"></i>
              </div>
            </div>
            <div class="mt-2 flex items-baseline gap-2">
              <span class="text-2xl font-heading font-bold text-amber-600">${pendingLeaves.length}</span>
              <span class="text-xs font-medium text-slate-400">Awaiting Decision</span>
            </div>
            <div class="mt-3 flex items-center justify-between text-[11px]">
              <span class="text-slate-500">Avg. turnaround:</span>
              <span class="font-bold text-slate-800">&lt; 4 hours</span>
            </div>
            <div class="mt-2 text-[11px] text-brand-600 font-medium">
              <a href="#/admin/leave" class="hover:underline">Review approval queue →</a>
            </div>
          </div>

          <!-- KPI 4: Monthly Payroll Total -->
          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card hover:shadow-card-hover transition-all">
            <div class="flex items-center justify-between">
              <span class="text-xs font-medium text-slate-500">August Payroll Run</span>
              <div class="w-8 h-8 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                <i data-lucide="dollar-sign" class="w-4 h-4"></i>
              </div>
            </div>
            <div class="mt-2 flex items-baseline gap-2">
              <span class="text-2xl font-heading font-bold text-slate-900">$${(totalMonthlyPayroll).toLocaleString()}</span>
              <span class="text-xs font-medium text-slate-400">Gross</span>
            </div>
            <div class="mt-3 flex items-center justify-between text-[11px]">
              <span class="text-slate-500">Status:</span>
              <span class="font-bold text-amber-600 px-2 py-0.5 rounded-full bg-amber-50">Pending Run (Aug 28)</span>
            </div>
            <div class="mt-2 text-[11px] text-slate-400">ACH Auto-Transfer configured</div>
          </div>

        </div>

        <!-- 2 Visual Charts: Attendance Trend + Department Distribution -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <!-- Chart 1: Attendance Trend Line Chart -->
          <div class="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-card flex flex-col justify-between">
            <div class="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 class="font-heading font-bold text-slate-900 text-base">30-Day Attendance Trend</h3>
                <p class="text-xs text-slate-500">Daily organization-wide presence percentage</p>
              </div>
              <span class="px-2.5 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-700">
                Avg. 95.2%
              </span>
            </div>

            <div class="h-64 mt-4 relative">
              <canvas id="admin-attendance-trend-chart"></canvas>
            </div>

            <div class="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>Benchmark Target: 90.0% Minimum</span>
              <a href="#/admin/attendance" class="font-semibold text-brand-600 hover:underline">View team attendance log →</a>
            </div>
          </div>

          <!-- Chart 2: Department Doughnut Distribution -->
          <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-card flex flex-col justify-between">
            <div class="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 class="font-heading font-bold text-slate-900 text-base">Department Mix</h3>
                <p class="text-xs text-slate-500">Headcount distribution</p>
              </div>
              <span class="text-xs font-mono font-bold text-slate-700">${totalEmployees} Staff</span>
            </div>

            <div class="h-64 mt-2 relative">
              <canvas id="admin-dept-doughnut-chart"></canvas>
            </div>

            <div class="pt-2 text-center text-xs">
              <a href="#/admin/employees" class="font-semibold text-brand-600 hover:underline">Manage departments & hiring →</a>
            </div>
          </div>

        </div>

        <!-- Pending Leave Approvals Action Queue -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div class="flex items-center gap-2">
              <div class="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                <i data-lucide="inbox" class="w-4 h-4"></i>
              </div>
              <div>
                <h3 class="font-heading font-bold text-slate-900 text-base">Pending Leave Requests</h3>
                <p class="text-xs text-slate-500">Review time-off applications requiring immediate action</p>
              </div>
            </div>
            <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
              ${pendingLeaves.length} Pending
            </span>
          </div>

          ${pendingLeaves.length > 0 ? `
            <div class="divide-y divide-slate-100">
              ${pendingLeaves.map(l => `
                <div class="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors">
                  <div class="flex items-center gap-3.5">
                    <img src="${l.avatar}" alt="${l.employeeName}" class="w-10 h-10 rounded-xl object-cover ring-1 ring-slate-200">
                    <div>
                      <div class="flex items-center gap-2">
                        <h4 class="font-semibold text-sm text-slate-900">${l.employeeName}</h4>
                        <span class="text-[11px] font-mono text-slate-400">(${l.employeeId})</span>
                        <span class="px-2 py-0.5 rounded text-[10px] font-semibold bg-brand-50 text-brand-700">${l.department}</span>
                      </div>
                      <p class="text-xs text-slate-600 mt-0.5">
                        <strong>${l.leaveType}</strong> • <span class="font-mono text-slate-700">${l.startDate} ${l.startDate !== l.endDate ? `to ${l.endDate}` : ''}</span> (${l.daysCount} days)
                      </p>
                      <p class="text-xs text-slate-500 mt-0.5 italic">"${l.reason}"</p>
                    </div>
                  </div>

                  <div class="flex items-center gap-2 sm:self-center self-end">
                    <button class="px-3 py-1.5 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl transition-colors" onclick="window.dayflowRejectLeavePrompt('${l.id}')">
                      Reject
                    </button>
                    <button class="px-4 py-1.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-sm transition-all" onclick="window.dayflowApproveLeaveDirect('${l.id}')">
                      Approve
                    </button>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `
            <div class="py-12 text-center text-slate-400">
              <i data-lucide="check-circle" class="w-10 h-10 mx-auto text-emerald-400 mb-2"></i>
              <p class="text-sm font-medium text-slate-600">All caught up!</p>
              <p class="text-xs text-slate-400 mt-1">No pending leave requests requiring admin approval.</p>
            </div>
          `}
        </div>

      </div>
    `;
  },

  mount() {
    if (window.lucide) window.lucide.createIcons();

    // Render Charts
    setTimeout(() => {
      chartHelper.renderAttendanceTrend('admin-attendance-trend-chart');
      chartHelper.renderDepartmentDistribution('admin-dept-doughnut-chart', state.getEmployees());
    }, 50);

    // Global Leave Handlers
    window.dayflowApproveLeaveDirect = (leaveId) => {
      state.updateLeaveStatus(leaveId, 'Approved', 'Approved by Sarah Jenkins (People Operations)');
      toast.success(`Leave request ${leaveId} approved!`);
      if (window.confetti) window.confetti({ particleCount: 50, spread: 60 });
      window.location.reload();
    };

    window.dayflowRejectLeavePrompt = (leaveId) => {
      const reason = prompt('Please provide remarks for rejecting this request:', 'Business requirement / conflict with release schedule');
      if (reason !== null) {
        state.updateLeaveStatus(leaveId, 'Rejected', reason);
        toast.info(`Leave request ${leaveId} rejected.`);
        window.location.reload();
      }
    };
  }
};
