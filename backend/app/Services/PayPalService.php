<?php

namespace App\Services;

use App\Contracts\PaymentInterface;
use Illuminate\Support\Facades\Http;
use Exception;

class PayPalService implements PaymentInterface
{
    protected string $clientId;
    protected string $secret;
    protected string $baseUrl;

    public function __construct()
    {
        $this->clientId = config('services.paypal.client_id');
        $this->secret = config('services.paypal.secret');
        $this->baseUrl = config('services.paypal.mode') === 'sandbox'
            ? 'https://api-m.sandbox.paypal.com'
            : 'https://api-m.paypal.com';
    }

    protected function getAccessToken(): string
    {
        $response = Http::withBasicAuth($this->clientId, $this->secret)
            ->asForm()
            ->post("{$this->baseUrl}/v1/oauth2/token", [
                'grant_type' => 'client_credentials'
            ]);

        if ($response->failed()) {
            throw new Exception('Could not authenticate with PayPal.');
        }

        return $response->json('access_token');
    }

    public function createOrder(float $amount, string $currency = 'USD'): array
    {
        if ($this->clientId === 'mock_client_id_here' || empty($this->clientId)) {
            // Mock mode for local testing without real credentials
            $mockTxn = 'MOCK_TXN_' . uniqid();
            return [
                'transaction_id' => $mockTxn,
                'approval_url' => config('app.frontend_url', 'http://localhost:5173') . '/client/booking/success?token=' . $mockTxn,
                'status' => 'CREATED'
            ];
        }

        $token = $this->getAccessToken();

        $response = Http::withToken($token)->post("{$this->baseUrl}/v2/checkout/orders", [
            'intent' => 'CAPTURE',
            'purchase_units' => [
                [
                    'amount' => [
                        'currency_code' => $currency,
                        'value' => number_format($amount, 2, '.', '')
                    ]
                ]
            ],
            'application_context' => [
                'return_url' => config('app.frontend_url', 'http://localhost:5173') . '/client/booking/success',
                'cancel_url' => config('app.frontend_url', 'http://localhost:5173') . '/client/events'
            ]
        ]);

        if ($response->failed()) {
            throw new Exception('Could not create PayPal order.');
        }

        $data = $response->json();
        $approvalUrl = null;

        foreach ($data['links'] as $link) {
            if ($link['rel'] === 'approve') {
                $approvalUrl = $link['href'];
                break;
            }
        }

        return [
            'transaction_id' => $data['id'],
            'approval_url' => $approvalUrl,
            'status' => $data['status']
        ];
    }

    public function capturePayment(string $orderId): array
    {
        if ($this->clientId === 'mock_client_id_here' || empty($this->clientId)) {
            // Mock capture success
            return ['status' => 'COMPLETED'];
        }

        $token = $this->getAccessToken();

        $response = Http::withToken($token)
            ->withHeaders(['Content-Type' => 'application/json'])
            ->post("{$this->baseUrl}/v2/checkout/orders/{$orderId}/capture");

        if ($response->failed()) {
            throw new Exception('Failed to capture PayPal payment.');
        }

        return $response->json();
    }

    public function verifyPayment(string $orderId): bool
    {
        $token = $this->getAccessToken();

        $response = Http::withToken($token)->get("{$this->baseUrl}/v2/checkout/orders/{$orderId}");

        if ($response->successful()) {
            return $response->json('status') === 'COMPLETED';
        }

        return false;
    }
}
