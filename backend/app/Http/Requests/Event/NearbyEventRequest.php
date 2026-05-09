<?php

namespace App\Http\Requests\Event;

use Illuminate\Foundation\Http\FormRequest;

class NearbyEventRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'lat' => 'required|numeric',
            'lng' => 'required|numeric',
            'radius' => 'nullable|numeric'
        ];
    }
}
