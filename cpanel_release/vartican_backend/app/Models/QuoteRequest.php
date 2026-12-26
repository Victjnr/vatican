<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class QuoteRequest extends Model
{
    protected $fillable = [
        'reference_code',
        'customer_name',
        'phone',
        'whatsapp_number',
        'email',
        'province',
        'town_or_area',
        'property_type',
        'service_category',
        'selected_services',
        'preferred_visit_date',
        'request_free_consultation',
        'estimated_depth_meters',
        'solar_preference',
        'estimator_snapshot',
        'estimated_total_usd',
        'notes',
        'payment_acknowledgment',
        'status',
        'quoted_amount_usd',
        'scheduled_visit_at',
        'admin_notes',
    ];

    protected function casts(): array
    {
        return [
            'selected_services' => 'array',
            'preferred_visit_date' => 'date:Y-m-d',
            'request_free_consultation' => 'boolean',
            'estimated_depth_meters' => 'integer',
            'estimator_snapshot' => 'array',
            'estimated_total_usd' => 'float',
            'payment_acknowledgment' => 'boolean',
            'quoted_amount_usd' => 'float',
            'scheduled_visit_at' => 'datetime',
        ];
    }

    public static function generateReferenceCode(): string
    {
        do {
            $code = 'VAT-'.now()->format('Y').'-'.str_pad((string) random_int(1000, 9999), 4, '0', STR_PAD_LEFT);
        } while (static::where('reference_code', $code)->exists());

        return $code;
    }
}
