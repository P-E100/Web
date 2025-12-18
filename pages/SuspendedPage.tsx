
import React, { useState, useEffect } from 'react';
import { REGION_CONFIG, PLANS } from '../constants';
import { AlertCircle, CreditCard, Copy, PhoneCall, HelpCircle, LogOut, Check, Loader2, ArrowRight, ShieldAlert, Wifi, Clock, ChevronRight, MessageSquare, ShieldX } from 'lucide-react';
import { User, Region, UserStatus } from '../types';

interface Props {
  user: User;
  onLogout: () => void;
  region: Region;
}

const SuspendedPage: React.FC<Props> = ({ user, onLogout, region }) => {
  const [copied, setCopied] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  const config = REGION_CONFIG[region];
  const plan = PLANS.find(p => p.id === user.planId);
  const amountDue = (plan?.price || 0) * config.priceMultiplier;

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const copyAll = () => {
    const text = `Paybill: ${config.paybill}\nAccount: ${config.account}\nAmount: ${amountDue}`;
    copyToClipboard(text, 'all');
  };

  // Simulate auto-refresh status check logic
  useEffect(() => {
    const interval = setInterval(() => {
      setIsRefreshing(true);
      // Simulate network request
      setTimeout(() => setIsRefreshing(false), 2000);
    }, 60000); // 60 seconds
    return () => clearInterval(interval);
  }, []);

  const urgentMessage = encodeURIComponent(
    `🚨 URGENT - Service Suspended\nI have just paid for reactivation.\nPhone: ${user.phoneNumber}\nName: ${user.name}\nPlan: ${plan?.name}\nAmount: ${config.currency} ${amountDue}\nM-PESA Code: \nPlease reactivate immediately!`
  );

  const troubleshootingSteps = [
    { q: "I paid but I'm still suspended", a: "Please ensure you have sent the WhatsApp confirmation. Verification can take up to 20 minutes." },
    { q: "Can't afford full amount right now", a: "Contact our accounts team via support to discuss a payment arrangement." },
    { q: "Wrong M-PESA details used", a: "If you entered the wrong account number, please share the M-PESA message with our support team immediately." }
  ];

  return (
    <div className="min-h-screen bg-red-950 flex flex-col items-center justify-center px-4 py-12 selection:bg-red-500 selection:text-white">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-[3rem] shadow-[0_35px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden border-4 border-red-600/20">
          
          {/* Urgent Critical Header */}
          <div className="bg-red-600 p-10 md:p-14 text-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <Wifi className="w-80 h-80 -mr-20 -mt-20 absolute top-0 right-0 rotate-12" />
            </div>
            <div className="absolute top-8 right-8">
              <button onClick={onLogout} className="text-white/70 hover:text-white flex items-center text-[10px] font-black uppercase tracking-widest bg-black/10 px-4 py-2 rounded-full backdrop-blur-md transition border border-white/10">
                <LogOut className="w-4 h-4 mr-1.5" /> Logout
              </button>
            </div>
            <div className="relative z-10 flex flex-col items-center">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-white/10 rounded-full mb-8 backdrop-blur-xl border border-white/20 shadow-inner">
                <ShieldX className="text-white w-14 h-14 animate-pulse" />
              </div>
              <h1 className="text-5xl font-black text-white uppercase tracking-tighter leading-none mb-2">Service Cut</h1>
              <p className="text-red-100 font-bold text-xl opacity-90">Account suspended for outstanding balance</p>
            </div>
          </div>

          <div className="p-10 md:p-14">
            {/* Mega Payment Card with Pulsing Animation */}
            <div className="relative group mb-12">
              <div className="absolute -inset-2 bg-gradient-to-r from-red-600 to-orange-500 rounded-[2.5rem] blur-xl opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
              <div className="relative bg-slate-50 rounded-[2.5rem] p-10 border-2 border-slate-100 shadow-sm transition-all group-hover:shadow-md">
                <div className="flex justify-between items-center mb-10">
                  <h2 className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em]">Critical Payment Data</h2>
                  <button onClick={copyAll} className="bg-blue-600/10 text-blue-700 px-4 py-2 rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all flex items-center">
                    <Copy className="w-3.5 h-3.5 mr-2" /> {copied === 'all' ? 'Copied' : 'Copy All'}
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
                  <div className="space-y-2">
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest opacity-60">Payment Paybill</p>
                    <div className="flex items-center justify-between group/item p-5 bg-white rounded-3xl border border-slate-200 shadow-sm hover:border-red-400 transition-colors">
                      <p className="text-5xl font-black text-slate-900 tracking-tighter leading-none">{config.paybill}</p>
                      <button onClick={() => copyToClipboard(config.paybill, 'pb')} className="p-2 text-slate-300 hover:text-blue-600 transition">
                         {copied === 'pb' ? <Check className="w-6 h-6 text-green-500" /> : <Copy className="w-6 h-6"/>}
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest opacity-60">Account Number</p>
                    <div className="flex items-center justify-between group/item p-5 bg-white rounded-3xl border border-slate-200 shadow-sm hover:border-red-400 transition-colors">
                      <p className="text-3xl font-black text-blue-800 tracking-tighter leading-none">{config.account}</p>
                      <button onClick={() => copyToClipboard(config.account, 'acc')} className="p-2 text-slate-300 hover:text-blue-600 transition">
                        {copied === 'acc' ? <Check className="w-6 h-6 text-green-500" /> : <Copy className="w-6 h-6"/>}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-10 border-t-2 border-dashed border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="text-center md:text-left">
                    <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Total Amount Due</p>
                    <p className="text-4xl font-black text-red-600 tracking-tight">{config.currency} {amountDue.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-3">
                     <div className="text-right">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Plan: {plan?.name}</p>
                       <div className="flex items-center text-xs font-bold text-amber-600 justify-end">
                         <div className="w-2.5 h-2.5 bg-amber-500 rounded-full mr-2 animate-ping" /> Connection Locked
                       </div>
                     </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Reactivation Timeline Visual */}
            <div className="mb-14 px-4">
              <h3 className="text-center text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-12">Reactivation Process</h3>
              <div className="flex items-center justify-between relative px-2">
                <div className="absolute top-6 left-0 w-full h-1.5 bg-slate-100 rounded-full"></div>
                {[
                  { label: 'Payment', status: 'completed', icon: CreditCard },
                  { label: 'Verification', status: 'active', icon: ShieldAlert },
                  { label: 'Restored', status: 'pending', icon: Wifi }
                ].map((step, idx) => (
                  <div key={idx} className="relative z-10 flex flex-col items-center">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border-4 transition-all duration-700 ${step.status === 'completed' ? 'bg-green-500 border-green-200 text-white scale-110 shadow-lg' : step.status === 'active' ? 'bg-white border-blue-500 text-blue-500 animate-pulse shadow-xl shadow-blue-100' : 'bg-white border-slate-100 text-slate-200'}`}>
                      {step.status === 'completed' ? <Check className="w-7 h-7" /> : <step.icon className="w-6 h-6" />}
                    </div>
                    <span className={`text-[10px] font-black uppercase mt-4 tracking-widest ${step.status === 'completed' ? 'text-green-600' : step.status === 'active' ? 'text-blue-600' : 'text-slate-300'}`}>{step.label}</span>
                  </div>
                ))}
              </div>
              <p className="text-center text-[10px] text-slate-400 mt-12 font-black uppercase italic tracking-[0.2em]">Typical activation: 20 minutes</p>
            </div>

            {/* Mega Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-14">
              <a 
                href={`https://wa.me/${config.whatsapp.replace(/\s+/g, '')}?text=${urgentMessage}`}
                target="_blank"
                className="flex items-center justify-center py-6 bg-green-600 hover:bg-green-700 text-white rounded-3xl font-black transition shadow-2xl shadow-green-200 transform active:scale-95 group"
              >
                <PhoneCall className="w-7 h-7 mr-4 group-hover:rotate-12 transition" /> 
                <div className="flex flex-col items-start">
                   <span className="text-xl leading-none">URGENT HELP</span>
                   <span className="text-[9px] opacity-70 tracking-widest font-bold uppercase mt-1">Send Confirmation</span>
                </div>
              </a>
              <button className="flex items-center justify-center py-6 bg-slate-900 hover:bg-slate-800 text-white rounded-3xl font-black transition shadow-2xl shadow-slate-200">
                <MessageSquare className="w-7 h-7 mr-4" /> 
                <div className="flex flex-col items-start">
                   <span className="text-xl leading-none">ACCOUNTS</span>
                   <span className="text-[9px] opacity-70 tracking-widest font-bold uppercase mt-1">Payment Issues</span>
                </div>
              </button>
            </div>

            {/* Troubleshooting Section */}
            <div className="bg-slate-50 rounded-[2.5rem] p-8 md:p-10 border border-slate-100">
               <h3 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-8 flex items-center">
                  <ShieldAlert className="w-4 h-4 mr-2 text-red-500" /> Troubleshooting & Support
               </h3>
               <div className="space-y-4">
                  {troubleshootingSteps.map((step, i) => (
                    <details key={i} className="group bg-white rounded-2xl border border-slate-200/50 hover:border-blue-300 transition-all overflow-hidden">
                       <summary className="w-full flex justify-between items-center p-5 cursor-pointer list-none">
                          <span className="text-sm font-bold text-slate-700">{step.q}</span>
                          <ChevronRight className="w-4 h-4 text-slate-400 transition-transform group-open:rotate-90" />
                       </summary>
                       <div className="p-5 pt-0 text-sm text-slate-500 border-t border-slate-50 bg-slate-50/50">
                          {step.a}
                       </div>
                    </details>
                  ))}
               </div>
            </div>

            {/* Auto Refresh and Status Simulation */}
            <div className="mt-14 flex flex-col items-center">
              <div className="flex items-center space-x-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
                <div className="flex items-center">
                   {isRefreshing ? (
                     <Loader2 className="w-4 h-4 mr-2 animate-spin text-blue-600" />
                   ) : (
                     <div className="w-2.5 h-2.5 bg-green-500 rounded-full mr-2 animate-ping" />
                   )}
                   {isRefreshing ? "Checking billing server..." : "Auto-checking status"}
                </div>
                <span className="opacity-20">|</span>
                <button onClick={() => window.location.reload()} className="hover:text-blue-600 transition flex items-center">
                   Refresh Now
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Informational Note Footer */}
        <div className="mt-12 text-center max-w-lg mx-auto">
          <p className="text-white/40 text-[10px] font-black uppercase tracking-[0.4em] leading-loose">
            Customer service hours: 8:00 AM - 10:00 PM Daily.
            Payments made outside these hours will be verified at 8:00 AM.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SuspendedPage;
