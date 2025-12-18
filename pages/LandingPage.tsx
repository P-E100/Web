
import React, { useState } from 'react';
import { BRAND, PLANS, REGION_CONFIG } from '../constants';
import { Region } from '../types';
import { 
  Wifi, 
  Shield, 
  Clock, 
  CreditCard, 
  CheckCircle, 
  ChevronRight, 
  Menu, 
  PhoneCall,
  Zap,
  Headphones,
  Plus,
  Minus,
  Star,
  Users,
  Globe,
  AlertTriangle
} from 'lucide-react';

interface Props {
  onNavigate: (view: any) => void;
  region: Region;
  onRegionChange: (newRegion: Region) => void;
}

const FAQ_ITEMS = [
  { q: "How fast is the installation?", a: "We typically install within 24-48 hours of your request. Our technicians handle everything from fiber pulling to router configuration." },
  { q: "What happens if I forget to pay?", a: "Your service will be temporarily suspended. Once you pay via our Paybill, reactivation is usually automatic within 15 minutes." },
  { q: "Is there a fair usage policy (FUP)?", a: "No! YNet Surf offers truly unlimited internet. We don't throttle your speeds regardless of how much you download." },
  { q: "Can I upgrade my plan mid-month?", a: "Yes, you can upgrade anytime via the client portal. You'll just pay the difference." }
];

