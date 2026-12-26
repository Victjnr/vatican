<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quote_requests', function (Blueprint $table) {
            $table->id();
            $table->string('reference_code', 32)->unique();
            $table->string('customer_name', 160);
            $table->string('phone', 40);
            $table->string('whatsapp_number', 40)->nullable();
            $table->string('email', 160)->nullable();
            $table->string('province', 100)->index();
            $table->string('town_or_area', 160);
            $table->string('property_type', 40)->default('residential'); // residential | farm_plot | commercial | institution
            $table->string('service_category', 32)->index(); // borehole | solar | both
            $table->json('selected_services')->nullable();
            $table->date('preferred_visit_date')->nullable();
            $table->boolean('request_free_consultation')->default(true);
            $table->unsignedInteger('estimated_depth_meters')->nullable();
            $table->string('solar_preference', 160)->nullable();
            $table->json('estimator_snapshot')->nullable();
            $table->decimal('estimated_total_usd', 10, 2)->nullable();
            $table->text('notes')->nullable();
            $table->boolean('payment_acknowledgment')->default(true);
            $table->string('status', 40)->default('new')->index(); // new | contacted | site_visit_scheduled | quoted | approved | completed | cancelled
            $table->decimal('quoted_amount_usd', 10, 2)->nullable();
            $table->dateTime('scheduled_visit_at')->nullable();
            $table->text('admin_notes')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('quote_requests');
    }
};
