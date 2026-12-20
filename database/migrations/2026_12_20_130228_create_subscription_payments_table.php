<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Central billing ledger: one row per subscription checkout/invoice.
     */
    public function up(): void
    {
        Schema::create('subscription_payments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('store_id')->constrained()->cascadeOnDelete();
            $table->string('provider', 32)->default('ipaymu');
            $table->string('reference', 64)->unique();
            $table->string('status', 24)->default('pending');
            $table->unsignedInteger('amount');
            $table->string('provider_session_id', 128)->nullable();
            $table->string('provider_trx_id', 128)->nullable();
            $table->string('payment_channel', 64)->nullable();
            $table->string('payment_method', 32)->nullable();
            $table->timestamp('paid_at')->nullable();
            $table->timestamp('period_start')->nullable();
            $table->timestamp('period_end')->nullable();
            $table->timestamps();

            $table->unique(['provider', 'provider_trx_id']);
            $table->index(['store_id', 'created_at']);
            $table->index(['store_id', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('subscription_payments');
    }
};
