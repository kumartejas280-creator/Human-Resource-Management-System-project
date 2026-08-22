// Dayflow Enterprise HRMS - Employee Profile View

import { state } from '../../state.js';
import { modal } from '../../components/modal.js';
import { toast } from '../../components/toast.js';

export const employeeProfileView = {
  render() {
    const user = state.getCurrentUser();

    return `
      <div class="space-y-6 animate-fade-in max-w-6xl mx-auto">
        
        <!-- Profile Header Hero Card -->
        <div class="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden">
          <div class="h-32 bg-gradient-to-r from-navy-900 via-brand-800 to-sky-700 relative">
            <button id="edit-profile-btn" class="absolute top-4 right-4 px-3.5 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 backdrop-blur-md text-white text-xs font-semibold border border-white/30 transition-all flex items-center gap-1.5 shadow-sm">
              <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
              <span>Edit Details</span>
            </button>
          </div>
          
          <div class="px-6 pb-6 pt-0 relative">
            <div class="flex flex-col sm:flex-row sm:items-end justify-between -mt-14 mb-4 gap-4">
              <div class="flex items-end gap-4">
                <div class="relative">
                  <img src="${user.avatar}" alt="${user.name}" class="w-24 h-24 rounded-2xl object-cover ring-4 ring-white shadow-md bg-white">
                  <span class="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-emerald-500 ring-2 ring-white" title="Active & Online"></span>
                </div>
                <div>
                  <h2 class="text-2xl font-heading font-bold text-slate-900">${user.name}</h2>
                  <p class="text-sm font-medium text-slate-600">${user.designation} • <span class="text-brand-600 font-semibold">${user.department}</span></p>
                  <p class="text-xs text-slate-400 font-mono mt-0.5">${user.id} • Joined ${user.joinDate}</p>
                </div>
              </div>

              <div class="flex items-center gap-2">
                <span class="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  ● ${user.status}
                </span>
                <span class="px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 border border-brand-200">
                  ${user.level}
                </span>
              </div>
            </div>

            <!-- Quick Info Ribbon -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100 text-xs">
              <div>
                <span class="text-slate-400">Email:</span>
                <p class="font-medium text-slate-800 truncate">${user.email}</p>
              </div>
              <div>
                <span class="text-slate-400">Phone:</span>
                <p class="font-medium text-slate-800">${user.phone}</p>
              </div>
              <div>
                <span class="text-slate-400">Work Location:</span>
                <p class="font-medium text-slate-800">${user.location}</p>
              </div>
              <div>
                <span class="text-slate-400">Work Model:</span>
                <p class="font-medium text-slate-800">${user.workStatus} (3-day Office)</p>
              </div>
            </div>
          </div>
        </div>

        <!-- 3-Column Detailed Information Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <!-- Column 1 & 2: Personal & Employment Details -->
          <div class="lg:col-span-2 space-y-6">
            
            <!-- Personal Information Card -->
            <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-card space-y-4">
              <div class="flex items-center justify-between pb-3 border-b border-slate-100">
                <div class="flex items-center gap-2">
                  <div class="w-8 h-8 rounded-lg bg-indigo-50 text-brand-600 flex items-center justify-center">
                    <i data-lucide="user" class="w-4 h-4"></i>
                  </div>
                  <h3 class="font-heading font-bold text-slate-900 text-base">Personal Information</h3>
                </div>
                <span class="text-xs text-slate-400">Confidential</span>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <span class="text-xs text-slate-400">Full Legal Name</span>
                  <p class="font-semibold text-slate-800 mt-0.5">${user.name}</p>
                </div>
                <div>
                  <span class="text-xs text-slate-400">Date of Birth</span>
                  <p class="font-medium text-slate-800 mt-0.5">${user.dob || 'July 24, 1993'}</p>
                </div>
                <div>
                  <span class="text-xs text-slate-400">Gender Identity</span>
                  <p class="font-medium text-slate-800 mt-0.5">${user.gender || 'Female'}</p>
                </div>
                <div>
                  <span class="text-xs text-slate-400">Blood Group</span>
                  <p class="font-medium text-slate-800 mt-0.5">${user.bloodGroup || 'O+'}</p>
                </div>
                <div>
                  <span class="text-xs text-slate-400">Primary Contact Phone</span>
                  <p class="font-medium text-slate-800 mt-0.5">${user.phone}</p>
                </div>
                <div>
                  <span class="text-xs text-slate-400">Corporate Email</span>
                  <p class="font-medium text-slate-800 mt-0.5">${user.email}</p>
                </div>
              </div>
            </div>

            <!-- Skills & Competencies Cloud -->
            <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-card space-y-4">
              <div class="flex items-center justify-between pb-3 border-b border-slate-100">
                <div class="flex items-center gap-2">
                  <div class="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
                    <i data-lucide="award" class="w-4 h-4"></i>
                  </div>
                  <h3 class="font-heading font-bold text-slate-900 text-base">Skills & Competencies</h3>
                </div>
                <span class="text-xs text-slate-400">Verified by Engineering Head</span>
              </div>

              <div class="flex flex-wrap gap-2">
                ${(user.skills || []).map(skill => `
                  <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-brand-50 text-slate-800 hover:text-brand-700 text-xs font-semibold transition-colors border border-slate-200/80">
                    <span class="w-1.5 h-1.5 rounded-full bg-brand-500"></span>
                    ${skill}
                  </span>
                `).join('')}
              </div>
            </div>

            <!-- Emergency Contact Card -->
            <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-card space-y-4">
              <div class="flex items-center justify-between pb-3 border-b border-slate-100">
                <div class="flex items-center gap-2">
                  <div class="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
                    <i data-lucide="heart-handshake" class="w-4 h-4"></i>
                  </div>
                  <h3 class="font-heading font-bold text-slate-900 text-base">Emergency Contact</h3>
                </div>
                <span class="text-xs text-rose-600 font-medium">Priority 1</span>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm bg-rose-50/40 p-4 rounded-xl border border-rose-100">
                <div>
                  <span class="text-xs text-slate-400">Contact Name</span>
                  <p class="font-semibold text-slate-900 mt-0.5">${user.emergencyContact?.name || 'Elena Morgan'}</p>
                </div>
                <div>
                  <span class="text-xs text-slate-400">Relationship</span>
                  <p class="font-medium text-slate-800 mt-0.5">${user.emergencyContact?.relation || 'Spouse'}</p>
                </div>
                <div>
                  <span class="text-xs text-slate-400">Emergency Phone</span>
                  <p class="font-semibold text-slate-900 mt-0.5 font-mono">${user.emergencyContact?.phone || '+1 (555) 987-6543'}</p>
                </div>
              </div>
            </div>

          </div>

          <!-- Column 3: Hierarchy & Manager Structure -->
          <div class="space-y-6">
            
            <!-- Reporting Manager Card -->
            <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-card space-y-4">
              <div class="flex items-center justify-between pb-3 border-b border-slate-100">
                <div class="flex items-center gap-2">
                  <div class="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                    <i data-lucide="network" class="w-4 h-4"></i>
                  </div>
                  <h3 class="font-heading font-bold text-slate-900 text-base">Org Hierarchy</h3>
                </div>
                <span class="text-xs text-slate-400">Direct Manager</span>
              </div>

              <div class="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-3">
                <div class="flex items-center gap-3">
                  <img src="${user.manager?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'}" alt="${user.manager?.name}" class="w-12 h-12 rounded-xl object-cover ring-2 ring-purple-500/20">
                  <div>
                    <h4 class="font-heading font-bold text-sm text-slate-900">${user.manager?.name || 'Marcus Vance'}</h4>
                    <p class="text-xs text-purple-700 font-medium">${user.manager?.designation || 'VP of Engineering'}</p>
                    <p class="text-[11px] font-mono text-slate-400">${user.manager?.id || 'EMP-0105'}</p>
                  </div>
                </div>

                <div class="pt-2 border-t border-slate-200/80 flex items-center justify-between text-xs">
                  <span class="text-slate-500">Approves: Leaves & Reviews</span>
                  <a href="#/employee/ai-assistant?q=contact%20manager" class="text-brand-600 font-semibold hover:underline">Message Manager</a>
                </div>
              </div>
            </div>

            <!-- Documents & Compliance -->
            <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-card space-y-4">
              <div class="flex items-center justify-between pb-3 border-b border-slate-100">
                <div class="flex items-center gap-2">
                  <div class="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <i data-lucide="file-check-2" class="w-4 h-4"></i>
                  </div>
                  <h3 class="font-heading font-bold text-slate-900 text-base">Documents</h3>
                </div>
                <span class="text-xs text-emerald-600 font-medium">All Verified</span>
              </div>

              <div class="space-y-2 text-xs">
                <div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200/60">
                  <div class="flex items-center gap-2">
                    <i data-lucide="file-text" class="w-4 h-4 text-slate-400"></i>
                    <div>
                      <div class="font-semibold text-slate-800">Employment Contract</div>
                      <span class="text-[10px] text-slate-400">Signed on Mar 15, 2023</span>
                    </div>
                  </div>
                  <button class="text-brand-600 hover:text-brand-700 font-medium" onclick="alert('Downloading signed employment contract...')">Download</button>
                </div>

                <div class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200/60">
                  <div class="flex items-center gap-2">
                    <i data-lucide="shield" class="w-4 h-4 text-slate-400"></i>
                    <div>
                      <div class="font-semibold text-slate-800">Health Insurance Card</div>
                      <span class="text-[10px] text-slate-400">Policy #DFW-MED-2026</span>
                    </div>
                  </div>
                  <button class="text-brand-600 hover:text-brand-700 font-medium" onclick="alert('Downloading health e-card...')">Download</button>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    `;
  },

  mount() {
    if (window.lucide) window.lucide.createIcons();

    document.getElementById('edit-profile-btn')?.addEventListener('click', () => {
      this.openEditModal();
    });
  },

  openEditModal() {
    const user = state.getCurrentUser();

    const contentHtml = `
      <form id="edit-profile-form" class="space-y-4 text-xs">
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Full Name</label>
          <input type="text" id="edit-name" value="${user.name}" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none" required>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Phone Number</label>
            <input type="text" id="edit-phone" value="${user.phone}" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none" required>
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Work Location</label>
            <input type="text" id="edit-location" value="${user.location}" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none" required>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Emergency Contact Name</label>
            <input type="text" id="edit-em-name" value="${user.emergencyContact?.name || ''}" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none">
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Emergency Phone</label>
            <input type="text" id="edit-em-phone" value="${user.emergencyContact?.phone || ''}" class="w-full px-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-500 focus:outline-none">
          </div>
        </div>
      </form>
    `;

    const footerHtml = `
      <button id="cancel-edit-btn" class="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50">Cancel</button>
      <button id="save-edit-btn" class="px-4 py-2 text-xs font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-xl shadow-sm">Save Changes</button>
    `;

    modal.open({
      title: 'Edit Personal Details',
      contentHtml,
      footerHtml
    });

    document.getElementById('cancel-edit-btn')?.addEventListener('click', () => modal.close());
    document.getElementById('save-edit-btn')?.addEventListener('click', () => {
      const name = document.getElementById('edit-name')?.value;
      const phone = document.getElementById('edit-phone')?.value;
      const location = document.getElementById('edit-location')?.value;
      const emName = document.getElementById('edit-em-name')?.value;
      const emPhone = document.getElementById('edit-em-phone')?.value;

      state.updateEmployee(user.id, {
        name,
        phone,
        location,
        emergencyContact: { ...user.emergencyContact, name: emName, phone: emPhone }
      });

      modal.close();
      toast.success('Profile details updated successfully!');
      window.location.reload();
    });
  }
};
