import React, { useState } from 'react';
import { LayoutDashboard, PlusCircle, QrCode, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { OrganizerDashboard } from './organizer/OrganizerDashboard';
import { CreateEventPage } from './organizer/CreateEventPage';
import { ValidatePage } from './organizer/ValidatePage';

import logoImage from '../assets/logo.png';

export function OrganizerInterface() {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'create' | 'validate'>('dashboard');

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header with Navigation */}
      <header className="bg-[#7D3C98] text-white shadow-md sticky top-0 z-10">
        <div className="p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-white rounded-full p-1 flex items-center justify-center h-8 w-8">
              <img src={logoImage} alt="Sahara Event Logo" className="w-full h-full object-contain" />
            </div>
            <h1 className="text-xl font-bold">Sahara Event - Organisateur</h1>
          </div>
          <nav className="flex items-center justify-between gap-2">
            <button
              onClick={() => setCurrentPage('dashboard')}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors flex-1 ${
                currentPage === 'dashboard'
                  ? 'bg-[#BB8FCE]'
                  : 'hover:bg-[#BB8FCE]'
              }`}
            >
              <LayoutDashboard className="w-5 h-5 mb-1" />
              <span className="text-xs">Tableau</span>
            </button>
            <button
              onClick={() => setCurrentPage('create')}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors flex-1 ${
                currentPage === 'create'
                  ? 'bg-[#BB8FCE]'
                  : 'hover:bg-[#BB8FCE]'
              }`}
            >
              <PlusCircle className="w-5 h-5 mb-1" />
              <span className="text-xs">Créer</span>
            </button>
            <button
              onClick={() => setCurrentPage('validate')}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors flex-1 ${
                currentPage === 'validate'
                  ? 'bg-[#BB8FCE]'
                  : 'hover:bg-[#BB8FCE]'
              }`}
            >
              <QrCode className="w-5 h-5 mb-1" />
              <span className="text-xs">Valider</span>
            </button>
            <button
              onClick={() => navigate('/login')}
              className="flex flex-col items-center py-2 px-3 rounded-lg hover:bg-[#EC7063] transition-colors flex-1"
            >
              <LogOut className="w-5 h-5 mb-1" />
              <span className="text-xs">Déconnexion</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        {currentPage === 'dashboard' && (
          <OrganizerDashboard onCreateEvent={() => setCurrentPage('create')} />
        )}
        {currentPage === 'create' && (
          <CreateEventPage onBack={() => setCurrentPage('dashboard')} />
        )}
        {currentPage === 'validate' && (
          <ValidatePage />
        )}
      </div>
    </div>
  );
}