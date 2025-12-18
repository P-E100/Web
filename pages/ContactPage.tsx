
import React, { useState } from 'react';
// Added REGION_CONFIG to access regional support details
import { BRAND, REGION_CONFIG } from '../constants';
// Added Region import for types
import { Region } from '../types';
import { 
  PhoneCall, 
  Mail, 
  MapPin, 
  Clock, 
  ArrowLeft,
  MessageSquare,
  Facebook,
  Twitter,
  Instagram,
  CheckCircle,
  AlertCircle,
  HelpCircle,
  CreditCard,
  Navigation
} from 'lucide-react';

interface Props {
  onBack: () => void;
  // Added region prop to fix assignment error in App.tsx
  region: Region;
}

const ContactPage: React.FC<Props> = ({ onBack, region }) => {
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  // Helper to access current region's configuration
  const config = REGION_CONFIG[region];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('loading');
    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => setFormStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b border-slate-200 py-6 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center text-slate-600 hover:text-blue-700 font-bold transition">
            <ArrowLeft className="w-5 h-5 mr-2" /> Back
          </button>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-700 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-full"></div>
            </div>
            <span className="font-bold text-slate-900">Support Center</span>
          </div>
          <div className="w-24 hidden md:block"></div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4">How Can We Help?</h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto">
            Get technical assistance, billing support, or request a new installation. We're here for you.
          </p>
        </div>

        {/* Quick Help Shortcuts */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
           {[
             { icon: CheckCircle, label: "Install Request", color: "blue" },
             { icon: CreditCard, label: "Billing Issue", color: "green" },
             { icon: AlertCircle, label: "Network Down", color: "red" },
             { icon: HelpCircle, label: "Plan Inquiry", color: "orange" }
           ].map((item, idx) => (
             <button key={idx} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition text-center group">
                <div className={`w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 mx-auto mb-4 flex items-center justify-center group-hover:bg-${item.color}-50 group-hover:text-${item.color}-600 transition`}>
                   <item.icon className="w-6 h-6" />
                </div>
                <span className="font-bold text-sm text-slate-700">{item.label}</span>
             </button>
           ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Details */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-start space-x-6">
              <div className="w-12 h-12 bg-blue-100 text-blue-700 rounded-2xl flex items-center justify-center flex-shrink-0">
                <PhoneCall className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Call/WhatsApp</h3>
                {/* Fixed: Use regional config instead of BRAND which doesn't have whatsapp */}
                <p className="text-slate-600 font-medium">{config.whatsapp}</p>
                <p className="text-slate-400 text-sm mt-1">Available 24/7 for support</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-start space-x-6">
              <div className="w-12 h-12 bg-orange-100 text-orange-700 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Email Us</h3>
                <p className="text-slate-600 font-medium">support@ynetsurf.com</p>
                <p className="text-slate-400 text-sm mt-1">Typical response: 2 hours</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex items-start space-x-6">
              <div className="w-12 h-12 bg-green-100 text-green-700 rounded-2xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Visit Office</h3>
                <p className="text-slate-600 font-medium">YNet Tech Hub, 3rd Floor</p>
                <p className="text-slate-400 text-sm mt-1">Main St, Nairobi, Kenya</p>
              </div>
            </div>

            <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl">
              <h3 className="text-xl font-bold mb-6 flex items-center"><Clock className="w-5 h-5 mr-2 text-orange-500" /> Working Hours</h3>
              <div className="space-y-3 text-sm text-slate-400">
                 <div className="flex justify-between"><span>Monday - Friday</span> <span>8:00 AM - 8:00 PM</span></div>
                 <div className="flex justify-between"><span>Saturday</span> <span>9:00 AM - 5:00 PM</span></div>
                 <div className="flex justify-between"><span>Sunday</span> <span>10:00 AM - 2:00 PM</span></div>
              </div>
              <div className="mt-8 flex space-x-4">
                <Facebook className="w-5 h-5 hover:text-blue-400 cursor-pointer" />
                <Twitter className="w-5 h-5 hover:text-blue-400 cursor-pointer" />
                <Instagram className="w-5 h-5 hover:text-blue-400 cursor-pointer" />
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
              <h2 className="text-2xl font-bold text-slate-900 mb-8">Service Request Form</h2>
              
              {formStatus === 'success' ? (
                <div className="py-12 text-center">
                   <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10" />
                   </div>
                   <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                   <p className="text-slate-500 mb-8">Our team will get back to you shortly via phone or email.</p>
                   <button onClick={() => setFormStatus('idle')} className="text-blue-700 font-bold hover:underline">Send another message</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                    <input required type="text" className="w-full p-4 border border-slate-100 rounded-2xl bg-slate-50 focus:outline-none focus:bg-white focus:border-blue-500 transition" placeholder="Your Name" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                    <input required type="tel" className="w-full p-4 border border-slate-100 rounded-2xl bg-slate-50 focus:outline-none focus:bg-white focus:border-blue-500 transition" placeholder="0712 345 678" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-slate-700 mb-2">Subject</label>
                    <select className="w-full p-4 border border-slate-100 rounded-2xl bg-slate-50 focus:outline-none focus:bg-white focus:border-blue-500 transition">
                      <option>New Installation Request</option>
                      <option>Technical Issue / Support</option>
                      <option>Billing & Payment Query</option>
                      <option>Plan Upgrade Request</option>
                      <option>General Feedback</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-bold text-slate-700 mb-2">Detailed Message</label>
                    <textarea required rows={5} className="w-full p-4 border border-slate-100 rounded-2xl bg-slate-50 focus:outline-none focus:bg-white focus:border-blue-500 transition" placeholder="Tell us more about your request..."></textarea>
                  </div>
                  <div className="md:col-span-2">
                    <button 
                      type="submit" 
                      disabled={formStatus === 'loading'}
                      className="w-full bg-blue-700 hover:bg-blue-800 text-white px-10 py-5 rounded-2xl font-black transition shadow-lg flex items-center justify-center disabled:opacity-50"
                    >
                      {formStatus === 'loading' ? 'Sending...' : (
                        <><MessageSquare className="w-5 h-5 mr-2" /> Submit Request</>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;