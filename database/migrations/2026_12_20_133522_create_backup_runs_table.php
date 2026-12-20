<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Operational record for each scheduled/manual backup archive, including
     * the latest isolated restore-test result.
     */
    public function up(): void
    {
        Schema::create('backup_runs', function (Blueprint $table) {
            $table->id();
            $table->string('disk', 64);
            $table->string('filename', 255);
            $table->string('status', 24)->default('running')->index();
            $table->unsignedBigInteger('size_bytes')->nullable();
            $table->unsignedInteger('tenant_count')->default(0);
            $table->string('failure_reason', 500)->nullable();
            $table->timestamp('started_at');
            $table->timestamp('finished_at')->nullable();
            $table->timestamp('restore_tested_at')->nullable();
            $table->string('restore_test_result', 24)->nullable();
            $table->text('restore_test_message')->nullable();
            $table->timestamps();

            $table->index(['status', 'created_at']);
            $table->unique(['disk', 'filename']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('backup_runs');
    }
};
