// Dayflow Enterprise HRMS - Enterprise Payslip Modal Component

import { modal } from './modal.js';
import { toast } from './toast.js';

export const payslipModal = {
  open(employee, month = 'July', year = 2026) {
    const salary = employee.salary || {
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

    const totalEarnings = (salary.basic || 0) + (salary.hra || 0) + (salary.specialAllowance || 0) + (salary.performanceBonus || 0);
    const totalDeductions = (salary.pf || 0) + (salary.professionalTax || 0) + (salary.incomeTax || 0) + (salary.healthInsurance || 0);
    const netSalary = totalEarnings - totalDeductions;

    const contentHtml = `
      <div id="printable-payslip" class="bg-white text-slate-800 text-sm">
        <!-- Corporate Header -->
        <div class="border-b-2 border-brand-600 pb-4 mb-5">
          <div class="flex items-start justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-sky-500 flex items-center justify-center text-white font-heading font-bold text-xl shadow-md">
                D
              </div>
              <div>
                <h1 class="text-xl font-heading font-bold text-slate-900 tracking-tight">Dayflow Technologies, Inc.</h1>
                <p class="text-xs text-slate-500">550 Montgomery St, Suite 800, San Francisco, CA 94111 • EIN: 94-8273910</p>
              </div>
            </div>
            <div class="text-right">
              <span class="inline-block px-3 py-1 bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold rounded-md">
                OFFICIAL SALARY SLIP
              </span>
              <p class="text-xs font-medium text-slate-600 mt-1">Pay Period: <span class="font-bold text-slate-900">${month} ${year}</span></p>
            </div>
          </div>
        </div>

        <!-- Employee & Bank Info Grid -->
        <div class="grid grid-cols-2 gap-4 bg-slate-50/70 p-4 rounded-xl border border-slate-200/80 mb-5 text-xs">
          <div class="space-y-1.5">
            <div class="flex justify-between"><span class="text-slate-500">Employee Name:</span> <span class="font-semibold text-slate-900">${employee.name}</span></div>
            <div class="flex justify-between"><span class="text-slate-500">Employee ID:</span> <span class="font-mono font-medium text-slate-900">${employee.id}</span></div>
            <div class="flex justify-between"><span class="text-slate-500">Department:</span> <span class="font-medium text-slate-900">${employee.department}</span></div>
            <div class="flex justify-between"><span class="text-slate-500">Designation:</span> <span class="font-medium text-slate-900">${employee.designation}</span></div>
            <div class="flex justify-between"><span class="text-slate-500">Date of Joining:</span> <span class="font-medium text-slate-900">${employee.joinDate}</span></div>
          </div>
          <div class="space-y-1.5 border-l border-slate-200 pl-4">
            <div class="flex justify-between"><span class="text-slate-500">Bank Account:</span> <span class="font-mono text-slate-900">•••• •••• 4912</span></div>
            <div class="flex justify-between"><span class="text-slate-500">Disbursement Method:</span> <span class="font-medium text-slate-900">Direct ACH Transfer</span></div>
            <div class="flex justify-between"><span class="text-slate-500">Total Calendar Days:</span> <span class="font-medium text-slate-900">31 Days</span></div>
            <div class="flex justify-between"><span class="text-slate-500">Paid Working Days:</span> <span class="font-bold text-emerald-600">31 Days (100%)</span></div>
            <div class="flex justify-between"><span class="text-slate-500">Tax Reg. / PAN:</span> <span class="font-mono text-slate-900">DFW-98124</span></div>
          </div>
        </div>

        <!-- Breakdown Table: Earnings vs Deductions -->
        <div class="grid grid-cols-2 gap-4 mb-5">
          <!-- Earnings Column -->
          <div class="border border-slate-200 rounded-xl overflow-hidden">
            <div class="bg-slate-100/80 px-3 py-2 border-b border-slate-200 flex justify-between font-semibold text-xs text-slate-700">
              <span>EARNINGS</span>
              <span>AMOUNT ($)</span>
            </div>
            <div class="p-3 space-y-2 text-xs">
              <div class="flex justify-between"><span>Basic Salary</span> <span class="font-mono font-medium">$${(salary.basic || 0).toLocaleString()}</span></div>
              <div class="flex justify-between"><span>House Rent Allowance (HRA)</span> <span class="font-mono font-medium">$${(salary.hra || 0).toLocaleString()}</span></div>
              <div class="flex justify-between"><span>Special Allowance</span> <span class="font-mono font-medium">$${(salary.specialAllowance || 0).toLocaleString()}</span></div>
              <div class="flex justify-between"><span>Performance Bonus</span> <span class="font-mono font-medium">$${(salary.performanceBonus || 0).toLocaleString()}</span></div>
            </div>
            <div class="bg-emerald-50/70 px-3 py-2 border-t border-emerald-200 flex justify-between font-semibold text-xs text-emerald-900">
              <span>Total Gross Earnings</span>
              <span class="font-mono font-bold">$${totalEarnings.toLocaleString()}</span>
            </div>
          </div>

          <!-- Deductions Column -->
          <div class="border border-slate-200 rounded-xl overflow-hidden">
            <div class="bg-slate-100/80 px-3 py-2 border-b border-slate-200 flex justify-between font-semibold text-xs text-slate-700">
              <span>DEDUCTIONS</span>
              <span>AMOUNT ($)</span>
            </div>
            <div class="p-3 space-y-2 text-xs">
              <div class="flex justify-between"><span>Provident Fund (PF - 12%)</span> <span class="font-mono font-medium">$${(salary.pf || 0).toLocaleString()}</span></div>
              <div class="flex justify-between"><span>Income Tax (TDS)</span> <span class="font-mono font-medium">$${(salary.incomeTax || 0).toLocaleString()}</span></div>
              <div class="flex justify-between"><span>Professional Tax (PT)</span> <span class="font-mono font-medium">$${(salary.professionalTax || 0).toLocaleString()}</span></div>
              <div class="flex justify-between"><span>Group Health Insurance</span> <span class="font-mono font-medium">$${(salary.healthInsurance || 0).toLocaleString()}</span></div>
            </div>
            <div class="bg-rose-50/70 px-3 py-2 border-t border-rose-200 flex justify-between font-semibold text-xs text-rose-900">
              <span>Total Deductions</span>
              <span class="font-mono font-bold">$${totalDeductions.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <!-- Net Pay Highlight Banner -->
        <div class="bg-gradient-to-r from-brand-600 to-indigo-700 rounded-xl p-4 text-white flex items-center justify-between shadow-sm mb-4">
          <div>
            <div class="text-xs uppercase tracking-wider text-indigo-200 font-semibold">Net Take-Home Pay</div>
            <div class="text-2xl font-heading font-bold">$${netSalary.toLocaleString()}</div>
            <div class="text-[11px] text-indigo-200 capitalize italic mt-0.5">Disbursed into account ending in 4912 on ${month} 31, ${year}</div>
          </div>
          <div class="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/20">
            <i data-lucide="check-check" class="w-6 h-6 text-white"></i>
          </div>
        </div>

        <!-- Signatory & Security Note -->
        <div class="flex items-center justify-between pt-3 border-t border-slate-200 text-[11px] text-slate-500">
          <div>
            <p>Generated by Dayflow Automated Payroll System</p>
            <p class="font-mono text-[10px] text-slate-400">Ref: DFW-PAY-${year}-${month.substring(0,3).toUpperCase()}-${employee.id}</p>
          </div>
          <div class="text-right">
            <div class="font-serif italic font-semibold text-slate-800 text-sm">Sarah Jenkins</div>
            <p class="text-[10px]">Authorized People Operations Signatory</p>
          </div>
        </div>
      </div>
    `;

    const footerHtml = `
      <div class="flex items-center justify-between w-full no-print">
        <span class="text-xs text-slate-500">PDF ready • Certified Electronic Payslip</span>
        <div class="flex items-center gap-2">
          <button id="payslip-close-btn" class="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
            Close
          </button>
          <button id="payslip-print-btn" class="px-4 py-2 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-xl shadow-sm hover:shadow transition-all flex items-center gap-2">
            <i data-lucide="printer" class="w-4 h-4"></i>
            Print / Save as PDF
          </button>
        </div>
      </div>
    `;

    modal.open({
      title: `Payslip — ${month} ${year}`,
      contentHtml,
      footerHtml,
      maxWidth: 'max-w-2xl'
    });

    document.getElementById('payslip-close-btn')?.addEventListener('click', () => modal.close());
    document.getElementById('payslip-print-btn')?.addEventListener('click', () => {
      toast.info('Opening browser print dialog... Select "Save as PDF" to download.');
      window.print();
    });
  }
};
