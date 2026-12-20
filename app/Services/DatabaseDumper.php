<?php

namespace App\Services;

use Illuminate\Database\Connection;
use Illuminate\Support\Facades\Process;
use PDO;
use RuntimeException;

/**
 * Creates a consistent SQL snapshot of the central or a tenant database.
 * SQLite uses a pure-PHP logical dump (safe inside active transactions and
 * tests); MySQL/MariaDB uses mysqldump with credentials passed via MYSQL_PWD
 * so the password never appears in the process command line.
 */
class DatabaseDumper
{
    /**
     * @return array{driver: string, tables: array<string, int>}
     */
    public function dump(Connection $connection, string $destinationPath): array
    {
        $directory = dirname($destinationPath);

        if (! is_dir($directory) && ! mkdir($directory, 0755, true) && ! is_dir($directory)) {
            throw new RuntimeException('Direktori backup tidak dapat dibuat: '.$directory);
        }

        $driver = $connection->getDriverName();

        $tables = match ($driver) {
            'sqlite' => $this->dumpSqlite($connection, $destinationPath),
            'mysql', 'mariadb' => $this->dumpMysql($connection, $destinationPath),
            default => throw new RuntimeException('Driver database tidak didukung untuk backup: '.$driver),
        };

        return [
            'driver' => $driver === 'mariadb' ? 'mysql' : $driver,
            'tables' => $tables,
        ];
    }

    /**
     * @return array<string, int>
     */
    protected function dumpSqlite(Connection $connection, string $destinationPath): array
    {
        $pdo = $connection->getPdo();
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

        /** @var list<string> $tables */
        $tables = array_map(
            static fn (mixed $name): string => (string) $name,
            $this->fetchAllColumn($pdo, "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name"),
        );
        $counts = [];

        $sql = "PRAGMA foreign_keys=OFF;\nBEGIN TRANSACTION;\n";

        foreach ($tables as $table) {
            $statement = $pdo->prepare("SELECT sql FROM sqlite_master WHERE type = 'table' AND name = ?");
            $statement->execute([$table]);
            $createSql = $statement->fetchColumn();

            if (is_string($createSql) && trim($createSql) !== '') {
                $sql .= $createSql.";\n";
            }
        }

        foreach ($tables as $table) {
            $quotedTable = $this->quoteSqliteIdentifier($table);
            $rows = $this->fetchAllAssociative($pdo, 'SELECT * FROM '.$quotedTable);
            $counts[$table] = count($rows);

            foreach ($rows as $row) {
                if ($row === []) {
                    continue;
                }

                $columns = array_map(
                    fn (string $column): string => $this->quoteSqliteIdentifier($column),
                    array_keys($row),
                );
                $values = array_map(
                    fn (mixed $value): string => $this->formatSqliteValue($pdo, $value),
                    array_values($row),
                );

                $sql .= 'INSERT INTO '.$quotedTable.' ('.implode(', ', $columns).') VALUES ('.implode(', ', $values).");\n";
            }
        }

        $otherObjects = $this->fetchAllColumn(
            $pdo,
            "SELECT sql FROM sqlite_master WHERE type IN ('view', 'index', 'trigger') AND sql IS NOT NULL ORDER BY name",
        );

        foreach ($otherObjects as $objectSql) {
            if (is_string($objectSql) && trim($objectSql) !== '') {
                $sql .= $objectSql.";\n";
            }
        }

        $sql .= "COMMIT;\nPRAGMA foreign_keys=ON;\n";

        if (file_put_contents($destinationPath, $sql) === false) {
            throw new RuntimeException('File dump SQLite tidak dapat ditulis.');
        }

        return $counts;
    }

    /**
     * @return array<string, int>
     */
    protected function dumpMysql(Connection $connection, string $destinationPath): array
    {
        $config = $connection->getConfig();
        $database = (string) ($config['database'] ?? '');

        if ($database === '') {
            throw new RuntimeException('Nama database MySQL tidak ditemukan untuk backup.');
        }

        $binary = (string) config('backup.mysql.dump_binary', 'mysqldump');
        $command = [
            $binary,
            '--single-transaction',
            '--quick',
            '--no-tablespaces',
            '--default-character-set=utf8mb4',
            '--result-file='.$destinationPath,
        ];

        if (! empty($config['unix_socket'])) {
            $command[] = '--socket='.(string) $config['unix_socket'];
        } else {
            $command[] = '--host='.(string) ($config['host'] ?? '127.0.0.1');
            $command[] = '--port='.(string) ($config['port'] ?? 3306);
        }

        $command[] = '--user='.(string) ($config['username'] ?? '');
        $command[] = $database;

        $environment = [];
        $password = (string) ($config['password'] ?? '');

        if ($password !== '') {
            $environment['MYSQL_PWD'] = $password;
        }

        try {
            $result = Process::env($environment)
                ->timeout((int) config('backup.mysql.timeout', 300))
                ->run($command);
        } catch (\Throwable $e) {
            throw new RuntimeException('mysqldump tidak dapat dijalankan: '.$e->getMessage(), 0, $e);
        }

        if (! $result->successful()) {
            $error = trim($result->errorOutput()) ?: trim($result->output());

            throw new RuntimeException('mysqldump gagal: '.mb_substr($error, 0, 500));
        }

        $pdo = $connection->getPdo();
        $tableRows = $this->fetchAllColumn($pdo, 'SHOW TABLES');
        $counts = [];

        foreach ($tableRows as $tableName) {
            $table = (string) $tableName;
            $quoted = '`'.str_replace('`', '``', $table).'`';
            $count = $this->fetchScalar($pdo, 'SELECT COUNT(*) FROM '.$quoted);
            $counts[$table] = (int) $count;
        }

        return $counts;
    }

    /**
     * @return list<mixed>
     */
    protected function fetchAllColumn(PDO $pdo, string $sql): array
    {
        $statement = $pdo->query($sql);

        if ($statement === false) {
            throw new RuntimeException('Query backup gagal dijalankan.');
        }

        return array_values($statement->fetchAll(PDO::FETCH_COLUMN));
    }

    /**
     * @return list<array<string, mixed>>
     */
    protected function fetchAllAssociative(PDO $pdo, string $sql): array
    {
        $statement = $pdo->query($sql);

        if ($statement === false) {
            throw new RuntimeException('Query backup gagal dijalankan.');
        }

        $result = [];

        foreach ($statement->fetchAll(PDO::FETCH_ASSOC) as $row) {
            $result[] = (array) $row;
        }

        return $result;
    }

    protected function fetchScalar(PDO $pdo, string $sql): mixed
    {
        $statement = $pdo->query($sql);

        if ($statement === false) {
            throw new RuntimeException('Query backup gagal dijalankan.');
        }

        return $statement->fetchColumn();
    }

    protected function quoteSqliteIdentifier(string $identifier): string
    {
        return '"'.str_replace('"', '""', $identifier).'"';
    }

    protected function formatSqliteValue(PDO $pdo, mixed $value): string
    {
        if ($value === null) {
            return 'NULL';
        }

        if (is_bool($value)) {
            return $value ? '1' : '0';
        }

        if (is_int($value)) {
            return (string) $value;
        }

        if (is_float($value)) {
            return json_encode($value, JSON_PRESERVE_ZERO_FRACTION | JSON_THROW_ON_ERROR);
        }

        $quoted = $pdo->quote((string) $value);

        return $quoted === false ? "''" : $quoted;
    }
}
