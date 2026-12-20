<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Invoice {{ $payment->reference }} - {{ $store->name }}</title>
    <style>
        * { box-sizing: border-box; }
        body {
            margin: 0;
            padding: 32px 16px;
            font-family: Arial, Helvetica, sans-serif;
            color: #1b1b18;
            background: #f5f5f4;
            line-height: 1.5;
        }
        .sheet {
            max-width: 760px;
            margin: 0 auto;
            padding: 40px;
            background: #fff;
            border: 1px solid #e7e5e4;
            border-radius: 12px;
        }
        .top {
            display: flex;
            justify-content: space-between;
            gap: 24px;
            flex-wrap: wrap;
            margin-bottom: 32px;
        }
        h1 { margin: 0; font-size: 24px; }
        h2 { margin: 0 0 8px; font-size: 13px; text-transform: uppercase; letter-spacing: .06em; color: #6b7280; }
        .muted { color: #6b7280; font-size: 14px; }
        .status {
            display: inline-block;
            padding: 4px 10px;
            border-radius: 999px;
            background: #dcfce7;
            color: #166534;
            font-size: 12px;
            font-weight: 700;
        }
        .parties { display: flex; gap: 32px; flex-wrap: wrap; margin-bottom: 28px; }
        table { width: 100%; border-collapse: collapse; margin-top: 12px; }
        th, td { padding: 12px 8px; border-bottom: 1px solid #e7e5e4; text-align: left; font-size: 14px; }
        th { color: #6b7280; font-weight: 600; }
        td.num, th.num { text-align: right; white-space: nowrap; }
        .total-row td { border-bottom: 0; font-weight: 700; font-size: 16px; padding-top: 18px; }
        .meta { margin-top: 28px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 24px; font-size: 14px; }
        .print { margin: 24px auto 0; max-width: 760px; text-align: right; }
        .print button {
            padding: 10px 18px;
            border: 0;
            border-radius: 8px;
            background: #1b4fd8;
            color: #fff;
            font-weight: 700;
            cursor: pointer;
        }
        @media print {
            body { padding: 0; background: #fff; }
            .sheet { border: 0; border-radius: 0; padding: 0; max-width: none; }
            .print { display: none; }
        }
    </style>
</head>
<body>
    <div class="sheet">
        <div class="top">
            <div>
                <h1>Invoice</h1>
                <div class="muted">Tokosaas &mdash; Langganan Toko Online</div>
            </div>
            <div style="text-align: right;">
                <h2>Nomor Invoice</h2>
                <div style="font-family: monospace; font-size: 16px; font-weight: 700;">{{ $payment->reference }}</div>
                <div style="margin-top: 8px;"><span class="status">LUNAS</span></div>
            </div>
        </div>

        <div class="parties">
            <div>
                <h2>Ditagihkan kepada</h2>
                <div>{{ $ownerName }}</div>
                <div class="muted">{{ $ownerEmail }}</div>
                <div class="muted">{{ $store->name }}</div>
                <div class="muted">{{ $store->domain }}</div>
            </div>
            <div>
                <h2>Detail Pembayaran</h2>
                <div>Dibayar: {{ $payment->paid_at?->copy()->timezone('Asia/Jakarta')->format('d-m-Y H:i') }} WIB</div>
                <div>Metode: {{ strtoupper((string) ($payment->payment_method ?? '-')) }} {{ $payment->payment_channel ? '('.$payment->payment_channel.')' : '' }}</div>
                <div>ID Transaksi: {{ $payment->provider_trx_id ?? '-' }}</div>
            </div>
        </div>

        <table>
            <thead>
                <tr>
                    <th>Deskripsi</th>
                    <th>Periode</th>
                    <th class="num">Jumlah</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>{{ config('billing.product_name') }}</td>
                    <td>
                        {{ $payment->period_start?->copy()->timezone('Asia/Jakarta')->format('d-m-Y') }}
                        &ndash;
                        {{ $payment->period_end?->copy()->timezone('Asia/Jakarta')->format('d-m-Y') }}
                    </td>
                    <td class="num">Rp {{ number_format($payment->amount, 0, ',', '.') }}</td>
                </tr>
                @if ($payment->discount_amount > 0)
                    <tr>
                        <td>Potongan promo{{ $payment->promoCode ? ' ('.$payment->promoCode->code.')' : '' }}</td>
                        <td>-</td>
                        <td class="num">- Rp {{ number_format($payment->discount_amount, 0, ',', '.') }}</td>
                    </tr>
                @endif
                <tr class="total-row">
                    <td colspan="2">Total dibayar</td>
                    <td class="num">Rp {{ number_format($payment->amount, 0, ',', '.') }}</td>
                </tr>
            </tbody>
        </table>

        <div class="meta">
            <div>
                <h2>Masa Aktif</h2>
                <div>
                    {{ $payment->period_start?->copy()->timezone('Asia/Jakarta')->format('d-m-Y H:i') }} WIB
                    &ndash;
                    {{ $payment->period_end?->copy()->timezone('Asia/Jakarta')->format('d-m-Y H:i') }} WIB
                </div>
            </div>
            <div>
                <h2>Catatan</h2>
                <div class="muted">Terima kasih telah berlangganan Tokosaas. Simpan halaman ini sebagai bukti pembayaran.</div>
            </div>
        </div>
    </div>

    <div class="print">
        <button type="button" onclick="window.print()">Cetak / Simpan PDF</button>
    </div>
</body>
</html>
