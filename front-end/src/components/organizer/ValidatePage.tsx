import React, { useState } from 'react';
import { QrCode, CheckCircle, XCircle, Camera } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';

export function ValidatePage() {
  const [scanning, setScanning] = useState(false);
  const [lastScan, setLastScan] = useState<{
    status: 'valid' | 'invalid';
    message: string;
    clientName?: string;
    eventName?: string;
    ticketType?: string;
  } | null>(null);

  const handleScan = () => {
    setScanning(true);
    // Simulate scanning
    setTimeout(() => {
      const isValid = Math.random() > 0.3;
      setLastScan(
        isValid
          ? {
              status: 'valid',
              message: 'Billet validé avec succès',
              clientName: 'Ahmed Sahraoui',
              eventName: 'Festival des Dattes',
              ticketType: 'VIP'
            }
          : {
              status: 'invalid',
              message: Math.random() > 0.5 ? 'Billet déjà utilisé' : 'Billet invalide'
            }
      );
      setScanning(false);
    }, 1500);
  };

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-[#333333]">Validation des Billets</h2>

      {/* Scanner Card */}
      <Card className="border-[#D8DCE3]">
        <CardContent className="p-6">
          <div className="aspect-square bg-[#E8DAEF] rounded-lg flex items-center justify-center mb-4 relative overflow-hidden">
            {scanning ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-1 bg-[#7D3C98] absolute animate-scan" />
                <Camera className="w-16 h-16 text-[#7D3C98]" />
              </div>
            ) : (
              <div className="text-center text-[#666666]">
                <QrCode className="w-24 h-24 mx-auto mb-4 text-[#BB8FCE]" />
                <p>Scanner un QR Code</p>
                <p className="text-sm mt-2">Positionnez le QR Code devant la caméra</p>
              </div>
            )}
          </div>

          <Button
            onClick={handleScan}
            disabled={scanning}
            className="w-full bg-[#7D3C98] hover:bg-[#BB8FCE] text-white"
          >
            {scanning ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Scan en cours...
              </>
            ) : (
              <>
                <Camera className="w-4 h-4 mr-2" />
                Lancer le scan
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Last Scan Result */}
      {lastScan && (
        <Card
          className={`border-2 ${
            lastScan.status === 'valid'
              ? 'border-[#58D683] bg-[#58D683] bg-opacity-10'
              : 'border-[#EC7063] bg-[#EC7063] bg-opacity-10'
          }`}
        >
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              {lastScan.status === 'valid' ? (
                <div className="w-16 h-16 bg-[#58D683] rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-10 h-10 text-white" />
                </div>
              ) : (
                <div className="w-16 h-16 bg-[#EC7063] rounded-full flex items-center justify-center flex-shrink-0">
                  <XCircle className="w-10 h-10 text-white" />
                </div>
              )}

              <div className="flex-1">
                <h3
                  className={`mb-2 ${
                    lastScan.status === 'valid' ? 'text-[#58D683]' : 'text-[#EC7063]'
                  }`}
                >
                  {lastScan.status === 'valid' ? 'VALIDÉ' : 'REFUSÉ'}
                </h3>
                <p className="text-[#333333] mb-3">{lastScan.message}</p>

                {lastScan.status === 'valid' && lastScan.clientName && (
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#666666]">Client:</span>
                      <span className="text-[#333333]">{lastScan.clientName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#666666]">Événement:</span>
                      <span className="text-[#333333]">{lastScan.eventName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#666666]">Type:</span>
                      <span className="text-[#333333]">{lastScan.ticketType}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Validation History */}
      <Card className="border-[#D8DCE3]">
        <CardContent className="p-4">
          <h3 className="text-[#333333] mb-3">Historique des validations</h3>
          <div className="space-y-3">
            {[
              { time: '14:32', name: 'Sarah Bennani', type: 'Normal', status: 'valid' },
              { time: '14:28', name: 'Mohamed El Fassi', type: 'VIP', status: 'valid' },
              { time: '14:25', name: 'Ticket invalide', type: '-', status: 'invalid' },
              { time: '14:20', name: 'Fatima Zahra', type: 'Normal', status: 'valid' }
            ].map((entry, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 bg-[#F4F6F8] rounded-lg"
              >
                <div className="flex items-center gap-3">
                  {entry.status === 'valid' ? (
                    <CheckCircle className="w-5 h-5 text-[#58D683]" />
                  ) : (
                    <XCircle className="w-5 h-5 text-[#EC7063]" />
                  )}
                  <div>
                    <p className="text-[#333333]">{entry.name}</p>
                    <p className="text-sm text-[#666666]">{entry.type}</p>
                  </div>
                </div>
                <p className="text-sm text-[#666666]">{entry.time}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
