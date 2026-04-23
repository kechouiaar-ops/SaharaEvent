import React, { useState } from 'react';
import { Save, Download, FileText, Activity } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';

export function SystemSettings() {
  const [settings, setSettings] = useState({
    commission: '10',
    defaultCancelDelay: '48',
    maxTicketsPerClient: '10',
    paypalEnabled: true,
    cardPaymentEnabled: true
  });

  const handleSave = () => {
    // Save settings logic
    alert('Paramètres enregistrés avec succès');
  };

  const recentLogs = [
    { type: 'success', message: 'Paiement traité avec succès - 600 DH', time: '5 min' },
    { type: 'error', message: 'Échec de paiement - Carte expirée', time: '12 min' },
    { type: 'info', message: 'Nouvelle connexion administrateur', time: '25 min' },
    { type: 'warning', message: 'Tentative de connexion échouée', time: '1 h' }
  ];

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-[#333333]">Paramètres Système</h2>

      {/* General Settings */}
      <Card className="border-[#D8DCE3]">
        <CardContent className="p-4 space-y-4">
          <h3 className="text-[#333333]">Paramètres généraux</h3>

          <div>
            <Label htmlFor="commission">Taux de commission (%)</Label>
            <Input
              id="commission"
              type="number"
              value={settings.commission}
              onChange={(e) => setSettings({ ...settings, commission: e.target.value })}
              className="mt-1 border-[#D8DCE3] focus:border-[#BB8FCE]"
            />
            <p className="text-xs text-[#666666] mt-1">
              Commission prélevée sur chaque vente
            </p>
          </div>

          <div>
            <Label htmlFor="cancelDelay">Délai d'annulation par défaut (heures)</Label>
            <Input
              id="cancelDelay"
              type="number"
              value={settings.defaultCancelDelay}
              onChange={(e) => setSettings({ ...settings, defaultCancelDelay: e.target.value })}
              className="mt-1 border-[#D8DCE3] focus:border-[#BB8FCE]"
            />
            <p className="text-xs text-[#666666] mt-1">
              Délai minimum avant l'événement pour annuler
            </p>
          </div>

          <div>
            <Label htmlFor="maxTickets">Maximum de billets par client</Label>
            <Input
              id="maxTickets"
              type="number"
              value={settings.maxTicketsPerClient}
              onChange={(e) => setSettings({ ...settings, maxTicketsPerClient: e.target.value })}
              className="mt-1 border-[#D8DCE3] focus:border-[#BB8FCE]"
            />
            <p className="text-xs text-[#666666] mt-1">
              Limite par défaut pour les nouveaux événements
            </p>
          </div>

          <Button
            onClick={handleSave}
            className="w-full bg-[#7D3C98] hover:bg-[#BB8FCE] text-white"
          >
            <Save className="w-4 h-4 mr-2" />
            Enregistrer les modifications
          </Button>
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <Card className="border-[#D8DCE3]">
        <CardContent className="p-4 space-y-4">
          <h3 className="text-[#333333]">Méthodes de paiement</h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-[#F4F6F8] rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#E8DAEF] rounded-lg flex items-center justify-center">
                  💳
                </div>
                <div>
                  <p className="text-[#333333]">Carte bancaire</p>
                  <p className="text-sm text-[#666666]">Visa, Mastercard</p>
                </div>
              </div>
              <div
                className={`w-12 h-6 rounded-full relative cursor-pointer ${
                  settings.cardPaymentEnabled ? 'bg-[#7D3C98]' : 'bg-[#D8DCE3]'
                }`}
                onClick={() =>
                  setSettings({ ...settings, cardPaymentEnabled: !settings.cardPaymentEnabled })
                }
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all ${
                    settings.cardPaymentEnabled ? 'right-0.5' : 'left-0.5'
                  }`}
                />
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-[#F4F6F8] rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#E8DAEF] rounded-lg flex items-center justify-center">
                  🅿️
                </div>
                <div>
                  <p className="text-[#333333]">PayPal</p>
                  <p className="text-sm text-[#666666]">Paiement sécurisé</p>
                </div>
              </div>
              <div
                className={`w-12 h-6 rounded-full relative cursor-pointer ${
                  settings.paypalEnabled ? 'bg-[#7D3C98]' : 'bg-[#D8DCE3]'
                }`}
                onClick={() =>
                  setSettings({ ...settings, paypalEnabled: !settings.paypalEnabled })
                }
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all ${
                    settings.paypalEnabled ? 'right-0.5' : 'left-0.5'
                  }`}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Reports */}
      <Card className="border-[#D8DCE3]">
        <CardContent className="p-4 space-y-4">
          <h3 className="text-[#333333]">Rapports et exports</h3>

          <div className="space-y-2">
            <Button
              variant="outline"
              className="w-full border-[#D8DCE3] hover:bg-[#E8DAEF] justify-start"
            >
              <FileText className="w-4 h-4 mr-2 text-[#BB8FCE]" />
              Exporter les ventes (CSV)
            </Button>
            <Button
              variant="outline"
              className="w-full border-[#D8DCE3] hover:bg-[#E8DAEF] justify-start"
            >
              <FileText className="w-4 h-4 mr-2 text-[#BB8FCE]" />
              Exporter les utilisateurs (CSV)
            </Button>
            <Button
              variant="outline"
              className="w-full border-[#D8DCE3] hover:bg-[#E8DAEF] justify-start"
            >
              <Download className="w-4 h-4 mr-2 text-[#BB8FCE]" />
              Rapport financier (PDF)
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Activity Logs */}
      <Card className="border-[#D8DCE3]">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[#333333]">
              <Activity className="w-5 h-5 inline mr-1" />
              Journal d'activités
            </h3>
            <Button
              size="sm"
              variant="outline"
              className="border-[#D8DCE3] hover:bg-[#E8DAEF]"
            >
              Voir tout
            </Button>
          </div>

          <div className="space-y-3">
            {recentLogs.map((log, index) => (
              <div key={index} className="flex items-start gap-3 pb-3 border-b border-[#D8DCE3] last:border-0 last:pb-0">
                <Badge
                  className={`mt-0.5 ${
                    log.type === 'success'
                      ? 'bg-[#58D683] hover:bg-[#58D683]'
                      : log.type === 'error'
                      ? 'bg-[#EC7063] hover:bg-[#EC7063]'
                      : log.type === 'warning'
                      ? 'bg-[#EC7063] hover:bg-[#EC7063]'
                      : 'bg-[#5DADE2] hover:bg-[#5DADE2]'
                  }`}
                >
                  {log.type === 'success' ? '✓' : log.type === 'error' ? '✕' : 'i'}
                </Badge>
                <div className="flex-1">
                  <p className="text-sm text-[#333333]">{log.message}</p>
                  <p className="text-xs text-[#666666] mt-1">Il y a {log.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
