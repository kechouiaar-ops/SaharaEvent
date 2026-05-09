<?php

namespace App\Contracts;

interface PaymentInterface
{
    /**
     * Create a new payment order.
     *
     * @param float $amount
     * @param string $currency
     * @return array Contains order details like transaction ID and approval URL
     */
    public function createOrder(float $amount, string $currency = 'USD'): array;

    /**
     * Capture an approved payment.
     *
     * @param string $orderId
     * @return array Result of the capture
     */
    public function capturePayment(string $orderId): array;

    /**
     * Verify payment status directly with the provider.
     *
     * @param string $orderId
     * @return bool
     */
    public function verifyPayment(string $orderId): bool;
}
