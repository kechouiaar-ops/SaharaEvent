<?php

namespace App\Http\Controllers;

use App\Services\EventService;
use App\Http\Requests\Event\StoreEventRequest;
use App\Http\Requests\Event\UpdateEventRequest;
use App\Http\Requests\Event\NearbyEventRequest;
use App\DTOs\EventDTO;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class EventController extends Controller
{
    protected EventService $eventService;

    public function __construct(EventService $eventService)
    {
        $this->eventService = $eventService;
    }

    public function index(Request $request): JsonResponse
    {
        $filters = $request->only(['status', 'category', 'organizer_id']);
        $events = $this->eventService->getAllEvents($filters);
        
        return response()->json([
            'success' => true,
            'data' => $events
        ]);
    }

    public function show(string $id): JsonResponse
    {
        $event = $this->eventService->getEventById($id);
        
        return response()->json([
            'success' => true,
            'data' => $event
        ]);
    }

    public function store(StoreEventRequest $request): JsonResponse
    {
        $eventDTO = EventDTO::fromArray($request->validated());

        // Pass DTO array instead of plain array to be clear, 
        // though Service could also be updated to accept DTO
        $event = $this->eventService->createEvent($eventDTO->toArray(), $request->user());

        return response()->json([
            'success' => true,
            'message' => 'Event created successfully',
            'data' => $event
        ], 201);
    }

    public function update(UpdateEventRequest $request, string $id): JsonResponse
    {
        $eventDTO = EventDTO::fromArray($request->validated());

        $event = $this->eventService->updateEvent($id, $eventDTO->toArray(), $request->user());

        return response()->json([
            'success' => true,
            'message' => 'Event updated successfully',
            'data' => $event
        ]);
    }

    public function destroy(Request $request, string $id): JsonResponse
    {
        $this->eventService->deleteEvent($id, $request->user());

        return response()->json([
            'success' => true,
            'message' => 'Event deleted successfully'
        ]);
    }

    public function nearby(NearbyEventRequest $request): JsonResponse
    {
        $radius = $request->validated('radius') ?? 50;
        
        $events = $this->eventService->eventRepository->findNearby(
            $request->validated('lat'), 
            $request->validated('lng'), 
            $radius
        );

        return response()->json([
            'success' => true,
            'data' => $events
        ]);
    }
}
