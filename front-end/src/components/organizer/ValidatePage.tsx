import React, { useState, useRef, useEffect } from 'react';
import { QrCode, CheckCircle, XCircle, Camera, Search } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import api from '../../api/axios';
import { toast } from 'sonner';

interface ValidationResult {
  status: 'valid' | 'invalid';
  message: string;
  time: string;
}

export function ValidatePage() {
  const [scanning, setScanning] = useState(false);
  const [qrString, setQrString] = useState('');
  const [history, setHistory] = useState<ValidationResult[]>([]);
  const [lastScan, setLastScan] = useState<ValidationResult | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keep focus on the hidden input for physical barcode scanners
  useEffect(() => {
    const focusInterval = setInterval(() => {
      if (document.activeElement !== inputRef.current && !scanning) {
        inputRef.current?.focus();
      }
    }, 1000);
    return () => clearInterval(focusInterval);
  }, [scanning]);

  const handleScan = async (code: string) => {
    if (!code) return;
    setScanning(true);
    
    try {
      const response = await api.post('/tickets/scan', { qr_code_string: code });
      const result: ValidationResult = {
        status: 'valid',
        message: response.data.message || 'Billet validé avec succès',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setLastScan(result);
      setHistory(prev => [result, ...prev].slice(0, 10));
      toast.success(result.message);
    } catch (error: any) {
      const result: ValidationResult = {
        status: 'invalid',
        message: error.response?.data?.message || 'Billet invalide ou déjà utilisé',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setLastScan(result);
      setHistory(prev => [result, ...prev].slice(0, 10));
      toast.error(result.message);
    } finally {
      setScanning(false);
      setQrString('');
      inputRef.current?.focus();
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleScan(qrString);
  };

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-[#333333]">Validation des Billets</h2>

      {/* Scanner Card */}
      <Card className="border-[#D8DCE3]">
        <CardContent className="p-6">
          <div className="aspect-square max-h-[250px] bg-[#E8DAEF] rounded-lg flex flex-col items-center justify-center mb-4 relative overflow-hidden">
            {scanning ? (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-1 bg-[#7D3C98] absolute animate-scan" />
                <Camera className="w-16 h-16 text-[#7D3C98]" />
              </div>
            ) : (
              <div className="text-center text-[#666666]">
                <QrCode className="w-20 h-20 mx-auto mb-2 text-[#BB8FCE]" />
                <p>Scanner en attente...</p>
                <p className="text-sm mt-1">Utilisez la douchette ou entrez le code</p>
              </div>
            )}
          </div>

          <form onSubmit={onSubmit} className="flex gap-2 mb-2">
            <Input
              ref={inputRef}
              autoFocus
              type="text"
              placeholder="Ex: sahara-event-booking-..."
              value={qrString}
              onChange={(e) => setQrString(e.target.value)}
              disabled={scanning}
              className="flex-1"
            />
            <Button
              type="submit"
              disabled={scanning || !qrString}
              className="bg-[#7D3C98] hover:bg-[#BB8FCE] text-white"
            >
              {scanning ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Search className="w-4 h-4" />
              )}
            </Button>
          </form>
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
            <div className="flex items-center gap-4">
              {lastScan.status === 'valid' ? (
                <div className="w-12 h-12 bg-[#58D683] rounded-full flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
              ) : (
                <div className="w-12 h-12 bg-[#EC7063] rounded-full flex items-center justify-center flex-shrink-0">
                  <XCircle className="w-6 h-6 text-white" />
                </div>
              )}

              <div className="flex-1">
                <h3
                  className={`mb-1 ${
                    lastScan.status === 'valid' ? 'text-[#58D683]' : 'text-[#EC7063]'
                  }`}
                >
                  {lastScan.status === 'valid' ? 'ACCÈS AUTORISÉ' : 'ACCÈS REFUSÉ'}
                </h3>
                <p className="text-[#333333] text-sm font-medium">{lastScan.message}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Validation History */}
      <Card className="border-[#D8DCE3]">
        <CardContent className="p-4">
          <h3 className="text-[#333333] mb-3">Historique récent</h3>
          {history.length === 0 ? (
            <p className="text-sm text-[#666666] text-center italic py-4">Aucun scan récent</p>
          ) : (
            <div className="space-y-3">
              {history.map((entry, index) => (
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
                      <p className="text-[#333333] text-sm font-medium">
                        {entry.status === 'valid' ? 'Ticket Validé' : 'Ticket Invalide'}
                      </p>
                      <p className="text-xs text-[#666666] truncate max-w-[200px]">{entry.message}</p>
                    </div>
                  </div>
                  <p className="text-sm text-[#666666] font-medium">{entry.time}</p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
