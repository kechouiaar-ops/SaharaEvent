import React, { useState } from 'react';
import { X, CreditCard, Check, Loader2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent } from '../ui/card';
import api from '../../api/axios';
import { toast } from 'sonner';

interface BookingModalProps {
  event: any;
  onClose: () => void;
}

export function BookingModal({ event, onClose }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [ticketType, setTicketType] = useState('Normal');
  const [quantity, setQuantity] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal'>('paypal');
  const [isLoading, setIsLoading] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);

  const selectedTicket = event.tickets ? event.tickets.find((t: any) => t.type === ticketType) : { price: event.price };
  const totalPrice = selectedTicket ? selectedTicket.price * quantity : event.price * quantity;

  const handleCheckout = async () => {
    if (paymentMethod !== 'paypal') {
      toast.error("Seul PayPal est supporté pour le moment.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await api.post('/bookings/checkout', {
        event_id: event.id,
        quantity: quantity
      });
      
      const { approval_url } = response.data.data;
      if (approval_url) {
        window.location.href = approval_url;
      } else {
        toast.error("Erreur de redirection vers PayPal.");
        setIsLoading(false);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Erreur lors de la création de la commande.");
      setIsLoading(false);
    }
  };

  if (bookingComplete) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <Card className="w-full max-w-md bg-white">
          <CardContent className="p-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#58D683] rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-[#333333] mb-2">Réservation confirmée !</h2>
              <p className="text-[#666666] mb-6">
                Votre billet a été envoyé par email et est disponible dans "Mes Billets"
              </p>
              <Button
                onClick={onClose}
                className="w-full bg-[#7D3C98] hover:bg-[#BB8FCE] text-white"
              >
                Fermer
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <Card className="w-full max-w-md bg-white my-8">
        <CardContent className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[#333333]">Réservation</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-[#E8DAEF] rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-[#666666]" />
            </button>
          </div>

          {/* Progress */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                step >= 1 ? 'bg-[#7D3C98] text-white' : 'bg-[#E8DAEF] text-[#666666]'
              }`}>
                1
              </div>
              <div className={`flex-1 h-1 mx-2 ${
                step >= 2 ? 'bg-[#7D3C98]' : 'bg-[#E8DAEF]'
              }`} />
            </div>
            <div className="flex items-center flex-1">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                step >= 2 ? 'bg-[#7D3C98] text-white' : 'bg-[#E8DAEF] text-[#666666]'
              }`}>
                2
              </div>
              <div className={`flex-1 h-1 mx-2 ${
                step >= 3 ? 'bg-[#7D3C98]' : 'bg-[#E8DAEF]'
              }`} />
            </div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step >= 3 ? 'bg-[#7D3C98] text-white' : 'bg-[#E8DAEF] text-[#666666]'
            }`}>
              3
            </div>
          </div>

          {/* Step 1: Selection */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <Label>Type de billet</Label>
                <select
                  value={ticketType}
                  onChange={(e) => setTicketType(e.target.value)}
                  className="w-full p-2 border border-[#D8DCE3] rounded-md mt-1 focus:border-[#BB8FCE] focus:outline-none"
                >
                  {event.tickets.map((ticket: any) => (
                    <option key={ticket.type} value={ticket.type}>
                      {ticket.type} - {ticket.price} DH
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label>Quantité</Label>
                <Input
                  type="number"
                  min="1"
                  max="10"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                  className="mt-1 border-[#D8DCE3] focus:border-[#BB8FCE]"
                />
              </div>
              <div className="bg-[#E8DAEF] p-4 rounded-lg">
                <div className="flex justify-between mb-2">
                  <span className="text-[#666666]">Prix unitaire</span>
                  <span className="text-[#333333]">{selectedTicket?.price} DH</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#333333]">Total</span>
                  <span className="text-[#7D3C98]">{totalPrice} DH</span>
                </div>
              </div>
              <Button
                onClick={() => setStep(2)}
                className="w-full bg-[#7D3C98] hover:bg-[#BB8FCE] text-white"
              >
                Continuer
              </Button>
            </div>
          )}

          {/* Step 2: Contact Info */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <Label>Nom complet</Label>
                <Input
                  type="text"
                  placeholder="Votre nom"
                  className="mt-1 border-[#D8DCE3] focus:border-[#BB8FCE]"
                />
              </div>
              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  placeholder="votre@email.com"
                  className="mt-1 border-[#D8DCE3] focus:border-[#BB8FCE]"
                />
              </div>
              <div>
                <Label>Téléphone</Label>
                <Input
                  type="tel"
                  placeholder="+212 6XX XXX XXX"
                  className="mt-1 border-[#D8DCE3] focus:border-[#BB8FCE]"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={() => setStep(1)}
                  variant="outline"
                  className="flex-1 border-[#D8DCE3] hover:bg-[#E8DAEF]"
                >
                  Retour
                </Button>
                <Button
                  onClick={() => setStep(3)}
                  className="flex-1 bg-[#7D3C98] hover:bg-[#BB8FCE] text-white"
                >
                  Continuer
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <Label>Méthode de paiement</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <button
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 border rounded-lg transition-colors ${
                      paymentMethod === 'card'
                        ? 'border-[#7D3C98] bg-[#E8DAEF]'
                        : 'border-[#D8DCE3] hover:bg-[#F4F6F8]'
                    }`}
                  >
                    <CreditCard className="w-6 h-6 mx-auto mb-1 text-[#7D3C98]" />
                    <p className="text-sm text-[#333333]">Carte</p>
                  </button>
                  <button
                    onClick={() => setPaymentMethod('paypal')}
                    className={`p-3 border rounded-lg transition-colors ${
                      paymentMethod === 'paypal'
                        ? 'border-[#7D3C98] bg-[#E8DAEF]'
                        : 'border-[#D8DCE3] hover:bg-[#F4F6F8]'
                    }`}
                  >
                    <div className="text-2xl mb-1">💳</div>
                    <p className="text-sm text-[#333333]">PayPal</p>
                  </button>
                </div>
              </div>

              {paymentMethod === 'card' && (
                <div className="space-y-3">
                  <div>
                    <Label>Numéro de carte</Label>
                    <Input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      className="mt-1 border-[#D8DCE3] focus:border-[#BB8FCE]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label>Date d'expiration</Label>
                      <Input
                        type="text"
                        placeholder="MM/AA"
                        className="mt-1 border-[#D8DCE3] focus:border-[#BB8FCE]"
                      />
                    </div>
                    <div>
                      <Label>CVV</Label>
                      <Input
                        type="text"
                        placeholder="123"
                        className="mt-1 border-[#D8DCE3] focus:border-[#BB8FCE]"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="bg-[#E8DAEF] p-4 rounded-lg">
                <div className="flex justify-between">
                  <span className="text-[#333333]">Montant à payer</span>
                  <span className="text-[#7D3C98]">{totalPrice} DH</span>
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={() => setStep(2)}
                  variant="outline"
                  className="flex-1 border-[#D8DCE3] hover:bg-[#E8DAEF]"
                >
                  Retour
                </Button>
                <Button
                  onClick={handleCheckout}
                  disabled={isLoading}
                  className="flex-1 bg-[#7D3C98] hover:bg-[#BB8FCE] text-white"
                >
                  {isLoading ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Traitement...</>
                  ) : (
                    `Payer ${totalPrice} DH`
                  )}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
