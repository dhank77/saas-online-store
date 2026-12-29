<?php

declare(strict_types=1);

namespace App\Tenancy\Listeners;

use App\Services\CpanelService;
use Stancl\Tenancy\Database\Models\Domain;
use Stancl\Tenancy\Events\DomainDeleted;
use Throwable;

class DeleteCpanelSubdomain
{
    public function __construct(protected CpanelService $cpanel) {}

    public function handle(DomainDeleted $event): void
    {
        if (! $this->cpanel->isEnabled() || ! $event->domain instanceof Domain) {
            return;
        }

        $fqdn = $event->domain->domain;

        if ($this->cpanel->extractSubdomainLabel($fqdn) !== null) {
            $this->cpanel->deleteSubdomain($fqdn);

            return;
        }

        if ($this->cpanel->managesCustomDomains()) {
            try {
                $this->cpanel->deleteCustomDomain($fqdn);
            } catch (Throwable $e) {
                report($e);
            }
        }
    }
}
