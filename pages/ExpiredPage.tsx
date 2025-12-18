
import React, { useState, useRef } from 'react';
import { REGION_CONFIG, PLANS } from '../constants';
import { User, Region } from '../types';
import { 
  Wifi, 
  Clock, 
  CreditCard, 
  Copy, 
  PhoneCall, 
  Check, 
  AlertTriangle, 
  Smartphone, 
  ChevronDown, 
  ShieldCheck,
  Zap,
  Lock,
  ArrowRight,
  MessageSquare,
  Star,
  Activity,
  Globe,
  Award,
  HelpCircle,
  Menu,
  ShieldAlert,
  Headphones,
  Home,
  Layers,
  Search,
  LogOut
} from 'lucide-react';

interface Props {
  user?: User | null;
  onLogout: () => void;
  region: Region;
  onNavigate: (view: any) => void;
}

const ExpiredPage: React.FC<Props> = ({ user, onLogout, region, onNavigate }) => {
  const [selectedPlanId, setSelectedPlanId] = useState<number>(user?.planId || 1);
  const [copied, setCopied] = useState<string | null>(null);
  const [showPaymentSteps, setShowPaymentSteps] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const paymentRef = useRef<HTMLDivElement>(null);
  
  const config = REGION_CONFIG[user?.region || region];
  const selectedPlan = PLANS.find(p => p.id === selectedPlanId) || PLANS[1];
  const lastActivePlan = user ? PLANS.find(p => p.id === user.planId) : null;
  const currentPrice = selectedPlan.price * config.priceMultiplier;

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleRenewClick = () => {
    setShowPaymentSteps(true);
    setTimeout(() => {
      paymentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  const whatsappMessage = encodeURIComponent(
    `Hi YNet Surf, my service is expired. I've chosen the ${selectedPlan.name} plan. M-PESA Code: `
  );

  const supportWhatsapp = `https://wa.me/${config.whatsapp.replace(/\s+/g, '')}?text=${encodeURIComponent("Hi YNet Surf, I need help with my expired account.")}`;

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans text-[#1F2937] pb-40 relative overflow-x-hidden">
      {/* 1. Global Navigation Bar */}
      <nav className="sticky top-0 z-[70] bg-white/90 backdrop-blur-2xl border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => onNavigate('home')}
          >
            <div className="w-10 h-10 bg-blue-700 rounded-xl flex items-center justify-center group-hover:rotate-6 transition-all duration-300">
              <Wifi className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-black text-blue-900 tracking-tighter">YNet Surf</span>
          </div>

          <div className="hidden lg:flex items-center space-x-1">
            {[
              { id: 'home', icon: Home, label: 'Home' },
              { id: 'plans', icon: Layers, label: 'Plans' },
              { id: 'expired-check', icon: Search, label: 'Check Status' },
              { id: 'contact', icon: MessageSquare, label: 'Support' }
            ].map((link) => (
              <button 
                key={link.id}
                onClick={() => onNavigate(link.id as any)}
                className="flex items-center space-x-2 px-5 py-2.5 rounded-xl text-sm font-bold text-slate-500 hover:text-blue-700 hover:bg-blue-50 transition-all duration-200"
              >
                <link.icon className="w-4 h-4" />
                <span>{link.label}</span>
              </button>
            ))}
            <div className="h-6 w-px bg-slate-200 mx-4" />
            <button 
              onClick={onLogout}
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl text-sm font-black text-red-600 bg-red-50 hover:bg-red-100 transition-all border border-red-100"
            >
              <LogOut className="w-4 h-4" />
              <span>LOGOUT</span>
            </button>
          </div>

          <button 
            className="lg:hidden p-3 bg-slate-50 rounded-xl text-slate-600 hover:bg-slate-100 transition"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-20 left-0 w-full bg-white border-b border-slate-200 p-6 animate-in slide-in-from-top-4 duration-300 shadow-xl">
             <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'plans', label: 'Plans' },
                  { id: 'expired-check', label: 'Check Status' },
                  { id: 'contact', label: 'Support' }
                ].map((link) => (
                  <button 
                    key={link.id}
                    onClick={() => { onNavigate(link.id as any); setMobileMenuOpen(false); }}
                    className="p-4 bg-slate-50 rounded-2xl text-sm font-bold text-slate-700 text-left border border-slate-100"
                  >
                    {link.label}
                  </button>
                ))}
             </div>
             <button 
               onClick={onLogout}
               className="w-full mt-4 p-4 bg-red-50 rounded-2xl text-sm font-black text-red-600 text-center border border-red-100"
             >
               LOGOUT
             </button>
          </div>
        )}
      </nav>

      {/* Aesthetic Background Decorations */}
      <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-red-500/5 to-transparent pointer-events-none" />
      <div className="absolute top-[20%] -left-32 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute top-[60%] -right-32 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[120px] pointer-events-none animate-pulse" />

      {/* 2. Urgent Status Banner */}
      <div className="bg-gradient-to-r from-red-600 to-red-700 text-white pt-16 pb-32 px-6 shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none flex items-center justify-center">
            <Wifi className="w-[1200px] h-[1200px]" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12 text-center lg:text-left">
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
            <div className="bg-white/10 p-8 rounded-[3rem] backdrop-blur-md border border-white/20 shadow-2xl group transition-all duration-500 hover:rotate-3">
              <ShieldAlert className="w-16 h-16 text-white animate-bounce" />
            </div>
            <div>
              <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-white/20 rounded-full border border-white/30 mb-6 backdrop-blur-md">
                <div className="w-2.5 h-2.5 bg-white rounded-full animate-pulse" />
                <span className="text-[11px] font-black uppercase tracking-[0.3em]">Critical: Renewal Required</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter leading-none mb-4">Service Paused</h1>
              <p className="text-red-100 text-xl font-medium opacity-90 max-w-xl leading-relaxed">Your data cycle has concluded. Reactivate now to restore your high-speed fiber connection immediately.</p>
            </div>
          </div>
          <div className="hidden xl:grid grid-cols-2 gap-10 text-white border-l border-white/20 pl-16">
              <div className="space-y-1">
                  <p className="text-[11px] font-black uppercase tracking-[0.3em] text-red-200">Network Uptime</p>
                  <p className="text-4xl font-black">99.9%</p>
              </div>
              <div className="space-y-1">
                  <p className="text-[11px] font-black uppercase tracking-[0.3em] text-red-200">Local Node</p>
                  <p className="text-4xl font-black">Online</p>
              </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full px-6 -mt-16 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT SIDEBAR (personalized Stats) */}
          <aside className="hidden lg:col-span-3 lg:flex flex-col gap-8 sticky top-28">
            <div className="bg-white/80 backdrop-blur-2xl rounded-[3rem] p-8 shadow-xl border border-white/60">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-10 flex items-center">
                    <Activity className="w-4 h-4 mr-2 text-blue-500" /> System Health
                </h3>
                <div className="space-y-8">
                    {[
                        { label: 'Core Backbone', status: 'Optimal', color: 'text-green-500' },
                        { label: 'Avg Latency', status: '12ms', color: 'text-blue-500' },
                        { label: 'ISP Peering', status: 'Excellent', color: 'text-green-500' },
                        { label: 'Portal Auth', status: 'Pending', color: 'text-orange-500' }
                    ].map((item, i) => (
                        <div key={i} className="flex justify-between items-center group">
                            <span className="text-sm font-bold text-slate-600 transition-colors group-hover:text-slate-900">{item.label}</span>
                            <span className={`text-[10px] font-black uppercase ${item.color} bg-white px-3 py-1.5 rounded-xl shadow-sm border border-slate-50`}>{item.status}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-gradient-to-br from-blue-700 to-blue-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-6 opacity-10 transform translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700">
                    <Award className="w-32 h-32" />
                </div>
                <div className="relative z-10">
                    <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 border border-white/20">
                        <Star className="w-6 h-6 text-orange-400" />
                    </div>
                    <h4 className="text-2xl font-black mb-3 leading-tight tracking-tight">VIP Loyalty</h4>
                    <p className="text-sm text-blue-100 font-medium opacity-80 leading-relaxed mb-8">Renew within 24 hours to keep your speed boost priority status active.</p>
                    <div className="flex -space-x-4">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="w-10 h-10 rounded-full border-4 border-blue-800 bg-blue-500 flex items-center justify-center text-[10px] font-black">
                                <ShieldCheck className="w-5 h-5 text-white/50" />
                            </div>
                        ))}
                        <div className="w-10 h-10 rounded-full border-4 border-blue-800 bg-blue-900 flex items-center justify-center text-[10px] font-black">
                            +4
                        </div>
                    </div>
                </div>
            </div>
          </aside>

          {/* MAIN COLUMN (The Conversion Path) */}
          <div className="lg:col-span-6 space-y-10">
            {/* 3. Account Snapshot */}
            {user && (
              <div className="bg-white rounded-[3rem] p-10 shadow-2xl border border-white flex flex-col md:flex-row items-center justify-between group transition-all duration-300 hover:shadow-blue-200/40">
                <div className="flex items-center space-x-8">
                  <div className="w-20 h-20 bg-blue-50 rounded-[2.5rem] flex items-center justify-center text-blue-600 transition-all duration-500 group-hover:rotate-12 group-hover:bg-blue-100">
                    <Clock className="w-10 h-10" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-2">Expired Account</p>
                    <h3 className="font-black text-slate-900 text-3xl leading-none">{user.name}</h3>
                    <p className="text-sm font-bold text-slate-500 mt-2">{lastActivePlan?.name} — {lastActivePlan?.speed}</p>
                  </div>
                </div>
                <div className="text-center md:text-right mt-10 md:mt-0 border-t md:border-t-0 md:border-l border-slate-100 pt-10 md:pt-0 md:pl-10">
                   <p className="text-xs font-black text-red-500 uppercase tracking-widest mb-2">Next Cycle Date</p>
                   <p className="text-xl font-black text-slate-700">{new Date(user.nextRenewalDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
                </div>
              </div>
            )}

            {/* 4. Plan Selection */}
            <section className="space-y-6">
              <div className="flex items-center justify-between px-4">
                <h2 className="text-sm font-black text-slate-400 uppercase tracking-[0.4em]">Renewal Tiers</h2>
                <div className="flex items-center text-[11px] font-black text-blue-600 bg-blue-50 px-5 py-2 rounded-full border border-blue-100 shadow-sm">
                  <Zap className="w-4 h-4 mr-2" /> No Data Caps
                </div>
              </div>
              
              <div className="grid grid-cols-1 gap-6">
                {PLANS.map((plan) => (
                  <button 
                    key={plan.id}
                    onClick={() => setSelectedPlanId(plan.id)}
                    className={`relative flex items-center justify-between p-10 rounded-[3rem] transition-all duration-500 border-2 text-left group overflow-hidden ${
                      selectedPlanId === plan.id 
                        ? 'bg-white border-[#0078D7] shadow-[0_40px_80px_-20px_rgba(0,120,215,0.2)] scale-[1.02]' 
                        : 'bg-white/60 backdrop-blur-sm border-white hover:border-slate-200'
                    }`}
                  >
                    {plan.name === 'Silver' && (
                      <span className="absolute top-0 right-14 bg-[#0078D7] text-white text-[10px] font-black uppercase tracking-[0.2em] px-8 py-2 rounded-b-[1.5rem] shadow-lg">Our Best Value</span>
                    )}
                    <div className="flex items-center space-x-8">
                       <div className={`w-16 h-16 rounded-[2rem] flex items-center justify-center transition-all duration-500 ${selectedPlanId === plan.id ? 'bg-[#0078D7] text-white scale-110 shadow-xl shadow-blue-200' : 'bg-slate-50 text-slate-300'}`}>
                          <Zap className="w-8 h-8" />
                       </div>
                       <div>
                          <p className={`font-black text-2xl transition-colors duration-300 ${selectedPlanId === plan.id ? 'text-[#0078D7]' : 'text-slate-900'}`}>{plan.name}</p>
                          <p className="text-base font-bold text-slate-400 mt-1">{plan.speed} Dedicated</p>
                       </div>
                    </div>
                    <div className="text-right">
                       <p className="text-3xl font-black text-slate-900 leading-none">{config.currency} {(plan.price * config.priceMultiplier).toLocaleString()}</p>
                       <p className="text-xs font-bold text-slate-400 mt-3 tracking-widest uppercase">Per Month</p>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* 5. Payment Section */}
            <div ref={paymentRef} className={`bg-white rounded-[4rem] p-12 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] border-2 transition-all duration-1000 ${showPaymentSteps ? 'border-green-400 ring-[20px] ring-green-50/50' : 'border-white'}`}>
              <div className="flex items-center justify-between mb-12">
                <div className="flex items-center">
                  <div className="w-16 h-16 bg-green-50 rounded-[2rem] flex items-center justify-center mr-6 shadow-inner">
                    <CreditCard className="w-9 h-9 text-green-600" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-slate-800 tracking-tight leading-none">M-PESA Direct</h2>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.3em] mt-3">Verified Safe Gateway</p>
                  </div>
                </div>
                <div className="hidden sm:flex items-center bg-blue-50 px-6 py-3 rounded-2xl text-[11px] font-black text-blue-600 uppercase tracking-[0.2em] border border-blue-100 shadow-sm">
                   <Lock className="w-4 h-4 mr-2" /> 256-Bit SSL Secured
                </div>
              </div>
              
              {!showPaymentSteps ? (
                <button 
                  onClick={() => setShowPaymentSteps(true)}
                  className="w-full py-10 border-2 border-dashed border-slate-200 rounded-[3rem] text-slate-400 font-black text-xl flex items-center justify-center hover:bg-slate-50 hover:border-blue-500 hover:text-blue-700 transition-all duration-300 group"
                >
                  Unlock Payment Details <ChevronDown className="w-8 h-8 ml-4 group-hover:translate-y-2 transition-transform" />
                </button>
              ) : (
                <div className="space-y-10 animate-in fade-in slide-in-from-top-12 duration-1000">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-[#F8FAFC] p-10 rounded-[3rem] border-2 border-blue-200/30 flex flex-col justify-between items-start group relative transition-all duration-300 hover:shadow-2xl hover:bg-white">
                            <p className="text-xs font-black text-blue-400 uppercase tracking-[0.3em] mb-6">M-PESA Paybill</p>
                            <p className="text-5xl font-black text-[#1E40AF] font-mono tracking-[0.1em] leading-none mb-10">{config.paybill}</p>
                            <button 
                                onClick={() => copyToClipboard(config.paybill, 'pb')} 
                                className="w-full flex items-center justify-center space-x-3 py-5 bg-white text-blue-700 rounded-[1.5rem] shadow-sm hover:shadow-xl hover:bg-blue-700 hover:text-white transition-all duration-300 font-black text-sm uppercase tracking-widest border border-blue-100"
                            >
                                {copied === 'pb' ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                                <span>{copied === 'pb' ? 'Copied' : 'Copy Paybill'}</span>
                            </button>
                        </div>
                        
                        <div className="bg-[#F8FAFC] p-10 rounded-[3rem] border-2 border-blue-200/30 flex flex-col justify-between items-start group relative transition-all duration-300 hover:shadow-2xl hover:bg-white">
                            <p className="text-xs font-black text-blue-400 uppercase tracking-[0.3em] mb-6">Account ID</p>
                            <p className="text-4xl font-black text-[#1E40AF] font-mono tracking-[0.05em] leading-none mb-10">{config.account}</p>
                            <button 
                                onClick={() => copyToClipboard(config.account, 'acc')} 
                                className="w-full flex items-center justify-center space-x-3 py-5 bg-white text-blue-700 rounded-[1.5rem] shadow-sm hover:shadow-xl hover:bg-blue-700 hover:text-white transition-all duration-300 font-black text-sm uppercase tracking-widest border border-blue-100"
                            >
                                {copied === 'acc' ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                                <span>{copied === 'acc' ? 'Copied' : 'Copy Account'}</span>
                            </button>
                        </div>
                   </div>

                   <div className="pt-12 flex flex-col items-center border-t border-slate-100">
                      <div className="flex items-center text-slate-500 text-base font-bold mb-10 bg-slate-50 px-10 py-4 rounded-full border border-slate-100 shadow-inner">
                        <Smartphone className="w-5 h-5 mr-4 text-green-500" />
                        Enter Amount: <span className="text-slate-900 font-black ml-2 text-lg">{config.currency} {currentPrice.toLocaleString()}</span>
                      </div>
                      <a 
                        href={`https://wa.me/${config.whatsapp.replace(/\s+/g, '')}?text=${whatsappMessage}`} 
                        target="_blank"
                        className="w-full bg-[#25D366] text-white py-8 rounded-[3rem] font-black text-2xl shadow-[0_30px_60px_-15px_rgba(37,211,102,0.5)] flex items-center justify-center group transform active:scale-95 transition-all duration-300"
                      >
                        <MessageSquare className="w-9 h-9 mr-5 group-hover:rotate-12 transition-transform duration-500" />
                        Confirm & Restore Now
                      </a>
                      <p className="mt-12 text-xs font-black text-slate-400 uppercase tracking-[0.4em] flex items-center">
                        <div className="w-3 h-3 bg-green-500 rounded-full mr-3 animate-ping" /> Connection Sync in Progress...
                      </p>
                   </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT SIDEBAR (Community & Support) */}
          <aside className="hidden lg:col-span-3 lg:flex flex-col gap-8 sticky top-28">
            <div className="bg-white rounded-[3rem] p-10 shadow-xl border border-white/60">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-12 flex items-center">
                    <Star className="w-4 h-4 mr-2 text-orange-500" /> Member Testimonials
                </h3>
                <div className="space-y-12">
                    {[
                        { name: 'David M.', comment: 'Automatic activation works exactly as described. Back in 3 mins!', rating: 5 },
                        { name: 'Sarah K.', comment: 'YNet Surf is the only ISP that stays fast even at peak hours.', rating: 5 }
                    ].map((review, i) => (
                        <div key={i} className="space-y-4 group">
                            <div className="flex text-orange-400 mb-2">
                                {[...Array(review.rating)].map((_, j) => <Star key={j} className="w-3.5 h-3.5 fill-current" />)}
                            </div>
                            <p className="text-sm italic text-slate-600 font-medium leading-relaxed group-hover:text-slate-900 transition-colors">"{review.comment}"</p>
                            <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest">— {review.name}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-white rounded-[3rem] p-10 shadow-xl border border-white/60 overflow-hidden relative group">
                <Globe className="absolute -bottom-6 -right-6 w-32 h-32 text-slate-50 group-hover:text-blue-50 group-hover:scale-110 transition-all duration-1000" />
                <div className="relative z-10">
                    <div className="flex items-center space-x-5 mb-10">
                        <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 shadow-inner">
                            <Headphones className="w-7 h-7" />
                        </div>
                        <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 leading-none">Support</h4>
                    </div>
                    <div className="space-y-5">
                        <a href={`tel:${config.whatsapp}`} className="flex items-center p-5 bg-slate-50 rounded-[1.5rem] hover:bg-blue-50 transition-all duration-300 border border-transparent hover:border-blue-100 group">
                            <PhoneCall className="w-5 h-5 mr-5 text-slate-400 group-hover:text-blue-600" />
                            <span className="text-sm font-bold text-slate-700">Phone Support</span>
                        </a>
                        <button onClick={() => onNavigate('contact')} className="w-full flex items-center p-5 bg-slate-50 rounded-[1.5rem] hover:bg-blue-50 transition-all duration-300 border border-transparent hover:border-blue-100 group">
                            <HelpCircle className="w-5 h-5 mr-5 text-slate-400 group-hover:text-blue-600" />
                            <span className="text-sm font-bold text-slate-700">Resolution Hub</span>
                        </button>
                    </div>
                </div>
            </div>
          </aside>
        </div>

        {/* Mobile-Only Support Panel */}
        <div className="lg:hidden mt-16 grid grid-cols-2 gap-5">
            <a href={`tel:${config.whatsapp}`} className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-white flex flex-col items-center text-center">
                <PhoneCall className="w-8 h-8 text-blue-600 mb-3" />
                <span className="text-[11px] font-black uppercase text-slate-400 tracking-widest">Voice Support</span>
            </a>
            <button onClick={() => onNavigate('contact')} className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-white flex flex-col items-center text-center">
                <MessageSquare className="w-8 h-8 text-green-600 mb-3" />
                <span className="text-[11px] font-black uppercase text-slate-400 tracking-widest">Help Ticket</span>
            </button>
        </div>
      </div>

      {/* 5. Primary CTA (Fixed Sticky Bottom) */}
      <div className="fixed bottom-0 left-0 right-0 p-8 bg-white/70 backdrop-blur-3xl border-t border-slate-100 shadow-[0_-30px_100px_-20px_rgba(0,0,0,0.2)] z-[60]">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-8">
          <div className="hidden sm:block flex-1 border-r border-slate-100 pr-10">
             <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2">Renewal Total</p>
             <p className="text-4xl font-black text-slate-900 tracking-tighter">{config.currency} {currentPrice.toLocaleString()}</p>
          </div>
          <button 
            onClick={handleRenewClick}
            className="w-full sm:w-auto flex-[2.5] bg-[#28A745] hover:bg-[#218838] text-white py-7 px-16 rounded-[3rem] font-black text-2xl transition-all duration-500 flex items-center justify-center shadow-2xl shadow-green-300 transform active:scale-95 group relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center">
                RESTORE FIBER ACCESS
                <ArrowRight className="w-7 h-7 ml-4 group-hover:translate-x-3 transition-transform duration-500" />
            </span>
          </button>
        </div>
        <div className="max-w-2xl mx-auto flex items-center justify-center mt-6 space-x-8 opacity-40">
           <div className="flex items-center text-[10px] font-black uppercase tracking-[0.3em]">
             <ShieldCheck className="w-4 h-4 mr-2.5 text-blue-600" /> End-to-End Secure
           </div>
           <div className="w-2 h-2 bg-slate-300 rounded-full" />
           <div className="flex items-center text-[10px] font-black uppercase tracking-[0.3em]">
             <Zap className="w-4 h-4 mr-2.5 text-orange-500" /> Instant Boost
           </div>
        </div>
      </div>

      {/* Floating WhatsApp Chat Bubble */}
      <a 
        href={supportWhatsapp}
        target="_blank"
        className="fixed bottom-36 right-8 md:bottom-40 md:right-12 w-20 h-20 bg-[#25D366] text-white rounded-full shadow-2xl flex items-center justify-center z-[80] hover:scale-110 transition-all duration-500 active:scale-90 shadow-green-300 group overflow-visible"
      >
        <MessageSquare className="w-9 h-9 group-hover:rotate-12 transition-transform duration-500" />
        <div className="absolute right-full mr-6 bg-white text-slate-900 px-6 py-3 rounded-2xl text-[11px] font-black shadow-[0_20px_40px_-10px_rgba(0,0,0,0.2)] opacity-0 group-hover:opacity-100 transition-all duration-500 whitespace-nowrap border border-slate-100 translate-x-4 group-hover:translate-x-0">
            Live Support (WhatsApp)
        </div>
        <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 border-4 border-white rounded-full animate-ping" />
      </a>

      {/* Toast Notification */}
      {copied && (
        <div className="fixed top-28 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-12 py-6 rounded-[2.5rem] shadow-2xl font-black text-sm z-[100] animate-in slide-in-from-top-12 fade-in duration-700 flex items-center">
          <Check className="w-6 h-6 mr-4 text-green-400" /> Copied to Clipboard!
        </div>
      )}
    </div>
  );
};

export default ExpiredPage;
