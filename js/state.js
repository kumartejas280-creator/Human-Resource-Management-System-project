// Dayflow Enterprise HRMS - Central Reactive State Store with LocalStorage Persistence

import { supabase } from './supabase.js';
import { toast } from './components/toast.js';
import { initialEmployees } from './data/employees.js';
import { holidays2026 } from './data/holidays.js';
import { companyPolicies } from './data/policies.js';
import {
  initialLeaveRequests,
  initialAttendanceRecords,
  initialPayrollRuns,
  initialAnnouncements,
  initialNotifications
} from './data/mockData.js';

const STORAGE_KEYS = {
  ROLE: 'dayflow_role',
  USER_ID: 'dayflow_user_id',
  EMPLOYEES: 'dayflow_employees_v1',
  LEAVES: 'dayflow_leaves_v1',
  ATTENDANCE: 'dayflow_attendance_v1',
  PAYROLL: 'dayflow_payroll_v1',
  ANNOUNCEMENTS: 'dayflow_announcements_v1',
  NOTIFICATIONS: 'dayflow_notifications_v1'
};

function loadStorage(key, fallback) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    console.warn(`Error reading localStorage for ${key}:`, e);
    return fallback;
  }
}

function saveStorage(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.warn(`Error writing localStorage for ${key}:`, e);
  }
}

class StateStore {
  constructor() {
    this.subscribers = new Set();
    this.init();
  }

  init() {
    this.role = loadStorage(STORAGE_KEYS.ROLE, 'employee');
    this.userId = loadStorage(STORAGE_KEYS.USER_ID, this.role === 'admin' ? 'EMP-0102' : 'EMP-0101');
    this.employees = loadStorage(STORAGE_KEYS.EMPLOYEES, initialEmployees);
    this.leaves = loadStorage(STORAGE_KEYS.LEAVES, initialLeaveRequests);
    this.attendance = loadStorage(STORAGE_KEYS.ATTENDANCE, initialAttendanceRecords);
    this.payroll = loadStorage(STORAGE_KEYS.PAYROLL, initialPayrollRuns);
    this.announcements = loadStorage(STORAGE_KEYS.ANNOUNCEMENTS, initialAnnouncements);
    this.notifications = loadStorage(STORAGE_KEYS.NOTIFICATIONS, initialNotifications);
    this.holidays = holidays2026;
    this.policies = companyPolicies;
  }

  subscribe(callback) {
    this.subscribers.add(callback);
    return () => this.subscribers.delete(callback);
  }

  notify(event, payload) {
    this.subscribers.forEach(cb => {
      try {
        cb(event, payload);
      } catch (err) {
        console.error('Error in state subscriber:', err);
      }
    });
  }

  // Getters
  getCurrentRole() {
    return this.role;
  }

  getCurrentUser() {
    const user = this.employees.find(e => e.id === this.userId);
    return user || this.employees[0];
  }

  getEmployees() {
    return this.employees;
  }

  getEmployeeById(id) {
    return this.employees.find(e => e.id === id);
  }

  getLeaveRequests() {
    return this.leaves;
  }

  getAttendanceRecords() {
    return this.attendance;
  }

  getPayrollRuns() {
    return this.payroll;
  }

  getAnnouncements() {
    return this.announcements;
  }

  getNotifications() {
    return this.notifications;
  }

  getHolidays() {
    return this.holidays;
  }

  getPolicies() {
    return this.policies;
  }

  getUnreadNotificationsCount() {
    return this.notifications.filter(n => !n.read).length;
  }

  getPendingLeavesCount() {
    return this.leaves.filter(l => l.status === 'Pending').length;
  }

  // Mutations
  setRole(newRole, newUserId = null) {
    this.role = newRole;
    saveStorage(STORAGE_KEYS.ROLE, newRole);

    if (newUserId) {
      this.userId = newUserId;
    } else {
      this.userId = newRole === 'admin' ? 'EMP-0102' : 'EMP-0101';
    }
    saveStorage(STORAGE_KEYS.USER_ID, this.userId);
    this.notify('role_changed', { role: this.role, user: this.getCurrentUser() });
  }

