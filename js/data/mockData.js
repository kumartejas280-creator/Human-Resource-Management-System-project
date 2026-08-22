// Dayflow Enterprise HRMS - Mock Dataset (Leaves, Attendance Logs, Payroll Runs, Announcements, Notifications)

export const initialLeaveRequests = [
  {
    id: 'LR-2026-089',
    employeeId: 'EMP-0101',
    employeeName: 'Alex Morgan',
    department: 'Engineering',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    leaveType: 'Paid Leave (PL)',
    typeKey: 'pl',
    startDate: '2026-08-28',
    endDate: '2026-08-29',
    daysCount: 2,
    isHalfDay: false,
    reason: 'Family visit and attending a family celebration in Los Angeles.',
    appliedOn: '2026-08-20',
    status: 'Pending',
    approver: 'Marcus Vance',
    remarks: ''
  },
  {
    id: 'LR-2026-088',
    employeeId: 'EMP-0103',
    employeeName: 'David Chen',
    department: 'Design',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    leaveType: 'Casual Leave (CL)',
    typeKey: 'cl',
    startDate: '2026-08-25',
    endDate: '2026-08-25',
    daysCount: 1,
    isHalfDay: true,
    halfDayType: 'First Half (09:00 AM - 01:00 PM)',
    reason: 'Scheduled apartment maintenance and utility inspection.',
    appliedOn: '2026-08-19',
    status: 'Pending',
    approver: 'Sarah Jenkins',
    remarks: ''
  },
  {
    id: 'LR-2026-087',
    employeeId: 'EMP-0104',
    employeeName: 'Priya Sharma',
    department: 'Engineering',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    leaveType: 'Sick Leave (SL)',
    typeKey: 'sl',
    startDate: '2026-08-24',
    endDate: '2026-08-25',
    daysCount: 2,
    isHalfDay: false,
    reason: 'Severe seasonal flu and doctor prescribed home rest.',
    appliedOn: '2026-08-21',
    status: 'Pending',
    approver: 'Marcus Vance',
    remarks: ''
  },
  {
    id: 'LR-2026-084',
    employeeId: 'EMP-0108',
    employeeName: 'Rachel Adams',
    department: 'Sales',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
    leaveType: 'Paid Leave (PL)',
    typeKey: 'pl',
    startDate: '2026-08-18',
    endDate: '2026-08-22',
    daysCount: 5,
    isHalfDay: false,
    reason: 'Annual summer vacation trip.',
    appliedOn: '2026-08-05',
    status: 'Approved',
    approver: 'Sarah Jenkins',
    remarks: 'Approved. All target pipeline handoffs completed.'
  },
  {
    id: 'LR-2026-079',
    employeeId: 'EMP-0101',
    employeeName: 'Alex Morgan',
    department: 'Engineering',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    leaveType: 'Sick Leave (SL)',
    typeKey: 'sl',
    startDate: '2026-07-14',
    endDate: '2026-07-15',
    daysCount: 2,
    isHalfDay: false,
    reason: 'Dental surgery and post-op recovery.',
    appliedOn: '2026-07-13',
    status: 'Approved',
    approver: 'Marcus Vance',
    remarks: 'Approved. Get well soon!'
  },
  {
    id: 'LR-2026-071',
    employeeId: 'EMP-0106',
    employeeName: 'Elena Rostova',
    department: 'Marketing',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    leaveType: 'Casual Leave (CL)',
    typeKey: 'cl',
    startDate: '2026-06-22',
    endDate: '2026-06-23',
    daysCount: 2,
    isHalfDay: false,
    reason: 'Travel for university alumni summit.',
    appliedOn: '2026-06-18',
    status: 'Approved',
    approver: 'Sarah Jenkins',
    remarks: 'Approved.'
  },
  {
    id: 'LR-2026-065',
    employeeId: 'EMP-0101',
    employeeName: 'Alex Morgan',
    department: 'Engineering',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    leaveType: 'Compensatory Off',
    typeKey: 'compOff',
    startDate: '2026-05-18',
    endDate: '2026-05-18',
    daysCount: 1,
    isHalfDay: false,
    reason: 'Worked on Saturday during Q2 infra migration.',
    appliedOn: '2026-05-10',
    status: 'Approved',
    approver: 'Marcus Vance',
    remarks: 'Approved. Thank you for the weekend support!'
  }
];

