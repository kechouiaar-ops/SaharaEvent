import React, { useState } from 'react';
import { CheckCircle, XCircle, Star, Trash2 } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface Event {
  id: string;
  title: string;
  organizer: string;
  date: string;
  status: 'pending' | 'approved' | 'suspended' | 'featured';
  category: string;
}

const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Festival des Dattes',
    organizer: 'Office du Tourisme',
    date: '15 Déc 2025',
    status: 'approved',
    category: 'Festival'
  },
  {
    id: '2',
    title: 'Concert de Jazz',
    organizer: 'Mohamed El Fassi',
    date: '20 Déc 2025',
    status: 'pending',
    category: 'Concert'
  },
  {
    id: '3',
    title: 'Exposition d\'Art',
    organizer: 'Fatima Bennani',
    date: '25 Déc 2025',
    status: 'approved',
    category: 'Exposition'
  },
  {
    id: '4',
    title: 'Événement Suspect',
    organizer: 'Compte Signalé',
    date: '30 Déc 2025',
    status: 'suspended',
    category: 'Autre'
  }
];

export function EventModeration() {
  const [events, setEvents] = useState<Event[]>(mockEvents);

  const handleApprove = (eventId: string) => {
    setEvents(events.map(e => 
      e.id === eventId ? { ...e, status: 'approved' as const } : e
    ));
  };

  const handleSuspend = (eventId: string) => {
    setEvents(events.map(e => 
      e.id === eventId ? { ...e, status: 'suspended' as const } : e
    ));
  };

  const handleFeature = (eventId: string) => {
    setEvents(events.map(e => 
      e.id === eventId ? { ...e, status: 'featured' as const } : e
    ));
  };

  const handleDelete = (eventId: string) => {
    setEvents(events.filter(e => e.id !== eventId));
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-[#58D683] hover:bg-[#58D683]">Validé</Badge>;
      case 'pending':
        return <Badge className="bg-[#5DADE2] hover:bg-[#5DADE2]">En attente</Badge>;
      case 'suspended':
        return <Badge className="bg-[#EC7063] hover:bg-[#EC7063]">Suspendu</Badge>;
      case 'featured':
        return <Badge className="bg-[#7D3C98] hover:bg-[#7D3C98]">À la une</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-[#333333]">Modération des Événements</h2>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="border-[#D8DCE3]">
          <CardContent className="p-3 text-center">
            <p className="text-xl text-[#5DADE2] mb-1">
              {events.filter(e => e.status === 'pending').length}
            </p>
            <p className="text-xs text-[#666666]">En attente</p>
          </CardContent>
        </Card>
        <Card className="border-[#D8DCE3]">
          <CardContent className="p-3 text-center">
            <p className="text-xl text-[#58D683] mb-1">
              {events.filter(e => e.status === 'approved').length}
            </p>
            <p className="text-xs text-[#666666]">Validés</p>
          </CardContent>
        </Card>
        <Card className="border-[#D8DCE3]">
          <CardContent className="p-3 text-center">
            <p className="text-xl text-[#EC7063] mb-1">
              {events.filter(e => e.status === 'suspended').length}
            </p>
            <p className="text-xs text-[#666666]">Suspendus</p>
          </CardContent>
        </Card>
      </div>

      {/* Events List */}
      <div className="space-y-3">
        {events.map((event) => (
          <Card key={event.id} className="border-[#D8DCE3]">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-[#333333]">{event.title}</h4>
                    {getStatusBadge(event.status)}
                  </div>
                  <p className="text-sm text-[#666666]">
                    Par {event.organizer} • {event.date}
                  </p>
                  <p className="text-xs text-[#BB8FCE] mt-1">{event.category}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {event.status === 'pending' && (
                  <>
                    <Button
                      onClick={() => handleApprove(event.id)}
                      className="bg-[#58D683] hover:bg-[#58D683] hover:opacity-90 text-white"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Valider
                    </Button>
                    <Button
                      onClick={() => handleSuspend(event.id)}
                      variant="outline"
                      className="border-[#EC7063] text-[#EC7063] hover:bg-[#EC7063] hover:text-white"
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Suspendre
                    </Button>
                  </>
                )}

                {event.status === 'approved' && (
                  <>
                    <Button
                      onClick={() => handleFeature(event.id)}
                      className="bg-[#7D3C98] hover:bg-[#BB8FCE] text-white"
                    >
                      <Star className="w-4 h-4 mr-2" />
                      Mettre en avant
                    </Button>
                    <Button
                      onClick={() => handleSuspend(event.id)}
                      variant="outline"
                      className="border-[#EC7063] text-[#EC7063] hover:bg-[#EC7063] hover:text-white"
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Suspendre
                    </Button>
                  </>
                )}

                {event.status === 'suspended' && (
                  <>
                    <Button
                      onClick={() => handleApprove(event.id)}
                      className="bg-[#58D683] hover:bg-[#58D683] hover:opacity-90 text-white"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Réactiver
                    </Button>
                    <Button
                      onClick={() => handleDelete(event.id)}
                      variant="outline"
                      className="border-[#EC7063] text-[#EC7063] hover:bg-[#EC7063] hover:text-white"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Supprimer
                    </Button>
                  </>
                )}

                {event.status === 'featured' && (
                  <>
                    <Button
                      onClick={() => handleApprove(event.id)}
                      variant="outline"
                      className="border-[#D8DCE3] hover:bg-[#E8DAEF]"
                    >
                      Retirer de la une
                    </Button>
                    <Button
                      onClick={() => handleSuspend(event.id)}
                      variant="outline"
                      className="border-[#EC7063] text-[#EC7063] hover:bg-[#EC7063] hover:text-white"
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Suspendre
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {events.length === 0 && (
        <Card className="border-[#D8DCE3]">
          <CardContent className="p-8 text-center">
            <p className="text-[#666666]">Aucun événement à modérer</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
