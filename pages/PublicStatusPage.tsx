
import React, { useState } from 'react';
import { REGION_CONFIG, PLANS } from '../constants';
import { Region, UserStatus, User } from '../types';
import { store } from '../store';
import { 
  Wifi, 
  ArrowLeft, 
  Search, 
  Loader2, 
  Phone, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  ShieldCheck, 
  Clock, 
  Copy, 
  Check, 
  PhoneCall,
  HelpCircle,
  ChevronDown,
  ExternalLink,
  ChevronRight
} from 'lucide-react';

interface Props {
  onBack: () => void;
  region: Region;
  onNavigate: (view: any) => void;
}

const PublicStatusPage: React.FC<Props> = ({ onBack, region, onNavigate }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [statusResult, setStatusResult] = useState<{ status: string, data?: any } | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const config = REGION_CONFIG[region];

  const handleCheckStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setStatusResult(null);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Cleanup phone number (remove +254 etc for searching)
    const searchNumber = phoneNumber.replace(/\D/g, '');
    const user = store.getUsers().find(u => u.phoneNumber.includes(searchNumber));

    if (!user) {
      setStatusResult({ status: 'not_found' });
    } else {
      const plan = PLANS.find(p => p.id === user.planId);
      const today = new Date();
      const renewalDate = new Date(user.nextRenewalDate);
      const daysDiff = Math.ceil((renewalDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

      let displayStatus = 'active';
      if (user.status === UserStatus.SUSPENDED) displayStatus = 'suspended';
      else if (user.status === UserStatus.EXPIRED || daysDiff < 0) displayStatus = 'expired';
      else if (daysDiff <= 3) displayStatus = 'expiring_soon';

      setStatusResult({
        status: displayStatus,
        data: {
          ...user,
          planName: plan?.name,
          speed: plan?.speed,
          price: (plan?.price || 0) * config.priceMultiplier,
          daysDiff: daysDiff,
          maskedPhone: user.phoneNumber.slice(0, -3) + '***'
        }
      });
    }
    setIsLoading(false);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const faqs = [
    { q: "Why did my service expire?", a: "Service expires if the monthly renewal payment is not received by your renewal date. We offer a 3-day grace period for most customers." },
    { q: "How long does reactivation take?", a: "Typical reactivation time is 15-30 minutes after we receive and verify your payment confirmation via WhatsApp." },
    { q: "Can I pay in advance?", a: "Yes! You can renew your account at any time. The 30-day period will be added to your current expiration date." }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 py-6 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center text-slate-600 hover:text-blue-700 font-bold transition">
            <ArrowLeft className="w-5 h-5 mr-2" /> Home
          </button>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center">
              <Wifi className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-slate-900">Status Checker</span>
          </div>
          <div className="w-24 hidden md:block"></div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Check Service Expiry</h1>
          <p className="text-xl text-slate-500 max-w-xl mx-auto">Enter your registered phone number to find out your current service status and payment details.</p>
        </div>

        {/* Status Checker Form */}
        <div className="bg-white rounded-[2.5rem] shadow-2xl p-10 border border-slate-100 mb-12">
          <form onSubmit={handleCheckStatus} className="max-w-xl mx-auto">
            <div className="mb-6">
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Your Phone Number</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                  <Phone className="w-5 h-5 text-slate-300 group-focus-within:text-blue-500 transition-colors" />
                </div>
                <input 
                  type="text" 
                  placeholder="07XX XXX XXX" 
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="w-full pl-12 pr-4 py-5 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all text-xl font-bold placeholder-slate-300"
                  required
                />
              </div>
            </div>
            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-blue-700 hover:bg-blue-800 text-white py-5 rounded-2xl font-black text-lg transition shadow-xl flex items-center justify-center disabled:opacity-50 transform active:scale-95"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-6 h-6 mr-2 animate-spin" />
                  Checking Status...
                </>
              ) : (
                <>
                  <Search className="w-6 h-6 mr-2" />
                  Check Status
                </>
              )}
            </button>
            <p className="text-center text-slate-400 text-xs mt-6 flex items-center justify-center">
              <ShieldCheck className="w-3 h-3 mr-1 text-green-500" /> Your information is secure and masked
            </p>
          </form>
        </div>

        {/* Results Sections */}
        {statusResult && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-500">
            {/* 1. ACTIVE STATUS */}
            {statusResult.status === 'active' && statusResult.data && (
              <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border-2 border-green-500/20">
                <div className="bg-green-500 p-10 text-center text-white relative">
                   <div className="absolute inset-0 opacity-10 flex items-center justify-center">
                      <CheckCircle2 className="w-64 h-64" />
                   </div>
                   <div className="relative z-10">
                      <div className="w-20 h-20 bg-white/20 rounded-3xl mx-auto mb-6 flex items-center justify-center backdrop-blur-md">
                         <CheckCircle2 className="w-10 h-10 text-white" />
                      </div>
                      <h2 className="text-3xl font-black uppercase tracking-tight">Service is ACTIVE</h2>
                      <p className="text-green-50 mt-2 font-bold opacity-80">You're all set! Enjoy your high-speed internet.</p>
                   </div>
                </div>
                <div className="p-10">
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
                      <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                         <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Registered Phone</p>
                         <p className="text-xl font-black text-slate-900">{statusResult.data.maskedPhone}</p>
                      </div>
                      <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                         <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">Active Plan</p>
                         <p className="text-xl font-black text-blue-800">{statusResult.data.planName} ({statusResult.data.speed})</p>
                      </div>
                   </div>
                   <div className="bg-green-50 rounded-3xl p-8 border border-green-100 flex flex-col items-center text-center">
                      <Clock className="w-8 h-8 text-green-600 mb-3" />
                      <p className="text-green-800 font-bold text-lg">Next Renewal Date: {new Date(statusResult.data.nextRenewalDate).toLocaleDateString()}</p>
                      <p className="text-green-600 font-bold uppercase text-[10px] tracking-widest mt-1">Status: All Good</p>
                   </div>
                   <button 
                    onClick={() => onNavigate('login')}
                    className="w-full mt-10 py-5 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-black transition shadow-xl flex items-center justify-center"
                   >
                     Access Client Portal <ChevronRight className="ml-2 w-5 h-5" />
                   </button>
                </div>
              </div>
            )}

            {/* 2. EXPIRING SOON */}
            {statusResult.status === 'expiring_soon' && statusResult.data && (
              <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border-2 border-orange-500/20">
                <div className="bg-orange-500 p-10 text-center text-white relative">
                   <div className="absolute inset-0 opacity-10 flex items-center justify-center">
                      <AlertTriangle className="w-64 h-64" />
                   </div>
                   <div className="relative z-10">
                      <div className="w-20 h-20 bg-white/20 rounded-3xl mx-auto mb-6 flex items-center justify-center backdrop-blur-md animate-pulse">
                         <Clock className="w-10 h-10 text-white" />
                      </div>
                      <h2 className="text-3xl font-black uppercase tracking-tight">Payment Due Soon</h2>
                      <p className="text-orange-50 mt-2 font-bold opacity-80">Your subscription ends in {statusResult.data.daysDiff} days.</p>
                   </div>
                </div>
                <div className="p-10">
                   <div className="bg-slate-50 rounded-[2.5rem] p-8 mb-10 border border-slate-100">
                      <div className="flex justify-between items-center mb-8 border-b border-slate-200 pb-4">
                         <span className="text-slate-400 font-black uppercase text-[10px]">Total Amount Due</span>
                         <span className="text-3xl font-black text-orange-600">{config.currency} {statusResult.data.price.toLocaleString()}</span>
                      </div>
                      <div className="space-y-4">
                         <div className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-200 shadow-sm">
                            <div>
                               <p className="text-slate-400 text-[8px] font-black uppercase">Paybill</p>
                               <p className="text-xl font-black text-slate-900">{config.paybill}</p>
                            </div>
                            <button onClick={() => copyToClipboard(config.paybill, 'pb')} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                               {copied === 'pb' ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                            </button>
                         </div>
                         <div className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-200 shadow-sm">
                            <div>
                               <p className="text-slate-400 text-[8px] font-black uppercase">Account</p>
                               <p className="text-xl font-black text-slate-900">{config.account}</p>
                            </div>
                            <button onClick={() => copyToClipboard(config.account, 'acc')} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                               {copied === 'acc' ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                            </button>
                         </div>
                      </div>
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <button onClick={() => onNavigate('paynow')} className="py-5 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl font-black transition shadow-xl">RENEW NOW</button>
                      <button className="py-5 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-black transition shadow-xl">REMIND ME</button>
                   </div>
                </div>
              </div>
            )}

            {/* 3. EXPIRED (GRACE PERIOD) */}
            {statusResult.status === 'expired' && statusResult.data && (
              <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border-2 border-red-500/20">
                <div className="bg-gradient-to-br from-red-500 to-orange-600 p-10 text-center text-white relative">
                   <div className="relative z-10">
                      <div className="w-20 h-20 bg-white/20 rounded-3xl mx-auto mb-6 flex items-center justify-center backdrop-blur-md">
                         <AlertTriangle className="w-10 h-10 text-white" />
                      </div>
                      <h2 className="text-3xl font-black uppercase tracking-tight">Service EXPIRED</h2>
                      <p className="text-red-50 mt-2 font-bold opacity-80">You're in the 3-day grace period. Renew to avoid cut-off.</p>
                   </div>
                </div>
                <div className="p-10">
                   <div className="bg-red-50 rounded-3xl p-6 border border-red-100 mb-10 text-center">
                      <p className="text-red-600 font-black text-xs uppercase tracking-widest mb-1">Grace Remaining</p>
                      <p className="text-4xl font-black text-red-700">1 Day</p>
                      <p className="text-red-400 text-[10px] font-bold uppercase mt-2">Suspension scheduled for tomorrow</p>
                   </div>
                   
                   <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200 mb-10">
                      <h3 className="text-slate-400 text-[10px] font-black uppercase mb-6 tracking-widest">Immediate Renewal Required</h3>
                      <div className="space-y-4">
                         <div className="flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                            <div>
                               <p className="text-slate-400 text-[8px] font-black">Paybill</p>
                               <p className="text-2xl font-black text-slate-900">{config.paybill}</p>
                            </div>
                            <button onClick={() => copyToClipboard(config.paybill, 'pb')} className="p-3 text-blue-600 hover:bg-blue-50 rounded-xl">
                               {copied === 'pb' ? <Check className="w-6 h-6" /> : <Copy className="w-6 h-6" />}
                            </button>
                         </div>
                         <div className="flex items-center justify-between p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                            <div>
                               <p className="text-slate-400 text-[8px] font-black">Account</p>
                               <p className="text-2xl font-black text-slate-900">{config.account}</p>
                            </div>
                            <button onClick={() => copyToClipboard(config.account, 'acc')} className="p-3 text-blue-600 hover:bg-blue-50 rounded-xl">
                               {copied === 'acc' ? <Check className="w-6 h-6" /> : <Copy className="w-6 h-6" />}
                            </button>
                         </div>
                      </div>
                      <div className="pt-6 mt-6 border-t border-slate-200 flex justify-between items-center font-black">
                         <span className="text-slate-500 uppercase text-[10px]">Total Due</span>
                         <span className="text-2xl text-red-600">{config.currency} {statusResult.data.price.toLocaleString()}</span>
                      </div>
                   </div>

                   <a 
                    href={`https://wa.me/${config.whatsapp.replace(/\s+/g, '')}?text=${encodeURIComponent(`Hi YNet Surf,\nI've just renewed my expired service.\nPhone: ${statusResult.data.phoneNumber}\nPlan: ${statusResult.data.planName}\nAmount: ${statusResult.data.price}\nM-PESA Code: \nPlease reactivate urgently.`)}`}
                    target="_blank"
                    className="w-full flex items-center justify-center py-6 bg-green-600 hover:bg-green-700 text-white rounded-3xl font-black text-lg transition shadow-2xl transform active:scale-95"
                   >
                     <PhoneCall className="w-6 h-6 mr-3" /> CONFIRM PAYMENT NOW
                   </a>
                </div>
              </div>
            )}

            {/* 4. SUSPENDED */}
            {statusResult.status === 'suspended' && statusResult.data && (
              <div className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border-2 border-red-700/30">
                <div className="bg-red-700 p-10 text-center text-white relative">
                   <div className="absolute inset-0 opacity-10 flex items-center justify-center">
                      <AlertTriangle className="w-64 h-64" />
                   </div>
                   <div className="relative z-10">
                      <div className="w-24 h-24 bg-white/10 rounded-full mx-auto mb-6 flex items-center justify-center backdrop-blur-md animate-pulse border border-white/20">
                         <AlertTriangle className="w-12 h-12 text-white" />
                      </div>
                      <h2 className="text-4xl font-black uppercase tracking-tighter">Access SUSPENDED</h2>
                      <p className="text-red-100 mt-2 font-bold text-lg">Immediate action required to restore service.</p>
                   </div>
                </div>
                <div className="p-10">
                   <div className="bg-slate-50 rounded-[2.5rem] p-10 border-2 border-red-50 mb-10">
                      <h3 className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-10">Critical Reactivation Data</h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                         <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-sm">
                            <p className="text-slate-400 text-[8px] font-black uppercase tracking-widest mb-1">Paybill</p>
                            <div className="flex items-center justify-between">
                               <p className="text-4xl font-black text-slate-900 leading-none">{config.paybill}</p>
                               <button onClick={() => copyToClipboard(config.paybill, 'pb')} className="p-2 text-slate-300 hover:text-blue-600">
                                  {copied === 'pb' ? <Check className="w-6 h-6" /> : <Copy className="w-6 h-6" />}
                               </button>
                            </div>
                         </div>
                         <div className="p-6 bg-white rounded-3xl border border-slate-200 shadow-sm">
                            <p className="text-slate-400 text-[8px] font-black uppercase tracking-widest mb-1">Account</p>
                            <div className="flex items-center justify-between">
                               <p className="text-3xl font-black text-blue-900 leading-none">{config.account}</p>
                               <button onClick={() => copyToClipboard(config.account, 'acc')} className="p-2 text-slate-300 hover:text-blue-600">
                                  {copied === 'acc' ? <Check className="w-6 h-6" /> : <Copy className="w-6 h-6" />}
                               </button>
                            </div>
                         </div>
                      </div>

                      <div className="pt-8 mt-4 border-t-2 border-dashed border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-6">
                         <div className="text-center sm:text-left">
                            <p className="text-slate-400 text-[10px] font-black uppercase mb-1">Total Due (inc. fees)</p>
                            <p className="text-4xl font-black text-red-600 tracking-tight">{config.currency} {(statusResult.data.price + 100).toLocaleString()}</p>
                         </div>
                         <div className="text-center sm:text-right">
                            <p className="text-[10px] font-black text-slate-400 uppercase mb-1">Processing Time</p>
                            <p className="text-lg font-bold text-slate-900">~ 20 Minutes</p>
                         </div>
                      </div>
                   </div>

                   <a 
                    href={`https://wa.me/${config.whatsapp.replace(/\s+/g, '')}?text=${encodeURIComponent(`🚨 URGENT - Service Suspended\nI have just paid for reactivation.\nPhone: ${statusResult.data.phoneNumber}\nPlan: ${statusResult.data.planName}\nTotal Paid: ${statusResult.data.price + 100}\nM-PESA Code: \nPlease reactivate IMMEDIATELY.`)}`}
                    target="_blank"
                    className="w-full flex items-center justify-center py-7 bg-green-600 hover:bg-green-700 text-white rounded-[2rem] font-black text-2xl transition shadow-[0_20px_50px_rgba(22,163,74,0.3)] transform active:scale-95 group"
                   >
                     <PhoneCall className="w-8 h-8 mr-4 group-hover:rotate-12 transition" /> I HAVE PAID - ACTIVATE NOW
                   </a>
                </div>
              </div>
            )}

            {/* 5. NOT FOUND */}
            {statusResult.status === 'not_found' && (
              <div className="bg-white rounded-[2.5rem] shadow-xl p-12 text-center border-2 border-slate-100">
                 <div className="w-20 h-20 bg-slate-100 text-slate-400 rounded-3xl mx-auto mb-8 flex items-center justify-center">
                    <HelpCircle className="w-10 h-10" />
                 </div>
                 <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Account Not Found</h2>
                 <p className="text-slate-500 max-w-sm mx-auto mb-10 leading-relaxed">We couldn't find an active account for <strong>{phoneNumber}</strong>. Please check for typos or try a different registered number.</p>
                 
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
                    <button 
                      onClick={() => setStatusResult(null)}
                      className="py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl font-bold transition"
                    >
                      Try Again
                    </button>
                    <button 
                      onClick={() => onNavigate('contact')}
                      className="py-4 bg-blue-700 hover:bg-blue-800 text-white rounded-2xl font-bold transition shadow-lg"
                    >
                      Join YNet Surf
                    </button>
                 </div>
                 <button onClick={() => onNavigate('contact')} className="mt-8 text-blue-700 font-bold hover:underline flex items-center justify-center mx-auto text-sm">
                    Talk to Support <ChevronRight className="w-4 h-4 ml-1" />
                 </button>
              </div>
            )}
          </div>
        )}

        {/* Informational Footer */}
        <div className="mt-20 pt-10 border-t border-slate-200">
           <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-8 flex items-center justify-center">
             <HelpCircle className="w-3.5 h-3.5 mr-2" /> Common Support Questions
           </h3>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                   <h4 className="font-bold text-slate-900 mb-3 text-sm">{faq.q}</h4>
                   <p className="text-slate-500 text-xs leading-relaxed">{faq.a}</p>
                </div>
              ))}
           </div>
           
           <div className="mt-16 bg-blue-900 rounded-[2.5rem] p-10 text-white text-center shadow-2xl relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-2xl font-black mb-4">Want full access?</h3>
                <p className="text-blue-200 mb-8 max-w-sm mx-auto opacity-80">Log in to your client portal to manage billing, download receipts, and open support tickets.</p>
                <button 
                  onClick={() => onNavigate('login')}
                  className="bg-white text-blue-900 px-10 py-4 rounded-2xl font-black hover:bg-blue-50 transition shadow-lg"
                >
                  Go to Client Portal
                </button>
              </div>
              <Wifi className="absolute top-0 right-0 w-64 h-64 -mr-20 -mt-20 opacity-10" />
           </div>
        </div>
      </div>

      <footer className="py-12 text-center text-slate-400 text-xs font-bold uppercase tracking-widest opacity-60">
        &copy; 2024 YNet Surf &bull; 24/7 Support: {config.whatsapp}
      </footer>
    </div>
  );
};

export default PublicStatusPage;
