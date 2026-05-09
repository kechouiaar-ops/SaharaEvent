import React, { useState } from 'react';
import { Home, Calendar, Ticket, User, LogOut, Search, Filter, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { EventsHomePage } from './client/EventsHomePage';
import { EventDetailPage } from './client/EventDetailPage';
import { MyTicketsPage } from './client/MyTicketsPage';
import { ProfilePage } from './client/ProfilePage';
import { LanguageSwitcher } from './LanguageSwitcher';

import logoImage from '../assets/logo.png';
import { useTranslation } from 'react-i18next';

export function ClientInterface() {
  const navigate = useNavigate();
  const { t } = useTranslation();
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
    <div className="min-h-screen flex flex-col bg-background">
      {/* Modern Desktop Navigation */}
      <header className="bg-white dark:bg-card text-card-foreground border-b border-border shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentPage('home')}>
              <img src={logoImage} alt="Sahara Event Logo" className="w-8 h-8 object-contain" />
              <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-[#BB8FCE]">
                Sahara Event
              </h1>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <button
                onClick={() => setCurrentPage('home')}
                className={`text-sm font-medium transition-colors ${
                  currentPage === 'home'
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-primary'
                }`}
              >
                {t('nav.home', 'Accueil')}
              </button>
              <button
                onClick={() => setCurrentPage('tickets')}
                className={`text-sm font-medium transition-colors ${
                  currentPage === 'tickets'
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-primary'
                }`}
              >
                {t('nav.tickets', 'Mes Billets')}
              </button>
              <button
                onClick={() => setCurrentPage('profile')}
                className={`text-sm font-medium transition-colors ${
                  currentPage === 'profile'
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-primary'
                }`}
              >
                {t('nav.profile', 'Profil')}
              </button>
            </nav>

            <div className="flex items-center space-x-4">
              <LanguageSwitcher />
              <button
                onClick={() => navigate('/login')}
                className="text-sm font-medium text-muted-foreground hover:text-destructive transition-colors flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden md:inline">{t('nav.logout', 'Déconnexion')}</span>
              </button>
            </div>
          </div>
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