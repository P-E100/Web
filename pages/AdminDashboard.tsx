
import React, { useState } from 'react';
// Added Region import
import { User, UserStatus, Ticket, SystemLog, Region } from '../types';
import { store } from '../store';
import { 
  Users, 
  CreditCard, 
  BarChart3, 
  Plus, 
  Search, 
  Filter, 
  LayoutDashboard,
  Settings,
  LogOut,
  Wifi,
  MoreHorizontal,
  ChevronRight,
  UserPlus,
  MessageSquare,
  History,
  Send,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { PLANS, REGION_CONFIG } from '../constants';

interface Props {
  user: User;
  onLogout: () => void;
  // Added region prop to fix assignment error in App.tsx
  region: Region;
}

const AdminDashboard: React.FC<Props> = ({ user, onLogout, region }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  
  const clients = store.getClients().filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.phoneNumber.includes(searchTerm)
  );
  
  const payments = store.getPayments();
  const tickets = store.getTickets();
  const logs = store.getLogs();

  const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);
  const activeCount = clients.filter(c => c.status === UserStatus.ACTIVE).length;
  const suspendedCount = clients.filter(c => c.status === UserStatus.SUSPENDED).length;
  
  const config = REGION_CONFIG[region];

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex-shrink-0 flex flex-col">
        <div className="p-8 flex items-center space-x-3">
          <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
            <Wifi className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight">YNet Admin</span>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          {[
            { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
            { id: 'clients', icon: Users, label: 'Clients' },
            { id: 'tickets', icon: MessageSquare, label: 'Tickets' },
            { id: 'payments', icon: CreditCard, label: 'Payments' },
            { id: 'logs', icon: History, label: 'Comm Logs' },
            { id: 'analytics', icon: BarChart3, label: 'Analytics' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition ${activeTab === item.id ? 'bg-orange-500 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
        
        <div className="p-4 mt-auto border-t border-slate-800">
          <div className="flex items-center space-x-3 p-4">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold">A</div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-bold truncate">{user.name}</p>
              <p className="text-xs text-slate-500 truncate capitalize">{user.role.replace('_', ' ')}</p>
            </div>
            <button onClick={onLogout} className="text-slate-400 hover:text-white">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Admin Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="bg-white border-b border-slate-200 h-20 px-8 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-800 capitalize">{activeTab}</h1>
          <div className="flex items-center space-x-4">
            <button className="flex items-center bg-orange-500 text-white px-4 py-2 rounded-lg font-bold hover:bg-orange-600 transition">
              <Plus className="w-5 h-5 mr-2" /> Add New Client
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Stats Overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: "Total Clients", val: clients.length, icon: Users, color: "blue" },
                  { label: "Active Connections", val: activeCount, icon: Wifi, color: "green" },
                  { label: "Open Tickets", val: tickets.filter(t => t.status === 'open').length, icon: MessageSquare, color: "orange" },
                  { label: "Total Revenue", val: `${config.currency} ${totalRevenue.toLocaleString()}`, icon: CreditCard, color: "blue" }
                ].map((stat, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex justify-between items-start mb-4">
                      <div className={`p-3 bg-slate-50 text-${stat.color}-600 rounded-xl`}>
                        <stat.icon className="w-6 h-6" />
                      </div>
                    </div>
                    <h3 className="text-slate-500 text-sm font-medium">{stat.label}</h3>
                    <p className="text-2xl font-bold text-slate-900 mt-1">{stat.val}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Visual Chart Simulation */}
                <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                   <h2 className="text-lg font-bold mb-8">Revenue Trend (Last 6 Months)</h2>
                   <div className="flex items-end justify-between h-48 gap-4 px-4">
                      {[
                        { m: 'May', h: '40%' }, { m: 'Jun', h: '55%' }, { m: 'Jul', h: '70%' }, 
                        { m: 'Aug', h: '65%' }, { m: 'Sep', h: '85%' }, { m: 'Oct', h: '95%' }
                      ].map(bar => (
                        <div key={bar.m} className="flex-1 flex flex-col items-center gap-2">
                           <div className="w-full bg-blue-100 rounded-t-lg transition-all hover:bg-blue-600" style={{ height: bar.h }}></div>
                           <span className="text-[10px] font-bold text-slate-400 uppercase">{bar.m}</span>
                        </div>
                      ))}
                   </div>
                </div>

                {/* System Activity */}
                <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                   <h2 className="text-lg font-bold mb-6">Recent Alerts</h2>
                   <div className="space-y-4">
                      <div className="p-4 bg-red-50 rounded-2xl border border-red-100 flex items-start">
                         <XCircle className="w-5 h-5 text-red-500 mr-3 flex-shrink-0 mt-0.5" />
                         <div>
                            <p className="text-sm font-bold text-red-900">Payment Gateway delay</p>
                            <p className="text-xs text-red-700">Callback API is slow for last 10 mins.</p>
                         </div>
                      </div>
                      <div className="p-4 bg-green-50 rounded-2xl border border-green-100 flex items-start">
                         <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                         <div>
                            <p className="text-sm font-bold text-green-900">Auto-Suspension Done</p>
                            <p className="text-xs text-green-700">14 clients locked successfully today.</p>
                         </div>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'clients' && (
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative w-full md:w-96">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                  <input 
                    type="text" 
                    placeholder="Search name, phone, or IP..." 
                    className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-orange-500"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-50 text-slate-400 text-xs font-bold uppercase tracking-wider">
                      <th className="px-6 py-4">Client Name</th>
                      <th className="px-6 py-4">Contact</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Next Renewal</th>
                      <th className="px-6 py-4"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {clients.map((c) => (
                      <tr key={c.id} className="hover:bg-slate-50 transition cursor-pointer">
                        <td className="px-6 py-4">
                          <p className="text-sm font-bold text-slate-900">{c.name}</p>
                          <p className="text-xs text-slate-500">ID: #{c.id}</p>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-700">{c.phoneNumber}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 text-[10px] font-black uppercase rounded ${c.status === UserStatus.ACTIVE ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                            {c.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">{c.nextRenewalDate}</td>
                        <td className="px-6 py-4 text-right"><MoreHorizontal className="w-5 h-5 text-slate-400" /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'tickets' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                 <div className="p-6 border-b border-slate-100 bg-slate-50">
                    <h2 className="font-bold text-slate-900">Active Support Queue</h2>
                 </div>
                 <div className="divide-y divide-slate-100">
                    {tickets.filter(t => t.status !== 'closed').length > 0 ? tickets.filter(t => t.status !== 'closed').map(t => {
                      const client = store.getUserById(t.clientId);
                      return (
                        <div key={t.id} className="p-6 hover:bg-slate-50 transition cursor-pointer">
                           <div className="flex justify-between items-start mb-2">
                              <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase ${t.priority === 'high' ? 'bg-red-100 text-red-600' : 'bg-orange-100 text-orange-600'}`}>
                                {t.priority} Priority
                              </span>
                              <span className="text-[10px] text-slate-400">{t.createdAt}</span>
                           </div>
                           <h3 className="font-bold text-slate-900">{t.subject}</h3>
                           <p className="text-sm text-slate-500 mb-4">{t.message}</p>
                           <div className="flex items-center justify-between">
                              <p className="text-xs font-bold text-blue-700">Client: {client?.name}</p>
                              <div className="flex space-x-2">
                                 <button onClick={() => store.resolveTicket(t.id)} className="px-3 py-1 bg-green-600 text-white text-[10px] font-bold rounded">Resolve</button>
                                 <button className="px-3 py-1 bg-slate-200 text-slate-700 text-[10px] font-bold rounded">Reply</button>
                              </div>
                           </div>
                        </div>
                      )
                    }) : (
                      <div className="p-12 text-center text-slate-400">All tickets resolved! Good job.</div>
                    )}
                 </div>
              </div>
              
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                 <h2 className="text-lg font-bold mb-6">Support Metrics</h2>
                 <div className="space-y-6">
                    <div className="flex items-center justify-between">
                       <span className="text-slate-500">Average Resolution Time</span>
                       <span className="font-bold">2.4 Hours</span>
                    </div>
                    <div className="flex items-center justify-between">
                       <span className="text-slate-500">First Response Time</span>
                       <span className="font-bold">18 Mins</span>
                    </div>
                    <div className="flex items-center justify-between">
                       <span className="text-slate-500">Ticket Load (Today)</span>
                       <span className="text-orange-500 font-bold">Moderate</span>
                    </div>
                 </div>
              </div>
            </div>
          )}

          {activeTab === 'logs' && (
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
               <div className="p-6 border-b border-slate-100 bg-slate-50">
                  <h2 className="font-bold">Automated Communication Logs</h2>
               </div>
               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                   <thead>
                     <tr className="bg-slate-50 text-slate-400 text-xs font-bold uppercase tracking-wider border-b border-slate-100">
                       <th className="px-6 py-4">Recipient</th>
                       <th className="px-6 py-4">Type</th>
                       <th className="px-6 py-4">Subject</th>
                       <th className="px-6 py-4">Time</th>
                       <th className="px-6 py-4">Status</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-100">
                     {logs.length > 0 ? logs.map(log => (
                       <tr key={log.id} className="text-sm">
                         <td className="px-6 py-4 font-bold">{log.recipient}</td>
                         <td className="px-6 py-4">
                           <span className={`uppercase font-black text-[9px] px-2 py-0.5 rounded ${log.type === 'sms' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>
                             {log.type}
                           </span>
                         </td>
                         <td className="px-6 py-4 text-slate-500">{log.subject}</td>
                         <td className="px-6 py-4 text-xs text-slate-400">{log.timestamp}</td>
                         <td className="px-6 py-4">
                           <span className="text-green-600 font-bold flex items-center">
                             <Send className="w-3 h-3 mr-1" /> Sent
                           </span>
                         </td>
                       </tr>
                     )) : (
                       <tr><td colSpan={5} className="p-12 text-center text-slate-400">No logs available</td></tr>
                     )}
                   </tbody>
                 </table>
               </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
