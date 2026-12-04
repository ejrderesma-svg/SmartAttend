export const students = [
  { id: 'STU-1001', name: 'Alex Santos', section: 'BSIT 2A', email: 'alex@example.com' },
  { id: 'STU-1002', name: 'Jamie Cruz', section: 'BSIT 2A', email: 'jamie@example.com' },
  { id: 'STU-1003', name: 'Taylor Reyes', section: 'BSIT 2B', email: 'taylor@example.com' },
];

export const initialAttendance = [
  { id: 'ATT-001', studentId: 'STU-1001', studentName: 'Alex Santos', date: '2026-11-20', time: '08:00 AM', status: 'Present' },
  { id: 'ATT-002', studentId: 'STU-1002', studentName: 'Jamie Cruz', date: '2026-11-20', time: '08:12 AM', status: 'Late' },
];

export const fees = [
  { id: 'FEE-001', name: 'School Activity Fee', amount: 150, dueDate: '2026-11-30' },
  { id: 'FEE-002', name: 'School Event Fee', amount: 100, dueDate: '2026-12-05' },
];

export const initialPayments = [
  { id: 'PAY-001', studentId: 'STU-1001', studentName: 'Alex Santos', feeName: 'School Activity Fee', amount: 150, date: '2026-11-18', status: 'Paid' },
];
