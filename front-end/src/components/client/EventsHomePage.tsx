import React, { useState } from 'react';
import { Search, Filter, MapPin, Calendar, DollarSign } from 'lucide-react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';

interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  category: string;
  priceFrom: number;
  image: string;
}

const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Festival des Dattes',
    date: '15 Déc 2025',
    location: 'Laâyoune',
    category: 'Festival',
    priceFrom: 150,
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800'
  },
  {
    id: '2',
    title: 'Concert de Musique Hassanie',
    date: '20 Déc 2025',
    location: 'Sakia El Hamra',
    category: 'Concert',
    priceFrom: 200,
    image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=800'
  },
  {
    id: '3',
    title: 'Exposition d\'Art Saharien',
    date: '25 Déc 2025',
    location: 'Laâyoune',
    category: 'Exposition',
    priceFrom: 100,
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800'
  },
  {
    id: '4',
    title: 'Marathon du Désert',
    date: '30 Déc 2025',
    location: 'Sahara',
    category: 'Sport',
    priceFrom: 300,
    image: 'https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=800'
  },
  {
    id: '5',
    title: 'Soirée Gastronomique',
    date: '5 Jan 2026',
    location: 'Laâyoune',
    category: 'Gastronomie',
    priceFrom: 250,
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800'
  },
  {
    id: '6',
    title: 'Spectacle de Danse Traditionnelle',
    date: '10 Jan 2026',
    location: 'Sakia El Hamra',
    category: 'Spectacle',
    priceFrom: 180,
    image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?w=800'
  }
];

interface EventsHomePageProps {
  onEventClick: (eventId: string) => void;
}

export function EventsHomePage({ onEventClick }: EventsHomePageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="p-4 space-y-4">
      {/* Search Bar */}
      <div className="bg-white rounded-lg shadow-md p-4 border border-[#D8DCE3]">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#666666] w-5 h-5" />
          <Input
            type="text"
            placeholder="Rechercher un événement, artiste..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 border-[#D8DCE3] focus:border-[#BB8FCE]"
          />
        </div>
        <Button
          onClick={() => setShowFilters(!showFilters)}
          className="w-full mt-3 bg-[#BB8FCE] hover:bg-[#7D3C98] text-white"
        >
          <Filter className="w-4 h-4 mr-2" />
          Filtres Avancés
        </Button>

        {showFilters && (
          <div className="mt-4 p-4 bg-[#F4F6F8] rounded-lg space-y-3">
            <div>
              <label className="text-sm text-[#666666] mb-1 block">Catégorie</label>
              <select className="w-full p-2 border border-[#D8DCE3] rounded-md focus:border-[#BB8FCE] focus:outline-none">
                <option>Toutes les catégories</option>
                <option>Festival</option>
                <option>Concert</option>
                <option>Exposition</option>
                <option>Sport</option>
                <option>Gastronomie</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-[#666666] mb-1 block">Lieu</label>
              <select className="w-full p-2 border border-[#D8DCE3] rounded-md focus:border-[#BB8FCE] focus:outline-none">
                <option>Tous les lieux</option>
                <option>Laâyoune</option>
                <option>Sakia El Hamra</option>
                <option>Sahara</option>
              </select>
            </div>
            <div>
              <label className="text-sm text-[#666666] mb-1 block">Prix</label>
              <select className="w-full p-2 border border-[#D8DCE3] rounded-md focus:border-[#BB8FCE] focus:outline-none">
                <option>Tous les prix</option>
                <option>0 - 150 DH</option>
                <option>150 - 300 DH</option>
                <option>300+ DH</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Events Grid */}
      <div className="space-y-4">
        <h2 className="text-[#333333]">Événements à venir</h2>
        <div className="grid grid-cols-1 gap-4">
          {mockEvents.map((event) => (
            <Card
              key={event.id}
              className="overflow-hidden border-[#D8DCE3] hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => onEventClick(event.id)}
            >
              <div className="relative h-40">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
                <Badge className="absolute top-2 right-2 bg-[#7D3C98] hover:bg-[#7D3C98]">
                  {event.category}
                </Badge>
              </div>
              <CardContent className="p-4">
                <h3 className="text-[#333333] mb-2">{event.title}</h3>
                <div className="space-y-2 text-sm text-[#666666]">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-[#BB8FCE]" />
                    {event.date}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2 text-[#BB8FCE]" />
                    {event.location}
                  </div>
                  <div className="flex items-center">
                    <DollarSign className="w-4 h-4 mr-2 text-[#BB8FCE]" />
                    À partir de {event.priceFrom} DH
                  </div>
                </div>
                <Button className="w-full mt-4 bg-[#7D3C98] hover:bg-[#BB8FCE] text-white">
                  Voir les détails
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