  setCurrentUser(userId) {
    this.userId = userId;
    saveStorage(STORAGE_KEYS.USER_ID, userId);
    const user = this.getCurrentUser();
    if (user && user.role) {
      this.role = user.role;
      saveStorage(STORAGE_KEYS.ROLE, this.role);
    }
    this.notify('user_changed', { user });
  }

  // Work hours calculation helper
  calculateWorkHours(checkInStr, checkOutStr, dateStr) {
    if (!checkInStr || !checkOutStr) return 0;
    try {
      let dIn = new Date(`${dateStr} ${checkInStr}`);
      let dOut = new Date(`${dateStr} ${checkOutStr}`);

      if (isNaN(dIn.getTime()) || isNaN(dOut.getTime())) {
        const parseTime = (tStr) => {
          const parts = tStr.match(/(\d+):(\d+)(?::(\d+))?\s*(AM|PM)?/i);
          if (!parts) return null;
          let h = parseInt(parts[1], 10);
          const m = parseInt(parts[2], 10);
          const s = parts[3] ? parseInt(parts[3], 10) : 0;
          const ampm = parts[4];
          if (ampm) {
            if (ampm.toUpperCase() === 'PM' && h < 12) h += 12;
            if (ampm.toUpperCase() === 'AM' && h === 12) h = 0;
          }
          return h * 3600 + m * 60 + s;
        };
        const sIn = parseTime(checkInStr);
        const sOut = parseTime(checkOutStr);
        if (sIn !== null && sOut !== null) {
          const diffSec = Math.max(0, sOut - sIn);
          return parseFloat((diffSec / 3600).toFixed(2));
        }
      } else {
        const diffMs = Math.max(0, dOut.getTime() - dIn.getTime());
        return parseFloat((diffMs / (1000 * 60 * 60)).toFixed(2));
      }
    } catch (e) {
      console.warn('Error calculating work hours:', e);
    }
    return 0;
  }

  // Fetch / Sync Attendance records directly from Supabase
  async syncAttendanceFromSupabase(empId = null) {
    const user = this.getCurrentUser();
    const targetEmpId = empId || user?.id || 'EMP-0101';
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];

