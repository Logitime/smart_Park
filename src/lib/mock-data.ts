export type Parker = {
  id: string;
  name: string;
  email: string;
  plateNumber: string;
  spotNumber: string;
  status: 'active' | 'inactive' | 'pending';
  accountBalance: number;
  lastPaymentDate: string;
  nextDueDate: string;
};

export const parkers: Parker[] = [
  {
    id: 'usr_1',
    name: 'أحمد المحمد',
    email: 'ahmad.m@example.com',
    plateNumber: 'د ط ح 123',
    spotNumber: 'A-101',
    status: 'active',
    accountBalance: 0,
    lastPaymentDate: '2024-05-01',
    nextDueDate: '2024-06-01',
  },
  {
    id: 'usr_2',
    name: 'فاطمة الزهراء',
    email: 'fatima.z@example.com',
    plateNumber: 'ب ق ر 456',
    spotNumber: 'B-205',
    status: 'active',
    accountBalance: -50,
    lastPaymentDate: '2024-04-15',
    nextDueDate: '2024-05-15',
  },
  {
    id: 'usr_3',
    name: 'خالد عبد الله',
    email: 'khalid.a@example.com',
    plateNumber: 'س ي ن 789',
    spotNumber: 'A-102',
    status: 'inactive',
    accountBalance: 0,
    lastPaymentDate: '2023-12-01',
    nextDueDate: 'N/A',
  },
  {
    id: 'usr_4',
    name: 'مريم علي',
    email: 'maryam.ali@example.com',
    plateNumber: 'ج ه و 321',
    spotNumber: 'C-301',
    status: 'pending',
    accountBalance: 100,
    lastPaymentDate: 'N/A',
    nextDueDate: '2024-05-20',
  },
];

export type Gate = {
  id: string;
  name: string;
  status: 'online' | 'offline';
  gateStatus: 'open' | 'closed';
  sensorStatus: 'clear' | 'blocked';
};

export const gates: Gate[] = [
  {
    id: 'gate_1',
    name: 'البوابة الرئيسية للدخول',
    status: 'online',
    gateStatus: 'closed',
    sensorStatus: 'clear',
  },
  {
    id: 'gate_2',
    name: 'البوابة الرئيسية للخروج',
    status: 'online',
    gateStatus: 'closed',
    sensorStatus: 'clear',
  },
  {
    id: 'gate_3',
    name: 'بوابة كبار الشخصيات',
    status: 'offline',
    gateStatus: 'closed',
    sensorStatus: 'blocked',
  },
];

export const occupancyData = [
  { time: '00:00', occupancy: 15 },
  { time: '02:00', occupancy: 10 },
  { time: '04:00', occupancy: 8 },
  { time: '06:00', occupancy: 25 },
  { time: '08:00', occupancy: 60 },
  { time: '10:00', occupancy: 80 },
  { time: '12:00', occupancy: 95 },
  { time: '14:00', occupancy: 85 },
  { time: '16:00', occupancy: 75 },
  { time: '18:00', occupancy: 90 },
  { time: '20:00', occupancy: 65 },
  { time: '22:00', occupancy: 40 },
];
