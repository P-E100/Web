
import React, { useState } from 'react';
import { BRAND, PLANS, REGION_CONFIG } from '../constants';
import { Region } from '../types';
import { Wifi, ArrowLeft, Smartphone, CheckCircle, Copy, Check, ExternalLink, ShieldCheck, HelpCircle, CreditCard, PhoneCall } from 'lucide-react';
import { User } from '../types';

interface Props {
  onBack: () => void;
  user: User | null;
  region: Region;
}

const PayNowPage: React.FC<Props> = ({ onBack, user, region }) => {
  const [copied, setCopied] = useState<string | null>(null);
  const activeRegion = user?.region || region;
  const config = REGION_CONFIG[activeRegion];

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const currentPlan = PLANS.find(p => p.id === user?.planId);

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-200 py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center text-slate-600 hover:text-blue-700 font-bold transition">
            <ArrowLeft className="w-5 h-5 mr-2" /> Back
          </button>
          <div className="flex items-center space-x-2">
            <CreditCard className="text-blue-700 w-6 h-6" />
            <span className="font-bold text-slate-900">Secure Payment ({config.name})</span>
          </div>
          <div className="w-24"></div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-black text-slate-900 mb-2">How to Pay</h1>
          <p className="text-slate-500">Quick and secure payments in {config.name}</p>
        </div>

        {/* Main Payment Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* M-PESA Steps */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
             <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-green-100 text-green-600 rounded-xl flex items-center justify-center mr-3">
                  <Smartphone className="w-6 h-6" />
                </div>
                <h2 className="text-xl font-black">Mobile Payment Guide</h2>
             </div>
             
             <div className="space-y-6">
                {[
                  { step: 1, label: "Open Payment Menu" },
                  { step: 2, label: "Choose Bill Payments" },
                  { step: 3, label: "Enter Business Number", value: config.paybill, id: "paybill" },
                  { step: 4, label: "Enter Account Number", value: config.account, id: "account" },
                  { step: 5, label: "Enter Amount & PIN" }
                ].map(item => (
                  <div key={item.step} className="flex items-start">
                     <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-400 mt-0.5 mr-3">{item.step}</div>
                     <div className="flex-1">
                        <p className="text-sm font-bold text-slate-700">{item.label}</p>
                        {item.value && (
                          <div className="mt-2 flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100">
                             <span className="font-mono font-black text-blue-900">{item.value}</span>
                             <button 
                                onClick={() => copyToClipboard(item.value!, item.id!)}
                                className="text-blue-600 hover:text-blue-800 transition"
                             >
                                {copied === item.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                             </button>
                          </div>
                        )}
                     </div>
                  </div>
                ))}
             </div>
          </div>

          {/* Payment Context */}
          <div className="space-y-6">
             {user && (
               <div className="bg-blue-700 text-white rounded-3xl p-8 shadow-xl">
                  <h3 className="text-lg font-bold mb-4">Your Subscription</h3>
                  <div className="flex justify-between items-center mb-2">
                     <span className="opacity-70 text-sm">Active Plan</span>
                     <span className="font-bold">{currentPlan?.name}</span>
                  </div>
                  <div className="flex justify-between items-center text-xl font-black">
                     <span>Amount Due</span>
                     <span>{config.currency} {(currentPlan ? currentPlan.price * config.priceMultiplier : 0).toLocaleString()}</span>
                  </div>
                  <hr className="my-6 border-white/10" />
                  <div className="flex items-center text-xs opacity-70">
                     <ShieldCheck className="w-4 h-4 mr-2" /> Account status will update automatically
                  </div>
               </div>
             )}

             <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                <h3 className="font-bold mb-4">Reference Table ({config.currency})</h3>
                <div className="space-y-3">
                   {PLANS.map(p => (
                     <div key={p.id} className="flex justify-between items-center text-sm p-2 hover:bg-slate-50 rounded-lg transition">
                        <span className="text-slate-500 font-medium">{p.name} ({p.speed})</span>
                        <span className="font-black text-slate-900">{config.currency} {(p.price * config.priceMultiplier).toLocaleString()}</span>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </div>

        {/* WhatsApp */}
        <div className="mt-10 text-center">
             <a 
              href={`https://wa.me/${config.whatsapp.replace(/\s+/g, '')}?text=Hi%20YNet,%20I%20have%20paid%20via%20mobile.%20My%20M-PESA%20code%20is:`}
              target="_blank"
              className="inline-flex items-center px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-2xl font-black transition shadow-lg"
             >
               <PhoneCall className="w-5 h-5 mr-2" /> WhatsApp Confirmation
             </a>
          </div>
      </div>
    </div>
  );
};

export default PayNowPage;
