
import React, { useState } from 'react';
// Added Region import
import { User, UserStatus, Ticket, Region } from '../types';
import { BRAND, PLANS, REGION_CONFIG } from '../constants';
import { 
  LayoutDashboard, 
  FileText, 
  HelpCircle, 
  Settings, 
  LogOut, 
  Wifi, 
  CreditCard, 
  Calendar, 
  ChevronRight,
  Bell,
  CheckCircle2,
  Activity,
  MessageSquare,
  Gift,
  Share2,
  Copy,
  Clock,
  Loader2,
  Plus
} from 'lucide-react';
import { store } from '../store';

interface Props {
  user: User;
  onLogout: () => void;
  // Added region prop to fix assignment error in App.tsx
  region: Region;
}

const ClientPortal: React.FC<Props> = ({ user, onLogout, region }) => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isPaying, setIsPaying] = useState(false);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketMessage, setTicketMessage] = useState('');
  const [isSubmittingTicket, setIsSubmittingTicket] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const plan = PLANS.find(p => p.id === user.planId);
  const payments = store.getPayments().filter(p => p.clientId === user.id);
  const tickets = store.getTickets().filter(t => t.clientId === user.id);
  
  const config = REGION_CONFIG[user.region];

  const handleSTKPush = () => {
    setIsPaying(true);
    setTimeout(() => {
      alert(`STK Push Sent to your phone! Please enter your payment PIN for ${config.currency} ${(plan ? plan.price * config.priceMultiplier : 0).toLocaleString()}.`);
      setIsPaying(false);
    }, 2000);
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingTicket(true);
    setTimeout(() => {
      store.addTicket({
        clientId: user.id,
        subject: ticketSubject,
        message: ticketMessage,
        status: 'open',
        priority: 'medium'
      });
      setTicketSubject('');
      setTicketMessage('');
      setIsSubmittingTicket(false);
      alert("Ticket submitted successfully!");
    }, 1000);
  };

  const copyReferral = () => {
    navigator.clipboard.writeText(user.referralCode || '');
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex-shrink-0 hidden lg:flex flex-col">
        <div className="p-8 flex items-center space-x-3">
          <Wifi className="text-blue-500 w-8 h-8" />
          <span className="text-xl font-bold">YNet Portal</span>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          {[
            { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            { id: 'invoices', icon: FileText, label: 'Payments' },
            { id: 'support', icon: MessageSquare, label: 'Support Tickets' },
            { id: 'referral', icon: Gift, label: 'Refer & Earn' },
            { id: 'settings', icon: Settings, label: 'Settings' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition ${activeTab === item.id ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
        
        <div className="p-4 mt-auto">
          <button 
            onClick={onLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-slate-800 rounded-xl transition"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b border-slate-200 h-20 px-8 flex items-center justify-between sticky top-0 z-10">
          <h1 className="text-xl font-bold text-slate-800 capitalize">{activeTab}</h1>
          <div className="flex items-center space-x-6">
            <button className="relative p-2 text-slate-400 hover:text-blue-600 transition">
              <Bell className="w-6 h-6" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center space-x-3 border-l border-slate-200 pl-6">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900">{user.name}</p>
                <p className="text-xs text-slate-500">{user.phoneNumber}</p>
              </div>
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold">
                {user.name.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto">
          {activeTab === 'dashboard' && (
            <div className="space-y-8">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-3 bg-blue-100 text-blue-700 rounded-xl">
                      <Wifi className="w-6 h-6" />
                    </div>
                    {user.status === UserStatus.ACTIVE ? (
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">Active</span>
                    ) : (
                      <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full">Suspended</span>
                    )}
                  </div>
                  <h3 className="text-slate-500 text-sm font-medium">Plan: {plan?.name}</h3>
                  <p className="text-2xl font-bold text-slate-900">{plan?.speed}</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                   <div className="p-3 bg-orange-100 text-orange-700 rounded-xl w-fit mb-4">
                      <Clock className="w-6 h-6" />
                    </div>
                  <h3 className="text-slate-500 text-sm font-medium">Renewal Date</h3>
                  <p className="text-2xl font-bold text-slate-900">{user.nextRenewalDate}</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 lg:col-span-2">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-slate-500 text-sm font-medium">Data Usage (Unlimited)</h3>
                    <Activity className="w-5 h-5 text-blue-500" />
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden">
                    <div className="bg-blue-600 h-full w-[45%] rounded-full transition-all"></div>
                  </div>
                  <div className="flex justify-between mt-2 text-xs text-slate-500 font-bold">
                    <span>Used: 145GB</span>
                    <span>Remaining: No Cap</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Connection Health */}
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                   <h3 className="font-bold mb-6 flex items-center">
                     <Activity className="w-5 h-5 mr-2 text-green-500" /> Service Health
                   </h3>
                   <div className="space-y-4">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500">Fiber Backbone</span>
                        <span className="text-green-600 font-bold uppercase text-[10px] bg-green-50 px-2 py-1 rounded">Stable</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500">Router Signal</span>
                        <span className="text-blue-600 font-bold uppercase text-[10px] bg-blue-50 px-2 py-1 rounded">Excellent</span>
                      </div>
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-500">Global DNS</span>
                        <span className="text-green-600 font-bold uppercase text-[10px] bg-green-50 px-2 py-1 rounded">Online</span>
                      </div>
                   </div>
                </div>

                {/* Quick Pay */}
                <div className="lg:col-span-2 bg-blue-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl">
                   <div className="relative z-10">
                     <h3 className="text-2xl font-bold mb-2">Instant Renewal</h3>
                     <p className="text-blue-100 mb-8 opacity-80">Click below to trigger an automated payment request directly to your phone.</p>
                     <div className="flex flex-col sm:flex-row gap-4 items-center">
                        <button 
                          onClick={handleSTKPush}
                          disabled={isPaying}
                          className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-2xl font-bold flex items-center justify-center transition shadow-lg disabled:opacity-50"
                        >
                          {isPaying ? <Loader2 className="animate-spin mr-2" /> : <CreditCard className="mr-2" />}
                          Renew Account
                        </button>
                        <p className="text-xs text-blue-200">Amount: {config.currency} {(plan ? plan.price * config.priceMultiplier : 0).toLocaleString()}</p>
                     </div>
                   </div>
                   <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
                     <Wifi className="w-64 h-64 -mr-12 -mt-12" />
                   </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'support' && (
            <div className="space-y-8">
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                <h2 className="text-xl font-bold mb-8 flex items-center">
                   <MessageSquare className="w-6 h-6 mr-2 text-blue-600" /> Open a New Ticket
                </h2>
                <form onSubmit={handleCreateTicket} className="space-y-6 max-w-2xl">
                   <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Subject</label>
                      <input 
                        type="text" 
                        required
                        value={ticketSubject}
                        onChange={(e) => setTicketSubject(e.target.value)}
                        placeholder="e.g., Slow speeds, Billing issue"
                        className="w-full p-4 border border-slate-200 rounded-2xl focus:outline-none focus:border-blue-500 bg-slate-50" 
                      />
                   </div>
                   <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                      <textarea 
                        rows={4} 
                        required
                        value={ticketMessage}
                        onChange={(e) => setTicketMessage(e.target.value)}
                        placeholder="Explain your problem in detail..."
                        className="w-full p-4 border border-slate-200 rounded-2xl focus:outline-none focus:border-blue-500 bg-slate-50"
                      ></textarea>
                   </div>
                   <button 
                    type="submit" 
                    disabled={isSubmittingTicket}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-bold transition flex items-center disabled:opacity-50"
                   >
                     {isSubmittingTicket ? <Loader2 className="animate-spin mr-2" /> : <Plus className="w-5 h-5 mr-2" />}
                     Submit Ticket
                   </button>
                </form>
              </div>

              <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                 <div className="p-6 border-b border-slate-100">
                   <h2 className="text-lg font-bold">Ticket History</h2>
                 </div>
                 <div className="divide-y divide-slate-100">
                    {tickets.length > 0 ? [...tickets].reverse().map(t => (
                      <div key={t.id} className="p-6 flex items-start justify-between hover:bg-slate-50 transition">
                         <div>
                            <p className="font-bold text-slate-900">{t.subject}</p>
                            <p className="text-sm text-slate-500 truncate max-w-md">{t.message}</p>
                            <div className="flex items-center mt-2 space-x-4">
                               <span className="text-[10px] font-bold uppercase text-slate-400">ID: #{t.id}</span>
                               <span className="text-[10px] font-bold uppercase text-slate-400">{t.createdAt}</span>
                            </div>
                         </div>
                         <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${t.status === 'open' ? 'bg-orange-100 text-orange-600' : 'bg-green-100 text-green-600'}`}>
                           {t.status}
                         </span>
                      </div>
                    )) : (
                      <div className="p-12 text-center text-slate-400">No support tickets found</div>
                    )}
                 </div>
              </div>
            </div>
          )}

          {activeTab === 'referral' && (
             <div className="space-y-8">
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl p-10 text-white shadow-xl relative overflow-hidden">
                   <div className="relative z-10 lg:w-2/3">
                      <h2 className="text-3xl font-black mb-4">Refer & Get 1 Month Free!</h2>
                      <p className="text-orange-50 mb-8 opacity-90 text-lg">Share your unique code with friends. When they sign up and pay their first bill, you get a full month of your plan for absolutely free.</p>
                      
                      <div className="flex items-center space-x-4">
                         <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-2xl flex-1 flex justify-between items-center">
                            <span className="font-mono font-bold text-xl">{user.referralCode}</span>
                            <button onClick={copyReferral} className="p-2 hover:bg-white/10 rounded-lg transition">
                               {copiedCode ? <CheckCircle2 className="text-green-300" /> : <Copy className="w-5 h-5" />}
                            </button>
                         </div>
                         <button className="bg-white text-orange-600 p-5 rounded-2xl font-bold hover:bg-orange-50 transition shadow-lg">
                            <Share2 />
                         </button>
                      </div>
                   </div>
                   <Gift className="absolute top-0 right-0 w-64 h-64 -mr-16 -mt-16 opacity-10" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                      <h3 className="font-bold mb-6">How it works</h3>
                      <div className="space-y-6">
                         {[
                           { step: "1", text: "Copy your unique referral code" },
                           { step: "2", text: "Your friend uses it during signup" },
                           { step: "3", text: "Friend clears their first bill" },
                           { step: "4", text: "You get next month's internet free!" }
                         ].map(s => (
                           <div key={s.step} className="flex items-center space-x-4">
                              <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold">{s.step}</div>
                              <span className="text-slate-600 font-medium">{s.text}</span>
                           </div>
                         ))}
                      </div>
                   </div>
                   <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm text-center flex flex-col items-center justify-center">
                      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                        <Gift className="w-10 h-10" />
                      </div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">My Rewards</h3>
                      <p className="text-slate-500 mb-6">You have earned 0 free months so far.</p>
                      <button className="text-blue-600 font-bold hover:underline">View Referred Friends</button>
                   </div>
                </div>
             </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ClientPortal;
