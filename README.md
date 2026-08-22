# DayFlow HRMS

## Human Resource Management System

DayFlow HRMS is an enterprise-style Human Resource Management System designed to simplify and manage essential HR activities through a centralized web application.

The system provides separate interfaces for **HR/Admin users** and **Employees**, allowing organizations to manage employee information, attendance, leave requests, payroll, announcements, notifications, and other HR-related activities.

---

## 🚀 Features

### 👨‍💼 Admin / HR Module

- Admin Dashboard
- Employee Management
- Employee Attendance Management
- Leave Request Management
- Payroll Management
- Announcements and Notifications
- Organization Policies
- Holiday Management
- Employee Records and Details
- Attendance History
- HR Analytics and Dashboard

### 👨‍💻 Employee Module

- Employee Dashboard
- Personal Profile
- Attendance Tracking
- Attendance History
- Leave Application
- Leave Status Tracking
- Payroll Information
- Notifications
- Company Announcements
- AI Assistant

---

## 🏗️ Project Structure

```text
dayflow-hrms/
│
├── css/
│   └── styles.css
│
├── js/
│   ├── components/
│   │   ├── charts.js
│   │   ├── modal.js
│   │   ├── navbar.js
│   │   ├── payslipModal.js
│   │   ├── searchModal.js
│   │   ├── sidebar.js
│   │   └── toast.js
│   │
│   ├── data/
│   │   ├── employees.js
│   │   ├── holidays.js
│   │   ├── mockData.js
│   │   └── policies.js
│   │
│   ├── views/
│   │   ├── admin/
│   │   │   ├── attendanceView.js
│   │   │   ├── dashboardView.js
│   │   │   ├── employeesView.js
│   │   │   ├── leaveView.js
│   │   │   ├── notificationsView.js
│   │   │   └── payrollView.js
│   │   │
│   │   ├── employee/
│   │   │   ├── aiAssistantView.js
│   │   │   ├── attendanceView.js
│   │   │   ├── dashboardView.js
│   │   │   ├── leaveView.js
│   │   │   ├── notificationsView.js
│   │   │   ├── payrollView.js
│   │   │   └── profileView.js
│   │   │
│   │   └── authView.js
│   │
│   ├── app.js
│   ├── state.js
│   └── supabase.js
│
├── index.html
├── server.py
├── .gitignore
├── LICENSE
└── README.md
