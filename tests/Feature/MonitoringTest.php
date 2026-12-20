<?php

use App\Mail\ErrorSpikeAlert;
use App\Models\ErrorEvent;
use App\Models\User;
use App\Services\ErrorMonitorService;
use Carbon\CarbonInterface;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

beforeEach(function () {
    config([
        'monitoring.alert_email' => 'ops@example.com',
        'monitoring.spike_window_minutes' => 15,
        'monitoring.spike_threshold' => 3,
        'monitoring.cooldown_minutes' => 60,
        'monitoring.retention_days' => 30,
    ]);
    Cache::flush();
});

afterEach(function () {
    Carbon::setTestNow();
});

function monitoringSeedErrors(int $count, ?CarbonInterface $at = null): void
{
    for ($i = 0; $i < $count; $i++) {
        ErrorEvent::query()->create([
            'level' => 'error',
            'message' => 'Error #'.$i,
            'occurred_at' => $at ?? now(),
        ]);
    }
}

test('the public health endpoint responds successfully', function () {
    $this->get('/up')->assertOk();
});

test('unknown tenant subdomains are not recorded as error events', function () {
    $this->get('http://tidakada.saas-toko-online.test/')->assertNotFound();

    expect(ErrorEvent::query()->count())->toBe(0);
});

test('error level log events are persisted to central error events', function () {
    expect(ErrorEvent::query()->count())->toBe(0);

    Log::error('Koneksi pembayaran gagal', ['exception' => new RuntimeException('Gateway timeout')]);
    Log::info('Informasi biasa tidak dicatat');

    $events = ErrorEvent::query()->get();

    expect($events)->toHaveCount(1)
        ->and($events->first()->level)->toBe('error')
        ->and($events->first()->message)->toBe('Koneksi pembayaran gagal')
        ->and($events->first()->exception_class)->toBe(RuntimeException::class)
        ->and($events->first()->location)->toContain('MonitoringTest.php');
});

/**
 * @return array{triggered: bool, alerted: bool, count: int, threshold: int, window: int}
 */
test('error monitor does not alert below the threshold', function () {
    Mail::fake();
    monitoringSeedErrors(2);

    $result = app(ErrorMonitorService::class)->checkForSpike();

    expect($result['triggered'])->toBeFalse()
        ->and($result['alerted'])->toBeFalse()
        ->and($result['count'])->toBe(2);

    Mail::assertNothingSent();
});

test('error monitor sends a spike alert email and enforces cooldown', function () {
    Mail::fake();
    monitoringSeedErrors(3);

    $monitor = app(ErrorMonitorService::class);

    $first = $monitor->checkForSpike();

    expect($first['triggered'])->toBeTrue()
        ->and($first['alerted'])->toBeTrue()
        ->and($first['count'])->toBe(3);

    Mail::assertSent(ErrorSpikeAlert::class, function (ErrorSpikeAlert $mail): bool {
        return $mail->hasTo('ops@example.com')
            && $mail->errorCount === 3
            && $mail->threshold === 3
            && $mail->windowMinutes === 15;
    });

    $second = $monitor->checkForSpike();

    expect($second['triggered'])->toBeTrue()
        ->and($second['alerted'])->toBeFalse();

    Mail::assertSentTimes(ErrorSpikeAlert::class, 1);

    Cache::forget('monitoring:error-spike-alert');

    $third = $monitor->checkForSpike();

    expect($third['alerted'])->toBeTrue();
    Mail::assertSentTimes(ErrorSpikeAlert::class, 2);
});

test('error monitor ignores events outside the rolling window and handles missing alert email', function () {
    Mail::fake();
    monitoringSeedErrors(3, now()->subMinutes(30));

    $monitor = app(ErrorMonitorService::class);

    expect($monitor->recentCount())->toBe(0)
        ->and($monitor->checkForSpike()['triggered'])->toBeFalse();

    config(['monitoring.alert_email' => '']);
    monitoringSeedErrors(3);

    $result = $monitor->checkForSpike();

    expect($result['triggered'])->toBeTrue()
        ->and($result['alerted'])->toBeFalse();

    Mail::assertNothingSent();
});

test('monitor errors command alerts and prunes old events', function () {
    Mail::fake();
    monitoringSeedErrors(3);

    ErrorEvent::query()->create([
        'level' => 'error',
        'message' => 'Error lama',
        'occurred_at' => now()->subDays(40),
    ]);

    $this->artisan('monitor:errors')
        ->expectsOutputToContain('Lonjakan error terdeteksi')
        ->assertSuccessful();

    Mail::assertSentTimes(ErrorSpikeAlert::class, 1);

    expect(ErrorEvent::query()->where('message', 'Error lama')->exists())->toBeFalse()
        ->and(ErrorEvent::query()->count())->toBe(3);
});

test('monitor errors command reports a safe state when below threshold', function () {
    Mail::fake();
    monitoringSeedErrors(1);

    $this->artisan('monitor:errors')
        ->expectsOutputToContain('Aman')
        ->assertSuccessful();

    Mail::assertNothingSent();
});

test('admin monitor check endpoint sends the alert email when a spike is detected', function () {
    $admin = User::factory()->admin()->create();
    Mail::fake();
    monitoringSeedErrors(3);

    $this->actingAs($admin)
        ->post(route('admin.operations.monitor-check'))
        ->assertRedirect()
        ->assertSessionHas('success');

    Mail::assertSentTimes(ErrorSpikeAlert::class, 1);
});
