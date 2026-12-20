<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <title>Pengingat Langganan</title>
</head>
<body style="font-family: Arial, sans-serif; color: #1b1b18; line-height: 1.5;">
    <h1 style="font-size: 20px;">
        {{ $isTrial ? 'Masa trial Anda akan berakhir' : 'Langganan Anda akan berakhir' }}
    </h1>

    <p>Halo {{ $ownerName }},</p>

    <p>
        @if ($isTrial)
            Masa trial gratis toko <strong>{{ $storeName }}</strong> berakhir dalam
            <strong>{{ $deadlineLabel }}</strong> pada {{ $deadline }}.
        @else
            Langganan toko <strong>{{ $storeName }}</strong> berakhir dalam
            <strong>{{ $deadlineLabel }}</strong> pada {{ $deadline }}.
        @endif
    </p>

    <p>
        Perpanjang sekarang agar etalase toko Anda tetap bisa diakses pembeli tanpa terputus.
        Setelah masa aktif berakhir, toko masih dapat diakses selama masa tenggang 3 hari sebelum dinonaktifkan sementara.
    </p>

    <p style="margin-top: 20px;">
        <a href="{{ $billingUrl }}">Perpanjang langganan sekarang</a>
    </p>
</body>
</html>
