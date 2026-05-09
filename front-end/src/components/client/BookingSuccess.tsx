import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { toast } from 'sonner';
import { CheckCircle2, Loader2, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';

export function BookingSuccess() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [booking, setBooking] = useState<any>(null);

  const token = searchParams.get('token'); // PayPal transaction token

  useEffect(() => {
    if (!token) {
      toast.error('Token de transaction manquant.');
      setStatus('error');
      return;
    }

    const capturePayment = async () => {
      try {
        const response = await api.post('/bookings/capture', { transaction_id: token });
        setBooking(response.data.data);
        setStatus('success');
        toast.success('Paiement confirmé avec succès !');
      } catch (error: any) {
        setStatus('error');
        toast.error(error.response?.data?.message || 'Erreur lors de la confirmation du paiement.');
      }
    };

    capturePayment();
  }, [token]);

  if (status === 'loading') {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <Loader2 className="w-12 h-12 text-[#7D3C98] animate-spin mb-4" />
        <h2 className="text-xl font-semibold text-[#333333]">Confirmation du paiement en cours...</h2>
        <p className="text-[#666666] mt-2">Veuillez ne pas fermer cette page.</p>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">❌</span>
            </div>
            <h2 className="text-2xl font-bold text-[#333333] mb-2">Échec du paiement</h2>
            <p className="text-[#666666] mb-6">Nous n'avons pas pu confirmer votre réservation. Veuillez réessayer.</p>
            <Button onClick={() => navigate('/client/events')} className="w-full bg-[#7D3C98] hover:bg-[#BB8FCE]">
              Retour aux événements
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
      <Card className="max-w-md w-full">
        <CardHeader className="text-center pb-2">
          <div className="w-16 h-16 bg-[#58D683] rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-10 h-10 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold text-[#333333]">Réservation confirmée !</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-center text-[#666666]">
            Votre paiement a été traité avec succès et votre billet a été généré.
          </p>

          {booking?.qr_code_path && (
            <div className="flex flex-col items-center p-4 bg-gray-50 rounded-lg border border-gray-100">
              <p className="text-sm font-medium text-[#333333] mb-3">Votre E-Billet (QR Code)</p>
              <img 
                src={`${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:8000'}${booking.qr_code_path}`} 
                alt="QR Code Billet" 
                className="w-48 h-48 bg-white p-2 rounded shadow-sm mb-3"
              />
              <a 
                href={`${import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:8000'}${booking.qr_code_path}`}
                download
                target="_blank"
                rel="noreferrer"
                className="flex items-center text-sm text-[#7D3C98] hover:underline"
              >
                <Download className="w-4 h-4 mr-1" />
                Télécharger le QR Code
              </a>
            </div>
          )}

          <div className="space-y-3 pt-4 border-t">
            <Button onClick={() => navigate('/client/tickets')} className="w-full bg-[#7D3C98] hover:bg-[#BB8FCE]">
              Voir mes billets
            </Button>
            <Button onClick={() => navigate('/client/events')} variant="outline" className="w-full">
              Découvrir d'autres événements
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
