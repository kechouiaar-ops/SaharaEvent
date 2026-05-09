<?php

namespace App\Repositories;

use App\Contracts\EventRepositoryInterface;
use App\Models\Event;

class EventRepository implements EventRepositoryInterface
{
    public function getAll(array $filters = [])
    {
        $query = Event::query();

        if (isset($filters['status'])) {
            $query->where('status', $filters['status']);
        }
        if (isset($filters['category'])) {
            $query->where('category', $filters['category']);
        }
        if (isset($filters['organizer_id'])) {
            $query->where('organizer_id', $filters['organizer_id']);
        }

        return $query->latest('date_time')->paginate(15);
    }

    public function getById(string $id)
    {
        return Event::findOrFail($id);
    }

    public function create(array $data)
    {
        return Event::create($data);
    }

    public function update(string $id, array $data)
    {
        $event = $this->getById($id);
        $event->update($data);
        return $event;
    }

    public function delete(string $id)
    {
        $event = $this->getById($id);
        return $event->delete();
    }

    public function findNearby(float $lat, float $lng, float $radiusInKm = 50)
    {
        // MongoDB Geospatial Query for points within radius
        return Event::where('location', 'near', [
            '$geometry' => [
                'type' => 'Point',
                'coordinates' => [$lng, $lat],
            ],
            '$maxDistance' => $radiusInKm * 1000,
        ])->get();
    }
}
