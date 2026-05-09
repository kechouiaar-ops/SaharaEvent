<?php

namespace App\DTOs;

class EventDTO
{
    public function __construct(
        public readonly string $title,
        public readonly string $description,
        public readonly string $date_time,
        public readonly array $location,
        public readonly float $price,
        public readonly int $available_tickets,
        public readonly string $category,
        public readonly string $status = 'draft',
        public readonly ?array $images = null
    ) {}

    public static function fromArray(array $data): self
    {
        return new self(
            title: $data['title'] ?? '',
            description: $data['description'] ?? '',
            date_time: $data['date_time'] ?? '',
            location: $data['location'] ?? [],
            price: (float) ($data['price'] ?? 0),
            available_tickets: (int) ($data['available_tickets'] ?? 0),
            category: $data['category'] ?? '',
            status: $data['status'] ?? 'draft',
            images: $data['images'] ?? null
        );
    }

    public function toArray(): array
    {
        $data = [
            'title' => $this->title,
            'description' => $this->description,
            'date_time' => $this->date_time,
            'location' => $this->location,
            'price' => $this->price,
            'available_tickets' => $this->available_tickets,
            'category' => $this->category,
            'status' => $this->status,
        ];

        if ($this->images !== null) {
            $data['images'] = $this->images;
        }

        return $data;
    }
}
