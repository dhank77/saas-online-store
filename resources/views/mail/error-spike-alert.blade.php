<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <title>Peringatan Lonjakan Error</title>
</head>
<body style="font-family: Arial, sans-serif; color: #1b1b18; line-height: 1.5;">
    <h1 style="font-size: 20px; color: #b91c1c;">Lonjakan error terdeteksi</h1>

    <p>Halo Admin,</p>

    <p>
        Dalam <strong>{{ $windowMinutes }} menit</strong> terakhir tercatat
        <strong>{{ $errorCount }} error</strong> di aplikasi
        <strong>{{ config('app.name') }}</strong>, melewati ambang batas
        <strong>{{ $threshold }}</strong>.
    </p>

    <p>
        Periksa log error terpusat: <code>storage/logs/central-errors.log</code>
        dan halaman Operasional di panel admin.
    </p>

    <p style="margin-top: 20px;">
        <a href="{{ route('admin.operations.index') }}">Buka halaman operasional</a>
    </p>
</body>
</html>
