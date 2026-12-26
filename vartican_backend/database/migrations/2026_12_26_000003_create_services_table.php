<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('services', function (Blueprint $table) {
            $table->id();
            $table->string('category', 32)->index(); // borehole | solar
            $table->string('title', 160);
            $table->string('slug', 160)->unique();
            $table->string('short_description', 280);
            $table->text('full_description');
            $table->string('icon_key', 64)->default('drill');
            $table->json('features')->nullable();
            $table->decimal('starting_price_usd', 10, 2)->nullable();
            $table->string('price_unit', 64)->nullable();
            $table->boolean('is_featured')->default(true);
            $table->boolean('is_active')->default(true)->index();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('services');
    }
};
