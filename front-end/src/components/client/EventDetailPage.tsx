import React, { useState } from 'react';
import { ArrowLeft, MapPin, Calendar, Clock, Users, Info } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { BookingModal } from './BookingModal';

interface EventDetailPageProps {
  eventId: string;
  onBack: () => void;
}

export function EventDetailPage({ eventId, onBack }: EventDetailPageProps) {
  const [showBooking, setShowBooking] = useState(false);

  // Mock event data
  const event = {
    id: eventId,
    title: 'Festival des Dattes',
    date: '15 Décembre 2025',
    time: '18:00',
    location: 'Place du Mechouar, Laâyoune',
    category: 'Festival',
    description: 'Célébrez la richesse culturelle du Sahara avec le Festival des Dattes. Une expérience unique mêlant traditions, musique et gastronomie locale.',
    organizer: 'Office du Tourisme Laâyoune',
    cancelPolicy: 'Annulation gratuite jusqu\'à 48h avant l\'événement',
    capacity: 500,
    attendees: 342,
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800',
    tickets: [
      { type: 'Normal', price: 150, available: 158 },
      { type: 'VIP', price: 300, available: 45 }
    ]
  };

  return (
    <div className="min-h-screen bg-[#F4F6F8] pb-6">
      {/* Event Image */}
      <div className="relative h-64">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <Badge className="absolute top-4 right-4 bg-[#7D3C98] hover:bg-[#7D3C98]">
          {event.category}
        </Badge>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Title */}
        <div>
          <h1 className="text-[#333333] mb-2">{event.title}</h1>
          <p className="text-[#666666]">
            Organisé par {event.organizer}
          </p>
        </div>

        {/* Quick Info */}
        <Card className="border-[#D8DCE3]">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-start">
              <Calendar className="w-5 h-5 mr-3 text-[#BB8FCE] mt-1" />
              <div>
                <p className="text-[#333333]">{event.date}</p>
                <p className="text-sm text-[#666666]">à {event.time}</p>
              </div>
            </div>
            <div className="flex items-start">
              <MapPin className="w-5 h-5 mr-3 text-[#BB8FCE] mt-1" />
              <p className="text-[#333333]">{event.location}</p>
            </div>
            <div className="flex items-start">
              <Users className="w-5 h-5 mr-3 text-[#BB8FCE] mt-1" />
              <p className="text-[#333333]">
                {event.attendees} / {event.capacity} participants
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Description */}
        <Card className="border-[#D8DCE3]">
          <CardContent className="p-4">
            <h3 className="text-[#333333] mb-2">Description</h3>
            <p className="text-[#666666]">{event.description}</p>
          </CardContent>
        </Card>

        {/* Map Preview */}
        <Card className="border-[#D8DCE3]">
          <CardContent className="p-4">
            <h3 className="text-[#333333] mb-3">Localisation</h3>
            <div className="h-48 bg-[#E8DAEF] rounded-lg flex items-center justify-center">
              <div className="text-center text-[#666666]">
                <MapPin className="w-12 h-12 mx-auto mb-2 text-[#BB8FCE]" />
                <p>Carte interactive</p>
                <p className="text-sm">{event.location}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tickets */}
        <Card className="border-[#D8DCE3]">
          <CardContent className="p-4">
            <h3 className="text-[#333333] mb-3">Billets disponibles</h3>
            <div className="space-y-3">
              {event.tickets.map((ticket) => (
                <div
                  key={ticket.type}
                  className="flex items-center justify-between p-3 bg-[#F4F6F8] rounded-lg"
                >
                  <div>
                    <p className="text-[#333333]">{ticket.type}</p>
                    <p className="text-sm text-[#666666]">
                      {ticket.available} places restantes
                    </p>
                  </div>
                  <p className="text-[#7D3C98]">{ticket.price} DH</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Conditions */}
        <Card className="border-[#D8DCE3] bg-[#E8DAEF]">
          <CardContent className="p-4">
            <div className="flex items-start">
              <Info className="w-5 h-5 mr-3 text-[#7D3C98] mt-1" />
              <div>
                <p className="text-[#333333] mb-1">Politique d'annulation</p>
                <p className="text-sm text-[#666666]">{event.cancelPolicy}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Booking Button */}
        <div className="sticky bottom-0 left-0 right-0 bg-[#F4F6F8] p-4 -mx-4 -mb-4">
          <Button
            onClick={() => setShowBooking(true)}
            className="w-full bg-[#7D3C98] hover:bg-[#BB8FCE] text-white py-6"
          >
            Réserver / Acheter des Billets
          </Button>
        </div>
      </div>

      {/* Booking Modal */}
      {showBooking && (
        <BookingModal
          event={event}
          onClose={() => setShowBooking(false)}
        />
      )}
    </div>
  );
}