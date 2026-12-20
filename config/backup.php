<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Backup destination & retention
    |--------------------------------------------------------------------------
    |
    | Backups are written to a dedicated "backups" disk whose root can point
    | outside the application storage directory (BACKUP_PATH), e.g. a separate
    | cPanel account path or mounted external volume. Files are named
    | tokosaas-backup-*.zip and pruned once older than retention_days.
    |
    */

    'disk' => env('BACKUP_DISK', 'backups'),
    'retention_days' => (int) env('BACKUP_RETENTION_DAYS', 14),
    'include_tenant_files' => (bool) env('BACKUP_INCLUDE_TENANT_FILES', true),

    'mysql' => [
        'dump_binary' => env('MYSQLDUMP_BINARY', 'mysqldump'),
        'restore_binary' => env('MYSQL_BINARY', 'mysql'),
        'timeout' => (int) env('BACKUP_MYSQL_TIMEOUT', 300),
    ],

];
