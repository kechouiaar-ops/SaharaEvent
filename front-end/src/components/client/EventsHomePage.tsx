import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, Filter, MapPin, Calendar, DollarSign, ArrowRight } from 'lucide-react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '../ui/card';
import { Badge } from '../ui/badge';

import api from '../../api/axios';

interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  category: string;
  priceFrom: number;
  image: string;
}

interface EventsHomePageProps {
  onEventClick: (eventId: string) => void;
}

export function EventsHomePage({ onEventClick }: EventsHomePageProps) {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await api.get('/events');
        // Map backend events to frontend interface
        const formattedEvents = response.data.data.map((ev: any) => ({
          id: ev._id,
          title: ev.title,
          date: new Date(ev.date_time).toLocaleDateString(),
          location: ev.location?.address || 'Sahara',
          category: ev.category,
          priceFrom: ev.price,
          image: ev.images && ev.images.length > 0 ? ev.images[0] : 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800'
        }));
        setEvents(formattedEvents);
      } catch (error) {
        console.error('Failed to fetch events:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  return (
    <div className="w-full pb-12 bg-background">
      {/* Hero Section */}
      <section className="relative w-full h-[500px] overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=1600')" }}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center text-center animate-in-slide">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
            {t('home.title', 'Sahara Event')}
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl drop-shadow">
            {t('home.subtitle', 'Découvrez les meilleurs événements à Laâyoune - Sakia El Hamra')}
          </p>

          {/* Search Bar - Glassmorphism */}
          <div className="w-full max-w-3xl glass-dark rounded-2xl p-2 md:p-4 flex flex-col md:flex-row gap-3 shadow-2xl">
            <div className="relative flex-grow">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/70 w-5 h-5" />
              <Input
                type="text"
                placeholder={t('home.searchPlaceholder', 'Rechercher un événement, artiste...')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 h-14 bg-white/10 border-white/20 text-white placeholder:text-white/70 focus:bg-white/20 focus:border-white/30 text-lg rounded-xl"
              />
            </div>
            <Button
              onClick={() => setShowFilters(!showFilters)}
              variant="outline"
              className="h-14 px-6 bg-white/5 border-white/20 text-white hover:bg-white/20 hover:text-white rounded-xl"
            >
              <Filter className="w-5 h-5 mr-2" />
              {t('home.filters', 'Filtres')}
            </Button>
            <Button className="h-14 px-8 text-lg rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_rgba(242,107,31,0.4)] transition-all">
              {t('home.search', 'Rechercher')}
            </Button>
          </div>

          {/* Expandable Filters */}
          {showFilters && (
            <div className="w-full max-w-3xl mt-4 glass-dark rounded-2xl p-6 text-left animate-in-fade grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium text-white/80 mb-2 block">{t('home.category', 'Catégorie')}</label>
                <select className="w-full h-12 px-3 bg-white/10 border border-white/20 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary/50">
                  <option className="text-black">{t('home.allCategories', 'Toutes les catégories')}</option>
                  <option className="text-black">Festival</option>
                  <option className="text-black">Concert</option>
                  <option className="text-black">Exposition</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-white/80 mb-2 block">{t('home.location', 'Lieu')}</label>
                <select className="w-full h-12 px-3 bg-white/10 border border-white/20 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary/50">
                  <option className="text-black">{t('home.allLocations', 'Tous les lieux')}</option>
                  <option className="text-black">Laâyoune</option>
                  <option className="text-black">Sakia El Hamra</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-white/80 mb-2 block">{t('home.price', 'Prix')}</label>
                <select className="w-full h-12 px-3 bg-white/10 border border-white/20 rounded-lg text-white outline-none focus:ring-2 focus:ring-primary/50">
                  <option className="text-black">{t('home.allPrices', 'Tous les prix')}</option>
                  <option className="text-black">0 - 150 DH</option>
                  <option className="text-black">150+ DH</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Events Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground">{t('home.events', 'Événements à venir')}</h2>
            <p className="text-muted-foreground mt-2">{t('home.explore', 'Explorez les expériences inoubliables au Sahara')}</p>
          </div>
          <Button variant="ghost" className="hidden sm:flex text-primary hover:text-primary/80">
            {t('home.viewAll', 'Voir tout')} <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8">
          {loading ? (
             <div className="col-span-full text-center py-10 text-muted-foreground">Chargement des événements...</div>
          ) : events.length === 0 ? (
             <div className="col-span-full text-center py-10 text-muted-foreground">Aucun événement trouvé.</div>
          ) : events.map((event, index) => (
            <Card
              key={event.id}
              className="group overflow-hidden border border-border bg-card hover:shadow-2xl transition-all duration-300 cursor-pointer hover:-translate-y-1"
              onClick={() => onEventClick(event.id)}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground border-none font-semibold px-3 py-1 shadow-lg">
                  {event.category}
                </Badge>
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-xl font-bold line-clamp-1 drop-shadow-md">{event.title}</h3>
                </div>
              </div>
              
              <CardContent className="p-5">
                <div className="space-y-3">
                  <div className="flex items-center text-muted-foreground">
                    <Calendar className="w-4 h-4 mr-3 text-primary/80" />
                    <span className="text-sm font-medium">{event.date}</span>
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <MapPin className="w-4 h-4 mr-3 text-primary/80" />
                    <span className="text-sm font-medium">{event.location}</span>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="p-5 pt-0 flex justify-between items-center border-t border-border mt-2">
                <div>
                  <span className="text-xs text-muted-foreground block mb-0.5">{t('home.from', 'À partir de')}</span>
                  <div className="flex items-center font-bold text-lg text-foreground">
                    <DollarSign className="w-4 h-4 mr-1 text-primary" />
                    {event.priceFrom} <span className="text-sm ml-1 font-normal text-muted-foreground">DH</span>
                  </div>
                </div>
                <Button className="rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors px-6">
                  {t('home.tickets', 'Billets')}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        <Button variant="outline" className="w-full sm:hidden mt-8">
          {t('home.viewAll', 'Voir tout')} <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </section>
    </div>
  );
}
