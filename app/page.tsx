import Link from 'next/link';
import { Building2, Users, LayoutDashboard, ArrowRight, Shield, Clock, CreditCard } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Building2 className="text-primary-600" size={32} />
              <span className="text-2xl font-bold text-gray-900">BuildingHub</span>
            </div>
            <nav className="flex gap-4">
              <Link
                href="/login"
                className="px-4 py-2 text-gray-700 hover:text-primary-600 transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/login"
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                Get Started
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Modern Building Management
            <span className="block text-primary-600 mt-2">Made Simple</span>
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Streamline your property management with our intuitive tenant portal and real-time admin dashboard.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/admin"
              className="group inline-flex items-center justify-center px-8 py-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-all transform hover:scale-105 shadow-lg"
            >
              <LayoutDashboard className="mr-2" size={20} />
              Admin Dashboard
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <Link
              href="/tenant"
              className="group inline-flex items-center justify-center px-8 py-4 bg-white text-primary-600 border-2 border-primary-600 rounded-lg hover:bg-primary-50 transition-all transform hover:scale-105 shadow-lg"
            >
              <Users className="mr-2" size={20} />
              Tenant Portal
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Everything You Need to Manage Your Building
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
            <div className="bg-primary-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
              <Clock className="text-primary-600" size={28} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Real-Time Updates</h3>
            <p className="text-gray-600">
              Monitor payments, tenant status, and building occupancy in real-time with automatic dashboard updates.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
            <div className="bg-green-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
              <CreditCard className="text-green-600" size={28} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Payment Tracking</h3>
            <p className="text-gray-600">
              Track all payments, pending amounts, and overdue notices. Stripe integration ready for online payments.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow">
            <div className="bg-purple-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
              <Shield className="text-purple-600" size={28} />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Secure & Modern</h3>
            <p className="text-gray-600">
              Built with modern security standards and a clean, intuitive interface that tenants love.
            </p>
          </div>
        </div>
      </section>

      {/* Admin Features */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Powerful Admin Dashboard
              </h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="bg-primary-100 rounded-full p-1 mt-1">
                    <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Comprehensive Analytics</h4>
                    <p className="text-gray-600">View total revenue, occupancy rates, and payment status at a glance</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-primary-100 rounded-full p-1 mt-1">
                    <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Tenant Management</h4>
                    <p className="text-gray-600">Manage all tenant information, leases, and contact details in one place</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-primary-100 rounded-full p-1 mt-1">
                    <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Payment Oversight</h4>
                    <p className="text-gray-600">Track all payments, identify overdue accounts, and monitor cash flow</p>
                  </div>
                </li>
              </ul>
              <Link
                href="/admin"
                className="inline-flex items-center mt-8 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                View Admin Dashboard
                <ArrowRight className="ml-2" size={18} />
              </Link>
            </div>
            <div className="bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl p-8 h-96 flex items-center justify-center">
              <LayoutDashboard className="text-primary-600" size={120} />
            </div>
          </div>
        </div>
      </section>

      {/* Tenant Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl p-8 h-96 flex items-center justify-center">
              <Users className="text-green-600" size={120} />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                User-Friendly Tenant Portal
              </h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <div className="bg-green-100 rounded-full p-1 mt-1">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Payment History</h4>
                    <p className="text-gray-600">View all past and upcoming payments with detailed transaction history</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-green-100 rounded-full p-1 mt-1">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Lease Information</h4>
                    <p className="text-gray-600">Access lease details, documents, and important dates anytime</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <div className="bg-green-100 rounded-full p-1 mt-1">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Online Payments (Coming Soon)</h4>
                    <p className="text-gray-600">Easy Stripe integration for secure online rent payments</p>
                  </div>
                </li>
              </ul>
              <Link
                href="/tenant"
                className="inline-flex items-center mt-8 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                View Tenant Portal
                <ArrowRight className="ml-2" size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <Building2 size={28} />
              <span className="text-xl font-bold">BuildingHub</span>
            </div>
            <p className="text-gray-400 text-sm">
              © 2025 BuildingHub. Modern tenant portal and property management.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
