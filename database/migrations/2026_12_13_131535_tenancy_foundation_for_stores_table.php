<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Fase 1: central `stores` becomes the control-plane record for a tenant
     * (1 store = 1 tenant = 1 subdomain = 1 database). Catalog data moves to
     * the tenant database (see database/migrations/tenant/), so the central
     * categories/products tables are dropped.
     */
    public function up(): void
    {
        Schema::table('stores', function (Blueprint $table) {
            $table->uuid('tenant_id')->nullable()->unique()->after('user_id');
            $table->string('subscription_status')->default('trial');
            $table->timestamp('trial_ends_at')->nullable();
            $table->timestamp('subscription_ends_at')->nullable();
            $table->timestamp('grace_ends_at')->nullable();
        });

        Schema::dropIfExists('products');
        Schema::dropIfExists('categories');
    }

    public function down(): void
    {
        Schema::create('categories', function (Blueprint $table) {
            $table->id();
            $table->foreignId('store_id')->constrained()->cascadeOnDelete();
            $table->string('name');
            $table->string('slug');
            $table->text('description')->nullable();
            $table->timestamps();

            $table->unique(['store_id', 'slug']);
        });

        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->foreignId('store_id')->constrained()->cascadeOnDelete();
            $table->foreignId('category_id')->nullable()->constrained()->nullOnDelete();
            $table->string('name');
            $table->string('slug');
            $table->text('description')->nullable();
            $table->unsignedBigInteger('price');
            $table->unsignedInteger('stock')->default(0);
            $table->string('image_url')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            $table->unique(['store_id', 'slug']);
            $table->index(['store_id', 'is_active']);
        });

        Schema::table('stores', function (Blueprint $table) {
            $table->dropColumn(['tenant_id', 'subscription_status', 'trial_ends_at', 'subscription_ends_at', 'grace_ends_at']);
        });
    }
};
