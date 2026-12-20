<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class SubscriptionReminderMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public string $ownerName,
        public string $storeName,
        public string $deadlineLabel,
        public string $deadline,
        public bool $isTrial,
        public string $billingUrl,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: ($this->isTrial ? 'Masa trial ' : 'Langganan ')
                .$this->storeName.' berakhir dalam '.$this->deadlineLabel,
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'mail.subscription-reminder',
        );
    }
}
