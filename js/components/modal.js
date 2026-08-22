// Dayflow Enterprise HRMS - Modal Dialog Manager

export const modal = {
  activeModal: null,

  open({ title, contentHtml, maxWidth = 'max-w-xl', footerHtml = '', onClose = null }) {
    this.close(); // Close any currently open modal

    const container = document.getElementById('modal-container');
    if (!container) return;

    this.onCloseCallback = onClose;

    container.innerHTML = `
      <!-- Backdrop -->
      <div id="modal-backdrop" class="fixed inset-0 bg-navy-950/60 backdrop-blur-sm transition-opacity opacity-0 z-40"></div>

      <!-- Modal Dialog Wrapper -->
      <div class="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 sm:p-6">
        <div id="modal-card" class="relative w-full ${maxWidth} bg-white rounded-2xl shadow-modal border border-slate-200/80 overflow-hidden transform scale-95 opacity-0 transition-all duration-200 animate-modal-in">
          
          <!-- Header -->
          <div class="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
            <h3 class="text-lg font-heading font-semibold text-slate-900">${title}</h3>
            <button id="modal-close-btn" class="text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-1.5 rounded-lg transition-colors">
              <i data-lucide="x" class="w-5 h-5"></i>
            </button>
          </div>

          <!-- Body -->
          <div class="px-6 py-5 max-h-[calc(85vh-130px)] overflow-y-auto">
            ${contentHtml}
          </div>

          <!-- Footer (if provided) -->
          ${footerHtml ? `
            <div class="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 bg-slate-50/80">
              ${footerHtml}
            </div>
          ` : ''}
        </div>
      </div>
    `;

    container.classList.remove('hidden');

    if (window.lucide) window.lucide.createIcons();

    const backdrop = document.getElementById('modal-backdrop');
    const card = document.getElementById('modal-card');
    const closeBtn = document.getElementById('modal-close-btn');

    requestAnimationFrame(() => {
      backdrop.classList.remove('opacity-0');
      backdrop.classList.add('opacity-100');
      card.classList.remove('scale-95', 'opacity-0');
      card.classList.add('scale-100', 'opacity-100');
    });

    const handleClose = () => this.close();

    closeBtn?.addEventListener('click', handleClose);
    backdrop?.addEventListener('click', handleClose);

    this.keydownListener = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    document.addEventListener('keydown', this.keydownListener);
  },

  close() {
    const container = document.getElementById('modal-container');
    if (!container || container.classList.contains('hidden')) return;

    if (this.keydownListener) {
      document.removeEventListener('keydown', this.keydownListener);
      this.keydownListener = null;
    }

    if (typeof this.onCloseCallback === 'function') {
      this.onCloseCallback();
      this.onCloseCallback = null;
    }

    container.classList.add('hidden');
    container.innerHTML = '';
  }
};
