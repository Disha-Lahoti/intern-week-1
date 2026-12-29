<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Complaint;
use Illuminate\Http\Request;

class ComplaintController extends Controller
{
    public function index()
    {
        return response()->json(Complaint::with('facility')->latest()->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'facility_id' => ['required', 'exists:facilities,id'],
            'user_id' => ['nullable', 'exists:users,id'],
            'description' => ['required', 'string'],
            'status' => ['sometimes', 'in:open,in_progress,resolved'],
        ]);

        $complaint = Complaint::create($validated);
        return response()->json($complaint, 201);
    }
}
