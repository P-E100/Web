
import React, { useState } from 'react';
import { BRAND } from '../constants';
import { Wifi, Lock, User, Eye, EyeOff, ArrowLeft, Loader2 } from 'lucide-react';
import { store } from '../store';
// Added Region import to support the new prop
import { User as UserType, Region } from '../types';

interface Props {
  onLogin: (user: UserType) => void;
  onBack: () => void;
  // Added region prop to fix assignment error in App.tsx
  region: Region;
}

const LoginPage: React.FC<Props> = ({ onLogin, onBack, region }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const user = store.getUsers().find(u => 
      (u.username === username || u.phoneNumber === username) && 
      (password === 'Admin@123' || password === u.phoneNumber.replace('+', ''))
    );

    if (user) {
      onLogin(user);
    } else {
      setError('Invalid credentials. Hint: try "admin" / "Admin@123" or your phone number.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-slate-50 px-4">
      <button 
        onClick={onBack}
        className="absolute top-8 left-8 flex items-center text-slate-600 hover:text-blue-700 font-medium"
      >
        <ArrowLeft className="w-5 h-5 mr-2" /> Back to Home
      </button>

      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-700 rounded-3xl shadow-xl mb-6">
            <Wifi className="text-white w-10 h-10" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">YNet Surf Portal</h1>
          <p className="text-slate-500 mt-2">Manage your connection and account</p>
        </div>

        <div className="bg-white p-10 rounded-3xl shadow-2xl border border-slate-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Username or Phone</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="block w-full pl-11 pr-4 py-4 border-2 border-slate-100 rounded-2xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 transition"
                  placeholder="e.g. 0712345678"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-11 pr-12 py-4 border-2 border-slate-100 rounded-2xl text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500 transition"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="w-4 h-4 rounded text-blue-600 border-slate-300 focus:ring-blue-500" />
                <span className="ml-2 text-sm text-slate-600">Remember me</span>
              </label>
              <a href="#" className="text-sm font-bold text-blue-700 hover:text-blue-800">Forgot password?</a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-700 hover:bg-blue-800 text-white py-4 rounded-2xl font-bold flex items-center justify-center transition shadow-lg disabled:opacity-70"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Logging in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>
        </div>
        
        <p className="mt-8 text-center text-slate-500 text-sm">
          Don't have an account? <a href="#plans" onClick={onBack} className="font-bold text-blue-700 hover:text-blue-800">Choose a plan</a>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;