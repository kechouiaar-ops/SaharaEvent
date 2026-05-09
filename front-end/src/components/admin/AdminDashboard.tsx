import React, { useState, useEffect } from 'react';
import { TrendingUp, Users, Calendar, DollarSign, AlertCircle, Loader2 } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import api from '../../api/axios';
import { toast } from 'sonner';

interface AdminStats {
  totalUsers: number;
  totalOrganizers: number;
  activeEvents: number;
  totalRevenue: number;
  pendingApprovals: number;
}

export function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/admin/stats');
        setStats(response.data.data);
      } catch (error) {
        toast.error("Erreur lors du chargement des statistiques");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const recentActivity = [
    { type: 'event', message: 'Nouvel événement créé: "Festival des Dattes"', time: '5 min' },
    { type: 'user', message: 'Nouvel utilisateur inscrit', time: '12 min' },
    { type: 'payment', message: 'Paiement reçu: 600 DH', time: '25 min' },
    { type: 'alert', message: 'Événement signalé pour modération', time: '1 h' }
  ];

  if (loading || !stats) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-[#7D3C98]" />
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-[#333333]">Tableau de Supervision</h2>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="border-[#D8DCE3]">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-5 h-5 text-[#BB8FCE]" />
            </div>
            <p className="text-2xl text-[#333333] mb-1">{stats.totalUsers.toLocaleString()}</p>
            <p className="text-sm text-[#666666]">Utilisateurs</p>
          </CardContent>
        </Card>

        <Card className="border-[#D8DCE3]">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <Calendar className="w-5 h-5 text-[#BB8FCE]" />
            </div>
            <p className="text-2xl text-[#333333] mb-1">{stats.activeEvents}</p>
            <p className="text-sm text-[#666666]">Événements actifs</p>
          </CardContent>
        </Card>

        <Card className="border-[#D8DCE3]">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-5 h-5 text-[#BB8FCE]" />
            </div>
            <p className="text-2xl text-[#333333] mb-1">{stats.totalOrganizers}</p>
            <p className="text-sm text-[#666666]">Organisateurs</p>
          </CardContent>
        </Card>

        <Card className="border-[#D8DCE3]">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="w-5 h-5 text-[#BB8FCE]" />
            </div>
            <p className="text-xl text-[#333333] mb-1">{stats.totalRevenue.toLocaleString()} DH</p>
            <p className="text-sm text-[#666666]">Revenus totaux</p>
          </CardContent>
        </Card>
      </div>

      {/* Pending Approvals */}
      {stats.pendingApprovals > 0 && (
        <Card className="border-[#EC7063] bg-[#EC7063] bg-opacity-10">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[#EC7063] mt-0.5" />
              <div className="flex-1">
                <p className="text-[#333333] mb-1">Actions requises</p>
                <p className="text-sm text-[#666666]">
                  {stats.pendingApprovals} événements en attente de validation
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Revenue Chart Placeholder */}
      <Card className="border-[#D8DCE3]">
        <CardContent className="p-4">
          <h3 className="text-[#333333] mb-4">Revenus des 7 derniers jours</h3>
          <div className="h-48 bg-gradient-to-t from-[#E8DAEF] to-transparent rounded-lg flex items-end justify-around p-4">
            {[45, 62, 55, 78, 85, 72, 90].map((height, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div
                  className="w-8 bg-[#7D3C98] rounded-t"
                  style={{ height: `${height}%` }}
                />
                <span className="text-xs text-[#666666]">
                  {['L', 'M', 'M', 'J', 'V', 'S', 'D'][i]}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card className="border-[#D8DCE3]">
        <CardContent className="p-4">
          <h3 className="text-[#333333] mb-3">Activité récente</h3>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start gap-3 pb-3 border-b border-[#D8DCE3] last:border-0 last:pb-0">
                <div
                  className={`w-2 h-2 rounded-full mt-2 ${
                    activity.type === 'alert' ? 'bg-[#EC7063]' : 'bg-[#58D683]'
                  }`}
                />
                <div className="flex-1">
                  <p className="text-sm text-[#333333]">{activity.message}</p>
                  <p className="text-xs text-[#666666] mt-1">Il y a {activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
