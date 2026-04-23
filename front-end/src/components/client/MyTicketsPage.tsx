import React, { useState } from 'react';
import { QrCode, Download, Trash2, Calendar, MapPin, AlertCircle } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../ui/alert-dialog';

interface Ticket {
  id: string;
  eventTitle: string;
  eventDate: string;
  eventLocation: string;
  ticketType: string;
  quantity: number;
  price: number;
  qrCode: string;
  status: 'valid' | 'used' | 'cancelled';
}

const mockTickets: Ticket[] = [
  {
    id: 'TKT-001',
    eventTitle: 'Festival des Dattes',
    eventDate: '15 Déc 2025',
    eventLocation: 'Laâyoune',
    ticketType: 'VIP',
    quantity: 2,
    price: 600,
    qrCode: 'QR-CODE-001',
    status: 'valid'
  },
  {
    id: 'TKT-002',
    eventTitle: 'Concert de Musique Hassanie',
    eventDate: '20 Déc 2025',
    eventLocation: 'Sakia El Hamra',
    ticketType: 'Normal',
    quantity: 1,
    price: 200,
    qrCode: 'QR-CODE-002',
    status: 'valid'
  },
  {
    id: 'TKT-003',
    eventTitle: 'Marathon du Désert',
    eventDate: '10 Nov 2025',
    eventLocation: 'Sahara',
    ticketType: 'Normal',
    quantity: 1,
    price: 300,
    qrCode: 'QR-CODE-003',
    status: 'used'
  }
];

export function MyTicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>(mockTickets);
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<string | null>(null);
  const [viewQrCode, setViewQrCode] = useState<string | null>(null);

  const handleCancelTicket = () => {
    if (selectedTicket) {
      setTickets(tickets.map(t => 
        t.id === selectedTicket ? { ...t, status: 'cancelled' as const } : t
      ));
      setCancelDialogOpen(false);
      setSelectedTicket(null);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'valid':
        return <Badge className="bg-[#58D683] hover:bg-[#58D683]">Valide</Badge>;
      case 'used':
        return <Badge className="bg-[#666666] hover:bg-[#666666]">Utilisé</Badge>;
      case 'cancelled':
        return <Badge className="bg-[#EC7063] hover:bg-[#EC7063]">Annulé</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-[#333333]">Mes Billets</h2>

      {tickets.length === 0 ? (
        <Card className="border-[#D8DCE3]">
          <CardContent className="p-8 text-center">
            <QrCode className="w-16 h-16 mx-auto mb-4 text-[#BB8FCE]" />
            <p className="text-[#666666]">Vous n'avez pas encore de billets</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {tickets.map((ticket) => (
            <Card key={ticket.id} className="border-[#D8DCE3] overflow-hidden">
              <CardContent className="p-0">
                <div className="p-4 bg-gradient-to-r from-[#7D3C98] to-[#BB8FCE] text-white">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="mb-2">{ticket.eventTitle}</h3>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-2" />
                          {ticket.eventDate}
                        </div>
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-2" />
                          {ticket.eventLocation}
                        </div>
                      </div>
                    </div>
                    {getStatusBadge(ticket.status)}
                  </div>
                </div>

                <div className="p-4 space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-[#666666]">ID Billet</p>
                      <p className="text-[#333333]">{ticket.id}</p>
                    </div>
                    <div>
                      <p className="text-[#666666]">Type</p>
                      <p className="text-[#333333]">{ticket.ticketType}</p>
                    </div>
                    <div>
                      <p className="text-[#666666]">Quantité</p>
                      <p className="text-[#333333]">{ticket.quantity}</p>
                    </div>
                    <div>
                      <p className="text-[#666666]">Prix total</p>
                      <p className="text-[#333333]">{ticket.price} DH</p>
                    </div>
                  </div>

                  {ticket.status === 'valid' && (
                    <>
                      <Button
                        onClick={() => setViewQrCode(ticket.id)}
                        className="w-full bg-[#7D3C98] hover:bg-[#BB8FCE] text-white"
                      >
                        <QrCode className="w-4 h-4 mr-2" />
                        Afficher le QR Code
                      </Button>

                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          variant="outline"
                          className="border-[#D8DCE3] hover:bg-[#E8DAEF]"
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Télécharger PDF
                        </Button>
                        <Button
                          variant="outline"
                          className="border-[#EC7063] text-[#EC7063] hover:bg-[#EC7063] hover:text-white"
                          onClick={() => {
                            setSelectedTicket(ticket.id);
                            setCancelDialogOpen(true);
                          }}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Annuler
                        </Button>
                      </div>
                    </>
                  )}

                  {ticket.status === 'cancelled' && (
                    <div className="flex items-start gap-2 p-3 bg-[#EC7063] bg-opacity-10 rounded-lg">
                      <AlertCircle className="w-5 h-5 text-[#EC7063] mt-0.5" />
                      <div className="text-sm">
                        <p className="text-[#333333]">Billet annulé</p>
                        <p className="text-[#666666]">Le remboursement sera effectué sous 5-7 jours</p>
                      </div>
                    </div>
                  )}

                  {ticket.status === 'used' && (
                    <div className="flex items-start gap-2 p-3 bg-[#666666] bg-opacity-10 rounded-lg">
                      <AlertCircle className="w-5 h-5 text-[#666666] mt-0.5" />
                      <p className="text-sm text-[#666666]">Ce billet a déjà été utilisé</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* QR Code Modal */}
      {viewQrCode && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-sm bg-white">
            <CardContent className="p-6">
              <h3 className="text-[#333333] mb-4 text-center">QR Code de Validation</h3>
              <div className="bg-white p-6 rounded-lg border-2 border-[#7D3C98] mb-4">
                <div className="aspect-square bg-[#E8DAEF] rounded-lg flex items-center justify-center">
                  <QrCode className="w-32 h-32 text-[#7D3C98]" />
                </div>
              </div>
              <p className="text-center text-sm text-[#666666] mb-4">
                Présentez ce QR Code à l'entrée de l'événement
              </p>
              <Button
                onClick={() => setViewQrCode(null)}
                className="w-full bg-[#7D3C98] hover:bg-[#BB8FCE] text-white"
              >
                Fermer
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Cancel Confirmation Dialog */}
      <AlertDialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Annuler le billet ?</AlertDialogTitle>
            <AlertDialogDescription>
              Cette action annulera votre billet. Vous serez remboursé selon la politique d'annulation de l'événement (généralement sous 5-7 jours).
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-[#D8DCE3] hover:bg-[#E8DAEF]">
              Non, garder mon billet
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleCancelTicket}
              className="bg-[#EC7063] hover:bg-[#EC7063] hover:opacity-90"
            >
              Oui, annuler
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
