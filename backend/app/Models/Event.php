<?php

namespace App\Models;

use MongoDB\Laravel\Eloquent\Model;

class Event extends Model
{
    protected $fillable = [
        'title',
        'description',
        'date_time',
        'location', // Will store GeoJSON { type: "Point", coordinates: [lng, lat], address: "..." }
        'price',
        'available_tickets',
        'organizer_id',
        'category',
        'images',
        'status', // draft, published, canceled
    ];

    protected $casts = [
        'date_time' => 'datetime',
        'price' => 'decimal:2',
        'images' => 'array',
    ];

    public function organizer()
    {
        return $this->belongsTo(User::class, 'organizer_id');
    }

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }
}
