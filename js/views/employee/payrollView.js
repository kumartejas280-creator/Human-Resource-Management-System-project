// Dayflow Enterprise HRMS - Employee Payroll View

import { state } from '../../state.js';
import { payslipModal } from '../../components/payslipModal.js';
import { toast } from '../../components/toast.js';

export const employeePayrollView = {
  render() {
    const user = state.getCurrentUser();
    const salary = user.salary || {
      ctc: 165000,
      monthlyGross: 13750,
      basic: 6875,
      hra: 3438,
      specialAllowance: 2437,
      performanceBonus: 1000,
      pf: 825,
      professionalTax: 200,
      incomeTax: 2150,
      healthInsurance: 250,
      netPay: 10325
    };

    const payslips = [
      { month: 'July', year: 2026, date: '2026-07-31', gross: salary.monthlyGross, net: salary.netPay, status: 'Paid', ref: 'ACH-US-789012' },
      { month: 'June', year: 2026, date: '2026-06-30', gross: salary.monthlyGross, net: salary.netPay, status: 'Paid', ref: 'ACH-US-678901' },
      { month: 'May', year: 2026, date: '2026-05-29', gross: salary.monthlyGross, net: salary.netPay, status: 'Paid', ref: 'ACH-US-567890' },
      { month: 'April', year: 2026, date: '2026-04-30', gross: salary.monthlyGross, net: salary.netPay, status: 'Paid', ref: 'ACH-US-456789' }
    ];

    const totalEarnings = (salary.basic || 0) + (salary.hra || 0) + (salary.specialAllowance || 0) + (salary.performanceBonus || 0);
    const totalDeductions = (salary.pf || 0) + (salary.professionalTax || 0) + (salary.incomeTax || 0) + (salary.healthInsurance || 0);

    return `
      <div class="space-y-6 animate-fade-in">
        
        <!-- Top Salary Snapshot Hero Banner -->
        <div class="bg-gradient-to-r from-navy-900 via-navy-850 to-brand-950 p-6 rounded-2xl border border-slate-800 text-white shadow-card">
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                ● Active Compensation Plan
              </span>
              <div class="mt-2 flex items-baseline gap-3">
                <h2 class="text-3xl font-heading font-extrabold tracking-tight">$${(salary.netPay || 10325).toLocaleString()}</h2>
                <span class="text-sm text-slate-300 font-medium">Monthly Take-Home Net Pay</span>
              </div>
              <p class="text-xs text-slate-400 mt-1">Disbursed via Direct ACH into Bank Account ending in <strong>4912</strong></p>
            </div>

            <div class="flex items-center gap-3">
              <button id="view-latest-payslip-btn" class="px-4 py-2.5 text-xs font-semibold bg-white text-navy-900 hover:bg-slate-100 rounded-xl shadow-md transition-all flex items-center gap-2">
                <i data-lucide="printer" class="w-4 h-4 text-brand-600"></i>
                <span>Download / Print July Payslip</span>
              </button>
            </div>
          </div>

          <!-- Quick Metrics Bar -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-5 border-t border-slate-800/80 text-xs">
            <div>
              <span class="text-slate-400">Annual CTC:</span>
              <p class="text-base font-heading font-bold text-white mt-0.5">$${(salary.ctc || 165000).toLocaleString()}</p>
            </div>
            <div>
              <span class="text-slate-400">Monthly Gross:</span>
              <p class="text-base font-heading font-bold text-white mt-0.5">$${(salary.monthlyGross || 13750).toLocaleString()}</p>
            </div>
            <div>
              <span class="text-slate-400">Total Deductions:</span>
              <p class="text-base font-heading font-bold text-rose-300 mt-0.5">-$${totalDeductions.toLocaleString()}</p>
            </div>
            <div>
              <span class="text-slate-400">Next Pay Date:</span>
              <p class="text-base font-heading font-bold text-emerald-300 mt-0.5">Aug 31, 2026</p>
            </div>
          </div>
        </div>

        <!-- 2-Column Salary Breakup Breakdown -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          <!-- Earnings Table -->
          <div class="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
            <div class="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <div class="flex items-center gap-2">
                <div class="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
                </div>
                <h3 class="font-heading font-bold text-slate-900 text-sm">Earnings Breakdown</h3>
              </div>
              <span class="text-xs font-mono font-bold text-emerald-600">+$${totalEarnings.toLocaleString()} / mo</span>
            </div>

            <div class="p-6 space-y-3 text-xs">
              <div class="flex items-center justify-between pb-2 border-b border-slate-100">
                <div>
                  <span class="font-semibold text-slate-800">Basic Salary</span>
                  <p class="text-[11px] text-slate-400">50% of monthly gross</p>
                </div>
                <span class="font-mono font-semibold text-slate-900">$${(salary.basic || 0).toLocaleString()}</span>
              </div>
              <div class="flex items-center justify-between pb-2 border-b border-slate-100">
                <div>
                  <span class="font-semibold text-slate-800">House Rent Allowance (HRA)</span>
                  <p class="text-[11px] text-slate-400">Tax exempt with rent receipts</p>
                </div>
                <span class="font-mono font-semibold text-slate-900">$${(salary.hra || 0).toLocaleString()}</span>
              </div>
              <div class="flex items-center justify-between pb-2 border-b border-slate-100">
                <div>
                  <span class="font-semibold text-slate-800">Special Allowance</span>
                  <p class="text-[11px] text-slate-400">Flexible benefit component</p>
                </div>
                <span class="font-mono font-semibold text-slate-900">$${(salary.specialAllowance || 0).toLocaleString()}</span>
              </div>
              <div class="flex items-center justify-between">
                <div>
                  <span class="font-semibold text-slate-800">Performance Bonus (Accrued)</span>
                  <p class="text-[11px] text-slate-400">Quarterly performance incentive</p>
                </div>
                <span class="font-mono font-semibold text-slate-900">$${(salary.performanceBonus || 0).toLocaleString()}</span>
              </div>
            </div>
          </div>

          <!-- Deductions Table -->
          <div class="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
            <div class="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <div class="flex items-center gap-2">
                <div class="w-7 h-7 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
                  <i data-lucide="arrow-down-left" class="w-4 h-4"></i>
                </div>
                <h3 class="font-heading font-bold text-slate-900 text-sm">Deductions & Taxes</h3>
              </div>
              <span class="text-xs font-mono font-bold text-rose-600">-$${totalDeductions.toLocaleString()} / mo</span>
            </div>

            <div class="p-6 space-y-3 text-xs">
              <div class="flex items-center justify-between pb-2 border-b border-slate-100">
                <div>
                  <span class="font-semibold text-slate-800">Provident Fund (PF - 12%)</span>
                  <p class="text-[11px] text-slate-400">Retirement savings match</p>
                </div>
                <span class="font-mono font-semibold text-slate-900">$${(salary.pf || 0).toLocaleString()}</span>
              </div>
              <div class="flex items-center justify-between pb-2 border-b border-slate-100">
                <div>
                  <span class="font-semibold text-slate-800">Income Tax (TDS)</span>
                  <p class="text-[11px] text-slate-400">Calculated as per tax declarations</p>
                </div>
                <span class="font-mono font-semibold text-slate-900">$${(salary.incomeTax || 0).toLocaleString()}</span>
              </div>
              <div class="flex items-center justify-between pb-2 border-b border-slate-100">
                <div>
                  <span class="font-semibold text-slate-800">Professional Tax (PT)</span>
                  <p class="text-[11px] text-slate-400">State statutory deduction</p>
                </div>
                <span class="font-mono font-semibold text-slate-900">$${(salary.professionalTax || 0).toLocaleString()}</span>
              </div>
              <div class="flex items-center justify-between">
                <div>
                  <span class="font-semibold text-slate-800">Group Health Insurance</span>
                  <p class="text-[11px] text-slate-400">Employee contribution for medical cover</p>
                </div>
                <span class="font-mono font-semibold text-slate-900">$${(salary.healthInsurance || 0).toLocaleString()}</span>
              </div>
            </div>
          </div>

        </div>

        <!-- Payslip Download History -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
          <div class="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 class="font-heading font-bold text-slate-900 text-base">Historical Payslips</h3>
              <p class="text-xs text-slate-500">View and print official salary slips</p>
            </div>
            <span class="text-xs text-slate-400">2026 Fiscal Year</span>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200/80">
                <tr>
                  <th class="px-6 py-3.5">PAY PERIOD</th>
                  <th class="px-6 py-3.5">DISBURSEMENT DATE</th>
                  <th class="px-6 py-3.5">GROSS EARNINGS</th>
                  <th class="px-6 py-3.5">NET SALARY</th>
                  <th class="px-6 py-3.5">STATUS</th>
                  <th class="px-6 py-3.5 font-mono">BANK REF</th>
                  <th class="px-6 py-3.5 text-right">ACTION</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 text-slate-700">
                ${payslips.map(p => `
                  <tr class="hover:bg-slate-50/80 transition-colors">
                    <td class="px-6 py-3.5 font-heading font-semibold text-slate-900">${p.month} ${p.year}</td>
                    <td class="px-6 py-3.5 font-mono text-slate-500">${p.date}</td>
                    <td class="px-6 py-3.5 font-mono">$${p.gross.toLocaleString()}</td>
                    <td class="px-6 py-3.5 font-mono font-bold text-slate-900">$${p.net.toLocaleString()}</td>
                    <td class="px-6 py-3.5">
                      <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        ● ${p.status}
                      </span>
                    </td>
                    <td class="px-6 py-3.5 font-mono text-slate-400">${p.ref}</td>
                    <td class="px-6 py-3.5 text-right">
                      <button class="px-3 py-1 bg-brand-50 hover:bg-brand-100 text-brand-700 rounded-lg font-semibold text-xs transition-colors" onclick="window.dayflowViewPayslip('${p.month}', ${p.year})">
                        View & Print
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

    // Global payslip opener handler
    window.dayflowViewPayslip = (month, year) => {
      const user = state.getCurrentUser();
      payslipModal.open(user, month, year);
    };

    document.getElementById('view-latest-payslip-btn')?.addEventListener('click', () => {
      const user = state.getCurrentUser();
      payslipModal.open(user, 'July', 2026);
    });
  }
};
