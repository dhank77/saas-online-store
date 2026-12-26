<?php

declare(strict_types=1);

namespace App\Tenancy\Listeners;

use App\Services\CpanelService;
use Stancl\Tenancy\Database\Models\Domain;
use Stancl\Tenancy\Events\DomainDeleted;

class DeleteCpanelSubdomain
{
    public function __construct(protected CpanelService $cpanel) {}

    public function handle(DomainDeleted $event): void
    {
        if (! $this->cpanel->isEnabled() || ! $event->domain instanceof Domain) {
            return;
        }

        $this->cpanel->deleteSubdomain($event->domain->domain);
    }
}
