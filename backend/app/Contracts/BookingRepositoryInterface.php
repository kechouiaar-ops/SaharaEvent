<?php

namespace App\Contracts;

use App\Models\Booking;

interface BookingRepositoryInterface
{
    public function create(array $data): Booking;
    public function findById(string $id): ?Booking;
    public function findByTransactionId(string $transactionId): ?Booking;
    public function update(string $id, array $data): bool;
}
