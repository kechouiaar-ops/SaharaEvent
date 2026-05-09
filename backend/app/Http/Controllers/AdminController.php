<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Event;
use App\Models\Booking;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class AdminController extends Controller
{
    public function stats(): JsonResponse
    {
        $totalUsers = User::count();
        $totalOrganizers = User::where('role', 'ORGANIZER')->count();
        $activeEvents = Event::where('status', 'approved')->count();
        
        // Summing revenue from bookings that are 'paid'
        $totalRevenue = Booking::where('payment_status', 'paid')->sum('amount');
        
        $pendingApprovals = Event::where('status', 'pending')->count();

        return response()->json([
            'success' => true,
            'data' => [
                'totalUsers' => $totalUsers,
                'totalOrganizers' => $totalOrganizers,
                'activeEvents' => $activeEvents,
                'totalRevenue' => $totalRevenue,
                'pendingApprovals' => $pendingApprovals,
            ]
        ]);
    }

    public function users(): JsonResponse
    {
        // Add events count for organizers
        $users = User::withCount('events')->get()->map(function ($user) {
            return [
                'id' => $user->_id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => strtolower($user->role),
                'status' => $user->status ?? 'active',
                'events' => $user->events_count,
                'joinDate' => $user->created_at->format('M Y'),
            ];
        });

        return response()->json([
            'success' => true,
            'data' => $users
        ]);
    }

    public function updateUserStatus(Request $request, string $id): JsonResponse
    {
        $request->validate([
            'status' => 'required|in:active,banned'
        ]);

        $user = User::findOrFail($id);
        $user->status = $request->status;
        $user->save();

        return response()->json([
            'success' => true,
            'message' => 'User status updated successfully',
            'data' => $user
        ]);
    }

    public function events(): JsonResponse
    {
        $events = Event::with('organizer')->get()->map(function ($event) {
            return [
                'id' => $event->_id,
                'title' => $event->title,
                'organizer' => $event->organizer ? $event->organizer->name : 'Unknown',
                'date' => $event->date_time ? $event->date_time->format('d M Y') : 'N/A',
                'status' => $event->status ?? 'pending',
                'category' => $event->category,
            ];
        });

        return response()->json([
            'success' => true,
            'data' => $events
        ]);
    }

    public function updateEventStatus(Request $request, string $id): JsonResponse
    {
        $request->validate([
            'status' => 'required|in:pending,approved,suspended,featured'
        ]);

        $event = Event::findOrFail($id);
        $event->status = $request->status;
        $event->save();

        return response()->json([
            'success' => true,
            'message' => 'Event status updated successfully',
            'data' => $event
        ]);
    }
}
