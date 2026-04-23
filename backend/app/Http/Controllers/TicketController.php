<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TicketController extends Controller
{
    public function index(Request $request)
    {
        // View user's purchased tickets
        $tickets = $request->user()->tickets()->with('event:id,title,location,date_time')->get();
        return response()->json($tickets);
    }

    public function purchase(Request $request)
    {
        $validated = $request->validate([
            'event_id' => 'required|exists:events,id',
            'type' => 'nullable|string',
        ]);

        $event = \App\Models\Event::findOrFail($validated['event_id']);

        if ($event->available_tickets <= 0) {
            return response()->json(['message' => 'Tickets are sold out for this event.'], 400);
        }

        // Decrement available tickets
        $event->decrement('available_tickets');

        // Create the ticket
        $ticket = $request->user()->tickets()->create([
            'event_id' => $event->id,
            'type' => $validated['type'] ?? 'General Admission',
            'qr_code' => uniqid('ticket_') . '_' . $request->user()->id . '_' . $event->id,
            'status' => 'valid',
        ]);

        return response()->json(['message' => 'Ticket purchased successfully', 'ticket' => $ticket], 201);
    }
}
