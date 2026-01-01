export interface Tenant {
  id: string;
  name: string;
  email: string;
  phone: string;
  unit: string;
  leaseStart: string;
  leaseEnd: string;
  rentAmount: number;
  status: 'active' | 'inactive' | 'pending';
  avatar?: string;
}

export interface Payment {
  id: string;
  tenantId: string;
  tenantName: string;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: 'paid' | 'pending' | 'overdue';
  method?: 'stripe' | 'cash' | 'check' | 'bank_transfer';
  unit: string;
}

export interface DashboardStats {
  totalTenants: number;
  activeTenants: number;
  totalRevenue: number;
  pendingPayments: number;
  overduePayments: number;
  occupancyRate: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'tenant';
}
