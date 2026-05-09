<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class Booking extends Model
{
    protected $fillable = [
        'user_id',
        'event_id',
        'transaction_id',
        'payment_status', // pending, completed, failed
        'amount',
        'quantity',
        'qr_code_path',
        'is_scanned'
    ];

    protected $casts = [
        'amount' => 'decimal:2',
        'is_scanned' => 'boolean'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function event()
    {
        return $this->belongsTo(Event::class);
    }
}
