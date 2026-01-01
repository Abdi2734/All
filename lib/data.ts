import { Tenant, Payment, DashboardStats } from '@/types';

export const mockTenants: Tenant[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '(555) 123-4567',
    unit: 'Unit 101',
    leaseStart: '2024-01-01',
    leaseEnd: '2025-01-01',
    rentAmount: 1500,
    status: 'active',
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    phone: '(555) 234-5678',
    unit: 'Unit 102',
    leaseStart: '2024-03-01',
    leaseEnd: '2025-03-01',
    rentAmount: 1650,
    status: 'active',
  },
  {
    id: '3',
    name: 'Michael Chen',
    email: 'mchen@email.com',
    phone: '(555) 345-6789',
    unit: 'Unit 201',
    leaseStart: '2024-02-15',
    leaseEnd: '2025-02-15',
    rentAmount: 1800,
    status: 'active',
  },
  {
    id: '4',
    name: 'Emily Davis',
    email: 'emily.davis@email.com',
    phone: '(555) 456-7890',
    unit: 'Unit 202',
    leaseStart: '2023-12-01',
    leaseEnd: '2024-12-01',
    rentAmount: 1700,
    status: 'active',
  },
  {
    id: '5',
    name: 'David Martinez',
    email: 'david.m@email.com',
    phone: '(555) 567-8901',
    unit: 'Unit 301',
    leaseStart: '2024-04-01',
    leaseEnd: '2025-04-01',
    rentAmount: 1900,
    status: 'active',
  },
  {
    id: '6',
    name: 'Lisa Anderson',
    email: 'lisa.a@email.com',
    phone: '(555) 678-9012',
    unit: 'Unit 302',
    leaseStart: '2024-05-01',
    leaseEnd: '2025-05-01',
    rentAmount: 1750,
    status: 'pending',
  },
];

export const mockPayments: Payment[] = [
  {
    id: 'p1',
    tenantId: '1',
    tenantName: 'John Smith',
    unit: 'Unit 101',
    amount: 1500,
    dueDate: '2025-01-01',
    paidDate: '2024-12-28',
    status: 'paid',
    method: 'stripe',
  },
  {
    id: 'p2',
    tenantId: '2',
    tenantName: 'Sarah Johnson',
    unit: 'Unit 102',
    amount: 1650,
    dueDate: '2025-01-01',
    status: 'pending',
  },
  {
    id: 'p3',
    tenantId: '3',
    tenantName: 'Michael Chen',
    unit: 'Unit 201',
    amount: 1800,
    dueDate: '2025-01-01',
    paidDate: '2025-01-01',
    status: 'paid',
    method: 'bank_transfer',
  },
  {
    id: 'p4',
    tenantId: '4',
    tenantName: 'Emily Davis',
    unit: 'Unit 202',
    amount: 1700,
    dueDate: '2024-12-01',
    status: 'overdue',
  },
  {
    id: 'p5',
    tenantId: '5',
    tenantName: 'David Martinez',
    unit: 'Unit 301',
    amount: 1900,
    dueDate: '2025-01-01',
    status: 'pending',
  },
  {
    id: 'p6',
    tenantId: '6',
    tenantName: 'Lisa Anderson',
    unit: 'Unit 302',
    amount: 1750,
    dueDate: '2025-01-01',
    status: 'pending',
  },
  {
    id: 'p7',
    tenantId: '1',
    tenantName: 'John Smith',
    unit: 'Unit 101',
    amount: 1500,
    dueDate: '2024-12-01',
    paidDate: '2024-11-28',
    status: 'paid',
    method: 'stripe',
  },
  {
    id: 'p8',
    tenantId: '2',
    tenantName: 'Sarah Johnson',
    unit: 'Unit 102',
    amount: 1650,
    dueDate: '2024-12-01',
    paidDate: '2024-12-01',
    status: 'paid',
    method: 'stripe',
  },
];

export const calculateDashboardStats = (): DashboardStats => {
  const totalTenants = mockTenants.length;
  const activeTenants = mockTenants.filter(t => t.status === 'active').length;
  const totalRevenue = mockPayments
    .filter(p => p.status === 'paid')
    .reduce((sum, p) => sum + p.amount, 0);
  const pendingPayments = mockPayments.filter(p => p.status === 'pending').length;
  const overduePayments = mockPayments.filter(p => p.status === 'overdue').length;
  const occupancyRate = (activeTenants / totalTenants) * 100;

  return {
    totalTenants,
    activeTenants,
    totalRevenue,
    pendingPayments,
    overduePayments,
    occupancyRate,
  };
};