export const initialAttendanceRecords = [
  { id: 'ATT-2026-08-22-01', date: '2026-08-22', employeeId: 'EMP-0101', employeeName: 'Alex Morgan', department: 'Engineering', checkIn: '09:05 AM', checkOut: '05:30 PM', hours: '8.25 hrs', status: 'Present', location: 'Office' },
  { id: 'ATT-2026-08-22-02', date: '2026-08-22', employeeId: 'EMP-0102', employeeName: 'Sarah Jenkins', department: 'People & HR', checkIn: '08:45 AM', checkOut: '--:--', hours: '6.1 hrs', status: 'Present', location: 'Office' },
  { id: 'ATT-2026-08-22-03', date: '2026-08-22', employeeId: 'EMP-0103', employeeName: 'David Chen', department: 'Design', checkIn: '09:00 AM', checkOut: '--:--', hours: '5.9 hrs', status: 'Present', location: 'Remote (WFH)' },
  { id: 'ATT-2026-08-22-04', date: '2026-08-22', employeeId: 'EMP-0104', employeeName: 'Priya Sharma', department: 'Engineering', checkIn: '08:30 AM', checkOut: '--:--', hours: '6.4 hrs', status: 'Present', location: 'Office' },
  { id: 'ATT-2026-08-22-05', date: '2026-08-22', employeeId: 'EMP-0105', employeeName: 'Marcus Vance', department: 'Engineering', checkIn: '08:15 AM', checkOut: '--:--', hours: '6.6 hrs', status: 'Present', location: 'Office' },
  { id: 'ATT-2026-08-22-06', date: '2026-08-22', employeeId: 'EMP-0106', employeeName: 'Elena Rostova', department: 'Marketing', checkIn: '09:48 AM', checkOut: '--:--', hours: '5.2 hrs', status: 'Late', location: 'Office' },
  { id: 'ATT-2026-08-22-07', date: '2026-08-22', employeeId: 'EMP-0107', employeeName: 'Jordan Taylor', department: 'Finance', checkIn: '08:50 AM', checkOut: '--:--', hours: '6.0 hrs', status: 'Present', location: 'Office' },
  { id: 'ATT-2026-08-22-08', date: '2026-08-22', employeeId: 'EMP-0108', employeeName: 'Rachel Adams', department: 'Sales', checkIn: '--:--', checkOut: '--:--', hours: '0.0 hrs', status: 'On Leave', location: '--' },
  { id: 'ATT-2026-08-22-09', date: '2026-08-22', employeeId: 'EMP-0109', employeeName: 'Kevin Patel', department: 'Engineering', checkIn: '09:05 AM', checkOut: '--:--', hours: '5.8 hrs', status: 'Present', location: 'Office' },
  { id: 'ATT-2026-08-22-10', date: '2026-08-22', employeeId: 'EMP-0110', employeeName: 'Chloe Dubois', department: 'Design', checkIn: '09:20 AM', checkOut: '--:--', hours: '5.5 hrs', status: 'Present', location: 'Office' },
  { id: 'ATT-2026-08-22-11', date: '2026-08-22', employeeId: 'EMP-0111', employeeName: 'Samuel Wright', department: 'People & HR', checkIn: '08:55 AM', checkOut: '--:--', hours: '6.0 hrs', status: 'Present', location: 'Office' },
  { id: 'ATT-2026-08-22-12', date: '2026-08-22', employeeId: 'EMP-0112', employeeName: 'Carlos Gomez', department: 'Sales', checkIn: '09:10 AM', checkOut: '--:--', hours: '5.7 hrs', status: 'Present', location: 'Office' },

  // Historical records for Alex Morgan (EMP-0101)
  { id: 'ATT-2026-08-21-01', date: '2026-08-21', employeeId: 'EMP-0101', employeeName: 'Alex Morgan', department: 'Engineering', checkIn: '09:02 AM', checkOut: '06:15 PM', hours: '9.2 hrs', status: 'Present', location: 'Office' },
  { id: 'ATT-2026-08-20-01', date: '2026-08-20', employeeId: 'EMP-0101', employeeName: 'Alex Morgan', department: 'Engineering', checkIn: '09:15 AM', checkOut: '06:30 PM', hours: '9.2 hrs', status: 'Present', location: 'Office' },
  { id: 'ATT-2026-08-19-01', date: '2026-08-19', employeeId: 'EMP-0101', employeeName: 'Alex Morgan', department: 'Engineering', checkIn: '08:55 AM', checkOut: '05:45 PM', hours: '8.8 hrs', status: 'Present', location: 'Remote (WFH)' },
  { id: 'ATT-2026-08-18-01', date: '2026-08-18', employeeId: 'EMP-0101', employeeName: 'Alex Morgan', department: 'Engineering', checkIn: '09:40 AM', checkOut: '06:20 PM', hours: '8.6 hrs', status: 'Late', location: 'Office' },
  { id: 'ATT-2026-08-17-01', date: '2026-08-17', employeeId: 'EMP-0101', employeeName: 'Alex Morgan', department: 'Engineering', checkIn: '09:00 AM', checkOut: '06:00 PM', hours: '9.0 hrs', status: 'Present', location: 'Office' },
  { id: 'ATT-2026-08-14-01', date: '2026-08-14', employeeId: 'EMP-0101', employeeName: 'Alex Morgan', department: 'Engineering', checkIn: '08:50 AM', checkOut: '05:30 PM', hours: '8.6 hrs', status: 'Present', location: 'Office' },
  { id: 'ATT-2026-08-13-01', date: '2026-08-13', employeeId: 'EMP-0101', employeeName: 'Alex Morgan', department: 'Engineering', checkIn: '09:05 AM', checkOut: '06:10 PM', hours: '9.0 hrs', status: 'Present', location: 'Remote (WFH)' },
  { id: 'ATT-2026-08-12-01', date: '2026-08-12', employeeId: 'EMP-0101', employeeName: 'Alex Morgan', department: 'Engineering', checkIn: '09:10 AM', checkOut: '06:05 PM', hours: '8.9 hrs', status: 'Present', location: 'Office' },
  { id: 'ATT-2026-08-11-01', date: '2026-08-11', employeeId: 'EMP-0101', employeeName: 'Alex Morgan', department: 'Engineering', checkIn: '08:58 AM', checkOut: '06:00 PM', hours: '9.0 hrs', status: 'Present', location: 'Office' },
  { id: 'ATT-2026-08-10-01', date: '2026-08-10', employeeId: 'EMP-0101', employeeName: 'Alex Morgan', department: 'Engineering', checkIn: '09:35 AM', checkOut: '06:15 PM', hours: '8.6 hrs', status: 'Late', location: 'Office' }
];

