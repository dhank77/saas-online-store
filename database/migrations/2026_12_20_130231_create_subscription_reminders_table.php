<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Idempotency ledger for scheduled H-2/H-1 reminders. A new billing period
     * gets a new period key so reminders are sent again after renewal.
     */
    public function up(): void
    {
        Schema::create('subscription_reminders', function (Blueprint $table) {
            $table->id();
            $table->foreignId('store_id')->constrained()->cascadeOnDelete();
            $table->string('type', 16);
            $table->string('period_key', 128);
            $table->timestamp('sent_at');
            $table->timestamps();

            $table->unique(['store_id', 'type', 'period_key']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('subscription_reminders');
    }
};
