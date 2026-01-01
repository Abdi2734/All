'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { StatsCard } from '@/components/dashboard/StatsCard';
import { PaymentsTable } from '@/components/dashboard/PaymentsTable';
import { TenantsTable } from '@/components/dashboard/TenantsTable';
import { mockPayments, mockTenants, calculateDashboardStats } from '@/lib/data';
import { Users, DollarSign, AlertCircle, TrendingUp, Home, Clock } from 'lucide-react';
import { Payment } from '@/types';

export default function AdminDashboard() {
  const [stats, setStats] = useState(calculateDashboardStats());
  const [payments, setPayments] = useState(mockPayments);
  const [tenants, setTenants] = useState(mockTenants);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [activeTab, setActiveTab] = useState<'overview' | 'tenants' | 'payments'>('overview');

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(calculateDashboardStats());
      setLastUpdate(new Date());
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const overduePayments = payments.filter(p => p.status === 'overdue');
  const pendingPayments = payments.filter(p => p.status === 'pending');
  const recentPayments = payments.slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-sm text-gray-500 mt-1">
                Last updated: {lastUpdate.toLocaleTimeString()}
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Clock size={16} />
              <span>Real-time monitoring active</span>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('overview')}
              className={`${
                activeTab === 'overview'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('tenants')}
              className={`${
                activeTab === 'tenants'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}
            >
              Tenants
            </button>
            <button
              onClick={() => setActiveTab('payments')}
              className={`${
                activeTab === 'payments'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}
            >
              Payments
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <StatsCard
                title="Total Tenants"
                value={stats.totalTenants}
                icon={Users}
                iconColor="text-blue-600"
              />
              <StatsCard
                title="Active Tenants"
                value={stats.activeTenants}
                icon={Home}
                iconColor="text-green-600"
              />
              <StatsCard
                title="Total Revenue"
                value={`$${stats.totalRevenue.toLocaleString()}`}
                icon={DollarSign}
                iconColor="text-emerald-600"
              />
              <StatsCard
                title="Pending Payments"
                value={stats.pendingPayments}
                icon={Clock}
                iconColor="text-yellow-600"
              />
              <StatsCard
                title="Overdue Payments"
                value={stats.overduePayments}
                icon={AlertCircle}
                iconColor="text-red-600"
              />
              <StatsCard
                title="Occupancy Rate"
                value={`${stats.occupancyRate.toFixed(1)}%`}
                icon={TrendingUp}
                iconColor="text-purple-600"
              />
            </div>

            {/* Overdue Payments Alert */}
            {overduePayments.length > 0 && (
              <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-6">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <AlertCircle className="h-5 w-5 text-red-400" />
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-red-800">
                      Attention: {overduePayments.length} overdue payment{overduePayments.length > 1 ? 's' : ''}
                    </h3>
                    <div className="mt-2 text-sm text-red-700">
                      <ul className="list-disc list-inside space-y-1">
                        {overduePayments.map(payment => (
                          <li key={payment.id}>
                            {payment.tenantName} - ${payment.amount} (Due: {new Date(payment.dueDate).toLocaleDateString()})
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Recent Payments */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Recent Payments</CardTitle>
              </CardHeader>
              <CardContent>
                <PaymentsTable payments={recentPayments} />
              </CardContent>
            </Card>
          </>
        )}

        {activeTab === 'tenants' && (
          <Card>
            <CardHeader>
              <CardTitle>All Tenants ({tenants.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <TenantsTable tenants={tenants} />
            </CardContent>
          </Card>
        )}

        {activeTab === 'payments' && (
          <Card>
            <CardHeader>
              <CardTitle>All Payments ({payments.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <PaymentsTable payments={payments} />
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
