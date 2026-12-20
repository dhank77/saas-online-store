<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <title>Invoice Pembayaran Langganan</title>
</head>
<body style="font-family: Arial, sans-serif; color: #1b1b18; line-height: 1.5;">
    <h1 style="font-size: 20px;">Pembayaran langganan berhasil</h1>

    <p>Halo {{ $ownerName }},</p>

    <p>
        Pembayaran langganan untuk toko <strong>{{ $storeName }}</strong> sudah kami terima.
        Toko Anda kembali aktif.
    </p>

    <ul>
        <li>Nomor invoice: <strong>{{ $invoiceNumber }}</strong></li>
        <li>Nominal: Rp {{ number_format($amount, 0, ',', '.') }}</li>
        <li>Dibayar pada: {{ $paidAt }}</li>
        <li>Masa aktif: {{ $periodStart }} &ndash; {{ $periodEnd }}</li>
    </ul>

    <p style="margin-top: 20px;">
        <a href="{{ $invoiceUrl }}">Lihat dan cetak invoice</a>
    </p>

    <p>
        <a href="{{ $billingUrl }}">Buka halaman langganan</a>
    </p>
</body>
</html>
