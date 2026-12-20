<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Subscription plan
    |--------------------------------------------------------------------------
    |
    | The Standard plan is a single monthly subscription. Prices are stored in
    | whole Rupiah (IDR) and snapshotted onto each payment at checkout so later
    | price changes never rewrite an existing invoice.
    |
    */

    'price' => 19900,
    'currency' => 'IDR',
    'product_name' => 'Langganan Tokosaas Standar (1 bulan)',
    'trial_days' => 7,
    'grace_days' => 3,
    'payment_expiry_hours' => 24,

];
