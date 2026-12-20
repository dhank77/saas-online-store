<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Centralized error counters/records used by the spike alert scheduler.
     * Only metadata is stored; full traces remain in the central log channel.
     */
    public function up(): void
    {
        Schema::create('error_events', function (Blueprint $table) {
            $table->id();
            $table->string('level', 16);
            $table->string('exception_class', 255)->nullable();
            $table->string('message', 1000)->nullable();
            $table->string('location', 500)->nullable();
            $table->timestamp('occurred_at')->index();
            $table->timestamps();

            $table->index(['level', 'occurred_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('error_events');
    }
};
