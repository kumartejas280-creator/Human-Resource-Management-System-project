// Dayflow Enterprise HRMS - Toast Notification Component

export const toast = {
  show(message, type = 'success', duration = 3500) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toastEl = document.createElement('div');
    toastEl.className = 'pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-dropdown border transition-all duration-300 transform translate-y-2 opacity-0 text-sm font-medium';

    let iconName = 'check-circle-2';
    let typeClasses = 'bg-white text-slate-900 border-slate-200';

    if (type === 'success') {
      iconName = 'check-circle-2';
      typeClasses = 'bg-emerald-950 text-emerald-100 border-emerald-800 shadow-emerald-950/20';
    } else if (type === 'error') {
      iconName = 'alert-circle';
      typeClasses = 'bg-rose-950 text-rose-100 border-rose-800 shadow-rose-950/20';
    } else if (type === 'warning') {
      iconName = 'alert-triangle';
      typeClasses = 'bg-amber-950 text-amber-100 border-amber-800 shadow-amber-950/20';
    } else if (type === 'info') {
      iconName = 'info';
      typeClasses = 'bg-slate-900 text-slate-100 border-slate-800 shadow-slate-950/20';
    }

    toastEl.className += ` ${typeClasses}`;
    toastEl.innerHTML = `
      <i data-lucide="${iconName}" class="w-5 h-5 flex-shrink-0"></i>
      <div class="flex-1">${message}</div>
      <button class="text-white/60 hover:text-white transition-colors" onclick="this.parentElement.remove()">
        <i data-lucide="x" class="w-4 h-4"></i>
      </button>
    `;

    container.appendChild(toastEl);
    if (window.lucide) window.lucide.createIcons();

    // Trigger enter transition
    requestAnimationFrame(() => {
      toastEl.classList.remove('translate-y-2', 'opacity-0');
      toastEl.classList.add('translate-y-0', 'opacity-100');
    });

    // Auto dismiss
    setTimeout(() => {
      toastEl.classList.remove('translate-y-0', 'opacity-100');
      toastEl.classList.add('translate-y-2', 'opacity-0');
      setTimeout(() => toastEl.remove(), 300);
    }, duration);
  },

  success(msg, dur) { this.show(msg, 'success', dur); },
  error(msg, dur) { this.show(msg, 'error', dur); },
  warning(msg, dur) { this.show(msg, 'warning', dur); },
  info(msg, dur) { this.show(msg, 'info', dur); }
};

if (typeof window !== 'undefined') {
  window.toast = toast;
}
