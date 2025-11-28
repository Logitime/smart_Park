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
  zoneId?: string;
};

export const gates: Gate[] = [
  {
    id: 'gate_1',
    name: 'البوابة الرئيسية للدخول',
    status: 'online',
    gateStatus: 'closed',
    sensorStatus: 'clear',
    zoneId: 'zone_1'
  },
  {
    id: 'gate_2',
    name: 'البوابة الرئيسية للخروج',
    status: 'online',
    gateStatus: 'closed',
    sensorStatus: 'clear',
     zoneId: 'zone_1'
  },
  {
    id: 'gate_3',
    name: 'بوابة كبار الشخصيات',
    status: 'offline',
    gateStatus: 'closed',
    sensorStatus: 'blocked',
     zoneId: 'zone_vip'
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

export type Transaction = {
  id: string;
  ticketId: string;
  amount: number;
  paymentMethod: 'cash' | 'card';
  timestamp: string;
  cashierName: string;
};

export const transactions: Transaction[] = [
  { id: 'txn_1', ticketId: 'T-2345', amount: 25.00, paymentMethod: 'card', timestamp: '2024-05-28T14:30:00Z', cashierName: 'نورة' },
  { id: 'txn_2', ticketId: 'T-2346', amount: 15.50, paymentMethod: 'cash', timestamp: '2024-05-28T14:32:15Z', cashierName: 'نورة' },
  { id: 'txn_3', ticketId: 'T-2347', amount: 40.00, paymentMethod: 'card', timestamp: '2024-05-28T14:45:30Z', cashierName: 'محمد' },
  { id: 'txn_4', ticketId: 'T-2348', amount: 5.00, paymentMethod: 'cash', timestamp: '2024-05-28T14:50:05Z', cashierName: 'نورة' },
  { id: 'txn_5', ticketId: 'T-2349', amount: 65.25, paymentMethod: 'card', timestamp: '2024-05-28T15:01:40Z', cashierName: 'محمد' },
  { id: 'txn_6', ticketId: 'T-2350', amount: 10.00, paymentMethod: 'cash', timestamp: '2024-05-28T15:10:22Z', cashierName: 'نورة' },
  { id: 'txn_7', ticketId: 'T-2351', amount: 30.00, paymentMethod: 'card', timestamp: '2024-05-28T15:12:55Z', cashierName: 'سارة' },
];


export type CashierShift = {
  id: string;
  cashierName: string;
  shiftStart: string;
  shiftEnd: string;
  transactionsCount: number;
  cashCollected: number;
  cardCollected: number;
  totalCollected: number;
};

export const cashierShifts: CashierShift[] = [
    { id: 'shift_1', cashierName: 'نورة', shiftStart: '2024-05-28T08:00:00Z', shiftEnd: '2024-05-28T16:00:00Z', transactionsCount: 32, cashCollected: 450.50, cardCollected: 850.00, totalCollected: 1300.50 },
    { id: 'shift_2', cashierName: 'محمد', shiftStart: '2024-05-28T08:00:00Z', shiftEnd: '2024-05-28T16:00:00Z', transactionsCount: 28, cashCollected: 320.00, cardCollected: 1120.25, totalCollected: 1440.25 },
    { id: 'shift_3', cashierName: 'سارة', shiftStart: '2024-05-28T16:00:00Z', shiftEnd: '2024-05-29T00:00:00Z', transactionsCount: 41, cashCollected: 610.75, cardCollected: 980.50, totalCollected: 1591.25 },
    { id: 'shift_4', cashierName: 'عبدالله', shiftStart: '2024-05-28T16:00:00Z', shiftEnd: '2024-05-29T00:00:00Z', transactionsCount: 35, cashCollected: 550.00, cardCollected: 760.00, totalCollected: 1310.00 },
];

export type SystemUser = {
  id: string;
  name: string;
  role: 'admin' | 'cashier' | 'operator';
  email: string;
  status: 'active' | 'inactive';
};

export const systemUsers: SystemUser[] = [
    { id: 'sys_usr_1', name: 'علي الأحمد', role: 'admin', email: 'ali.admin@example.com', status: 'active' },
    { id: 'sys_usr_2', name: 'نورة', role: 'cashier', email: 'noura.c@example.com', status: 'active' },
    { id: 'sys_usr_3', name: 'محمد', role: 'cashier', email: 'mohammed.c@example.com', status: 'active' },
    { id: 'sys_usr_4', name: 'حسن', role: 'operator', email: 'hasan.o@example.com', status: 'inactive' },
];

export type Fee = {
    id: string;
    name: string;
    description: string;
    price: number;
    type: 'hourly' | 'daily' | 'subscriber';
};

export const fees: Fee[] = [
    { id: 'fee_1', name: 'سعر الساعة', description: 'للوقوف قصير الأمد', price: 10, type: 'hourly' },
    { id: 'fee_2', name: 'سعر اليوم الكامل', description: 'وقوف لمدة 24 ساعة', price: 50, type: 'daily' },
    { id: 'fee_3', name: 'اشتراك شهري', description: 'للمشتركين', price: 300, type: 'subscriber' },
];

export type Zone = {
    id: string;
    name: string;
    capacity: number;
    feeId: string;
};

export const zones: Zone[] = [
    { id: 'zone_1', name: 'المنطقة العامة', capacity: 300, feeId: 'fee_1' },
    { id: 'zone_vip', name: 'منطقة كبار الشخصيات', capacity: 50, feeId: 'fee_2' },
    { id: 'zone_emp', name: 'منطقة الموظفين', capacity: 100, feeId: 'fee_3' },
];

export type Shift = {
    id: string;
    name: string;
    startTime: string;
    endTime: string;
    days: string[];
};

export const shifts: Shift[] = [
    { id: 'shift_1', name: 'الوردية الصباحية', startTime: '08:00', endTime: '16:00', days: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'] },
    { id: 'shift_2', name: 'الوردية المسائية', startTime: '16:00', endTime: '00:00', days: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'] },
    { id: 'shift_3', name: 'وردية نهاية الأسبوع', startTime: '10:00', endTime: '22:00', days: ['الجمعة', 'السبت'] },
];
