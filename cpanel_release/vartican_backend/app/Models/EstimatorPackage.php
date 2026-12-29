<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class EstimatorPackage extends Model
{
    protected $fillable = [
        'category',
        'code',
        'name',
        'subtitle',
        'image_url',
        'base_price_usd',
        'per_meter_rate_usd',
        'default_depth_meters',
        'min_depth_meters',
        'max_depth_meters',
        'system_capacity_label',
        'included_items',
        'optional_addons',
        'badge_text',
        'is_active',
        'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'base_price_usd' => 'float',
            'per_meter_rate_usd' => 'float',
            'default_depth_meters' => 'integer',
            'min_depth_meters' => 'integer',
            'max_depth_meters' => 'integer',
            'included_items' => 'array',
            'optional_addons' => 'array',
            'is_active' => 'boolean',
            'sort_order' => 'integer',
        ];
    }
}
