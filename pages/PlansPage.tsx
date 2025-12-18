
import React from 'react';
import { PLANS, BRAND, REGION_CONFIG } from '../constants';
import { Region } from '../types';
import { Wifi, Check, X, ArrowLeft, Zap, Shield, Clock, PhoneCall } from 'lucide-react';

interface Props {
  onBack: () => void;
  onSelect: (plan: any) => void;
  region: Region;
}

const PlansPage: React.FC<Props> = ({ onBack, onSelect, region }) => {
  const config = REGION_CONFIG[region];
  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-200 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center text-slate-600 hover:text-blue-700 font-bold transition">
            <ArrowLeft className="w-5 h-5 mr-2" /> Back Home
          </button>
          <div className="flex items-center space-x-2">
            <Wifi className="text-blue-700 w-6 h-6" />
            <span className="font-bold text-slate-900">Plan Comparison ({config.name})</span>
          </div>
          <div className="w-24 hidden md:block"></div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Find Your Perfect Speed</h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto">
            Our fiber network offers dedicated bandwidth for home and office use. No throttling, no limits.
          </p>
        </div>

        {/* Feature Comparison Table */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100 mb-20">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-6 text-lg font-bold">Features</th>
                  {PLANS.map(plan => (
                    <th key={plan.id} className="p-6 text-center border-l border-white/10">
                      <div className="text-orange-500 text-xs font-black uppercase mb-1">{plan.speed}</div>
                      <div className="text-xl font-black">{plan.name}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { label: "Monthly Price", values: PLANS.map(p => `${config.currency} ${(p.price * config.priceMultiplier).toLocaleString()}`) },
                  { label: "Data Cap", values: PLANS.map(() => "Unlimited") },
                  { label: "Streaming Quality", values: ["SD", "HD", "HD/4K", "Ultra 4K"] },
                  { label: "Support Level", values: ["Basic", "Standard", "Standard", "Priority"] },
                  { label: "Concurrent Devices", values: ["1-2", "1-3", "4-6", "Unrestricted"] },
                  { label: "Free Installation", values: PLANS.map(() => true) },
                ].map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-slate-50/50' : ''}>
                    <td className="p-6 font-bold text-slate-700">{row.label}</td>
                    {row.values.map((val, vIdx) => (
                      <td key={vIdx} className="p-6 text-center border-l border-slate-100">
                        {typeof val === 'boolean' ? (
                          val ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : <X className="w-5 h-5 text-red-300 mx-auto" />
                        ) : (
                          <span className="text-sm font-medium text-slate-600">{val}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Individual Cards with Badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
           {PLANS.map(plan => (
             <div key={plan.id} className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm relative group hover:shadow-xl transition-all">
                {plan.name === 'Silver' && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">Popular</div>}
                {plan.name === 'Gold' && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-500 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">Best Value</div>}
                
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-slate-400 text-sm mb-6 min-h-[40px]">{plan.description}</p>
                <div className="flex items-baseline mb-6">
                  <span className="text-3xl font-black text-blue-900">{config.currency} {(plan.price * config.priceMultiplier).toLocaleString()}</span>
                  <span className="text-slate-400 text-xs ml-1">/mo</span>
                </div>
                <div className="space-y-3 mb-8">
                  {plan.features.map((f, i) => (
                    <div key={i} className="flex items-center text-sm text-slate-600">
                      <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" /> {f}
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => onSelect(plan)}
                  className={`w-full py-3 rounded-2xl font-bold transition-all border-2 ${plan.name === 'Gold' ? 'bg-orange-500 text-white border-orange-500' : 'border-slate-100 hover:bg-blue-700 hover:text-white hover:border-blue-700'}`}
                >
                  Get Started
                </button>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default PlansPage;