    try {
      const { data, error } = await supabase
        .from('attendance')
        .select('id, employee_id, date, check_in, check_out, status, work_hours')
        .eq('employee_id', targetEmpId)
        .order('date', { ascending: false });

      if (error) {
        console.warn('Supabase attendance sync warning:', error.message || error);
        return this.attendance;
      }

      if (data && Array.isArray(data) && data.length > 0) {
        console.log(`Synced ${data.length} attendance records from Supabase for ${targetEmpId}:`, data);

        // Find today's record from Supabase
        const todayRecord = data.find(r => r.date === todayStr);
        if (todayRecord) {
          const isCheckedIn = !!(todayRecord.check_in && (!todayRecord.check_out || todayRecord.check_out === '--:--'));
          user.checkInStatus = {
            isCheckedIn,
            checkInTime: todayRecord.check_in,
            checkOutTime: todayRecord.check_out && todayRecord.check_out !== '--:--' ? todayRecord.check_out : null,
            workingHours: todayRecord.work_hours ? `${todayRecord.work_hours} hrs` : (isCheckedIn ? 'In progress' : '0h 00m')
          };
          user.workStatus = isCheckedIn ? 'In Office' : user.workStatus;
        }

        // Map Supabase rows to attendance state
        const supabaseRecords = data.map(r => ({
          id: `ATT-SUPA-${r.id || r.date}`,
          date: r.date,
          employeeId: r.employee_id,
          employeeName: user.name,
          department: user.department,
          checkIn: r.check_in || '--:--',
          checkOut: r.check_out || '--:--',
          hours: r.work_hours ? `${r.work_hours} hrs` : '--',
          status: r.status || 'Present',
          location: 'Office'
        }));

        // Merge with existing records
        const existingOther = this.attendance.filter(a => a.employeeId !== targetEmpId || !data.some(d => d.date === a.date));
        this.attendance = [...supabaseRecords, ...existingOther];
        saveStorage(STORAGE_KEYS.ATTENDANCE, this.attendance);
        saveStorage(STORAGE_KEYS.EMPLOYEES, this.employees);
        this.notify('attendance_updated', { user, attendance: this.attendance });
      }
    } catch (err) {
      console.error('Error in syncAttendanceFromSupabase:', err);
    }
    return this.attendance;
  }

  // Supabase-backed Punch In / Punch Out
  async togglePunchSupabase(empId = null) {
    const user = this.getCurrentUser();
    const targetEmpId = empId || user?.id || 'EMP-0101';
    const now = new Date();
    const todayStr = now.toISOString().split('T')[0];
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    let existingToday = null;

    // 1. Check whether today's attendance record already exists in Supabase
    try {
      const { data, error } = await supabase
        .from('attendance')
        .select('id, employee_id, date, check_in, check_out, status, work_hours')
        .eq('employee_id', targetEmpId)
        .eq('date', todayStr);

      if (error) {
        console.warn('Error checking existing attendance row:', error.message || error);
      }
      if (data && data.length > 0) {
        existingToday = data[0];
      }
    } catch (err) {
      console.error('Error fetching today attendance from Supabase:', err);
    }

    // Determine if this is a Punch In or Punch Out
    const isPunchOut = existingToday && existingToday.check_in && (!existingToday.check_out || existingToday.check_out === '--:--');

    if (!isPunchOut) {
      // --- PUNCH IN ACTION ---
      console.log(`Punching in ${targetEmpId} at ${timeStr} on ${todayStr}...`);

      try {
        const { data: inserted, error: insertError } = await supabase
          .from('attendance')
          .insert([
            {
              employee_id: targetEmpId,
              date: todayStr,
              check_in: timeStr,
              status: 'Present'
            }
          ])
          .select();

        if (insertError) {
          console.error('Supabase Punch In Insert Error:', insertError);
          toast.error(`Punch In Error: ${insertError.message || 'Database insert failed'}`);
        } else {
          console.log('Supabase Punch In Success:', inserted);
        }
      } catch (err) {
        console.error('Unexpected Punch In Error:', err);
        toast.error(`Punch In Error: ${err.message || err}`);
      }

      // Update local state and notification
      user.checkInStatus = {
        isCheckedIn: true,
        checkInTime: timeStr,
        checkOutTime: null,
        workingHours: '0h 01m'
      };
      user.workStatus = 'In Office';

      const localToday = this.attendance.find(a => a.employeeId === targetEmpId && a.date === todayStr);
      if (localToday) {
        localToday.checkIn = timeStr;
        localToday.status = 'Present';
      } else {
        this.attendance.unshift({
          id: `ATT-${Date.now()}`,
          date: todayStr,
          employeeId: targetEmpId,
          employeeName: user.name,
          department: user.department,
          checkIn: timeStr,
          checkOut: '--:--',
          hours: '0.1 hrs',
          status: 'Present',
          location: 'Office'
        });
      }

      this.addNotification({
        title: 'Check-In Recorded',
        message: `You successfully punched in at ${timeStr}. Status: Present.`,
        category: 'attendance',
        actionUrl: '#/employee/attendance'
      });

      saveStorage(STORAGE_KEYS.EMPLOYEES, this.employees);
      saveStorage(STORAGE_KEYS.ATTENDANCE, this.attendance);

      // Refresh from Supabase to reflect database values
      await this.syncAttendanceFromSupabase(targetEmpId);
      this.notify('attendance_updated', { user, attendance: this.attendance });

      return { action: 'punch_in', success: true, time: timeStr };
    } else {
      // --- PUNCH OUT ACTION ---
      const checkInTime = existingToday.check_in || '09:00 AM';
      const calculatedHours = this.calculateWorkHours(checkInTime, timeStr, todayStr);
      console.log(`Punching out ${targetEmpId} at ${timeStr}. Calculated work_hours: ${calculatedHours}`);

      try {
        const updateQuery = supabase
          .from('attendance')
          .update({
            check_out: timeStr,
            work_hours: calculatedHours,
            status: 'Present'
          });

        if (existingToday.id) {
          updateQuery.eq('id', existingToday.id);
        } else {
          updateQuery.eq('employee_id', targetEmpId).eq('date', todayStr);
        }

        const { data: updated, error: updateError } = await updateQuery.select();

        if (updateError) {
          console.error('Supabase Punch Out Update Error:', updateError);
          toast.error(`Punch Out Error: ${updateError.message || 'Database update failed'}`);
        } else {
          console.log('Supabase Punch Out Success:', updated);
        }
      } catch (err) {
        console.error('Unexpected Punch Out Error:', err);
        toast.error(`Punch Out Error: ${err.message || err}`);
      }

      // Update local state and notification
      user.checkInStatus = {
        isCheckedIn: false,
        checkInTime: checkInTime,
        checkOutTime: timeStr,
        workingHours: `${calculatedHours} hrs`
      };

      const localToday = this.attendance.find(a => a.employeeId === targetEmpId && a.date === todayStr);
      if (localToday) {
        localToday.checkOut = timeStr;
        localToday.hours = `${calculatedHours} hrs`;
      }

      this.addNotification({
        title: 'Check-Out Recorded',
        message: `You punched out at ${timeStr}. Total time logged today: ${calculatedHours} hrs.`,
        category: 'attendance',
        actionUrl: '#/employee/attendance'
      });

      saveStorage(STORAGE_KEYS.EMPLOYEES, this.employees);
      saveStorage(STORAGE_KEYS.ATTENDANCE, this.attendance);

      // Refresh from Supabase to reflect database values
      await this.syncAttendanceFromSupabase(targetEmpId);
      this.notify('attendance_updated', { user, attendance: this.attendance });

      return { action: 'punch_out', success: true, time: timeStr, workHours: calculatedHours };
    }
  }

  togglePunch() {
    return this.togglePunchSupabase();
  }

  // Leave Management
  applyLeave(leaveData) {
    const user = this.getCurrentUser();
    const newId = `LR-${new Date().getFullYear()}-${String(this.leaves.length + 101).padStart(3, '0')}`;
    const todayStr = new Date().toISOString().split('T')[0];

    const newRequest = {
      id: newId,
      employeeId: user.id,
      employeeName: user.name,
      department: user.department,
      avatar: user.avatar,
      leaveType: leaveData.leaveType,
      typeKey: leaveData.typeKey,
      startDate: leaveData.startDate,
      endDate: leaveData.endDate,
      daysCount: parseFloat(leaveData.daysCount) || 1,
      isHalfDay: !!leaveData.isHalfDay,
      halfDayType: leaveData.halfDayType || '',
      reason: leaveData.reason,
      appliedOn: todayStr,
      status: 'Pending',
      approver: user.manager?.name || 'Sarah Jenkins',
      remarks: ''
    };

    this.leaves.unshift(newRequest);
    saveStorage(STORAGE_KEYS.LEAVES, this.leaves);

    // Add notification
    this.addNotification({
      title: 'Leave Request Submitted',
      message: `Your ${newRequest.leaveType} request for ${newRequest.daysCount} day(s) from ${newRequest.startDate} has been sent for approval.`,
      category: 'leave',
      actionUrl: '#/employee/leave'
    });

    this.notify('leave_applied', { leave: newRequest });
    return newRequest;
  }

  updateLeaveStatus(leaveId, newStatus, remarks = '') {
    const leave = this.leaves.find(l => l.id === leaveId);
    if (!leave) return null;

    leave.status = newStatus;
    leave.remarks = remarks;

    // If approved, deduct leave balance from employee
    if (newStatus === 'Approved') {
      const emp = this.employees.find(e => e.id === leave.employeeId);
      if (emp && emp.leaveBalances && emp.leaveBalances[leave.typeKey]) {
        const bal = emp.leaveBalances[leave.typeKey];
        bal.used = (bal.used || 0) + leave.daysCount;
        bal.remaining = Math.max(0, bal.total - bal.used);
        saveStorage(STORAGE_KEYS.EMPLOYEES, this.employees);
      }
    }

    saveStorage(STORAGE_KEYS.LEAVES, this.leaves);

    // Notify employee
    this.addNotification({
      title: `Leave Request ${newStatus}`,
      message: `Your leave request (${leave.id}) for ${leave.startDate} to ${leave.endDate} was ${newStatus.toLowerCase()} by ${this.getCurrentUser().name}. ${remarks ? `Remarks: "${remarks}"` : ''}`,
      category: 'leave',
      actionUrl: '#/employee/leave'
    });

    this.notify('leave_status_updated', { leave });
    return leave;
  }

  cancelLeave(leaveId) {
    const leave = this.leaves.find(l => l.id === leaveId);
    if (!leave || leave.status !== 'Pending') return false;

    leave.status = 'Cancelled';
    saveStorage(STORAGE_KEYS.LEAVES, this.leaves);

    this.addNotification({
      title: 'Leave Request Cancelled',
      message: `You cancelled leave request ${leave.id}.`,
      category: 'leave',
      actionUrl: '#/employee/leave'
    });

    this.notify('leave_status_updated', { leave });
    return true;
  }

  // Employee Directory
  addEmployee(empData) {
    const idNum = this.employees.length + 101;
    const newId = `EMP-${String(idNum).padStart(4, '0')}`;
    const ctc = parseFloat(empData.ctc) || 120000;
    const monthlyGross = Math.round(ctc / 12);
    const basic = Math.round(monthlyGross * 0.5);
    const hra = Math.round(basic * 0.5);
    const specialAllowance = monthlyGross - basic - hra;
    const pf = Math.round(basic * 0.12);
    const professionalTax = 200;
    const incomeTax = Math.round(monthlyGross * 0.15);
    const healthInsurance = 250;
    const netPay = monthlyGross - pf - professionalTax - incomeTax - healthInsurance;

    const newEmp = {
      id: newId,
      name: empData.name,
      email: empData.email || `${empData.name.toLowerCase().replace(/\s+/g, '.')}@dayflow.io`,
      avatar: empData.avatar || `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80`,
      role: empData.role || 'employee',
      department: empData.department || 'Engineering',
      designation: empData.designation || 'Specialist',
      level: empData.level || 'L3 • Specialist',
      joinDate: empData.joinDate || new Date().toISOString().split('T')[0],
      location: empData.location || 'San Francisco, CA (HQ)',
      phone: empData.phone || '+1 (555) 000-0000',
      gender: empData.gender || 'Not specified',
      dob: empData.dob || '1995-01-01',
      bloodGroup: empData.bloodGroup || 'O+',
      manager: {
        id: 'EMP-0105',
        name: empData.managerName || 'Marcus Vance',
        designation: 'Department Head'
      },
      emergencyContact: {
        name: empData.emergencyName || 'Primary Contact',
        relation: empData.emergencyRelation || 'Family',
        phone: empData.emergencyPhone || '+1 (555) 999-9999'
      },
      salary: {
        ctc,
        monthlyGross,
        basic,
        hra,
        specialAllowance,
        performanceBonus: 800,
        pf,
        professionalTax,
        incomeTax,
        healthInsurance,
        netPay
      },
      leaveBalances: {
        pl: { total: 18, used: 0, remaining: 18, label: 'Paid Leave (PL)' },
        cl: { total: 8, used: 0, remaining: 8, label: 'Casual Leave (CL)' },
        sl: { total: 10, used: 0, remaining: 10, label: 'Sick Leave (SL)' },
        compOff: { total: 2, used: 0, remaining: 2, label: 'Compensatory Off' }
      },
      skills: empData.skills || ['Communication', 'Teamwork', 'Project Management'],
      status: 'Active',
      workStatus: 'In Office',
      checkInStatus: { isCheckedIn: false, checkInTime: null, checkOutTime: null, workingHours: '0h 00m' }
    };

    this.employees.unshift(newEmp);
    saveStorage(STORAGE_KEYS.EMPLOYEES, this.employees);

    this.addNotification({
      title: 'New Team Member Onboarded',
      message: `${newEmp.name} has joined as ${newEmp.designation} in ${newEmp.department}.`,
      category: 'announcement',
      actionUrl: '#/admin/employees'
    });

    this.notify('employee_added', { employee: newEmp });
    return newEmp;
  }

  updateEmployee(id, fields) {
    const emp = this.employees.find(e => e.id === id);
    if (!emp) return null;

    Object.assign(emp, fields);
    saveStorage(STORAGE_KEYS.EMPLOYEES, this.employees);
    this.notify('employee_updated', { employee: emp });
    return emp;
  }

  // Payroll Processing
  processPayrollRun(month, year) {
    const totalEmployees = this.employees.length;
    let totalGross = 0;
    let totalDeductions = 0;
    let totalNet = 0;

    this.employees.forEach(emp => {
      const gross = emp.salary?.monthlyGross || 10000;
      const net = emp.salary?.netPay || 7500;
      const deductions = gross - net;
      totalGross += gross;
      totalDeductions += deductions;
      totalNet += net;
    });

    const newRun = {
      id: `PAY-${year}-${month.substring(0, 3).toUpperCase()}`,
      month,
      year: parseInt(year),
      disbursementDate: new Date().toISOString().split('T')[0],
      totalEmployees,
      totalGross,
      totalDeductions,
      totalNetDisbursed: totalNet,
      status: 'Completed',
      processedBy: this.getCurrentUser().name,
      bankRef: `ACH-US-${year}-${Math.floor(100000 + Math.random() * 900000)}`
    };

    // Avoid duplicate run for same month/year
    this.payroll = this.payroll.filter(p => !(p.month === month && p.year === parseInt(year)));
    this.payroll.unshift(newRun);
    saveStorage(STORAGE_KEYS.PAYROLL, this.payroll);

    this.addNotification({
      title: `Payroll Disbursed for ${month} ${year}`,
      message: `Payroll run completed for ${totalEmployees} employees. Total disbursed: $${totalNet.toLocaleString()}.`,
      category: 'payroll',
      actionUrl: '#/admin/payroll'
    });

    this.notify('payroll_processed', { run: newRun });
    return newRun;
  }

  // Notifications
  addNotification(notifData) {
    const newNotif = {
      id: `NOTIF-${Date.now()}`,
      title: notifData.title,
      message: notifData.message,
      category: notifData.category || 'announcement',
      date: 'Just now',
      read: false,
      actionUrl: notifData.actionUrl || '#/employee/dashboard'
    };
    this.notifications.unshift(newNotif);
    saveStorage(STORAGE_KEYS.NOTIFICATIONS, this.notifications);
    this.notify('notification_added', { notification: newNotif });
    return newNotif;
  }

  markNotificationRead(id) {
    const notif = this.notifications.find(n => n.id === id);
    if (notif) {
      notif.read = true;
      saveStorage(STORAGE_KEYS.NOTIFICATIONS, this.notifications);
      this.notify('notifications_updated', { notifications: this.notifications });
    }
  }

  markAllNotificationsRead() {
    this.notifications.forEach(n => { n.read = true; });
    saveStorage(STORAGE_KEYS.NOTIFICATIONS, this.notifications);
    this.notify('notifications_updated', { notifications: this.notifications });
  }

  // Announcements
  addAnnouncement(announcementData) {
    const newAnn = {
      id: `ANN-${Date.now()}`,
      title: announcementData.title,
      author: `${this.getCurrentUser().name} (${this.getCurrentUser().designation})`,
      date: new Date().toISOString().split('T')[0],
      badge: announcementData.badge || 'General',
      content: announcementData.content
    };
    this.announcements.unshift(newAnn);
    saveStorage(STORAGE_KEYS.ANNOUNCEMENTS, this.announcements);

    this.addNotification({
      title: `New Company Announcement: ${newAnn.title}`,
      message: newAnn.content.substring(0, 80) + '...',
      category: 'announcement',
      actionUrl: '#/employee/dashboard'
    });

    this.notify('announcement_added', { announcement: newAnn });
    return newAnn;
  }

  resetToDefaults() {
    localStorage.clear();
    this.init();
    this.notify('state_reset', {});
  }
}

export const state = new StateStore();
