// Dayflow Enterprise HRMS - HR / Admin Payroll Processing & Management View

import { state } from '../../state.js';
import { modal } from '../../components/modal.js';
import { toast } from '../../components/toast.js';
import { payslipModal } from '../../components/payslipModal.js';

export const adminPayrollView = {
  render() {
    const employees = state.getEmployees();
    const payrollRuns = state.getPayrollRuns();

    let totalGross = 0;
    let totalDeductions = 0;
    let totalNet = 0;

    employees.forEach(emp => {
      const gross = emp.salary?.monthlyGross || 10000;
      const net = emp.salary?.netPay || 7500;
      const deductions = gross - net;
      totalGross += gross;
      totalDeductions += deductions;
      totalNet += net;
    });

    return `
      <div class="space-y-6 animate-fade-in">
        
        <!-- Header Ribbon with Process Payroll CTA -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card">
          <div>
            <h2 class="text-xl font-heading font-bold text-slate-900">Payroll Operations & Processing</h2>
            <p class="text-xs text-slate-500">Manage salary schedules, execute monthly disbursement runs, and generate payslips</p>
          </div>

          <div class="flex items-center gap-3">
            <button id="admin-process-payroll-btn" class="px-4 py-2.5 text-xs font-semibold bg-purple-600 hover:bg-purple-700 text-white rounded-xl shadow-md shadow-purple-600/20 transition-all flex items-center gap-2">
              <i data-lucide="play-circle" class="w-4 h-4"></i>
              <span>Process August 2026 Payroll</span>
            </button>
          </div>
        </div>

        <!-- 4 Payroll Metric Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card">
            <span class="text-xs font-medium text-slate-500">Estimated Gross Payroll</span>
            <div class="mt-2 text-2xl font-heading font-bold text-slate-900">$${totalGross.toLocaleString()}</div>
            <div class="text-[11px] text-slate-400 mt-1">Across ${employees.length} active employees</div>
          </div>
          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card">
            <span class="text-xs font-medium text-slate-500">Total Statutory Deductions</span>
            <div class="mt-2 text-2xl font-heading font-bold text-rose-600">-$${totalDeductions.toLocaleString()}</div>
            <div class="text-[11px] text-slate-400 mt-1">PF, Taxes, Healthcare</div>
          </div>
          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card">
            <span class="text-xs font-medium text-slate-500">Net Disbursable Amount</span>
            <div class="mt-2 text-2xl font-heading font-bold text-emerald-600">$${totalNet.toLocaleString()}</div>
            <div class="text-[11px] text-emerald-700 font-medium mt-1">ACH Batch Ready</div>
          </div>
          <div class="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card">
            <span class="text-xs font-medium text-slate-500">Scheduled Pay Day</span>
            <div class="mt-2 text-2xl font-heading font-bold text-purple-600">Aug 31, 2026</div>
            <div class="text-[11px] text-purple-700 font-medium mt-1">Cut-off: Aug 25, 2026</div>
          </div>
        </div>

        <!-- Master Employee Payroll Breakdown Table -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 class="font-heading font-bold text-slate-900 text-base">August 2026 Employee Compensation Roster</h3>
              <p class="text-xs text-slate-500">Individual salary structures, tax deductions, and net disbursements</p>
            </div>
            <span class="text-xs font-mono text-slate-400">${employees.length} Salaries</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200/80">
                <tr>
                  <th class="px-6 py-3.5">EMPLOYEE</th>
                  <th class="px-6 py-3.5">DEPARTMENT</th>
                  <th class="px-6 py-3.5">ANNUAL CTC</th>
                  <th class="px-6 py-3.5">MONTHLY GROSS</th>
                  <th class="px-6 py-3.5">DEDUCTIONS</th>
                  <th class="px-6 py-3.5">NET SALARY</th>
                  <th class="px-6 py-3.5">STATUS</th>
                  <th class="px-6 py-3.5 text-right">PAYSLIP</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 text-slate-700">
                ${employees.map(emp => {
                  const s = emp.salary || {};
                  const ded = (s.monthlyGross || 10000) - (s.netPay || 7500);
                  return `
                    <tr class="hover:bg-slate-50/80 transition-colors">
                      <td class="px-6 py-3.5">
                        <div class="flex items-center gap-3">
                          <img src="${emp.avatar}" alt="${emp.name}" class="w-8 h-8 rounded-xl object-cover ring-1 ring-slate-200">
                          <div>
                            <div class="font-heading font-semibold text-slate-900 text-sm">${emp.name}</div>
                            <div class="text-[11px] text-slate-400 font-mono">${emp.id}</div>
                          </div>
                        </div>
                      </td>
                      <td class="px-6 py-3.5">
                        <span class="font-medium text-slate-700">${emp.department}</span>
                      </td>
                      <td class="px-6 py-3.5 font-mono text-slate-800">$${(s.ctc || 120000).toLocaleString()}</td>
                      <td class="px-6 py-3.5 font-mono text-slate-800">$${(s.monthlyGross || 10000).toLocaleString()}</td>
                      <td class="px-6 py-3.5 font-mono text-rose-600">-$${ded.toLocaleString()}</td>
                      <td class="px-6 py-3.5 font-mono font-bold text-emerald-600 text-sm">$${(s.netPay || 7500).toLocaleString()}</td>
                      <td class="px-6 py-3.5">
                        <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          ● Ready
                        </span>
                      </td>
                      <td class="px-6 py-3.5 text-right">
                        <button class="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg font-semibold text-xs transition-colors" onclick="window.dayflowAdminViewPayslip('${emp.id}')">
                          View Slip
                        </button>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Historical Payroll Disbursement Runs -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 class="font-heading font-bold text-slate-900 text-base">Completed Payroll Runs</h3>
              <p class="text-xs text-slate-500">Historical disbursement logs and bank reference codes</p>
            </div>
            <span class="text-xs text-slate-400 font-mono">${payrollRuns.length} Runs Logged</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200/80">
                <tr>
                  <th class="px-6 py-3.5">RUN ID</th>
                  <th class="px-6 py-3.5">CYCLE</th>
                  <th class="px-6 py-3.5">DISBURSEMENT DATE</th>
                  <th class="px-6 py-3.5">STAFF COUNT</th>
                  <th class="px-6 py-3.5">GROSS TOTAL</th>
                  <th class="px-6 py-3.5">NET DISBURSED</th>
                  <th class="px-6 py-3.5">STATUS</th>
                  <th class="px-6 py-3.5 font-mono">BANK ACH REF</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 text-slate-700">
                ${payrollRuns.map(run => `
                  <tr class="hover:bg-slate-50/80 transition-colors">
                    <td class="px-6 py-3.5 font-mono font-medium text-purple-700">${run.id}</td>
                    <td class="px-6 py-3.5 font-heading font-semibold text-slate-900">${run.month} ${run.year}</td>
                    <td class="px-6 py-3.5 font-mono text-slate-500">${run.disbursementDate}</td>
                    <td class="px-6 py-3.5 font-bold text-slate-800">${run.totalEmployees} Employees</td>
                    <td class="px-6 py-3.5 font-mono">$${run.totalGross.toLocaleString()}</td>
                    <td class="px-6 py-3.5 font-mono font-bold text-emerald-600">$${run.totalNetDisbursed.toLocaleString()}</td>
                    <td class="px-6 py-3.5">
                      <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        ● ${run.status}
                      </span>
                    </td>
                    <td class="px-6 py-3.5 font-mono text-slate-400">${run.bankRef}</td>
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

    // Global admin payslip opener
    window.dayflowAdminViewPayslip = (empId) => {
      const emp = state.getEmployeeById(empId);
      if (emp) payslipModal.open(emp, 'August', 2026);
    };

    // Process Payroll Modal
    document.getElementById('admin-process-payroll-btn')?.addEventListener('click', () => {
      this.openProcessPayrollModal();
    });
  },

  openProcessPayrollModal() {
    const employees = state.getEmployees();
    const totalNet = employees.reduce((acc, curr) => acc + (curr.salary?.netPay || 7500), 0);

    const contentHtml = `
      <div class="space-y-4 text-xs">
        <div class="p-4 bg-purple-50 rounded-xl border border-purple-100 flex items-center justify-between text-purple-900">
          <div>
            <h4 class="font-heading font-bold text-sm">August 2026 Payroll Execution</h4>
            <p class="text-xs text-purple-700 mt-0.5">Disbursing salaries for <strong>${employees.length} active team members</strong></p>
          </div>
          <div class="text-right">
            <span class="text-[10px] text-purple-600 uppercase font-semibold">Total Net</span>
            <div class="text-lg font-heading font-bold text-purple-950">$${totalNet.toLocaleString()}</div>
          </div>
        </div>

        <div class="space-y-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
          <label class="flex items-center gap-2">
            <input type="checkbox" checked disabled class="rounded text-purple-600 focus:ring-purple-500">
            <span class="text-slate-700">Attendance & Leave Cut-off Verified (Aug 1 - Aug 25)</span>
          </label>
          <label class="flex items-center gap-2">
            <input type="checkbox" checked disabled class="rounded text-purple-600 focus:ring-purple-500">
            <span class="text-slate-700">Tax Deductions & Benefits (PF & Healthcare) Computed</span>
          </label>
          <label class="flex items-center gap-2">
            <input type="checkbox" id="confirm-ach-batch" checked class="rounded text-purple-600 focus:ring-purple-500">
            <span class="text-slate-700 font-semibold">Authorize Electronic ACH Direct Deposit Batch</span>
          </label>
        </div>

        <p class="text-[11px] text-slate-500">
          Clicking "Confirm & Disburse" will lock this pay period, create signed employee payslips, and dispatch notifications.
        </p>
      </div>
    `;

    const footerHtml = `
      <button id="cancel-proc-btn" class="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50">Cancel</button>
      <button id="confirm-proc-btn" class="px-5 py-2 text-xs font-semibold text-white bg-purple-600 hover:bg-purple-700 rounded-xl shadow-md flex items-center gap-2">
        <i data-lucide="check-check" class="w-4 h-4"></i>
        <span>Confirm & Disburse Payroll</span>
      </button>
    `;

    modal.open({
      title: 'Run & Finalize August Payroll',
      contentHtml,
      footerHtml
    });

    document.getElementById('cancel-proc-btn')?.addEventListener('click', () => modal.close());
    document.getElementById('confirm-proc-btn')?.addEventListener('click', () => {
      state.processPayrollRun('August', 2026);
      modal.close();
      toast.success('August 2026 Payroll successfully disbursed to all employees!');
      if (window.confetti) window.confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
      window.location.reload();
    });
  }
};
