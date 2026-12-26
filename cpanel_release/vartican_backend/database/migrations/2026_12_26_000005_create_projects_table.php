<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('projects', function (Blueprint $table) {
            $table->id();
            $table->string('title', 180);
            $table->string('slug', 180)->unique();
            $table->string('category', 40)->index(); // borehole | solar_pumping | home_solar | tank_installation
            $table->string('location', 160);
            $table->string('province', 100)->index();
            $table->string('client_type', 80)->default('Residential');
            $table->unsignedInteger('depth_meters')->nullable();
            $table->unsignedInteger('yield_lph')->nullable();
            $table->string('solar_capacity', 120)->nullable();
            $table->text('summary');
            $table->text('challenge_and_solution')->nullable();
            $table->string('image_url', 255)->nullable();
            $table->date('completed_date')->nullable();
            $table->boolean('is_featured')->default(true);
            $table->boolean('is_published')->default(true)->index();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('projects');
    }
};
