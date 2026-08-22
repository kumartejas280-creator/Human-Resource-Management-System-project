// Dayflow Enterprise HRMS - AI HR Assistant (Dayflow Copilot)

import { state } from '../../state.js';
import { toast } from '../../components/toast.js';

export const employeeAiAssistantView = {
  messages: [
    {
      sender: 'bot',
      text: `Hello Alex! 👋 I'm **Dayflow Copilot**, your 24/7 intelligent HR and Workplace Assistant.

You can ask me anything regarding:
- 🏖️ **Leave balances & vacation rules**
- 💰 **Payroll schedules, payslips & tax proofs**
- 🏥 **Health insurance, OPD claims & benefits**
- ⏰ **Attendance, WFH guidelines & regularizations**
- 📅 **Upcoming company holidays**

How can I help you today?`,
      time: 'Just now'
    }
  ],

  render() {
    const user = state.getCurrentUser();

    return `
      <div class="h-[calc(100vh-120px)] flex flex-col bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden animate-fade-in">
        
        <!-- Chat Header -->
        <div class="px-6 py-4 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between flex-shrink-0">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 via-indigo-500 to-sky-400 flex items-center justify-center text-white shadow-md shadow-brand-500/20">
              <i data-lucide="sparkles" class="w-5 h-5"></i>
            </div>
            <div>
              <div class="flex items-center gap-2">
                <h3 class="font-heading font-bold text-slate-900 text-base">Dayflow Copilot</h3>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700">Online • AI Active</span>
              </div>
              <p class="text-xs text-slate-500">Autonomous HR & Policy Knowledge Assistant</p>
            </div>
          </div>

          <div class="flex items-center gap-2">
            <button id="clear-chat-btn" class="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-200/70 transition-colors flex items-center gap-1.5">
              <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
              <span>Clear Chat</span>
            </button>
          </div>
        </div>

        <!-- Chat Message Stream Area -->
        <div id="chat-messages-container" class="flex-1 p-6 overflow-y-auto space-y-4">
          ${this.messages.map(m => this.renderMessage(m)).join('')}
        </div>

        <!-- Quick Prompt Chips Ribbon -->
        <div class="px-6 py-2.5 bg-slate-50/50 border-t border-slate-100 flex items-center gap-2 overflow-x-auto flex-shrink-0">
          <span class="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex-shrink-0">Suggestions:</span>
          <button class="ai-prompt-chip whitespace-nowrap px-3 py-1 bg-white hover:bg-brand-50 hover:text-brand-700 text-slate-700 text-xs rounded-full border border-slate-200 shadow-2xs transition-colors">
            🏖️ What is my remaining leave balance?
          </button>
          <button class="ai-prompt-chip whitespace-nowrap px-3 py-1 bg-white hover:bg-brand-50 hover:text-brand-700 text-slate-700 text-xs rounded-full border border-slate-200 shadow-2xs transition-colors">
            💰 When is the next payday & amount?
          </button>
          <button class="ai-prompt-chip whitespace-nowrap px-3 py-1 bg-white hover:bg-brand-50 hover:text-brand-700 text-slate-700 text-xs rounded-full border border-slate-200 shadow-2xs transition-colors">
            🏥 How do I claim medical insurance?
          </button>
          <button class="ai-prompt-chip whitespace-nowrap px-3 py-1 bg-white hover:bg-brand-50 hover:text-brand-700 text-slate-700 text-xs rounded-full border border-slate-200 shadow-2xs transition-colors">
            👶 Explain Parental Leave policy
          </button>
          <button class="ai-prompt-chip whitespace-nowrap px-3 py-1 bg-white hover:bg-brand-50 hover:text-brand-700 text-slate-700 text-xs rounded-full border border-slate-200 shadow-2xs transition-colors">
            📅 What are upcoming company holidays?
          </button>
        </div>

        <!-- Chat Input Form -->
        <div class="p-4 border-t border-slate-100 bg-white flex-shrink-0">
          <form id="chat-input-form" class="flex items-center gap-3">
            <input
              id="chat-user-input"
              type="text"
              placeholder="Ask Copilot about leaves, payroll, medical benefits, or company policies..."
              class="flex-1 px-4 py-3 bg-slate-50 border border-slate-200/80 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:bg-white transition-all placeholder-slate-400"
              autocomplete="off"
            />
            <button
              type="submit"
              class="px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm shadow-md shadow-brand-600/20 transition-all flex items-center gap-2 flex-shrink-0"
            >
              <span>Send</span>
              <i data-lucide="send" class="w-4 h-4"></i>
            </button>
          </form>
        </div>

      </div>
    `;
  },

  renderMessage(msg) {
    const isBot = msg.sender === 'bot';
    const user = state.getCurrentUser();

    // Basic markdown conversion for bold, list, bullets
    const formattedText = msg.text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n\n/g, '<br/><br/>')
      .replace(/\n- /g, '<br/>• ');

    return `
      <div class="flex items-start gap-3.5 ${isBot ? '' : 'flex-row-reverse'}">
        <div class="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
          isBot ? 'bg-gradient-to-tr from-brand-600 to-sky-400 text-white shadow-sm' : 'bg-slate-200 ring-2 ring-slate-100'
        }">
          ${isBot ? '<i data-lucide="sparkles" class="w-4 h-4"></i>' : `<img src="${user.avatar}" class="w-8 h-8 rounded-xl object-cover">`}
        </div>

        <div class="max-w-xl">
          <div class="p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
            isBot 
              ? 'bg-slate-50 border border-slate-200/80 text-slate-800 shadow-2xs rounded-tl-none' 
              : 'bg-brand-600 text-white shadow-md shadow-brand-600/10 rounded-tr-none'
          }">
            ${formattedText}
          </div>
          <span class="text-[10px] text-slate-400 mt-1 block ${isBot ? 'pl-1' : 'text-right pr-1'}">${msg.time || 'Just now'}</span>
        </div>
      </div>
    `;
  },

  mount() {
    if (window.lucide) window.lucide.createIcons();

    const form = document.getElementById('chat-input-form');
    const input = document.getElementById('chat-user-input');
    const messagesContainer = document.getElementById('chat-messages-container');

    const scrollToBottom = () => {
      if (messagesContainer) {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
      }
    };

    const handleSendMessage = (text) => {
      const userText = text.trim();
      if (!userText) return;

      // Add user message
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      this.messages.push({
        sender: 'user',
        text: userText,
        time: timeStr
      });

      if (input) input.value = '';
      this.renderMessagesOnly();
      scrollToBottom();

      // Show typing indicator
      const typingEl = document.createElement('div');
      typingEl.id = 'ai-typing-indicator';
      typingEl.className = 'flex items-center gap-3.5 text-xs text-slate-400 pl-1 animate-pulse';
      typingEl.innerHTML = `
        <div class="w-8 h-8 rounded-xl bg-gradient-to-tr from-brand-600 to-sky-400 flex items-center justify-center text-white">
          <i data-lucide="sparkles" class="w-4 h-4"></i>
        </div>
        <div class="bg-slate-50 border border-slate-200/80 px-4 py-2.5 rounded-2xl rounded-tl-none text-slate-500 font-medium flex items-center gap-1.5">
          <span>Dayflow Copilot is thinking</span>
          <span class="flex gap-0.5">
            <span class="w-1.5 h-1.5 rounded-full bg-brand-500 animate-bounce"></span>
            <span class="w-1.5 h-1.5 rounded-full bg-brand-500 animate-bounce [animation-delay:0.2s]"></span>
            <span class="w-1.5 h-1.5 rounded-full bg-brand-500 animate-bounce [animation-delay:0.4s]"></span>
          </span>
        </div>
      `;
      messagesContainer.appendChild(typingEl);
      if (window.lucide) window.lucide.createIcons();
      scrollToBottom();

      // Generate context-aware response after brief delay
      setTimeout(() => {
        typingEl.remove();
        const botAnswer = this.generateResponse(userText);
        this.messages.push({
          sender: 'bot',
          text: botAnswer,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });
        this.renderMessagesOnly();
        scrollToBottom();
      }, 700);
    };

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      handleSendMessage(input.value);
    });

    // Prompt Chips
    document.querySelectorAll('.ai-prompt-chip').forEach(chip => {
      chip.addEventListener('click', (e) => {
        const query = e.target.textContent.replace(/^[^\w]+/, '').trim();
        handleSendMessage(query);
      });
    });

    // Clear Chat
    document.getElementById('clear-chat-btn')?.addEventListener('click', () => {
      this.messages = [this.messages[0]];
      this.renderMessagesOnly();
      toast.info('Chat history cleared.');
    });
  },

  renderMessagesOnly() {
    const container = document.getElementById('chat-messages-container');
    if (container) {
      container.innerHTML = this.messages.map(m => this.renderMessage(m)).join('');
      if (window.lucide) window.lucide.createIcons();
    }
  },

  generateResponse(query) {
    const q = query.toLowerCase();
    const user = state.getCurrentUser();
    const balances = user.leaveBalances || {};
    const salary = user.salary || {};

    if (q.includes('leave') || q.includes('balance') || q.includes('vacation')) {
      return `Here is your up-to-date **Leave Balance** as of today:

- **Paid Leave (PL):** ${balances.pl?.remaining || 14} days remaining (out of ${balances.pl?.total || 18} days)
- **Casual Leave (CL):** ${balances.cl?.remaining || 5} days remaining (out of ${balances.cl?.total || 8} days)
- **Sick Leave (SL):** ${balances.sl?.remaining || 8} days remaining (out of ${balances.sl?.total || 10} days)
- **Compensatory Off:** ${balances.compOff?.remaining || 2} days remaining

💡 **Policy Note:** You can carry forward up to 10 days of unused Paid Leave to 2027. You can apply directly through the **[Leave Requests](#/employee/leave)** portal!`;
    }

    if (q.includes('pay') || q.includes('salary') || q.includes('payslip') || q.includes('disbursement') || q.includes('tax')) {
      return `Here is your upcoming **Payroll & Compensation** summary:

- **Next Disbursement Date:** August 31, 2026 (Last business day of the month)
- **Estimated Net Take-Home Pay:** **$${(salary.netPay || 10325).toLocaleString()}**
- **Monthly Gross:** $${(salary.monthlyGross || 13750).toLocaleString()}
- **Disbursement Method:** Direct ACH Transfer (Bank Account ending in 4912)

📄 Your July 2026 payslip is ready. You can inspect or download the official print document from the **[My Payroll](#/employee/payroll)** page.`;
    }

    if (q.includes('parental') || q.includes('maternity') || q.includes('paternity') || q.includes('baby')) {
      return `Dayflow provides progressive, comprehensive **Parental Leave** for all full-time employees:

- **Maternity Leave:** 26 weeks of fully paid leave for primary birthing parents (up to 8 weeks can be taken prior to expected delivery).
- **Paternity / Partner Leave:** 4 weeks of fully paid leave, usable within the first 6 months following childbirth or adoption.
- **Adoption & Surrogacy:** 16 weeks of fully paid leave.
- **Gradual Return-to-Work:** 2 months of flexible hybrid hours upon rejoining.

Would you like me to connect you with People Operations (Sarah Jenkins) to initiate parental documentation?`;
    }

    if (q.includes('insurance') || q.includes('health') || q.includes('medical') || q.includes('claim') || q.includes('hospital')) {
      return `Here is how **Dayflow Group Medical Coverage** works:

- **Sum Insured:** $500,000 comprehensive family floater covering employee, spouse, and up to 2 dependents.
- **Cashless Hospitalization:** Show your digital Health e-Card at any of our 8,500+ network hospitals.
- **OPD & Dental Reimbursement:** Up to $1,200/year for outpatient consultations, dental care, and prescription eyeglasses.
- **To File a Claim:** Upload bills with doctor prescription in the Dayflow Perks portal within 30 days of treatment. Reimbursements are processed within 5-7 business days.`;
    }

    if (q.includes('holiday') || q.includes('calendar') || q.includes('day off')) {
      return `Here are the upcoming **2026 Company Holidays**:

- 🌟 **Labor Day:** Monday, September 7, 2026 (Mandatory Off)
- 🧭 **Columbus / Indigenous Peoples' Day:** Monday, October 12, 2026 (Optional)
- 🎖️ **Veterans Day:** Wednesday, November 11, 2026 (Mandatory Off)
- 🦃 **Thanksgiving Day & Friday:** November 26-27, 2026 (4-day weekend!)
- 🎄 **Christmas Eve & Day:** December 24-25, 2026`;
    }

    if (q.includes('attendance') || q.includes('wfh') || q.includes('remote') || q.includes('hours') || q.includes('regularize')) {
      return `**Dayflow Hybrid Work & Attendance Framework:**

- **Working Model:** 3 days in-office / 2 days remote with core hours between 10:00 AM – 4:00 PM local time.
- **Daily Hours Target:** 8 productive working hours per day.
- **Missed a Punch?** You can submit an attendance regularization request on the **[Attendance Log](#/employee/attendance)** page within 48 hours for your manager (${user.manager?.name || 'Marcus Vance'}) to approve!`;
    }

    if (q.includes('manager') || q.includes('marcus') || q.includes('sarah')) {
      return `Your reporting manager is **${user.manager?.name || 'Marcus Vance'}** (${user.manager?.designation || 'VP of Engineering'}, ID: ${user.manager?.id || 'EMP-0105'}).

All your leave applications, expense claims, and quarterly performance reviews are automatically routed to them.`;
    }

    return `I understand your question regarding "${query}". 

Based on Dayflow's 2026 People Handbook:
- All company policies are continuously kept in sync with local labor regulations and company benefits.
- For specialized requests or exceptions, you can reach out directly to **Sarah Jenkins** (Head of People Operations) or raise a ticket via People Ops.

Is there a specific policy, payroll component, or leave inquiry I can look up for you?`;
  }
};
