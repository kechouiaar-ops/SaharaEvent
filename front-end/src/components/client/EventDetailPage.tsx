import React, { useState, useEffect } from 'react';
import { ArrowLeft, MapPin, Calendar, Clock, Users, Info, Loader2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { BookingModal } from './BookingModal';
import api from '../../api/axios';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default leaflet marker icon in React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
});
L.Marker.prototype.options.icon = DefaultIcon;

interface EventDetailPageProps {
  eventId: string;
  onBack: () => void;
}

export function EventDetailPage({ eventId, onBack }: EventDetailPageProps) {
  const [showBooking, setShowBooking] = useState(false);
  const [event, setEvent] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await api.get(`/events/${eventId}`);
        const data = response.data.data;
        setEvent({
          id: data._id,
          title: data.title,
          date: new Date(data.date_time).toLocaleDateString(),
          time: new Date(data.date_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          location: data.location?.address || 'Sahara',
          lat: data.location?.coordinates ? data.location.coordinates[1] : 27.1536,
          lng: data.location?.coordinates ? data.location.coordinates[0] : -13.2033,
          category: data.category,
          description: data.description,
          organizer: data.organizer?.name || 'Inconnu',
          cancelPolicy: 'Annulation gratuite jusqu\'à 48h avant l\'événement',
          capacity: data.available_tickets, // Just an estimation or actual field if exists
          attendees: data.bookings_count || 0,
          image: data.images && data.images.length > 0 ? data.images[0] : 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800',
          tickets: [
            { type: 'Normal', price: data.price, available: data.available_tickets }
          ]
        });
      } catch (error) {
        console.error('Failed to fetch event:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [eventId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F4F6F8] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#7D3C98]" />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-[#F4F6F8] flex items-center justify-center flex-col">
        <p className="text-[#333333] mb-4">Événement introuvable</p>
        <Button onClick={onBack}>Retour</Button>
      </div>
    );
  }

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
            <div className="h-64 rounded-lg overflow-hidden border border-border relative z-0">
              <MapContainer 
                center={[event.lat, event.lng]} 
                zoom={13} 
                scrollWheelZoom={false}
                style={{ height: "100%", width: "100%", zIndex: 0 }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[event.lat, event.lng]}>
                  <Popup>
                    {event.location}
                  </Popup>
                </Marker>
              </MapContainer>
            </div>
          </CardContent>
        </Card>

        {/* Tickets */}
        <Card className="border-[#D8DCE3]">
          <CardContent className="p-4">
            <h3 className="text-[#333333] mb-3">Billets disponibles</h3>
            <div className="space-y-3">
              {event.tickets.map((ticket: any) => (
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