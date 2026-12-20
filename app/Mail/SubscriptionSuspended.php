<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class SubscriptionSuspended extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public string $ownerName,
        public string $storeName,
        public string $billingUrl,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Toko '.$this->storeName.' dinonaktifkan sementara',
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'mail.subscription-suspended',
        );
    }
}
