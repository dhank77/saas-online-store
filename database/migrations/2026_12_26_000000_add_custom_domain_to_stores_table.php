<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Custom domain (domain milik client) untuk toko. Jika diisi, domain
     * aktif tenant adalah custom_domain; jika null, domain berasal dari
     * subdomain (slug.centralDomain).
     */
    public function up(): void
    {
        Schema::table('stores', function (Blueprint $table) {
            $table->string('custom_domain')->nullable()->after('slug');
        });
    }

    public function down(): void
    {
        Schema::table('stores', function (Blueprint $table) {
            $table->dropColumn('custom_domain');
        });
    }
};
