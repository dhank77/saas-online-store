<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Payment Proof Storage
    |--------------------------------------------------------------------------
    |
    | Transfer proofs are re-encoded and stored on the private tenant disk.
    | These limits keep one tenant from exhausting shared hosting disk space.
    |
    */

    'proof_storage_quota_bytes' => (int) env('PAYMENT_PROOF_STORAGE_QUOTA_BYTES', 50 * 1024 * 1024),

    'proof_max_kilobytes' => (int) env('PAYMENT_PROOF_MAX_KILOBYTES', 5120),

];
