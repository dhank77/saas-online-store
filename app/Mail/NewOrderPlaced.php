<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class NewOrderPlaced extends Mailable
{
    use Queueable, SerializesModels;

    /**
     * @param  list<array{name: string, quantity: int, line_total: int}>  $items
     */
    public function __construct(
        public string $storeName,
        public string $orderCode,
        public string $buyerName,
        public string $buyerPhone,
        public int $total,
        public array $items,
        public string $ordersUrl,
        public string $whatsappUrl,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Pesanan baru '.$this->orderCode.' - '.$this->storeName,
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'mail.new-order',
        );
    }
}
