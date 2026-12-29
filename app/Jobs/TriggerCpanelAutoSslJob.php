<?php

declare(strict_types=1);

namespace App\Jobs;

use App\Services\CpanelService;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class TriggerCpanelAutoSslJob implements ShouldQueue
{
    use Queueable;

    public function __construct(public string $domain) {}

    public function handle(CpanelService $cpanel): void
    {
        if (! $cpanel->isEnabled() || ! $cpanel->managesCustomDomains()) {
            return;
        }

        if ($cpanel->hasActiveSsl($this->domain)) {
            return;
        }

        $cpanel->ensureDcvDirectoriesExist();
        $cpanel->startAutoSsl();
    }
}
