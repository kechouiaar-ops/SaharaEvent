<?php

namespace App\Repositories;

use App\Contracts\BookingRepositoryInterface;
use App\Models\Booking;

class BookingRepository implements BookingRepositoryInterface
{
    public function create(array $data): Booking
    {
        return Booking::create($data);
    }

    public function findById(string $id): ?Booking
    {
        return Booking::find($id);
    }

    public function findByTransactionId(string $transactionId): ?Booking
    {
        return Booking::where('transaction_id', $transactionId)->first();
    }

    public function update(string $id, array $data): bool
    {
        $booking = Booking::find($id);
        if ($booking) {
            return $booking->update($data);
        }
        return false;
    }
}
