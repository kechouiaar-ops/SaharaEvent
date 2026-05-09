<?php

namespace App\Services;

use App\Contracts\EventRepositoryInterface;
use Illuminate\Support\Facades\Storage;
use Exception;

class EventService
{
    protected $eventRepository;

    public function __construct(EventRepositoryInterface $eventRepository)
    {
        $this->eventRepository = $eventRepository;
    }

    public function getAllEvents(array $filters = [])
    {
        return $this->eventRepository->getAll($filters);
    }

    public function getEventById(string $id)
    {
        return $this->eventRepository->getById($id);
    }

    public function createEvent(array $data, $user)
    {
        $data['organizer_id'] = $user->id;
        $data['status'] = $data['status'] ?? 'draft';

        // Handle Image Uploads
        if (isset($data['images']) && is_array($data['images'])) {
            $imagePaths = [];
            foreach ($data['images'] as $image) {
                // Store in public/events disk
                $path = $image->store('events', 'public');
                $imagePaths[] = '/storage/' . $path;
            }
            $data['images'] = $imagePaths;
        }

        return $this->eventRepository->create($data);
    }

    public function updateEvent(string $id, array $data, $user)
    {
        $event = $this->eventRepository->getById($id);

        if ($event->organizer_id !== $user->id && $user->role !== 'ADMIN') {
            throw new Exception("Unauthorized to update this event.", 403);
        }

        // Handle Image Uploads
        if (isset($data['images']) && is_array($data['images'])) {
            $imagePaths = $event->images ?? [];
            foreach ($data['images'] as $image) {
                $path = $image->store('events', 'public');
                $imagePaths[] = '/storage/' . $path;
            }
            $data['images'] = $imagePaths;
        }

        return $this->eventRepository->update($id, $data);
    }

    public function deleteEvent(string $id, $user)
    {
        $event = $this->eventRepository->getById($id);

        if ($event->organizer_id !== $user->id && $user->role !== 'ADMIN') {
            throw new Exception("Unauthorized to delete this event.", 403);
        }

        return $this->eventRepository->delete($id);
    }
}
