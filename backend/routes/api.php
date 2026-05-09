<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

use App\Http\Controllers\AuthController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\OrganizerController;

// Public routes
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::get('/events', [EventController::class, 'index']);
Route::get('/events/nearby', [EventController::class, 'nearby']);
Route::get('/events/{event}', [EventController::class, 'show']);

// Webhook
Route::post('/webhooks/paypal', [BookingController::class, 'webhook']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', function (Request $request) {
        return collect($request->user())->except('password');
    });
    
    Route::post('/logout', [AuthController::class, 'logout']);

    // Bookings (Clients)
    Route::get('/tickets', [BookingController::class, 'index']);
    Route::post('/bookings/checkout', [BookingController::class, 'checkout']);
    Route::post('/bookings/capture', [BookingController::class, 'capture']);

    // Organizer & Admin Routes
    Route::middleware('role:ORGANIZER,ADMIN')->group(function () {
        Route::post('/events', [EventController::class, 'store']);
        Route::put('/events/{event}', [EventController::class, 'update']);
        Route::delete('/events/{event}', [EventController::class, 'destroy']);
        
        // Scan QR Code ticket
        Route::post('/tickets/scan', [BookingController::class, 'scanTicket']);
    });

    // Admin Only Routes
    Route::middleware('role:ADMIN')->group(function () {
        Route::get('/admin/stats', [AdminController::class, 'stats']);
        Route::get('/admin/users', [AdminController::class, 'users']);
        Route::put('/admin/users/{id}/status', [AdminController::class, 'updateUserStatus']);
        Route::get('/admin/events', [AdminController::class, 'events']);
        Route::put('/admin/events/{id}/status', [AdminController::class, 'updateEventStatus']);
    });

    // Organizer Only Routes
    Route::middleware('role:ORGANIZER')->group(function () {
        Route::get('/organizer/stats', [OrganizerController::class, 'stats']);
        Route::get('/organizer/events', [OrganizerController::class, 'events']);
    });
});
