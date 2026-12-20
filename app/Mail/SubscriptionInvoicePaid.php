<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class SubscriptionInvoicePaid extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public string $ownerName,
        public string $storeName,
        public string $invoiceNumber,
        public int $amount,
        public string $paidAt,
        public string $periodStart,
        public string $periodEnd,
        public string $invoiceUrl,
        public string $billingUrl,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Invoice pembayaran langganan '.$this->invoiceNumber.' - '.$this->storeName,
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'mail.subscription-invoice-paid',
        );
    }
}
