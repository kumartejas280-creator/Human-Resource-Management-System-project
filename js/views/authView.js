// Dayflow Enterprise HRMS - Auth / Login Role Selection View

import { state } from '../state.js';
import { toast } from '../components/toast.js';
import { supabase } from '../supabase.js';

export const authView = {
  render() {
    return `
      <div class="min-h-screen bg-gradient-to-br from-navy-950 via-navy-900 to-slate-900 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 text-white relative overflow-hidden">
        
        <!-- Background Ambient Glows -->
        <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-600/15 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sky-500/15 rounded-full blur-3xl pointer-events-none"></div>

        <div class="sm:mx-auto sm:w-full sm:max-w-md text-center relative z-10">
          <div class="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-brand-600 via-indigo-500 to-sky-400 shadow-xl shadow-brand-500/25 mb-4 transform hover:scale-105 transition-transform">
            <i data-lucide="layers" class="w-7 h-7 text-white"></i>
          </div>
          <h2 class="text-3xl font-heading font-extrabold text-white tracking-tight">Dayflow HRMS</h2>
          <p class="mt-1 text-sm text-slate-400">Next-generation People & Workforce Operating System</p>
          <div class="inline-flex items-center gap-1.5 px-3 py-1 mt-3 rounded-full bg-brand-950/80 border border-brand-800/80 text-brand-300 text-xs font-medium">
            <span class="w-2 h-2 rounded-full bg-brand-400 animate-pulse"></span>
            Demo Portal • Select your persona to launch
          </div>
        </div>

        <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-2xl relative z-10">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <!-- Persona 1: Employee Role -->
            <div class="bg-navy-850/80 backdrop-blur-xl border border-slate-800 hover:border-brand-500/60 rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-brand-500/10 flex flex-col justify-between group">
              <div>
                <div class="flex items-center justify-between mb-4">
                  <span class="px-2.5 py-1 rounded-md text-xs font-semibold bg-brand-950 text-brand-300 border border-brand-800/80">
                    Employee Portal
                  </span>
                  <div class="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-brand-400 transition-colors">
                    <i data-lucide="user-check" class="w-4 h-4"></i>
                  </div>
                </div>

                <div class="flex items-center gap-3.5 mb-4">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80" alt="Alex Morgan" class="w-12 h-12 rounded-xl object-cover ring-2 ring-brand-500/30">
                  <div>
                    <h3 class="font-heading font-bold text-base text-white">Alex Morgan</h3>
                    <p class="text-xs text-slate-400">Senior Frontend Engineer</p>
                    <p class="text-[11px] font-mono text-slate-500">Engineering • San Francisco</p>
                  </div>
                </div>

                <ul class="text-xs text-slate-300 space-y-2 mb-6 border-t border-slate-800/80 pt-4">
                  <li class="flex items-center gap-2">
                    <i data-lucide="check" class="w-3.5 h-3.5 text-brand-400 flex-shrink-0"></i>
                    <span>Live check-in / check-out punch widget</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <i data-lucide="check" class="w-3.5 h-3.5 text-brand-400 flex-shrink-0"></i>
                    <span>Apply for leaves & track approval status</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <i data-lucide="check" class="w-3.5 h-3.5 text-brand-400 flex-shrink-0"></i>
                    <span>Salary breakdown & printable PDF payslips</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <i data-lucide="check" class="w-3.5 h-3.5 text-brand-400 flex-shrink-0"></i>
                    <span>Dayflow Copilot AI assistant chat</span>
                  </li>
                </ul>
              </div>

              <button id="login-employee-btn" class="w-full py-2.5 px-4 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-sm transition-all shadow-lg shadow-brand-600/30 flex items-center justify-center gap-2">
                <span>Sign in as Alex Morgan</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </button>
            </div>

            <!-- Persona 2: HR / Admin Role -->
            <div class="bg-navy-850/80 backdrop-blur-xl border border-slate-800 hover:border-purple-500/60 rounded-2xl p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/10 flex flex-col justify-between group">
              <div>
                <div class="flex items-center justify-between mb-4">
                  <span class="px-2.5 py-1 rounded-md text-xs font-semibold bg-purple-950 text-purple-300 border border-purple-800/80">
                    HR & Admin Portal
                  </span>
                  <div class="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-purple-400 transition-colors">
                    <i data-lucide="shield-check" class="w-4 h-4"></i>
                  </div>
                </div>

                <div class="flex items-center gap-3.5 mb-4">
                  <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80" alt="Sarah Jenkins" class="w-12 h-12 rounded-xl object-cover ring-2 ring-purple-500/30">
                  <div>
                    <h3 class="font-heading font-bold text-base text-white">Sarah Jenkins</h3>
                    <p class="text-xs text-slate-400">Head of People & HR</p>
                    <p class="text-[11px] font-mono text-slate-500">People Operations • HQ</p>
                  </div>
                </div>

                <ul class="text-xs text-slate-300 space-y-2 mb-6 border-t border-slate-800/80 pt-4">
                  <li class="flex items-center gap-2">
                    <i data-lucide="check" class="w-3.5 h-3.5 text-purple-400 flex-shrink-0"></i>
                    <span>Company-wide attendance & department charts</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <i data-lucide="check" class="w-3.5 h-3.5 text-purple-400 flex-shrink-0"></i>
                    <span>Approve / reject leave requests with 1-click</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <i data-lucide="check" class="w-3.5 h-3.5 text-purple-400 flex-shrink-0"></i>
                    <span>Employee directory with new hire onboarding</span>
                  </li>
                  <li class="flex items-center gap-2">
                    <i data-lucide="check" class="w-3.5 h-3.5 text-purple-400 flex-shrink-0"></i>
                    <span>Process monthly payroll runs with disbursement</span>
                  </li>
                </ul>
              </div>

              <button id="login-admin-btn" class="w-full py-2.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-sm transition-all shadow-lg shadow-purple-600/30 flex items-center justify-center gap-2">
                <span>Sign in as Sarah Jenkins</span>
                <i data-lucide="arrow-right" class="w-4 h-4"></i>
              </button>
            </div>

          </div>

          <!-- Footer Info -->
          <div class="mt-8 text-center text-xs text-slate-500">
            <p>Dayflow HRMS v2.4 Enterprise Edition • Built with clean responsive SaaS design</p>
            <p class="mt-1 text-[11px] text-slate-600">Roles can be switched at any time from the sidebar or navbar</p>
          </div>
        </div>
      </div>
    `;
  },

  mount() {
    if (window.lucide) window.lucide.createIcons();

    // Sign in as Employee (Alex Morgan - EMP-0101)
    document.getElementById('login-employee-btn')?.addEventListener('click', async () => {
      const empId = 'EMP-0101';
      let empName = 'Alex Morgan';
      let empRole = 'employee';

      try {
        const { data, error } = await supabase
          .from('employees')
          .select('id, employee_id, name, email, department, designation, role')
          .eq('employee_id', empId)
          .maybeSingle();

        if (error) {
          console.warn('Supabase employee fetch warning:', error.message || error);
        }

        if (data) {
          console.log('Employee loaded from Supabase:', data);
          empName = data.name || empName;
          empRole = data.role || empRole;

          // Sync Supabase details to state store
          const targetId = data.employee_id || empId;
          const existingEmp = state.getEmployeeById(targetId);
          if (existingEmp) {
            state.updateEmployee(targetId, {
              name: data.name || existingEmp.name,
              email: data.email || existingEmp.email,
              department: data.department || existingEmp.department,
              designation: data.designation || existingEmp.designation,
              role: data.role || existingEmp.role
            });
          }
          state.setRole(empRole, targetId);
        } else {
          console.warn(`Employee ${empId} not returned from Supabase, loading default profile.`);
          state.setRole(empRole, empId);
        }
      } catch (err) {
        console.error('Unexpected error loading employee:', err);
        state.setRole(empRole, empId);
      }

      toast.success(`Signed in as ${empName}`);
      window.location.hash = '#/employee/dashboard';
    });

    // Sign in as HR Admin (Sarah Jenkins - EMP-0102)
    document.getElementById('login-admin-btn')?.addEventListener('click', async () => {
      const empId = 'EMP-0102';
      let empName = 'Sarah Jenkins';
      let empRole = 'admin';

      try {
        const { data, error } = await supabase
          .from('employees')
          .select('id, employee_id, name, email, department, designation, role')
          .eq('employee_id', empId)
          .maybeSingle();

        if (error) {
          console.warn('Supabase admin fetch warning:', error.message || error);
        }

        if (data) {
          console.log('Admin loaded from Supabase:', data);
          empName = data.name || empName;
          empRole = data.role || empRole;

          // Sync Supabase details to state store
          const targetId = data.employee_id || empId;
          const existingEmp = state.getEmployeeById(targetId);
          if (existingEmp) {
            state.updateEmployee(targetId, {
              name: data.name || existingEmp.name,
              email: data.email || existingEmp.email,
              department: data.department || existingEmp.department,
              designation: data.designation || existingEmp.designation,
              role: data.role || existingEmp.role
            });
          }
          state.setRole(empRole, targetId);
        } else {
          console.warn(`Admin ${empId} not returned from Supabase, loading default profile.`);
          state.setRole(empRole, empId);
        }
      } catch (err) {
        console.error('Unexpected error loading admin:', err);
        state.setRole(empRole, empId);
      }

      toast.success(`Signed in as ${empName}`);
      window.location.hash = '#/admin/dashboard';
    });
  }
};
