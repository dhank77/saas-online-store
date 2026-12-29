<?php

declare(strict_types=1);

namespace App\Tenancy\Listeners;

use App\Services\CpanelService;
use Stancl\Tenancy\Database\Models\Domain;
use Stancl\Tenancy\Events\DomainCreated;
use Throwable;

class CreateCpanelSubdomain
{
    public function __construct(protected CpanelService $cpanel) {}

    public function handle(DomainCreated $event): void
    {
        if (! $this->cpanel->isEnabled() || ! $event->domain instanceof Domain) {
            return;
        }

        $fqdn = $event->domain->domain;

        if ($this->cpanel->extractSubdomainLabel($fqdn) !== null) {
            $this->cpanel->createSubdomain($fqdn);

            return;
        }

        if ($this->cpanel->managesCustomDomains()) {
            try {
                $this->cpanel->provisionCustomDomain($fqdn);
            } catch (Throwable $e) {
                // External custom domains frequently do not point to the server IP yet
                // at the moment the user first saves the store form; cPanel registration
                // will be retried automatically once the user points DNS and checks status.
                report($e);
            }
        }
    }
}
