<?php

namespace App\Http\Controllers;

use App\Models\Event;
use App\Models\Booking;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class OrganizerController extends Controller
{
    public function stats(Request $request): JsonResponse
    {
        $organizerId = $request->user()->id;

        $events = Event::where('organizer_id', $organizerId)->get();
        $eventIds = $events->pluck('_id');

        $activeEvents = $events->where('status', 'approved')->count();
        
        $bookings = Booking::whereIn('event_id', $eventIds)
            ->where('payment_status', 'paid')
            ->get();
            
        $totalRevenue = $bookings->sum('amount');
        $ticketsSold = $bookings->count();

        // Calculate pending approvals (events that are pending)
        $pendingApprovals = $events->where('status', 'pending')->count();

        return response()->json([
            'success' => true,
            'data' => [
                'totalRevenue' => $totalRevenue,
                'activeEvents' => $activeEvents,
                'ticketsSold' => $ticketsSold,
                'pendingApprovals' => $pendingApprovals,
            ]
        ]);
    }

    public function events(Request $request): JsonResponse
    {
        $organizerId = $request->user()->id;

        $events = Event::where('organizer_id', $organizerId)
            ->withCount(['bookings' => function ($query) {
                $query->where('payment_status', 'paid');
            }])
            ->get()
            ->map(function ($event) {
                return [
                    'id' => $event->_id,
                    'title' => $event->title,
                    'date' => $event->date_time ? $event->date_time->format('d M Y') : 'N/A',
                    'status' => $event->status ?? 'pending',
                    'ticketsSold' => $event->bookings_count,
                    'revenue' => $event->price * $event->bookings_count,
                ];
            });

        return response()->json([
            'success' => true,
            'data' => $events
        ]);
    }
}
