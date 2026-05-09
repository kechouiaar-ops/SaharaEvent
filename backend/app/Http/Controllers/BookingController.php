<?php

namespace App\Http\Controllers;

use App\Services\BookingService;
use App\Http\Requests\Booking\CheckoutRequest;
use App\Http\Requests\Booking\CaptureRequest;
use App\Http\Requests\Booking\ScanTicketRequest;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use App\Models\Booking; // Still needed for webhook if we don't move it
use Exception;
use Illuminate\Support\Facades\Log;

class BookingController extends Controller
{
    protected BookingService $bookingService;

    public function __construct(BookingService $bookingService)
    {
        $this->bookingService = $bookingService;
    }

    public function index(Request $request): JsonResponse
    {
        $bookings = Booking::with('event')
            ->where('user_id', $request->user()->id)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $bookings
        ]);
    }

    public function checkout(CheckoutRequest $request): JsonResponse
    {
        try {
            $result = $this->bookingService->processCheckout(
                $request->validated('event_id'),
                $request->validated('quantity'),
                $request->user()
            );

            return response()->json([
                'success' => true,
                'data' => $result
            ]);
        } catch (Exception $e) {
            Log::error('Checkout failed: ' . $e->getMessage());
            return response()->json(['success' => false, 'message' => $e->getMessage()], $e->getCode() ?: 500);
        }
    }

    public function capture(CaptureRequest $request): JsonResponse
    {
        try {
            $booking = $this->bookingService->capturePayment($request->validated('transaction_id'));

            return response()->json([
                'success' => true,
                'message' => 'Payment successful and ticket generated.',
                'data' => $booking
            ]);
        } catch (Exception $e) {
            Log::error('Capture failed: ' . $e->getMessage());
            return response()->json(['success' => false, 'message' => $e->getMessage()], $e->getCode() ?: 500);
        }
    }

    public function webhook(Request $request): JsonResponse
    {
        // For security, PayPal provides Webhook-Signature.
        // Basic status update here for demonstration.
        $payload = $request->all();
        $eventType = $payload['event_type'] ?? '';

        if ($eventType === 'PAYMENT.CAPTURE.COMPLETED') {
            $transactionId = $payload['resource']['supplementary_data']['related_ids']['order_id'] ?? null;
            if ($transactionId) {
                // Technically this could be in a service too, but simple enough here for a webhook
                Booking::where('transaction_id', $transactionId)->update(['payment_status' => 'completed']);
            }
        }

        return response()->json(['status' => 'success']);
    }

    public function scanTicket(ScanTicketRequest $request): JsonResponse
    {
        try {
            $result = $this->bookingService->scanTicket($request->validated('qr_code_string'));

            return response()->json([
                'success' => true,
                'message' => $result['message']
            ]);
        } catch (Exception $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()], $e->getCode() ?: 400);
        }
    }
}
