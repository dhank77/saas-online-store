<?php

declare(strict_types=1);

namespace App\Tenancy\DatabaseManagers;

use App\Services\CpanelService;
use Stancl\Tenancy\Database\Contracts\TenantWithDatabase;
use Stancl\Tenancy\Database\TenantDatabaseManagers\MySQLDatabaseManager;

/**
 * Uses cPanel UAPI (`Mysql::create_database`, `Mysql::set_privileges_on_database`,
 * `Mysql::delete_database`) when `services.cpanel.enabled` is true, and falls
 * back to standard SQL `CREATE DATABASE` / `DROP DATABASE` otherwise.
 */
class CpanelMySQLDatabaseManager extends MySQLDatabaseManager
{
    public function __construct(protected CpanelService $cpanel) {}

    public function createDatabase(TenantWithDatabase $tenant): bool
    {
        if (! $this->cpanel->isEnabled()) {
            return parent::createDatabase($tenant);
        }

        $database = $tenant->database()->getName();
        $this->validateParameter($database);

        $this->cpanel->createDatabase($database);

        return true;
    }

    public function deleteDatabase(TenantWithDatabase $tenant): bool
    {
        if (! $this->cpanel->isEnabled()) {
            return parent::deleteDatabase($tenant);
        }

        $database = $tenant->database()->getName();
        $this->validateParameter($database);

        $this->cpanel->deleteDatabase($database);

        return true;
    }

    public function databaseExists(string $name): bool
    {
        if (! $this->cpanel->isEnabled()) {
            return parent::databaseExists($name);
        }

        return $this->cpanel->databaseExists($name);
    }
}
