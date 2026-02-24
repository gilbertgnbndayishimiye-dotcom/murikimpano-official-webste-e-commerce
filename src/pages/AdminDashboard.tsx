import React from 'react';
import { motion } from 'motion/react';
import { LayoutDashboard, Package, Users, ShoppingBag, BarChart3, Settings, LogOut, MessageSquare, Globe, CreditCard } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-zinc-950">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-zinc-900 border-r dark:border-zinc-800 flex flex-col">
        <div className="p-6 border-b dark:border-zinc-800 flex items-center gap-2">
          <div className="w-8 h-8 bg-primary-main rounded-lg flex items-center justify-center text-white font-bold">M</div>
          <span className="font-bold">Admin Panel</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          {[
            { icon: LayoutDashboard, label: 'Overview', active: true },
            { icon: Package, label: 'Products' },
            { icon: Users, label: 'Users' },
            { icon: ShoppingBag, label: 'Orders' },
            { icon: BarChart3, label: 'Analytics' },
            { icon: MessageSquare, label: 'Ads System' },
            { icon: Globe, label: 'Translations' },
            { icon: CreditCard, label: 'Currency' },
            { icon: Settings, label: 'Settings' },
          ].map((item, i) => (
            <button 
              key={i}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${item.active ? 'bg-primary-main text-white shadow-lg shadow-primary-main/20' : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-zinc-800'}`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t dark:border-zinc-800">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors">
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold">Dashboard Overview</h1>
            <p className="text-gray-500 text-sm">Welcome back, Admin</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-sm font-bold">thefirstino1</div>
              <div className="text-xs text-gray-500">Super Admin</div>
            </div>
            <div className="w-10 h-10 bg-primary-main/10 rounded-full border-2 border-primary-main overflow-hidden">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin" alt="Avatar" />
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Revenue', value: '$128,430', change: '+12.5%', color: 'text-green-500' },
            { label: 'Active Orders', value: '1,240', change: '+5.2%', color: 'text-blue-500' },
            { label: 'New Users', value: '450', change: '+18.3%', color: 'text-primary-main' },
            { label: 'Pending Sellers', value: '12', change: '-2.4%', color: 'text-orange-500' },
          ].map((stat, i) => (
            <div key={i} className="bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-sm border dark:border-zinc-800">
              <div className="text-sm text-gray-500 mb-2">{stat.label}</div>
              <div className="text-2xl font-bold mb-2">{stat.value}</div>
              <div className={`text-xs font-bold ${stat.color}`}>{stat.change} from last month</div>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border dark:border-zinc-800 overflow-hidden">
          <div className="p-6 border-b dark:border-zinc-800 flex justify-between items-center">
            <h2 className="font-bold">Recent Orders</h2>
            <button className="text-primary-main text-sm font-bold hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 dark:bg-zinc-800/50 text-gray-500 uppercase text-[10px] font-bold tracking-wider">
                <tr>
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y dark:divide-zinc-800">
                {[1, 2, 3, 4, 5].map(i => (
                  <tr key={i} className="hover:bg-gray-50 dark:hover:bg-zinc-800/50 transition-colors">
                    <td className="px-6 py-4 font-medium">#ORD-2026-{i}</td>
                    <td className="px-6 py-4">John Doe</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-full text-[10px] font-bold">COMPLETED</span>
                    </td>
                    <td className="px-6 py-4 font-bold">$249.00</td>
                    <td className="px-6 py-4 text-gray-500">Feb 24, 2026</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};
