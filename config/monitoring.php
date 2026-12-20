<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Basic monitoring & error spike alerting
    |--------------------------------------------------------------------------
    |
    | Errors logged at error/critical/alert/emergency level are recorded in
    | the central error_events table (full traces stay in the central_errors
    | log channel). The scheduler checks the rolling window and emails
    | alert_email when the count reaches spike_threshold, with cooldown_minutes
    | between duplicate alerts.
    |
    */

    'alert_email' => env('MONITORING_ALERT_EMAIL', env('MAIL_FROM_ADDRESS')),
    'spike_window_minutes' => (int) env('MONITORING_SPIKE_WINDOW_MINUTES', 15),
    'spike_threshold' => (int) env('MONITORING_SPIKE_THRESHOLD', 10),
    'cooldown_minutes' => (int) env('MONITORING_COOLDOWN_MINUTES', 60),
    'retention_days' => (int) env('MONITORING_RETENTION_DAYS', 30),

];
