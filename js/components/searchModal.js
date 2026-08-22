// Dayflow Enterprise HRMS - Global Spotlight Search Modal (Ctrl+K)

import { state } from '../state.js';

export const searchModal = {
  isOpen: false,

  init() {
    // Register shortcut Ctrl+K / Cmd+K
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.toggle();
      }
    });
  },

  toggle() {
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  },

  open() {
    const container = document.getElementById('search-modal-container');
    if (!container) return;

    this.isOpen = true;
    const role = state.getCurrentRole();

    container.innerHTML = `
      <div id="search-backdrop" class="fixed inset-0 bg-navy-950/60 backdrop-blur-sm transition-opacity opacity-0 z-40"></div>
      <div class="fixed inset-0 z-50 overflow-y-auto flex items-start justify-center pt-16 sm:pt-24 p-4">
        <div id="search-card" class="relative w-full max-w-2xl bg-white rounded-2xl shadow-modal border border-slate-200 overflow-hidden transform scale-95 opacity-0 transition-all duration-200">
          
          <!-- Search Input Header -->
          <div class="flex items-center px-4 py-3.5 border-b border-slate-100 bg-slate-50/50">
            <i data-lucide="search" class="w-5 h-5 text-slate-400 mr-3"></i>
            <input
              id="global-search-input"
              type="text"
              placeholder="Search employees, policies, pages, or quick actions..."
              class="w-full bg-transparent border-0 focus:ring-0 text-slate-900 placeholder-slate-400 text-base focus:outline-none"
              autocomplete="off"
            />
            <kbd class="hidden sm:inline-block px-2 py-0.5 text-[11px] font-mono font-medium text-slate-400 bg-slate-100 border border-slate-200 rounded">ESC</kbd>
          </div>

          <!-- Results Container -->
          <div id="search-results" class="max-h-[60vh] overflow-y-auto p-2">
            <!-- Default Quick Suggestions -->
            <div class="p-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Quick Suggestions</div>
            <div class="space-y-1">
              <a href="#/${role}/dashboard" class="search-item flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 transition-colors text-sm text-slate-800">
                <div class="w-8 h-8 rounded-lg bg-indigo-50 text-brand-600 flex items-center justify-center">
                  <i data-lucide="layout-dashboard" class="w-4 h-4"></i>
                </div>
                <div>
                  <div class="font-medium">Go to Dashboard</div>
                  <div class="text-xs text-slate-400">View performance, attendance, and quick metrics</div>
                </div>
              </a>
              <a href="#/${role}/leave" class="search-item flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 transition-colors text-sm text-slate-800">
                <div class="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <i data-lucide="calendar" class="w-4 h-4"></i>
                </div>
                <div>
                  <div class="font-medium">Leave Management</div>
                  <div class="text-xs text-slate-400">Apply for leaves, check balance & review requests</div>
                </div>
              </a>
              <a href="#/${role}/payroll" class="search-item flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 transition-colors text-sm text-slate-800">
                <div class="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center">
                  <i data-lucide="credit-card" class="w-4 h-4"></i>
                </div>
                <div>
                  <div class="font-medium">Payroll & Payslips</div>
                  <div class="text-xs text-slate-400">View salary breakdown and download payslips</div>
                </div>
              </a>
              ${role === 'employee' ? `
                <a href="#/employee/ai-assistant" class="search-item flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 transition-colors text-sm text-slate-800">
                  <div class="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                    <i data-lucide="bot" class="w-4 h-4"></i>
                  </div>
                  <div>
                    <div class="font-medium">Ask Dayflow AI Copilot</div>
                    <div class="text-xs text-slate-400">Instant answers about leave balance, insurance & policies</div>
                  </div>
                </a>
              ` : `
                <a href="#/admin/employees" class="search-item flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-100 transition-colors text-sm text-slate-800">
                  <div class="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                    <i data-lucide="users" class="w-4 h-4"></i>
                  </div>
                  <div>
                    <div class="font-medium">Employee Directory</div>
                    <div class="text-xs text-slate-400">Manage all staff profiles, departments & onboarding</div>
                  </div>
                </a>
              `}
            </div>
          </div>

          <!-- Footer -->
          <div class="px-4 py-2.5 bg-slate-50 border-t border-slate-100 text-xs text-slate-400 flex items-center justify-between">
            <span>Navigation: <kbd class="font-mono bg-white px-1.5 py-0.5 rounded border">↑</kbd> <kbd class="font-mono bg-white px-1.5 py-0.5 rounded border">↓</kbd> to select</span>
            <span>Press <kbd class="font-mono bg-white px-1.5 py-0.5 rounded border">ESC</kbd> to exit</span>
          </div>
        </div>
      </div>
    `;

    container.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();

    const backdrop = document.getElementById('search-backdrop');
    const card = document.getElementById('search-card');
    const input = document.getElementById('global-search-input');

    requestAnimationFrame(() => {
      backdrop.classList.remove('opacity-0');
      backdrop.classList.add('opacity-100');
      card.classList.remove('scale-95', 'opacity-0');
      card.classList.add('scale-100', 'opacity-100');
      input?.focus();
    });

    backdrop?.addEventListener('click', () => this.close());
    
    // Live filter search input
    input?.addEventListener('input', (e) => this.handleSearch(e.target.value));

    // Close on navigation click
    container.querySelectorAll('.search-item').forEach(el => {
      el.addEventListener('click', () => this.close());
    });

    this.keydownListener = (e) => {
      if (e.key === 'Escape') this.close();
    };
    document.addEventListener('keydown', this.keydownListener);
  },

  handleSearch(query) {
    const resultsContainer = document.getElementById('search-results');
    if (!resultsContainer) return;

    const q = query.trim().toLowerCase();
    if (!q) {
      this.open(); // Reset to default suggestions
      return;
    }

    const employees = state.getEmployees().filter(e =>
      e.name.toLowerCase().includes(q) ||
      e.department.toLowerCase().includes(q) ||
      e.designation.toLowerCase().includes(q) ||
      e.email.toLowerCase().includes(q)
    );

    const policies = state.getPolicies().filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.summary.toLowerCase().includes(q)
    );

    let html = '';

    // Employees matches
    if (employees.length > 0) {
      html += `<div class="p-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Employees (${employees.length})</div><div class="space-y-1">`;
      employees.slice(0, 5).forEach(emp => {
        html += `
          <a href="#/admin/employees?emp=${emp.id}" class="search-item flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-slate-100 transition-colors text-sm text-slate-800">
            <img src="${emp.avatar}" alt="${emp.name}" class="w-8 h-8 rounded-full object-cover">
            <div class="flex-1">
              <div class="font-medium text-slate-900">${emp.name} <span class="text-xs text-slate-400 font-normal">(${emp.id})</span></div>
              <div class="text-xs text-slate-500">${emp.designation} • ${emp.department}</div>
            </div>
            <span class="text-xs font-medium px-2 py-0.5 rounded-full ${emp.workStatus === 'In Office' ? 'bg-emerald-50 text-emerald-700' : 'bg-sky-50 text-sky-700'}">${emp.workStatus}</span>
          </a>
        `;
      });
      html += `</div>`;
    }

    // Policy matches
    if (policies.length > 0) {
      html += `<div class="p-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mt-3">Policies & Handbook (${policies.length})</div><div class="space-y-1">`;
      policies.forEach(pol => {
        html += `
          <a href="#/employee/ai-assistant?q=${encodeURIComponent(pol.title)}" class="search-item flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-slate-100 transition-colors text-sm text-slate-800">
            <div class="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <i data-lucide="book-open" class="w-4 h-4"></i>
            </div>
            <div>
              <div class="font-medium text-slate-900">${pol.title}</div>
              <div class="text-xs text-slate-500 line-clamp-1">${pol.summary}</div>
            </div>
          </a>
        `;
      });
      html += `</div>`;
    }

    if (employees.length === 0 && policies.length === 0) {
      html = `
        <div class="py-8 text-center text-slate-500">
          <i data-lucide="search-x" class="w-8 h-8 mx-auto text-slate-300 mb-2"></i>
          <p class="text-sm font-medium">No results found for "${query}"</p>
          <p class="text-xs text-slate-400 mt-1">Try searching for an employee name, department, leave, or payroll</p>
        </div>
      `;
    }

    resultsContainer.innerHTML = html;
    if (window.lucide) window.lucide.createIcons();

    resultsContainer.querySelectorAll('.search-item').forEach(el => {
      el.addEventListener('click', () => this.close());
    });
  },

  close() {
    const container = document.getElementById('search-modal-container');
    if (!container || container.classList.contains('hidden')) return;

    if (this.keydownListener) {
      document.removeEventListener('keydown', this.keydownListener);
      this.keydownListener = null;
    }

    this.isOpen = false;
    container.classList.add('hidden');
    container.innerHTML = '';
  }
};
