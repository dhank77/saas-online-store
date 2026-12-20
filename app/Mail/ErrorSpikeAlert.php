<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class ErrorSpikeAlert extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public int $errorCount,
        public int $threshold,
        public int $windowMinutes,
    ) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Peringatan: lonjakan error di '.config('app.name'),
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'mail.error-spike-alert',
        );
    }
}
