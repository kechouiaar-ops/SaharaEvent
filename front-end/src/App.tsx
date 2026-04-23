import React, { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { ClientInterface } from './components/ClientInterface';
import { OrganizerInterface } from './components/OrganizerInterface';
import { AdminInterface } from './components/AdminInterface';
import ProtectedRoute from './components/ProtectedRoute';
import { Routes, Route } from "react-router-dom"; 
export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<'client' | 'organizer' | 'admin'>('client');

  const handleLogin = (role: 'client' | 'organizer' | 'admin') => {
    setUserRole(role);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };
  <Routes>
  <Route path="/" element={<LoginPage />} />
  <Route path="/admin" element={<AdminInterface />} />
  <Route path="/client" element={<ClientInterface />} />
  <Route path="/admin" element={
  <ProtectedRoute role="admin">
    <AdminInterface />
  </ProtectedRoute>
} />
</Routes>

  return (
    
    <div className="min-h-screen bg-gradient-to-br from-[#333333] to-[#666666] flex items-center justify-center p-4">
      {/* Mobile Frame */}
      <div className="relative w-full max-w-[430px] h-[932px] bg-black rounded-[60px] shadow-2xl p-3">
        {/* Screen Bezel */}
        <div className="w-full h-full bg-white rounded-[48px] overflow-hidden relative">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-40 h-7 bg-black rounded-b-3xl z-50"></div>
          
          {/* App Content */}
          <div className="w-full h-full overflow-hidden">
            {!isLoggedIn ? (
              <LoginPage onLogin={handleLogin} />
            ) : (
              <>
                {userRole === 'client' && <ClientInterface onLogout={handleLogout} />}
                {userRole === 'organizer' && <OrganizerInterface onLogout={handleLogout} />}
                {userRole === 'admin' && <AdminInterface onLogout={handleLogout} />}
              </>
            )}
          </div>
        </div>
        
        {/* Power Button */}
        <div className="absolute right-0 top-32 w-1 h-16 bg-[#1a1a1a] rounded-l"></div>
        
        {/* Volume Buttons */}
        <div className="absolute left-0 top-24 w-1 h-12 bg-[#1a1a1a] rounded-r"></div>
        <div className="absolute left-0 top-40 w-1 h-12 bg-[#1a1a1a] rounded-r"></div>
      </div>
    </div>
  );
}