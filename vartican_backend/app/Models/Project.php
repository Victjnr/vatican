<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $fillable = [
        'title',
        'slug',
        'category',
        'location',
        'province',
        'client_type',
        'depth_meters',
        'yield_lph',
        'solar_capacity',
        'summary',
        'challenge_and_solution',
        'image_url',
        'completed_date',
        'is_featured',
        'is_published',
    ];

    protected function casts(): array
    {
        return [
            'depth_meters' => 'integer',
            'yield_lph' => 'integer',
            'completed_date' => 'date:Y-m-d',
            'is_featured' => 'boolean',
            'is_published' => 'boolean',
        ];
    }
}
