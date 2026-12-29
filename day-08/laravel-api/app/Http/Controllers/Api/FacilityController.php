<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Facility;
use Illuminate\Http\Request;

class FacilityController extends Controller
{
    public function index()
    {
        return response()->json(Facility::withCount(['inspections', 'complaints'])->latest()->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'location' => ['required', 'string', 'max:150'],
            'status' => ['required', 'in:good,needs_attention,poor'],
        ]);

        return response()->json(Facility::create($validated), 201);
    }

    public function show(Facility $facility)
    {
        return response()->json($facility->load(['inspections', 'complaints']));
    }

    public function update(Request $request, Facility $facility)
    {
        $validated = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:120'],
            'location' => ['sometimes', 'required', 'string', 'max:150'],
            'status' => ['sometimes', 'required', 'in:good,needs_attention,poor'],
        ]);

        $facility->update($validated);
        return response()->json($facility);
    }

    public function destroy(Facility $facility)
    {
        $facility->delete();
        return response()->json(['message' => 'Facility deleted successfully.']);
    }
}
