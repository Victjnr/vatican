<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CompanySetting extends Model
{
    protected $fillable = [
        'key',
        'value',
        'group',
    ];

    /**
     * Return all settings merged over sensible Vatican Boreholes defaults.
     *
     * @return array<string, string>
     */
    public static function allAsMap(): array
    {
        $defaults = [
            'company_name' => 'Vatican Boreholes and Solar System',
            'short_name' => 'VATICAN',
            'tagline' => 'Clean Water And Reliable Power Solutions',
            'solar_motto' => 'Save Energy, Reduce Costs & Stay Powered 24/7',
            'quality_promise' => 'Guaranteed Depth, Clean Water and Professional Services!',
            'payment_policy' => 'Fix and Supply — Payment is Done on Site',
            'coverage_badge' => 'We Supply Everywhere in Zimbabwe',
            // Temporary testing contacts (Flyer originals: +263 775 162 495 / +263 719 162 495 / vaticanboreholes@gmail.com)
            'phone_primary' => '+263 771 412 826',
            'phone_secondary' => '',
            'whatsapp_number' => '263771412826',
            'email' => 'victorgomwe14@gmail.com',
            'address' => 'Londas Business Centre, Chihota, Zimbabwe',
            'working_hours' => 'Mon – Sat: 07:00 – 18:00 | Emergency Support 24/7',
            'facebook_url' => 'https://www.facebook.com',
            'tiktok_url' => 'https://www.tiktok.com',
            'years_experience' => '5+',
            'boreholes_drilled' => '10+',
            'solar_installations' => '15+',
            'provinces_covered' => '10 / 10',
        ];

        $stored = static::query()->pluck('value', 'key')->toArray();

        return array_merge($defaults, array_filter($stored, fn ($v) => $v !== null));
    }
}
