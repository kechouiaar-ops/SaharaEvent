import React, { useState } from 'react';
import { Shield, Users, Calendar, Settings, LogOut } from 'lucide-react';
import { AdminDashboard } from './admin/AdminDashboard';
import { UserManagement } from './admin/UserManagement';
import { EventModeration } from './admin/EventModeration';
import { SystemSettings } from './admin/SystemSettings';

interface AdminInterfaceProps {
  onLogout: () => void;
}

export function AdminInterface({ onLogout }: AdminInterfaceProps) {
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'users' | 'events' | 'settings'>('dashboard');

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header with Navigation */}
      <header className="bg-[#7D3C98] text-white shadow-md sticky top-0 z-10">
        <div className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Shield className="w-6 h-6" />
            <h1>Admin - Sahara Event</h1>
          </div>
          <nav className="flex items-center justify-between gap-2">
            <button
              onClick={() => setCurrentPage('dashboard')}
              className={`flex flex-col items-center py-2 px-2 rounded-lg transition-colors flex-1 ${
                currentPage === 'dashboard'
                  ? 'bg-[#BB8FCE]'
                  : 'hover:bg-[#BB8FCE]'
              }`}
            >
              <Shield className="w-5 h-5 mb-1" />
              <span className="text-xs">Tableau</span>
            </button>
            <button
              onClick={() => setCurrentPage('users')}
              className={`flex flex-col items-center py-2 px-2 rounded-lg transition-colors flex-1 ${
                currentPage === 'users'
                  ? 'bg-[#BB8FCE]'
                  : 'hover:bg-[#BB8FCE]'
              }`}
            >
              <Users className="w-5 h-5 mb-1" />
              <span className="text-xs">Utilisateurs</span>
            </button>
            <button
              onClick={() => setCurrentPage('events')}
              className={`flex flex-col items-center py-2 px-2 rounded-lg transition-colors flex-1 ${
                currentPage === 'events'
                  ? 'bg-[#BB8FCE]'
                  : 'hover:bg-[#BB8FCE]'
              }`}
            >
              <Calendar className="w-5 h-5 mb-1" />
              <span className="text-xs">Événements</span>
            </button>
            <button
              onClick={() => setCurrentPage('settings')}
              className={`flex flex-col items-center py-2 px-2 rounded-lg transition-colors flex-1 ${
                currentPage === 'settings'
                  ? 'bg-[#BB8FCE]'
                  : 'hover:bg-[#BB8FCE]'
              }`}
            >
              <Settings className="w-5 h-5 mb-1" />
              <span className="text-xs">Paramètres</span>
            </button>
            <button
              onClick={onLogout}
              className="flex flex-col items-center py-2 px-2 rounded-lg hover:bg-[#EC7063] transition-colors flex-1"
            >
              <LogOut className="w-5 h-5 mb-1" />
              <span className="text-xs">Déconnexion</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        {currentPage === 'dashboard' && <AdminDashboard />}
        {currentPage === 'users' && <UserManagement />}
        {currentPage === 'events' && <EventModeration />}
        {currentPage === 'settings' && <SystemSettings />}
      </div>
    </div>
  );
}