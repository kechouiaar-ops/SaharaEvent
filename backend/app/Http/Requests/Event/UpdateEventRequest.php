<?php

namespace App\Http\Requests\Event;

use Illuminate\Foundation\Http\FormRequest;

class UpdateEventRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => 'sometimes|required|string|max:255',
            'description' => 'sometimes|required|string',
            'date_time' => 'sometimes|required|date',
            'location' => 'sometimes|required|array',
            'price' => 'sometimes|required|numeric|min:0',
            'available_tickets' => 'sometimes|required|integer|min:1',
            'category' => 'sometimes|required|string',
            'status' => 'sometimes|required|string|in:draft,published,canceled',
            'images.*' => 'nullable|image|max:2048'
        ];
    }
}
