import React, { useState, useEffect } from 'react';
import { Search, MoreVertical, Ban, CheckCircle, UserCog, Loader2 } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import api from '../../api/axios';
import { toast } from 'sonner';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'client' | 'organizer' | 'admin';
  status: 'active' | 'banned';
  events?: number;
  joinDate: string;
}

export function UserManagement() {
  const [users, setUsers] = useState<User[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState<'all' | 'client' | 'organizer'>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/admin/users');
      setUsers(response.data.data);
    } catch (error) {
      toast.error("Erreur lors du chargement des utilisateurs");
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    return matchesSearch && matchesRole;
  });

  const handleBanUser = async (userId: string) => {
    try {
      await api.put(`/admin/users/${userId}/status`, { status: 'banned' });
      setUsers(users.map(u => u.id === userId ? { ...u, status: 'banned' as const } : u));
      toast.success("Utilisateur banni avec succès");
    } catch (error) {
      toast.error("Erreur lors du bannissement de l'utilisateur");
    }
  };

  const handleUnbanUser = async (userId: string) => {
    try {
      await api.put(`/admin/users/${userId}/status`, { status: 'active' });
      setUsers(users.map(u => u.id === userId ? { ...u, status: 'active' as const } : u));
      toast.success("Utilisateur débanni avec succès");
    } catch (error) {
      toast.error("Erreur lors du débannissement de l'utilisateur");
    }
  };

  const getRoleBadge = (role: string) => {
    return role === 'organizer' ? (
      <Badge className="bg-[#7D3C98] hover:bg-[#7D3C98]">Organisateur</Badge>
    ) : (
      <Badge className="bg-[#5DADE2] hover:bg-[#5DADE2]">Client</Badge>
    );
  };

  const getStatusBadge = (status: string) => {
    return status === 'active' ? (
      <Badge className="bg-[#58D683] hover:bg-[#58D683]">Actif</Badge>
    ) : (
      <Badge className="bg-[#EC7063] hover:bg-[#EC7063]">Banni</Badge>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="w-8 h-8 animate-spin text-[#7D3C98]" />
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-[#333333]">Gestion des Utilisateurs</h2>

      {/* Search and Filter */}
      <Card className="border-[#D8DCE3]">
        <CardContent className="p-4 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#666666] w-4 h-4" />
            <Input
              type="text"
              placeholder="Rechercher par nom ou email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 border-[#D8DCE3] focus:border-[#BB8FCE]"
            />
          </div>

          <div className="flex gap-2">
            <Button
              size="sm"
              variant={filterRole === 'all' ? 'default' : 'outline'}
              onClick={() => setFilterRole('all')}
              className={filterRole === 'all' ? 'bg-[#7D3C98] hover:bg-[#BB8FCE]' : 'border-[#D8DCE3] hover:bg-[#E8DAEF]'}
            >
              Tous
            </Button>
            <Button
              size="sm"
              variant={filterRole === 'client' ? 'default' : 'outline'}
              onClick={() => setFilterRole('client')}
              className={filterRole === 'client' ? 'bg-[#7D3C98] hover:bg-[#BB8FCE]' : 'border-[#D8DCE3] hover:bg-[#E8DAEF]'}
            >
              Clients
            </Button>
            <Button
              size="sm"
              variant={filterRole === 'organizer' ? 'default' : 'outline'}
              onClick={() => setFilterRole('organizer')}
              className={filterRole === 'organizer' ? 'bg-[#7D3C98] hover:bg-[#BB8FCE]' : 'border-[#D8DCE3] hover:bg-[#E8DAEF]'}
            >
              Organisateurs
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Users List */}
      <div className="space-y-3">
        {filteredUsers.map((user) => (
          <Card key={user.id} className="border-[#D8DCE3]">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-[#333333]">{user.name}</h4>
                    {getRoleBadge(user.role)}
                    {getStatusBadge(user.status)}
                  </div>
                  <p className="text-sm text-[#666666]">{user.email}</p>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="hover:bg-[#E8DAEF]"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>
                      <UserCog className="w-4 h-4 mr-2" />
                      Modifier le rôle
                    </DropdownMenuItem>
                    {user.status === 'active' ? (
                      <DropdownMenuItem
                        onClick={() => handleBanUser(user.id)}
                        className="text-[#EC7063]"
                      >
                        <Ban className="w-4 h-4 mr-2" />
                        Bannir
                      </DropdownMenuItem>
                    ) : (
                      <DropdownMenuItem
                        onClick={() => handleUnbanUser(user.id)}
                        className="text-[#58D683]"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Débannir
                      </DropdownMenuItem>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="grid grid-cols-2 gap-2 text-sm pt-3 border-t border-[#D8DCE3]">
                <div>
                  <p className="text-[#666666]">Membre depuis</p>
                  <p className="text-[#333333]">{user.joinDate}</p>
                </div>
                {user.role === 'organizer' && (
                  <div>
                    <p className="text-[#666666]">Événements créés</p>
                    <p className="text-[#333333]">{user.events || 0}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredUsers.length === 0 && (
        <Card className="border-[#D8DCE3]">
          <CardContent className="p-8 text-center">
            <p className="text-[#666666]">Aucun utilisateur trouvé</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
