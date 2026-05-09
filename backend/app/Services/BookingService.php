<?php

namespace App\Services;

use App\Contracts\BookingRepositoryInterface;
use App\Contracts\EventRepositoryInterface;
use App\Contracts\PaymentInterface;
use App\DTOs\BookingDTO;
use Illuminate\Support\Facades\Storage;
use SimpleSoftwareIO\QrCode\Facades\QrCode;
use Illuminate\Support\Str;
use Exception;

class BookingService
{
    protected BookingRepositoryInterface $bookingRepository;
    protected EventRepositoryInterface $eventRepository;
    protected PaymentInterface $paymentService;

    public function __construct(
        BookingRepositoryInterface $bookingRepository,
        EventRepositoryInterface $eventRepository,
        PaymentInterface $paymentService
    ) {
        $this->bookingRepository = $bookingRepository;
        $this->eventRepository = $eventRepository;
        $this->paymentService = $paymentService;
    }

    public function processCheckout(string $eventId, int $quantity, $user): array
    {
        $event = $this->eventRepository->getById($eventId);
        
        if (!$event) {
            throw new Exception("Event not found.", 404);
        }

        if ($event->available_tickets < $quantity) {
            throw new Exception("Not enough tickets available.", 400);
        }

        $totalAmount = $event->price * $quantity;

        // Create PayPal Order
        $order = $this->paymentService->createOrder($totalAmount);

        // Map data to BookingDTO
        $bookingDTO = new BookingDTO(
            user_id: $user->id,
            event_id: $event->id,
            transaction_id: $order['transaction_id'],
            amount: $totalAmount,
            quantity: $quantity,
            payment_status: 'pending'
        );

        // Save pending booking using Repository
        $this->bookingRepository->create($bookingDTO->toArray());

        return [
            'approval_url' => $order['approval_url'],
            'transaction_id' => $order['transaction_id']
        ];
    }

    public function capturePayment(string $transactionId): array
    {
        $booking = $this->bookingRepository->findByTransactionId($transactionId);

        if (!$booking) {
            throw new Exception("Booking not found.", 404);
        }

        if ($booking->payment_status === 'completed') {
            throw new Exception("Payment already completed.", 400);
        }

        $captureResult = $this->paymentService->capturePayment($transactionId);

        if ($captureResult['status'] === 'COMPLETED') {
            // Generate QR Code
            $qrString = "sahara-event-booking-" . $booking->id . "-" . Str::random(10);
            $qrPath = 'qrcodes/' . $booking->id . '.svg';
            
            // Store QR code to public disk
            Storage::disk('public')->put(
                $qrPath,
                QrCode::size(300)->generate($qrString)
            );

            $this->bookingRepository->update($booking->id, [
                'payment_status' => 'completed',
                'qr_code_path' => '/storage/' . $qrPath,
            ]);

            return $this->bookingRepository->findById($booking->id)->toArray();
        }

        throw new Exception("Payment not completed.", 400);
    }

    public function scanTicket(string $qrCodeString): array
    {
        // Expected format: sahara-event-booking-{id}-{random}
        $parts = explode('-', $qrCodeString);
        $bookingId = $parts[3] ?? null;

        if (!$bookingId) {
            throw new Exception("Invalid QR Code", 400);
        }

        $booking = $this->bookingRepository->findById($bookingId);

        if (!$booking) {
            throw new Exception("Ticket not found", 404);
        }

        if ($booking->is_scanned) {
            throw new Exception("Ticket already used!", 400);
        }

        $this->bookingRepository->update($booking->id, ['is_scanned' => true]);

        return ['message' => 'Ticket validated successfully!'];
    }
}