export const initialPayrollRuns = [
  {
    id: 'PAY-2026-07',
    month: 'July',
    year: 2026,
    disbursementDate: '2026-07-31',
    totalEmployees: 12,
    totalGross: 161831,
    totalDeductions: 38814,
    totalNetDisbursed: 123017,
    status: 'Completed',
    processedBy: 'Sarah Jenkins',
    bankRef: 'ACH-US-2026-789012'
  },
  {
    id: 'PAY-2026-06',
    month: 'June',
    year: 2026,
    disbursementDate: '2026-06-30',
    totalEmployees: 12,
    totalGross: 161831,
    totalDeductions: 38814,
    totalNetDisbursed: 123017,
    status: 'Completed',
    processedBy: 'Sarah Jenkins',
    bankRef: 'ACH-US-2026-678901'
  },
  {
    id: 'PAY-2026-05',
    month: 'May',
    year: 2026,
    disbursementDate: '2026-05-29',
    totalEmployees: 11,
    totalGross: 152665,
    totalDeductions: 36615,
    totalNetDisbursed: 116050,
    status: 'Completed',
    processedBy: 'Sarah Jenkins',
    bankRef: 'ACH-US-2026-567890'
  }
];

export const initialAnnouncements = [
  {
    id: 'ANN-01',
    title: 'Annual Company Retreat 2026 — Lake Tahoe!',
    author: 'Sarah Jenkins (Head of People)',
    date: '2026-08-15',
    badge: 'Event',
    content: 'We are thrilled to announce that Dayflow Annual Team Retreat will take place in Lake Tahoe from October 14-17! Travel bookings will open next week via the Dayflow Perks portal.'
  },
  {
    id: 'ANN-02',
    title: 'Q3 Wellness Day & Extended Holiday Weekend',
    author: 'People Operations',
    date: '2026-08-10',
    badge: 'Policy',
    content: 'Reminder: Friday, September 4th is a designated company-wide Recharge Wellness Day leading into Labor Day weekend. Enjoy the 4-day break!'
  },
  {
    id: 'ANN-03',
    title: 'New $500 AI Learning & Tool Stipend',
    author: 'Marcus Vance (VP Engineering)',
    date: '2026-08-01',
    badge: 'Benefit',
    content: 'All team members across all departments are eligible for a $500 annual stipend for AI developer tools, ChatGPT Plus, GitHub Copilot, and Claude subscriptions.'
  }
];

export const initialNotifications = [
  {
    id: 'NOTIF-01',
    title: 'Leave Request Received',
    message: 'Your leave application for Aug 28-29 has been submitted to Marcus Vance for review.',
    category: 'leave',
    date: '2 hours ago',
    read: false,
    actionUrl: '#/employee/leave'
  },
  {
    id: 'NOTIF-02',
    title: 'July 2026 Payslip Ready',
    message: 'Your salary payslip for July 2026 has been generated and is ready for download.',
    category: 'payroll',
    date: '3 days ago',
    read: false,
    actionUrl: '#/employee/payroll'
  },
  {
    id: 'NOTIF-03',
    title: 'Upcoming Public Holiday',
    message: 'Labor Day is coming up on Monday, September 7th, 2026. Dayflow offices will be closed.',
    category: 'announcement',
    date: '1 week ago',
    read: true,
    actionUrl: '#/employee/dashboard'
  },
  {
    id: 'NOTIF-04',
    title: 'Biometric Check-In Confirmed',
    message: 'Check-in recorded at 09:05 AM today. Have a productive day, Alex!',
    category: 'attendance',
    date: '5 hours ago',
    read: true,
    actionUrl: '#/employee/attendance'
  }
];
