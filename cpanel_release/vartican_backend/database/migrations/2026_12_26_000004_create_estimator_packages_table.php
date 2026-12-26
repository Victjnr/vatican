<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('estimator_packages', function (Blueprint $table) {
            $table->id();
            $table->string('category', 32)->index(); // borehole | solar | combo
            $table->string('code', 120)->unique();
            $table->string('name', 180);
            $table->string('subtitle', 255)->nullable();
            $table->decimal('base_price_usd', 10, 2)->default(0);
            $table->decimal('per_meter_rate_usd', 10, 2)->nullable();
            $table->unsignedInteger('default_depth_meters')->nullable();
            $table->unsignedInteger('min_depth_meters')->nullable();
            $table->unsignedInteger('max_depth_meters')->nullable();
            $table->string('system_capacity_label', 120)->nullable();
            $table->json('included_items')->nullable();
            $table->json('optional_addons')->nullable();
            $table->string('badge_text', 100)->nullable();
            $table->boolean('is_active')->default(true)->index();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('estimator_packages');
    }
};
