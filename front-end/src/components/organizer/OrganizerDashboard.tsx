import React from 'react';
import { TrendingUp, Users, DollarSign, Calendar, Edit, BarChart3, MoreVertical } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface OrganizerDashboardProps {
  onCreateEvent: () => void;
}

const mockEvents = [
  {
    id: '1',
    title: 'Festival des Dattes',
    date: '15 Déc 2025',
    status: 'active',
    sold: 342,
    capacity: 500,
    revenue: 51300
  },
  {
    id: '2',
    title: 'Concert de Musique Hassanie',
    date: '20 Déc 2025',
    status: 'active',
    sold: 156,
    capacity: 300,
    revenue: 31200
  },
  {
    id: '3',
    title: 'Exposition d\'Art Saharien',
    date: '25 Déc 2025',
    status: 'draft',
    sold: 0,
    capacity: 200,
    revenue: 0
  }
];

export function OrganizerDashboard({ onCreateEvent }: OrganizerDashboardProps) {
  const stats = {
    totalRevenue: 82500,
    averageOccupancy: 68,
    totalSales: 498
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-[#58D683] hover:bg-[#58D683]">Actif</Badge>;
      case 'draft':
        return <Badge className="bg-[#5DADE2] hover:bg-[#5DADE2]">Brouillon</Badge>;
      case 'suspended':
        return <Badge className="bg-[#EC7063] hover:bg-[#EC7063]">Suspendu</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-[#333333]">Tableau de Bord</h2>
        <Button
          onClick={onCreateEvent}
          className="bg-[#7D3C98] hover:bg-[#BB8FCE] text-white"
        >
          <Calendar className="w-4 h-4 mr-2" />
          Nouvel événement
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-4">
        <Card className="border-[#D8DCE3] bg-gradient-to-br from-[#7D3C98] to-[#BB8FCE] text-white">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm mb-1">Chiffre d'affaires</p>
                <p className="text-2xl">{stats.totalRevenue.toLocaleString()} DH</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <DollarSign className="w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 gap-4">
          <Card className="border-[#D8DCE3]">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <TrendingUp className="w-5 h-5 text-[#BB8FCE]" />
              </div>
              <p className="text-2xl text-[#333333] mb-1">{stats.averageOccupancy}%</p>
              <p className="text-sm text-[#666666]">Taux d'occupation</p>
            </CardContent>
          </Card>

          <Card className="border-[#D8DCE3]">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <Users className="w-5 h-5 text-[#BB8FCE]" />
              </div>
              <p className="text-2xl text-[#333333] mb-1">{stats.totalSales}</p>
              <p className="text-sm text-[#666666]">Billets vendus</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Events List */}
      <div className="space-y-3">
        <h3 className="text-[#333333]">Mes Événements</h3>
        {mockEvents.map((event) => (
          <Card key={event.id} className="border-[#D8DCE3]">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="text-[#333333] mb-1">{event.title}</h4>
                  <p className="text-sm text-[#666666]">{event.date}</p>
                </div>
                {getStatusBadge(event.status)}
              </div>

              <div className="space-y-2 mb-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-[#666666]">Ventes</span>
                    <span className="text-[#333333]">
                      {event.sold} / {event.capacity}
                    </span>
                  </div>
                  <div className="h-2 bg-[#E8DAEF] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#7D3C98] rounded-full"
                      style={{ width: `${(event.sold / event.capacity) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="flex justify-between text-sm">
                  <span className="text-[#666666]">Revenus</span>
                  <span className="text-[#7D3C98]">
                    {event.revenue.toLocaleString()} DH
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  className="border-[#D8DCE3] hover:bg-[#E8DAEF]"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Modifier
                </Button>
                <Button
                  variant="outline"
                  className="border-[#D8DCE3] hover:bg-[#E8DAEF]"
                >
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Statistiques
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
