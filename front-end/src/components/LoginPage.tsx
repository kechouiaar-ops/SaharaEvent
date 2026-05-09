import React, { useState } from 'react';
import logoImage from '../assets/logo.png';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

import { useNavigate } from 'react-router-dom';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (role: 'client' | 'organizer' | 'admin') => (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login for now, eventually call API
    if (role === 'client') navigate('/client');
    if (role === 'organizer') navigate('/organizer');
    if (role === 'admin') navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#E8DAEF] to-[#F4F6F8] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <div className="relative mb-6">
            <div className="w-56 h-56 bg-gradient-to-br from-[#7D3C98] to-[#BB8FCE] rounded-full absolute -inset-2 blur-xl opacity-50 animate-pulse"></div>
            <div className="relative w-56 h-56 bg-white rounded-full shadow-2xl p-6 flex items-center justify-center">
              <img src={logoImage} alt="Sahara Event" className="w-full h-full object-contain" />
            </div>
          </div>
          <h1 className="text-[#7D3C98] mb-2">Sahara Event</h1>
          <p className="text-[#666666] text-center">
            Plateforme de gestion d'événements
          </p>
          <p className="text-[#666666] text-center text-sm mt-1">
            Laâyoune - Sakia El Hamra
          </p>
        </div>

        <Card className="border-[#D8DCE3] shadow-lg">
          <CardHeader>
            <CardTitle>Connexion</CardTitle>
            <CardDescription>
              Choisissez votre type de compte
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="client" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6 bg-[#F4F6F8]">
                <TabsTrigger value="client" className="data-[state=active]:bg-[#7D3C98] data-[state=active]:text-white">
                  Client
                </TabsTrigger>
                <TabsTrigger value="organizer" className="data-[state=active]:bg-[#7D3C98] data-[state=active]:text-white">
                  Organisateur
                </TabsTrigger>
                <TabsTrigger value="admin" className="data-[state=active]:bg-[#7D3C98] data-[state=active]:text-white">
                  Admin
                </TabsTrigger>
              </TabsList>

              <TabsContent value="client">
                <form onSubmit={handleSubmit('client')} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="client-email">Email</Label>
                    <Input
                      id="client-email"
                      type="email"
                      placeholder="votre@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="border-[#D8DCE3] focus:border-[#BB8FCE]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="client-password">Mot de passe</Label>
                    <Input
                      id="client-password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="border-[#D8DCE3] focus:border-[#BB8FCE]"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full bg-[#7D3C98] hover:bg-[#BB8FCE] text-white"
                  >
                    Se connecter
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="organizer">
                <form onSubmit={handleSubmit('organizer')} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="org-email">Email</Label>
                    <Input
                      id="org-email"
                      type="email"
                      placeholder="votre@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="border-[#D8DCE3] focus:border-[#BB8FCE]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="org-password">Mot de passe</Label>
                    <Input
                      id="org-password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="border-[#D8DCE3] focus:border-[#BB8FCE]"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full bg-[#7D3C98] hover:bg-[#BB8FCE] text-white"
                  >
                    Se connecter
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="admin">
                <form onSubmit={handleSubmit('admin')} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="admin-email">Email</Label>
                    <Input
                      id="admin-email"
                      type="email"
                      placeholder="admin@saharaevent.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="border-[#D8DCE3] focus:border-[#BB8FCE]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="admin-password">Mot de passe</Label>
                    <Input
                      id="admin-password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="border-[#D8DCE3] focus:border-[#BB8FCE]"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full bg-[#7D3C98] hover:bg-[#BB8FCE] text-white"
                  >
                    Se connecter
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}