import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Calendar, Edit } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback } from '../ui/avatar';

export function ProfilePage() {
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(true);
  const [promoNotif, setPromoNotif] = useState(false);

  const user = {
    name: 'Ahmed Sahraoui',
    email: 'ahmed.sahraoui@email.com',
    phone: '+212 6XX XXX XXX',
    location: 'Laâyoune, Maroc',
    memberSince: 'Novembre 2025',
    totalBookings: 12,
    upcomingEvents: 2
  };

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-[#333333]">Mon Profil</h2>

      {/* Profile Header */}
      <Card className="border-[#D8DCE3]">
        <CardContent className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <Avatar className="w-20 h-20">
              <AvatarFallback className="bg-[#7D3C98] text-white text-2xl">
                {user.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3 className="text-[#333333] mb-1">{user.name}</h3>
              <p className="text-sm text-[#666666]">Membre depuis {user.memberSince}</p>
            </div>
            <Button
              size="sm"
              variant="outline"
              className="border-[#D8DCE3] hover:bg-[#E8DAEF]"
            >
              <Edit className="w-4 h-4" />
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#D8DCE3]">
            <div className="text-center">
              <p className="text-2xl text-[#7D3C98] mb-1">{user.totalBookings}</p>
              <p className="text-sm text-[#666666]">Réservations</p>
            </div>
            <div className="text-center">
              <p className="text-2xl text-[#7D3C98] mb-1">{user.upcomingEvents}</p>
              <p className="text-sm text-[#666666]">Événements à venir</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card className="border-[#D8DCE3]">
        <CardContent className="p-6 space-y-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="text-[#333333]">Informations de contact</h3>
            <Button
              size="sm"
              variant="ghost"
              className="text-[#7D3C98] hover:bg-[#E8DAEF]"
            >
              Modifier
            </Button>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#E8DAEF] rounded-full flex items-center justify-center">
                <Mail className="w-5 h-5 text-[#7D3C98]" />
              </div>
              <div>
                <p className="text-sm text-[#666666]">Email</p>
                <p className="text-[#333333]">{user.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#E8DAEF] rounded-full flex items-center justify-center">
                <Phone className="w-5 h-5 text-[#7D3C98]" />
              </div>
              <div>
                <p className="text-sm text-[#666666]">Téléphone</p>
                <p className="text-[#333333]">{user.phone}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#E8DAEF] rounded-full flex items-center justify-center">
                <MapPin className="w-5 h-5 text-[#7D3C98]" />
              </div>
              <div>
                <p className="text-sm text-[#666666]">Localisation</p>
                <p className="text-[#333333]">{user.location}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Preferences */}
      <Card className="border-[#D8DCE3]">
        <CardContent className="p-6">
          <h3 className="text-[#333333] mb-4">Préférences</h3>
          <div className="space-y-3">
            <div 
              onClick={() => setEmailNotif(!emailNotif)}
              className="flex items-center justify-between p-3 bg-[#F4F6F8] rounded-lg cursor-pointer hover:bg-[#E8DAEF] transition-colors"
            >
              <span className="text-[#333333]">Notifications par email</span>
              <div className={`w-12 h-6 rounded-full relative transition-colors ${
                emailNotif ? 'bg-[#7D3C98]' : 'bg-[#D8DCE3]'
              }`}>
                <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all ${
                  emailNotif ? 'right-0.5' : 'left-0.5'
                }`}></div>
              </div>
            </div>
            <div 
              onClick={() => setPushNotif(!pushNotif)}
              className="flex items-center justify-between p-3 bg-[#F4F6F8] rounded-lg cursor-pointer hover:bg-[#E8DAEF] transition-colors"
            >
              <span className="text-[#333333]">Notifications push</span>
              <div className={`w-12 h-6 rounded-full relative transition-colors ${
                pushNotif ? 'bg-[#7D3C98]' : 'bg-[#D8DCE3]'
              }`}>
                <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all ${
                  pushNotif ? 'right-0.5' : 'left-0.5'
                }`}></div>
              </div>
            </div>
            <div 
              onClick={() => setPromoNotif(!promoNotif)}
              className="flex items-center justify-between p-3 bg-[#F4F6F8] rounded-lg cursor-pointer hover:bg-[#E8DAEF] transition-colors"
            >
              <span className="text-[#333333]">Offres promotionnelles</span>
              <div className={`w-12 h-6 rounded-full relative transition-colors ${
                promoNotif ? 'bg-[#7D3C98]' : 'bg-[#D8DCE3]'
              }`}>
                <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all ${
                  promoNotif ? 'right-0.5' : 'left-0.5'
                }`}></div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="space-y-2">
        <Button
          variant="outline"
          className="w-full border-[#D8DCE3] hover:bg-[#E8DAEF]"
        >
          Modifier le mot de passe
        </Button>
        <Button
          variant="outline"
          className="w-full border-[#EC7063] text-[#EC7063] hover:bg-[#EC7063] hover:text-white"
        >
          Supprimer mon compte
        </Button>
      </div>
    </div>
  );
}