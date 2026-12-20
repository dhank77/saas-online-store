<?php

namespace App\Console\Commands;

use App\Services\StoreProvisioner;
use App\Services\SubscriptionLifecycleService;
use Illuminate\Console\Attributes\Description;
use Illuminate\Console\Attributes\Signature;
use Illuminate\Console\Command;

#[Signature('billing:process')]
#[Description('Send subscription reminders and apply grace/suspended transitions')]
class ProcessSubscriptions extends Command
{
    public function handle(SubscriptionLifecycleService $lifecycle): int
    {
        StoreProvisioner::endTenancyIfInitialized();

        $result = $lifecycle->processDue();

        $this->info(sprintf(
            'Billing processed: %d reminder(s), %d grace transition(s), %d suspended transition(s).',
            $result['reminders'],
            $result['grace'],
            $result['suspended'],
        ));

        return self::SUCCESS;
    }
}
