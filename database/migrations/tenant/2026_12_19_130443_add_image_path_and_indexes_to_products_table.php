<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->string('image_path')->nullable()->after('stock');
            $table->dropColumn('image_url');

            $table->index(['is_active', 'category_id']);
            $table->index(['is_active', 'created_at']);
            $table->index(['name']);
        });
    }

    public function down(): void
    {
        Schema::table('products', function (Blueprint $table) {
            $table->dropIndex(['is_active', 'category_id']);
            $table->dropIndex(['is_active', 'created_at']);
            $table->dropIndex(['name']);

            $table->dropColumn('image_path');
            $table->string('image_url')->nullable()->after('stock');
        });
    }
};
