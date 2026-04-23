import React, { useState } from 'react';
import { ArrowLeft, Upload, MapPin, Calendar, Clock, Users, Tag } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Card, CardContent } from '../ui/card';

interface CreateEventPageProps {
  onBack: () => void;
}

export function CreateEventPage({ onBack }: CreateEventPageProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Festival',
    date: '',
    time: '',
    location: '',
    normalPrice: '',
    vipPrice: '',
    normalCapacity: '',
    vipCapacity: '',
    cancelPolicy: '48',
    maxTicketsPerClient: '10'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    onBack();
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-[#F4F6F8] pb-6">
      <form onSubmit={handleSubmit} className="p-4 space-y-4">
        <h2 className="text-[#333333]">Créer un Événement</h2>

        {/* Basic Information */}
        <Card className="border-[#D8DCE3]">
          <CardContent className="p-4 space-y-4">
            <h3 className="text-[#333333]">Informations de base</h3>

            <div>
              <Label htmlFor="title">Titre de l'événement</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleChange('title', e.target.value)}
                placeholder="Ex: Festival des Dattes"
                className="mt-1 border-[#D8DCE3] focus:border-[#BB8FCE]"
                required
              />
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
                placeholder="Décrivez votre événement..."
                rows={4}
                className="mt-1 border-[#D8DCE3] focus:border-[#BB8FCE]"
                required
              />
            </div>

            <div>
              <Label htmlFor="category">Catégorie</Label>
              <select
                id="category"
                value={formData.category}
                onChange={(e) => handleChange('category', e.target.value)}
                className="w-full p-2 border border-[#D8DCE3] rounded-md mt-1 focus:border-[#BB8FCE] focus:outline-none"
              >
                <option>Festival</option>
                <option>Concert</option>
                <option>Exposition</option>
                <option>Sport</option>
                <option>Gastronomie</option>
                <option>Spectacle</option>
              </select>
            </div>

            <div>
              <Label>Images de l'événement</Label>
              <div className="mt-1 border-2 border-dashed border-[#D8DCE3] rounded-lg p-8 text-center hover:border-[#BB8FCE] transition-colors cursor-pointer">
                <Upload className="w-12 h-12 mx-auto mb-2 text-[#BB8FCE]" />
                <p className="text-[#666666]">Cliquez pour télécharger des images</p>
                <p className="text-sm text-[#666666] mt-1">PNG, JPG jusqu'à 10MB</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Date & Time */}
        <Card className="border-[#D8DCE3]">
          <CardContent className="p-4 space-y-4">
            <h3 className="text-[#333333]">Date et Heure</h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label htmlFor="date">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Date
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleChange('date', e.target.value)}
                  className="mt-1 border-[#D8DCE3] focus:border-[#BB8FCE]"
                  required
                />
              </div>
              <div>
                <Label htmlFor="time">
                  <Clock className="w-4 h-4 inline mr-1" />
                  Heure
                </Label>
                <Input
                  id="time"
                  type="time"
                  value={formData.time}
                  onChange={(e) => handleChange('time', e.target.value)}
                  className="mt-1 border-[#D8DCE3] focus:border-[#BB8FCE]"
                  required
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Location */}
        <Card className="border-[#D8DCE3]">
          <CardContent className="p-4 space-y-4">
            <h3 className="text-[#333333]">
              <MapPin className="w-5 h-5 inline mr-1" />
              Localisation
            </h3>

            <div>
              <Label htmlFor="location">Adresse</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => handleChange('location', e.target.value)}
                placeholder="Ex: Place du Mechouar, Laâyoune"
                className="mt-1 border-[#D8DCE3] focus:border-[#BB8FCE]"
                required
              />
            </div>

            <div className="h-48 bg-[#E8DAEF] rounded-lg flex items-center justify-center">
              <div className="text-center text-[#666666]">
                <MapPin className="w-12 h-12 mx-auto mb-2 text-[#BB8FCE]" />
                <p>Carte interactive</p>
                <p className="text-sm">Placez un marqueur sur la carte</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tickets & Pricing */}
        <Card className="border-[#D8DCE3]">
          <CardContent className="p-4 space-y-4">
            <h3 className="text-[#333333]">
              <Tag className="w-5 h-5 inline mr-1" />
              Billetterie
            </h3>

            <div className="space-y-4">
              <div className="p-3 bg-[#F4F6F8] rounded-lg space-y-3">
                <p className="text-[#333333]">Billet Normal</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="normalPrice">Prix (DH)</Label>
                    <Input
                      id="normalPrice"
                      type="number"
                      value={formData.normalPrice}
                      onChange={(e) => handleChange('normalPrice', e.target.value)}
                      placeholder="150"
                      className="mt-1 border-[#D8DCE3] focus:border-[#BB8FCE]"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="normalCapacity">Places</Label>
                    <Input
                      id="normalCapacity"
                      type="number"
                      value={formData.normalCapacity}
                      onChange={(e) => handleChange('normalCapacity', e.target.value)}
                      placeholder="300"
                      className="mt-1 border-[#D8DCE3] focus:border-[#BB8FCE]"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="p-3 bg-[#F4F6F8] rounded-lg space-y-3">
                <p className="text-[#333333]">Billet VIP</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="vipPrice">Prix (DH)</Label>
                    <Input
                      id="vipPrice"
                      type="number"
                      value={formData.vipPrice}
                      onChange={(e) => handleChange('vipPrice', e.target.value)}
                      placeholder="300"
                      className="mt-1 border-[#D8DCE3] focus:border-[#BB8FCE]"
                    />
                  </div>
                  <div>
                    <Label htmlFor="vipCapacity">Places</Label>
                    <Input
                      id="vipCapacity"
                      type="number"
                      value={formData.vipCapacity}
                      onChange={(e) => handleChange('vipCapacity', e.target.value)}
                      placeholder="100"
                      className="mt-1 border-[#D8DCE3] focus:border-[#BB8FCE]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Advanced Settings */}
        <Card className="border-[#D8DCE3]">
          <CardContent className="p-4 space-y-4">
            <h3 className="text-[#333333]">Paramètres avancés</h3>

            <div>
              <Label htmlFor="cancelPolicy">Délai d'annulation (heures avant l'événement)</Label>
              <Input
                id="cancelPolicy"
                type="number"
                value={formData.cancelPolicy}
                onChange={(e) => handleChange('cancelPolicy', e.target.value)}
                placeholder="48"
                className="mt-1 border-[#D8DCE3] focus:border-[#BB8FCE]"
              />
            </div>

            <div>
              <Label htmlFor="maxTickets">Maximum de billets par client</Label>
              <Input
                id="maxTickets"
                type="number"
                value={formData.maxTicketsPerClient}
                onChange={(e) => handleChange('maxTicketsPerClient', e.target.value)}
                placeholder="10"
                className="mt-1 border-[#D8DCE3] focus:border-[#BB8FCE]"
              />
            </div>
          </CardContent>
        </Card>

        {/* Submit Buttons */}
        <div className="grid grid-cols-2 gap-3 pb-4 sticky bottom-0 bg-[#F4F6F8] -mx-4 px-4 py-4">
          <Button
            type="button"
            variant="outline"
            onClick={onBack}
            className="border-[#D8DCE3] hover:bg-[#E8DAEF]"
          >
            Annuler
          </Button>
          <Button
            type="submit"
            className="bg-[#7D3C98] hover:bg-[#BB8FCE] text-white"
          >
            Publier l'événement
          </Button>
        </div>
      </form>
    </div>
  );
}