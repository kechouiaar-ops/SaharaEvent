<?php

namespace App\Http\Requests\Event;

use Illuminate\Foundation\Http\FormRequest;

class StoreEventRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // Authorization is handled by middleware
    }

    public function rules(): array
    {
        return [
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'date_time' => 'required|date',
            'location' => 'required|array',
            'price' => 'required|numeric|min:0',
            'available_tickets' => 'required|integer|min:1',
            'category' => 'required|string',
            'status' => 'sometimes|string|in:draft,published,canceled',
            'images.*' => 'nullable|image|max:2048'
        ];
    }
}
