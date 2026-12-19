<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <title>Pesanan Baru</title>
</head>
<body style="font-family: Arial, sans-serif; color: #1b1b18; line-height: 1.5;">
    <h1 style="font-size: 20px;">Pesanan baru di {{ $storeName }}</h1>

    <p>Ada pesanan baru dengan kode <strong>{{ $orderCode }}</strong>.</p>

    <ul>
        <li>Nama pembeli: {{ $buyerName }}</li>
        <li>Nomor HP: {{ $buyerPhone }}</li>
        <li>Total: Rp {{ number_format($total, 0, ',', '.') }}</li>
    </ul>

    <p><strong>Rincian produk:</strong></p>
    <table cellpadding="6" cellspacing="0" border="1" style="border-collapse: collapse;">
        <thead>
            <tr>
                <th align="left">Produk</th>
                <th align="right">Jumlah</th>
                <th align="right">Subtotal</th>
            </tr>
        </thead>
        <tbody>
            @foreach ($items as $item)
                <tr>
                    <td>{{ $item['name'] }}</td>
                    <td align="right">{{ $item['quantity'] }}</td>
                    <td align="right">Rp {{ number_format($item['line_total'], 0, ',', '.') }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>

    <p style="margin-top: 20px;">
        <a href="{{ $ordersUrl }}">Lihat detail pesanan di dashboard</a>
    </p>

    <p>
        <a href="{{ $whatsappUrl }}">Kirim pesan WhatsApp ke pembeli</a>
    </p>
</body>
</html>
