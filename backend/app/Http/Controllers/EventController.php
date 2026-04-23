<?php

namespace App\Http\Controllers;

use App\Models\Event;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class EventController extends Controller
{
    public function index()
    {
        // Return all events, possibly paginated
        return response()->json(Event::with('organizer:id,name')->latest()->paginate(15));
    }

    public function store(Request $request)
    {
        // Only organizers and admins can create events
        if (!in_array($request->user()->role, ['organizer', 'admin'])) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'date_time' => 'required|date',
            'location' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'available_tickets' => 'required|integer|min:1',
            'category' => 'nullable|string|max:255',
            'image_url' => 'nullable|url',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('events', 'public');
            $validated['image_url'] = url('storage/' . $path);
        }

        $event = $request->user()->events()->create($validated);

        return response()->json($event, 201);
    }

    public function show(Event $event)
    {
        return response()->json($event->load('organizer:id,name'));
    }

    public function update(Request $request, Event $event)
    {
        if ($request->user()->id !== $event->organizer_id && $request->user()->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'description' => 'nullable|string',
            'date_time' => 'sometimes|date',
            'location' => 'sometimes|string|max:255',
            'price' => 'sometimes|numeric|min:0',
            'available_tickets' => 'sometimes|integer|min:0',
            'category' => 'nullable|string|max:255',
            'image_url' => 'nullable|url',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
        ]);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('events', 'public');
            $validated['image_url'] = url('storage/' . $path);
        }

        $event->update($validated);

        return response()->json($event);
    }

    public function destroy(Request $request, Event $event)
    {
        if ($request->user()->id !== $event->organizer_id && $request->user()->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $event->delete();

        return response()->json(['message' => 'Event deleted successfully']);
    }
}
