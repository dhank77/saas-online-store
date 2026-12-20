<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <title>Toko Dinonaktifkan Sementara</title>
</head>
<body style="font-family: Arial, sans-serif; color: #1b1b18; line-height: 1.5;">
    <h1 style="font-size: 20px;">Toko {{ $storeName }} dinonaktifkan sementara</h1>

    <p>Halo {{ $ownerName }},</p>

    <p>
        Langganan toko <strong>{{ $storeName }}</strong> sudah melewati masa tenggang sehingga
        etalase publiknya dinonaktifkan sementara. Data toko, produk, dan pesanan Anda tetap tersimpan.
    </p>

    <p>
        Perpanjang langganan untuk mengaktifkan kembali toko Anda.
    </p>

    <p style="margin-top: 20px;">
        <a href="{{ $billingUrl }}">Perpanjang langganan</a>
    </p>
</body>
</html>
