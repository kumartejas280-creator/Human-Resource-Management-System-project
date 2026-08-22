// Dayflow Enterprise HRMS - HR / Admin Employee Directory View

import { state } from '../../state.js';
import { modal } from '../../components/modal.js';
import { toast } from '../../components/toast.js';
import { departmentsList } from '../../data/employees.js';

export const adminEmployeesView = {
  activeDept: 'All Departments',
  searchQuery: '',

  render() {
    let employees = state.getEmployees();

    if (this.activeDept !== 'All Departments') {
      employees = employees.filter(e => e.department === this.activeDept);
    }

    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      employees = employees.filter(e =>
        e.name.toLowerCase().includes(q) ||
        e.email.toLowerCase().includes(q) ||
        e.id.toLowerCase().includes(q) ||
        e.designation.toLowerCase().includes(q)
      );
    }

    return `
      <div class="space-y-6 animate-fade-in">
        
        <!-- Header Ribbon with Add Employee & Export CSV -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-card">
          <div>
            <h2 class="text-xl font-heading font-bold text-slate-900">Employee Directory</h2>
            <p class="text-xs text-slate-500">Manage workforce profiles, department assignments, and onboarding</p>
          </div>

          <div class="flex items-center gap-3">
            <button id="export-csv-btn" class="px-3.5 py-2 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl transition-colors flex items-center gap-2 border border-slate-200">
              <i data-lucide="download" class="w-4 h-4 text-slate-500"></i>
              <span>Export CSV</span>
            </button>
            <button id="add-employee-btn" class="px-4 py-2 text-xs font-semibold bg-purple-600 hover:bg-purple-700 text-white rounded-xl shadow-md shadow-purple-600/20 transition-all flex items-center gap-2">
              <i data-lucide="user-plus" class="w-4 h-4"></i>
              <span>Add New Employee</span>
            </button>
          </div>
        </div>

        <!-- Filter & Search Controls Bar -->
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200/80 shadow-card">
          <!-- Search input -->
          <div class="relative flex-1 max-w-md">
            <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"></i>
            <input
              id="emp-search-input"
              type="text"
              value="${this.searchQuery}"
              placeholder="Search by name, ID, email, designation..."
              class="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition-all"
            />
          </div>

          <!-- Department Filters -->
          <div class="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            ${departmentsList.map(dept => `
              <button class="dept-filter-btn whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                this.activeDept === dept ? 'bg-purple-600 text-white shadow-xs' : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/80'
              }" data-dept="${dept}">
                ${dept}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Employee Directory Table -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs">
              <thead class="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200/80">
                <tr>
                  <th class="px-6 py-3.5">EMPLOYEE</th>
                  <th class="px-6 py-3.5">ROLE & ID</th>
                  <th class="px-6 py-3.5">DEPARTMENT</th>
                  <th class="px-6 py-3.5">WORK STATUS</th>
                  <th class="px-6 py-3.5">LOCATION</th>
                  <th class="px-6 py-3.5">JOIN DATE</th>
                  <th class="px-6 py-3.5 text-right">ACTIONS</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 text-slate-700">
                ${employees.map(emp => `
                  <tr class="hover:bg-slate-50/80 transition-colors">
                    <td class="px-6 py-3.5">
                      <div class="flex items-center gap-3">
                        <img src="${emp.avatar}" alt="${emp.name}" class="w-9 h-9 rounded-xl object-cover ring-1 ring-slate-200">
                        <div>
                          <div class="font-heading font-semibold text-slate-900 text-sm">${emp.name}</div>
                          <div class="text-[11px] text-slate-400 truncate max-w-[160px]">${emp.email}</div>
                        </div>
                      </div>
                    </td>
                    <td class="px-6 py-3.5">
                      <div class="font-medium text-slate-800">${emp.designation}</div>
                      <div class="font-mono text-[10px] text-slate-400">${emp.id} • ${emp.level || 'L4'}</div>
                    </td>
                    <td class="px-6 py-3.5">
                      <span class="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                        ${emp.department}
                      </span>
                    </td>
                    <td class="px-6 py-3.5">
                      <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                        emp.workStatus === 'In Office' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                        emp.workStatus === 'Remote' ? 'bg-sky-50 text-sky-700 border border-sky-200' : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }">
                        <span class="w-1.5 h-1.5 rounded-full ${emp.workStatus === 'In Office' ? 'bg-emerald-500' : emp.workStatus === 'Remote' ? 'bg-sky-500' : 'bg-amber-500'}"></span>
                        ${emp.workStatus}
                      </span>
                    </td>
                    <td class="px-6 py-3.5 text-slate-600">${emp.location}</td>
                    <td class="px-6 py-3.5 font-mono text-slate-500">${emp.joinDate}</td>
                    <td class="px-6 py-3.5 text-right">
                      <button class="px-3 py-1 bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-lg font-semibold text-xs transition-colors" onclick="window.dayflowViewEmployeeDetail('${emp.id}')">
                        View Profile
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <div class="px-6 py-3 bg-slate-50 border-t border-slate-100 text-xs text-slate-400 flex items-center justify-between">
            <span>Showing <strong>${employees.length}</strong> of <strong>${state.getEmployees().length}</strong> total employees</span>
            <span>Dayflow Enterprise Directory</span>
          </div>
        </div>

      </div>
    `;
  },

  mount() {
    if (window.lucide) window.lucide.createIcons();

    // Search input
    const searchInput = document.getElementById('emp-search-input');
    searchInput?.addEventListener('input', (e) => {
      this.searchQuery = e.target.value;
      window.location.reload();
    });

    // Department filters
    document.querySelectorAll('.dept-filter-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.activeDept = e.currentTarget.dataset.dept;
        window.location.reload();
      });
    });

    // Export CSV
    document.getElementById('export-csv-btn')?.addEventListener('click', () => {
      this.exportCSV();
    });

    // Add Employee Modal
    document.getElementById('add-employee-btn')?.addEventListener('click', () => {
      this.openAddEmployeeModal();
    });

    // View Profile Modal global handler
    window.dayflowViewEmployeeDetail = (id) => {
      const emp = state.getEmployeeById(id);
      if (emp) this.openEmployeeProfileModal(emp);
    };
  },

  exportCSV() {
    const employees = state.getEmployees();
    let csv = 'ID,Name,Email,Department,Designation,Status,JoinDate,CTC\n';
    employees.forEach(e => {
      csv += `"${e.id}","${e.name}","${e.email}","${e.department}","${e.designation}","${e.status}","${e.joinDate}",${e.salary?.ctc || 120000}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Dayflow_Employees_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Employee directory exported as CSV!');
  },

  openEmployeeProfileModal(emp) {
    const salary = emp.salary || {};
    const balances = emp.leaveBalances || {};

    const contentHtml = `
      <div class="space-y-4 text-xs">
        <div class="flex items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
          <img src="${emp.avatar}" alt="${emp.name}" class="w-16 h-16 rounded-xl object-cover ring-2 ring-purple-500/30">
          <div>
            <h4 class="text-base font-heading font-bold text-slate-900">${emp.name}</h4>
            <p class="text-xs text-purple-700 font-semibold">${emp.designation} • ${emp.department}</p>
            <p class="text-slate-400 font-mono mt-0.5">${emp.id} • Joined ${emp.joinDate}</p>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3 bg-white p-3 rounded-xl border border-slate-200">
          <div><span class="text-slate-400">Email:</span> <p class="font-medium text-slate-800">${emp.email}</p></div>
          <div><span class="text-slate-400">Phone:</span> <p class="font-medium text-slate-800">${emp.phone}</p></div>
          <div><span class="text-slate-400">Location:</span> <p class="font-medium text-slate-800">${emp.location}</p></div>
          <div><span class="text-slate-400">Reporting Manager:</span> <p class="font-medium text-slate-800">${emp.manager?.name || 'Marcus Vance'}</p></div>
        </div>

        <div class="bg-slate-50 p-3 rounded-xl border border-slate-200">
          <span class="font-semibold text-slate-700 block mb-1">Compensation Plan:</span>
          <div class="grid grid-cols-3 gap-2">
            <div><span class="text-slate-400">Annual CTC:</span> <p class="font-mono font-bold text-slate-900">$${(salary.ctc || 120000).toLocaleString()}</p></div>
            <div><span class="text-slate-400">Monthly Gross:</span> <p class="font-mono font-medium text-slate-900">$${(salary.monthlyGross || 10000).toLocaleString()}</p></div>
            <div><span class="text-slate-400">Net Take-Home:</span> <p class="font-mono font-bold text-emerald-600">$${(salary.netPay || 7500).toLocaleString()}</p></div>
          </div>
        </div>

        <div class="bg-slate-50 p-3 rounded-xl border border-slate-200">
          <span class="font-semibold text-slate-700 block mb-1">Remaining Leave Balances:</span>
          <div class="flex gap-2">
            <span class="px-2 py-1 bg-white rounded border text-slate-700">PL: <strong>${balances.pl?.remaining || 14}d</strong></span>
            <span class="px-2 py-1 bg-white rounded border text-slate-700">CL: <strong>${balances.cl?.remaining || 5}d</strong></span>
            <span class="px-2 py-1 bg-white rounded border text-slate-700">SL: <strong>${balances.sl?.remaining || 8}d</strong></span>
            <span class="px-2 py-1 bg-white rounded border text-slate-700">Comp: <strong>${balances.compOff?.remaining || 2}d</strong></span>
          </div>
        </div>
      </div>
    `;

    const footerHtml = `
      <button id="close-emp-profile-btn" class="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50">Close</button>
      <button class="px-4 py-2 text-xs font-semibold text-white bg-purple-600 hover:bg-purple-700 rounded-xl" onclick="window.dayflowViewPayslip('July', 2026)">View Sample Payslip</button>
    `;

    modal.open({
      title: `Employee Profile — ${emp.name}`,
      contentHtml,
      footerHtml
    });

    document.getElementById('close-emp-profile-btn')?.addEventListener('click', () => modal.close());
  },

  openAddEmployeeModal() {
    const contentHtml = `
      <form id="add-emp-form" class="space-y-3 text-xs">
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Full Legal Name</label>
            <input type="text" id="new-name" placeholder="e.g. Maya Lin" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none" required>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Work Email</label>
            <input type="email" id="new-email" placeholder="e.g. maya.lin@dayflow.io" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none" required>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Department</label>
            <select id="new-dept" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none">
              <option value="Engineering">Engineering</option>
              <option value="Design">Design</option>
              <option value="People & HR">People & HR</option>
              <option value="Marketing">Marketing</option>
              <option value="Finance">Finance</option>
              <option value="Sales">Sales</option>
            </select>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Job Designation</label>
            <input type="text" id="new-designation" placeholder="e.g. Product Designer" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none" required>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Annual CTC ($)</label>
            <input type="number" id="new-ctc" value="130000" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none" required>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Work Location</label>
            <input type="text" id="new-location" value="San Francisco, CA (HQ)" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none">
          </div>
        </div>

        <div>
          <label class="block font-semibold text-slate-700 mb-1">Role / Permissions</label>
          <select id="new-role" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:outline-none">
            <option value="employee">Standard Employee Portal Access</option>
            <option value="admin">HR / Admin Portal Access</option>
          </select>
        </div>
      </form>
    `;

    const footerHtml = `
      <button id="cancel-add-emp-btn" class="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50">Cancel</button>
      <button id="submit-add-emp-btn" class="px-4 py-2 text-xs font-semibold text-white bg-purple-600 hover:bg-purple-700 rounded-xl shadow-sm">Onboard Employee</button>
    `;

    modal.open({
      title: 'Onboard New Team Member',
      contentHtml,
      footerHtml
    });

    document.getElementById('cancel-add-emp-btn')?.addEventListener('click', () => modal.close());
    document.getElementById('submit-add-emp-btn')?.addEventListener('click', () => {
      const name = document.getElementById('new-name')?.value;
      const email = document.getElementById('new-email')?.value;
      const department = document.getElementById('new-dept')?.value;
      const designation = document.getElementById('new-designation')?.value;
      const ctc = document.getElementById('new-ctc')?.value;
      const location = document.getElementById('new-location')?.value;
      const role = document.getElementById('new-role')?.value;

      if (!name || !designation) {
        toast.warning('Please fill in all required fields.');
        return;
      }

      state.addEmployee({
        name,
        email,
        department,
        designation,
        ctc,
        location,
        role
      });

      modal.close();
      toast.success(`${name} has been successfully onboarded!`);
      if (window.confetti) window.confetti({ particleCount: 60, spread: 70 });
      window.location.reload();
    });
  }
};
