<?php

namespace App\DTOs;

class BookingDTO
{
    public function __construct(
        public readonly string $user_id,
        public readonly string $event_id,
        public readonly string $transaction_id,
        public readonly float $amount,
        public readonly int $quantity,
        public readonly string $payment_status = 'pending',
        public readonly ?string $qr_code_path = null,
        public readonly bool $is_scanned = false
    ) {}

    public function toArray(): array
    {
        return [
            'user_id' => $this->user_id,
            'event_id' => $this->event_id,
            'transaction_id' => $this->transaction_id,
            'amount' => $this->amount,
            'quantity' => $this->quantity,
            'payment_status' => $this->payment_status,
            'qr_code_path' => $this->qr_code_path,
            'is_scanned' => $this->is_scanned,
        ];
    }
}
