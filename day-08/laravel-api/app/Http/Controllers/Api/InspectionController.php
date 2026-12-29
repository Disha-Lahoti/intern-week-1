<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Inspection;
use Illuminate\Http\Request;

class InspectionController extends Controller
{
    public function index()
    {
        return response()->json(Inspection::with('facility')->latest('inspection_date')->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'facility_id' => ['required', 'exists:facilities,id'],
            'inspected_by' => ['nullable', 'exists:users,id'],
            'inspection_date' => ['required', 'date'],
            'cleanliness_score' => ['required', 'numeric', 'between:0,100'],
            'notes' => ['nullable', 'string'],
        ]);

        return response()->json(Inspection::create($validated), 201);
    }
}
