'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { mockPayments, mockTenants } from '@/lib/data';
import { format } from 'date-fns';
import { Home, DollarSign, Calendar, Phone, Mail, FileText, CreditCard } from 'lucide-react';

export default function TenantPortal() {
  // Simulating logged-in tenant (first tenant in mock data)
  const currentTenant = mockTenants[0];
  const tenantPayments = mockPayments.filter(p => p.tenantId === currentTenant.id);
  const [selectedTab, setSelectedTab] = useState<'overview' | 'payments' | 'lease'>('overview');

  const nextPayment = tenantPayments.find(p => p.status === 'pending' || p.status === 'overdue');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Welcome, {currentTenant.name}</h1>
              <p className="text-primary-100 mt-1">{currentTenant.unit}</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg px-6 py-4">
              <p className="text-sm text-primary-100">Monthly Rent</p>
              <p className="text-3xl font-bold">${currentTenant.rentAmount.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setSelectedTab('overview')}
              className={`${
                selectedTab === 'overview'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}
            >
              Overview
            </button>
            <button
              onClick={() => setSelectedTab('payments')}
              className={`${
                selectedTab === 'payments'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}
            >
              Payment History
            </button>
            <button
              onClick={() => setSelectedTab('lease')}
              className={`${
                selectedTab === 'lease'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}
            >
              Lease Info
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {selectedTab === 'overview' && (
          <>
            {/* Next Payment Alert */}
            {nextPayment && (
              <Card className={`mb-6 border-l-4 ${
                nextPayment.status === 'overdue'
                  ? 'border-red-500 bg-red-50'
                  : 'border-yellow-500 bg-yellow-50'
              }`}>
                <CardContent className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-full ${
                      nextPayment.status === 'overdue'
                        ? 'bg-red-100'
                        : 'bg-yellow-100'
                    }`}>
                      <DollarSign className={
                        nextPayment.status === 'overdue'
                          ? 'text-red-600'
                          : 'text-yellow-600'
                      } size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {nextPayment.status === 'overdue' ? 'Payment Overdue' : 'Upcoming Payment'}
                      </h3>
                      <p className="text-sm text-gray-600">
                        ${nextPayment.amount.toLocaleString()} due on {format(new Date(nextPayment.dueDate), 'MMMM dd, yyyy')}
                      </p>
                    </div>
                  </div>
                  <Button variant="primary">
                    <CreditCard size={16} className="mr-2" />
                    Pay Now (Stripe Integration Coming Soon)
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card>
                <CardContent className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-blue-100">
                    <Home className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Unit</p>
                    <p className="text-2xl font-bold text-gray-900">{currentTenant.unit}</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-green-100">
                    <DollarSign className="text-green-600" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Paid This Year</p>
                    <p className="text-2xl font-bold text-gray-900">
                      ${tenantPayments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0).toLocaleString()}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="flex items-center gap-4">
                  <div className="p-3 rounded-full bg-purple-100">
                    <Calendar className="text-purple-600" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Lease Ends</p>
                    <p className="text-lg font-bold text-gray-900">
                      {format(new Date(currentTenant.leaseEnd), 'MMM dd, yyyy')}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Your Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-center gap-3">
                    <Mail className="text-gray-400" size={20} />
                    <div>
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-medium text-gray-900">{currentTenant.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="text-gray-400" size={20} />
                    <div>
                      <p className="text-sm text-gray-600">Phone</p>
                      <p className="font-medium text-gray-900">{currentTenant.phone}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Payments */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Payments</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tenantPayments.slice(0, 3).map(payment => (
                    <div key={payment.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                      <div>
                        <p className="font-medium text-gray-900">
                          ${payment.amount.toLocaleString()}
                        </p>
                        <p className="text-sm text-gray-500">
                          Due: {format(new Date(payment.dueDate), 'MMM dd, yyyy')}
                        </p>
                      </div>
                      <div className="text-right">
                        {payment.status === 'paid' ? (
                          <Badge variant="success">Paid</Badge>
                        ) : payment.status === 'pending' ? (
                          <Badge variant="warning">Pending</Badge>
                        ) : (
                          <Badge variant="error">Overdue</Badge>
                        )}
                        {payment.paidDate && (
                          <p className="text-xs text-gray-500 mt-1">
                            Paid: {format(new Date(payment.paidDate), 'MMM dd, yyyy')}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {selectedTab === 'payments' && (
          <Card>
            <CardHeader>
              <CardTitle>Payment History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Amount
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Due Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Paid Date
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Method
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {tenantPayments.map((payment) => (
                      <tr key={payment.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-semibold text-gray-900">
                            ${payment.amount.toLocaleString()}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">
                            {format(new Date(payment.dueDate), 'MMM dd, yyyy')}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {payment.status === 'paid' ? (
                            <Badge variant="success">Paid</Badge>
                          ) : payment.status === 'pending' ? (
                            <Badge variant="warning">Pending</Badge>
                          ) : (
                            <Badge variant="error">Overdue</Badge>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500">
                            {payment.paidDate ? format(new Date(payment.paidDate), 'MMM dd, yyyy') : '-'}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500 capitalize">
                            {payment.method ? payment.method.replace('_', ' ') : '-'}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}

        {selectedTab === 'lease' && (
          <Card>
            <CardHeader>
              <CardTitle>Lease Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Unit Number</label>
                    <p className="mt-1 text-lg font-semibold text-gray-900">{currentTenant.unit}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Monthly Rent</label>
                    <p className="mt-1 text-lg font-semibold text-gray-900">
                      ${currentTenant.rentAmount.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Lease Start Date</label>
                    <p className="mt-1 text-lg font-semibold text-gray-900">
                      {format(new Date(currentTenant.leaseStart), 'MMMM dd, yyyy')}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Lease End Date</label>
                    <p className="mt-1 text-lg font-semibold text-gray-900">
                      {format(new Date(currentTenant.leaseEnd), 'MMMM dd, yyyy')}
                    </p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Status</label>
                    <p className="mt-1">
                      <Badge variant={currentTenant.status === 'active' ? 'success' : 'warning'}>
                        {currentTenant.status.charAt(0).toUpperCase() + currentTenant.status.slice(1)}
                      </Badge>
                    </p>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-6 mt-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Documents</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                      <div className="flex items-center gap-3">
                        <FileText className="text-primary-600" size={24} />
                        <div>
                          <p className="font-medium text-gray-900">Lease Agreement</p>
                          <p className="text-sm text-gray-500">PDF Document</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Download</Button>
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                      <div className="flex items-center gap-3">
                        <FileText className="text-primary-600" size={24} />
                        <div>
                          <p className="font-medium text-gray-900">Building Rules</p>
                          <p className="text-sm text-gray-500">PDF Document</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">Download</Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
