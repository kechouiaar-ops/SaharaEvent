import React, { useState } from 'react';
import { Home, Calendar, Ticket, User, LogOut, Search, Filter, MapPin } from 'lucide-react';
import { EventsHomePage } from './client/EventsHomePage';
import { EventDetailPage } from './client/EventDetailPage';
import { MyTicketsPage } from './client/MyTicketsPage';
import { ProfilePage } from './client/ProfilePage';

interface ClientInterfaceProps {
  onLogout: () => void;
}

export function ClientInterface({ onLogout }: ClientInterfaceProps) {
  const [currentPage, setCurrentPage] = useState<'home' | 'detail' | 'tickets' | 'profile'>('home');
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

  const handleEventClick = (eventId: string) => {
    setSelectedEventId(eventId);
    setCurrentPage('detail');
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setSelectedEventId(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header with Navigation */}
      <header className="bg-[#7D3C98] text-white shadow-md sticky top-0 z-10">
        <div className="p-4">
          <h1 className="mb-3">Sahara Event</h1>
          <nav className="flex items-center justify-between gap-2">
            <button
              onClick={() => setCurrentPage('home')}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors flex-1 ${
                currentPage === 'home'
                  ? 'bg-[#BB8FCE]'
                  : 'hover:bg-[#BB8FCE]'
              }`}
            >
              <Home className="w-5 h-5 mb-1" />
              <span className="text-xs">Accueil</span>
            </button>
            <button
              onClick={() => setCurrentPage('tickets')}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors flex-1 ${
                currentPage === 'tickets'
                  ? 'bg-[#BB8FCE]'
                  : 'hover:bg-[#BB8FCE]'
              }`}
            >
              <Ticket className="w-5 h-5 mb-1" />
              <span className="text-xs">Mes Billets</span>
            </button>
            <button
              onClick={() => setCurrentPage('profile')}
              className={`flex flex-col items-center py-2 px-3 rounded-lg transition-colors flex-1 ${
                currentPage === 'profile'
                  ? 'bg-[#BB8FCE]'
                  : 'hover:bg-[#BB8FCE]'
              }`}
            >
              <User className="w-5 h-5 mb-1" />
              <span className="text-xs">Profil</span>
            </button>
            <button
              onClick={onLogout}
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
        {currentPage === 'home' && (
          <EventsHomePage onEventClick={handleEventClick} />
        )}
        {currentPage === 'detail' && selectedEventId && (
          <EventDetailPage eventId={selectedEventId} onBack={handleBackToHome} />
        )}
        {currentPage === 'tickets' && (
          <MyTicketsPage />
        )}
        {currentPage === 'profile' && (
          <ProfilePage />
        )}
      </div>
    </div>
  );
}