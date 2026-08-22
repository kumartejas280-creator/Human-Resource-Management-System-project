// Dayflow Enterprise HRMS - Chart.js Helper Utilities

export const chartHelper = {
  activeCharts: {},

  destroy(canvasId) {
    if (this.activeCharts[canvasId]) {
      this.activeCharts[canvasId].destroy();
      delete this.activeCharts[canvasId];
    }
  },

  // Employee Weekly Attendance Hours Bar Chart
  renderWeeklyAttendance(canvasId, data = [8.8, 9.2, 8.6, 9.0, 5.7]) {
    this.destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    this.activeCharts[canvasId] = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Today (Fri)'],
        datasets: [
          {
            label: 'Hours Logged',
            data,
            backgroundColor: (context) => {
              const val = context.raw;
              if (context.dataIndex === 4) return 'rgba(79, 70, 229, 0.9)'; // Today
              return val >= 8 ? 'rgba(99, 102, 241, 0.75)' : 'rgba(245, 158, 11, 0.75)';
            },
            borderRadius: 8,
            borderSkipped: false,
            maxBarThickness: 36
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#0F172A',
            padding: 10,
            cornerRadius: 8,
            titleFont: { family: 'Sora', size: 12 },
            bodyFont: { family: 'Inter', size: 12 },
            callbacks: {
              label: (context) => `${context.raw} working hours`
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { font: { family: 'Inter', size: 11 }, color: '#64748B' }
          },
          y: {
            min: 0,
            max: 12,
            grid: { color: '#F1F5F9' },
            ticks: {
              stepSize: 2,
              font: { family: 'Inter', size: 11 },
              color: '#64748B',
              callback: (val) => `${val}h`
            }
          }
        }
      }
    });
  },

  // Admin 30-Day Attendance Trend Line Chart
  renderAttendanceTrend(canvasId) {
    this.destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const days = ['Aug 1', 'Aug 4', 'Aug 7', 'Aug 10', 'Aug 13', 'Aug 16', 'Aug 19', 'Aug 22'];
    const rates = [96, 94, 98, 91, 95, 97, 94, 96];

    this.activeCharts[canvasId] = new Chart(ctx, {
      type: 'line',
      data: {
        labels: days,
        datasets: [
          {
            label: 'Company Attendance Rate (%)',
            data: rates,
            borderColor: '#4F46E5',
            backgroundColor: 'rgba(79, 70, 229, 0.08)',
            fill: true,
            tension: 0.35,
            pointRadius: 4,
            pointHoverRadius: 6,
            pointBackgroundColor: '#4F46E5',
            pointBorderColor: '#FFFFFF',
            pointBorderWidth: 2
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: '#0F172A',
            padding: 10,
            cornerRadius: 8,
            titleFont: { family: 'Sora', size: 12 },
            bodyFont: { family: 'Inter', size: 12 },
            callbacks: {
              label: (context) => `Attendance: ${context.raw}%`
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { font: { family: 'Inter', size: 11 }, color: '#64748B' }
          },
          y: {
            min: 80,
            max: 100,
            grid: { color: '#F1F5F9' },
            ticks: {
              stepSize: 5,
              font: { family: 'Inter', size: 11 },
              color: '#64748B',
              callback: (val) => `${val}%`
            }
          }
        }
      }
    });
  },

  // Admin Department Headcount Doughnut Chart
  renderDepartmentDistribution(canvasId, employees = []) {
    this.destroy(canvasId);
    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    const deptCounts = {};
    employees.forEach(e => {
      deptCounts[e.department] = (deptCounts[e.department] || 0) + 1;
    });

    const labels = Object.keys(deptCounts);
    const data = Object.values(deptCounts);
    const colors = ['#4F46E5', '#0EA5E9', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899'];

    this.activeCharts[canvasId] = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels,
        datasets: [
          {
            data,
            backgroundColor: colors.slice(0, labels.length),
            borderWidth: 2,
            borderColor: '#FFFFFF',
            hoverOffset: 4
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '72%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              boxWidth: 12,
              font: { family: 'Inter', size: 11 },
              padding: 12,
              color: '#475569'
            }
          },
          tooltip: {
            backgroundColor: '#0F172A',
            padding: 10,
            cornerRadius: 8,
            titleFont: { family: 'Sora', size: 12 },
            bodyFont: { family: 'Inter', size: 12 },
            callbacks: {
              label: (context) => ` ${context.label}: ${context.raw} employees`
            }
          }
        }
      }
    });
  }
};