const LandingPage: React.FC<Props> = ({ onNavigate, region, onRegionChange }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showRegionPicker, setShowRegionPicker] = useState(false);
  const config = REGION_CONFIG[region];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="w-10 h-10 bg-blue-700 rounded-lg flex items-center justify-center">
                <Wifi className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold text-blue-900 tracking-tight">YNet Surf</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              {/* Region Switcher */}
              <div className="relative">
                <button 
                  onClick={() => setShowRegionPicker(!showRegionPicker)}
                  className="flex items-center space-x-2 px-3 py-1 rounded-full border border-slate-200 text-slate-600 hover:border-blue-500 transition"
                >
                  <span>{config.flag}</span>
                  <span className="font-bold text-sm uppercase">{config.currency}</span>
                </button>
                {showRegionPicker && (
                  <div className="absolute top-full mt-2 right-0 bg-white shadow-xl rounded-xl border border-slate-100 p-2 w-40 z-50 animate-in fade-in zoom-in duration-200">
                    <button 
                      onClick={() => { onRegionChange('kenya'); setShowRegionPicker(false); }}
                      className={`w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition ${region === 'kenya' ? 'bg-blue-50 text-blue-700' : 'text-slate-600'}`}
                    >
                      <span>🇰🇪</span>
                      <span className="font-bold text-sm">Kenya (KES)</span>
                    </button>
                    <button 
                      onClick={() => { onRegionChange('rwanda'); setShowRegionPicker(false); }}
                      className={`w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-50 transition ${region === 'rwanda' ? 'bg-blue-50 text-blue-700' : 'text-slate-600'}`}
                    >
                      <span>🇷🇼</span>
                      <span className="font-bold text-sm">Rwanda (RWF)</span>
                    </button>
                  </div>
                )}
              </div>

              <button onClick={() => onNavigate('plans')} className="text-slate-600 hover:text-blue-700 font-medium transition">Plans</button>
              <button onClick={() => onNavigate('paynow')} className="text-slate-600 hover:text-blue-700 font-medium transition">Pay Now</button>
              <button onClick={() => onNavigate('expired')} className="flex items-center text-orange-600 font-bold transition group relative">
                Expired?
                <span className="absolute -top-1 -right-2 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                </span>
              </button>
              <button onClick={() => onNavigate('contact')} className="text-slate-600 hover:text-blue-700 font-medium transition">Contact</button>
              <button 
                onClick={() => onNavigate('login')}
                className="bg-blue-700 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-800 transition shadow-lg"
              >
                Client Login
              </button>
            </div>
            
            <div className="md:hidden">
              <Menu className="w-6 h-6 text-slate-600" />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-slate-900 overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1544654803-b69140b285a1?auto=format&fit=crop&q=80&w=1920')] bg-cover bg-center"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 via-blue-900/80 to-orange-600/30"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left flex flex-col lg:flex-row items-center justify-between">
          <div className="lg:w-1/2 mb-12 lg:mb-0">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600/30 rounded-full border border-blue-400/30 text-blue-300 text-sm font-bold mb-6">
              <Users className="w-4 h-4" />
              <span>Connecting thousands across {config.name}</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold text-white mb-6 leading-tight">
              Lightning-Fast <span className="text-orange-500">Fiber</span> For Your Home & Business
            </h1>
            <p className="text-xl text-slate-300 mb-10 max-w-xl">
              Reliable internet connectivity with 99.9% uptime. Our dedicated technicians ensure you stay connected 24/7.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center lg:justify-start">
              <button onClick={() => onNavigate('plans')} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center transition">
                View Plans <ChevronRight className="ml-2 w-5 h-5" />
              </button>
              <button onClick={() => onNavigate('contact')} className="bg-white hover:bg-slate-100 text-blue-900 px-8 py-4 rounded-lg font-bold text-lg flex items-center justify-center transition border border-transparent">
                Request Installation
              </button>
            </div>
          </div>
          <div className="lg:w-1/2 flex justify-center">
            <div className="relative p-4">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-orange-600 rounded-2xl blur opacity-30 animate-pulse"></div>
              <img 
                src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800" 
                alt="Kenyan Technicians working on Fiber Internet" 
                className="relative rounded-xl shadow-2xl border border-white/10 object-cover w-[500px] h-[350px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Table Section */}
      <section id="plans" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Plans in {config.name}</h2>
            <p className="text-xl text-slate-600">Pure speed. No hidden costs.</p>
          </div>
          
          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-${PLANS.length} gap-8 max-w-7xl mx-auto`}>
            {PLANS.map((plan) => (
              <div 
                key={plan.id}
                className={`relative bg-white rounded-2xl shadow-xl overflow-hidden border-2 transition transform hover:-translate-y-2 ${plan.name === 'Silver' ? 'border-blue-500 ring-4 ring-blue-500/10' : 'border-transparent'}`}
              >
                {plan.name === 'Silver' && (
                  <div className="absolute top-0 right-0 bg-blue-600 text-white px-4 py-1 rounded-bl-lg text-sm font-bold uppercase tracking-wider">
                    Popular
                  </div>
                )}
                {plan.name === 'Gold' && (
                  <div className="absolute top-0 right-0 bg-orange-500 text-white px-4 py-1 rounded-bl-lg text-sm font-bold uppercase tracking-wider">
                    Best Value
                  </div>
                )}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                  <div className="flex items-baseline mb-4">
                    <span className="text-4xl font-extrabold text-blue-700">{config.currency} {(plan.price * config.priceMultiplier).toLocaleString()}</span>
                    <span className="text-slate-500 ml-2">/month</span>
                  </div>
                  <div className="flex items-center text-blue-600 font-bold mb-6">
                    <Zap className="w-5 h-5 mr-2" />
                    {plan.speed}
                  </div>
                  <ul className="space-y-4 mb-8">
                    {plan.features.slice(0, 5).map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button onClick={() => onNavigate('login')} className={`w-full py-4 rounded-xl font-bold transition ${plan.name === 'Gold' ? 'bg-orange-500 hover:bg-orange-600 text-white' : (plan.name === 'Silver' ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-slate-900 hover:bg-slate-800 text-white')}`}>
                    Select {plan.name}
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <button onClick={() => onNavigate('plans')} className="text-blue-700 font-bold flex items-center justify-center mx-auto hover:underline">
               Compare All Plans <ChevronRight className="ml-1 w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <Wifi className="text-blue-500 w-8 h-8" />
                <span className="text-2xl font-bold tracking-tight">YNet Surf</span>
              </div>
              <p className="text-slate-400">Lightning-fast fiber internet for everyone. Reliable, affordable, and unlimited.</p>
            </div>
            <div>
              <h3 className="font-bold mb-6">Quick Links</h3>
              <ul className="space-y-3">
                <li><button onClick={() => onNavigate('plans')} className="text-slate-400 hover:text-white transition">Plans</button></li>
                <li><button onClick={() => onNavigate('paynow')} className="text-slate-400 hover:text-white transition">Pay Now</button></li>
                <li><button onClick={() => onNavigate('expired')} className="text-slate-400 hover:text-white transition">Check Expiry</button></li>
                <li><button onClick={() => onNavigate('contact')} className="text-slate-400 hover:text-white transition">Contact</button></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-6">Support ({config.name})</h3>
              <p className="text-slate-400">{config.whatsapp}</p>
              <p className="text-slate-400">support@ynetsurf.com</p>
              <p className="text-slate-400 mt-4 font-bold">Paybill: {config.paybill}</p>
              <p className="text-slate-400">Account: {config.account}</p>
            </div>
            <div className="flex flex-col space-y-4">
              <button onClick={() => onNavigate('login')} className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-bold transition">Portal Access</button>
              <button onClick={() => onNavigate('contact')} className="border border-slate-700 hover:bg-slate-800 px-6 py-2 rounded-lg font-bold transition">Contact Support</button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
