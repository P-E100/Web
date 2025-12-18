
import React, { useState, useEffect } from 'react';
import { User, UserStatus, Region } from './types';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import ClientPortal from './pages/ClientPortal';
import AdminDashboard from './pages/AdminDashboard';
import SuspendedPage from './pages/SuspendedPage';
import ExpiredPage from './pages/ExpiredPage';
import ContactPage from './pages/ContactPage';
import PlansPage from './pages/PlansPage';
import PayNowPage from './pages/PayNowPage';
import PublicStatusPage from './pages/PublicStatusPage';
import { store } from './store';

type View = 'home' | 'login' | 'portal' | 'admin' | 'contact' | 'suspended' | 'expired' | 'plans' | 'paynow' | 'expired-check';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('home');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [region, setRegion] = useState<Region>('kenya');

  // Simple Router Emulator
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'login') setCurrentView('login');
      else if (hash === 'contact') setCurrentView('contact');
      else if (hash === 'plans') setCurrentView('plans');
      else if (hash === 'paynow') setCurrentView('paynow');
      else if (hash === 'expired-check') setCurrentView('expired-check');
      else if (hash === 'expired') setCurrentView('expired');
      else if (hash === 'portal' && currentUser) {
        if (currentUser.status === UserStatus.SUSPENDED) setCurrentView('suspended');
        else if (currentUser.status === UserStatus.EXPIRED) setCurrentView('expired');
        else setCurrentView('portal');
      }
      else if (hash === 'admin' && currentUser?.role !== 'client') setCurrentView('admin');
      else if (hash === 'suspended' && currentUser) setCurrentView('suspended');
      else setCurrentView('home');
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial check

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [currentUser]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setRegion(user.region); 
    if (user.status === UserStatus.SUSPENDED) {
      navigate('suspended');
    } else if (user.status === UserStatus.EXPIRED) {
      navigate('expired');
    } else if (user.role === 'client') {
      navigate('portal');
    } else {
      navigate('admin');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('home');
    window.location.hash = '';
  };

  const navigate = (view: View) => {
    if (view === 'portal') {
      if (currentUser?.status === UserStatus.SUSPENDED) {
        setCurrentView('suspended');
        window.location.hash = 'suspended';
        return;
      }
      if (currentUser?.status === UserStatus.EXPIRED) {
        setCurrentView('expired');
        window.location.hash = 'expired';
        return;
      }
    }
    setCurrentView(view);
    window.location.hash = view;
  };

  const handleRegionChange = (newRegion: Region) => {
    setRegion(newRegion);
  };

  return (
    <div className="min-h-screen">
      {currentView === 'home' && (
        <LandingPage 
          onNavigate={navigate} 
          region={region} 
          onRegionChange={handleRegionChange} 
        />
      )}
      {currentView === 'login' && (
        <LoginPage 
          onLogin={handleLogin} 
          onBack={() => navigate('home')} 
          region={region} 
        />
      )}
      {currentView === 'contact' && (
        <ContactPage 
          onBack={() => navigate('home')} 
          region={region} 
        />
      )}
      {currentView === 'plans' && (
        <PlansPage 
          onBack={() => navigate('home')} 
          onSelect={() => navigate('login')} 
          region={region} 
        />
      )}
      {currentView === 'paynow' && (
        <PayNowPage 
          onBack={() => navigate('home')} 
          user={currentUser} 
          region={region} 
        />
      )}
      {currentView === 'expired-check' && (
        <PublicStatusPage 
          onBack={() => navigate('home')} 
          region={region} 
          onNavigate={navigate}
        />
      )}
      {currentView === 'portal' && currentUser && (
        <ClientPortal 
          user={currentUser} 
          onLogout={handleLogout} 
          region={currentUser.region} 
        />
      )}
      {currentView === 'admin' && currentUser && (
        <AdminDashboard 
          user={currentUser} 
          onLogout={handleLogout} 
          region={currentUser.region} 
        />
      )}
      {currentView === 'suspended' && currentUser && (
        <SuspendedPage 
          user={currentUser} 
          onLogout={handleLogout} 
          region={currentUser.region} 
        />
      )}
      {currentView === 'expired' && (
        <ExpiredPage 
          user={currentUser} 
          onLogout={handleLogout} 
          region={region} 
          onNavigate={navigate}
        />
      )}
    </div>
  );
};

export default App;
