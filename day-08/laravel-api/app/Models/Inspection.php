<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Inspection extends Model
{
    protected $fillable = [
        'facility_id', 'inspected_by', 'inspection_date',
        'cleanliness_score', 'notes'
    ];

    protected $casts = [
        'inspection_date' => 'date',
        'cleanliness_score' => 'decimal:2',
    ];

    public function facility(): BelongsTo
    {
        return $this->belongsTo(Facility::class);
    }
}
