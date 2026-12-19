<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('stores', function (Blueprint $table) {
            $table->string('shipping_mode', 16)->default('flat')->after('address');
            $table->unsignedBigInteger('shipping_flat_cost')->default(0)->after('shipping_mode');
            $table->unsignedBigInteger('shipping_per_kg_cost')->default(0)->after('shipping_flat_cost');
            $table->string('bank_name', 100)->nullable()->after('shipping_per_kg_cost');
            $table->string('bank_account_number', 64)->nullable()->after('bank_name');
            $table->string('bank_account_name', 100)->nullable()->after('bank_account_number');
            $table->text('payment_instructions')->nullable()->after('bank_account_name');
            $table->string('payment_gateway_url', 2048)->nullable()->after('payment_instructions');
            $table->text('whatsapp_template')->nullable()->after('payment_gateway_url');
        });
    }

    public function down(): void
    {
        Schema::table('stores', function (Blueprint $table) {
            $table->dropColumn([
                'shipping_mode',
                'shipping_flat_cost',
                'shipping_per_kg_cost',
                'bank_name',
                'bank_account_number',
                'bank_account_name',
                'payment_instructions',
                'payment_gateway_url',
                'whatsapp_template',
            ]);
        });
    }
};
