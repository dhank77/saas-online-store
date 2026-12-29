<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Third Party Services
    |--------------------------------------------------------------------------
    |
    | This file is for storing the credentials for third party services such
    | as Resend, Postmark, AWS, and more. This file provides the de facto
    | location for this type of information, allowing packages to have
    | a conventional file to locate the various service credentials.
    |
    */

    'google' => [
        'client_id' => env('GOOGLE_CLIENT_ID'),
        'client_secret' => env('GOOGLE_CLIENT_SECRET'),
        'redirect' => env('GOOGLE_REDIRECT_URI', '/auth/google/callback'),
    ],

    'ipaymu' => [
        'va' => env('IPAYMU_VA'),
        'api_key' => env('IPAYMU_API_KEY'),
        'sandbox' => filter_var(env('IPAYMU_SANDBOX', true), FILTER_VALIDATE_BOOL),
        'callback_url' => env('IPAYMU_CALLBACK_URL'),
    ],

    'recaptcha' => [
        'site_key' => env('RECAPTCHA_SITE_KEY'),
        'secret_key' => env('RECAPTCHA_SECRET_KEY'),
        'min_score' => env('RECAPTCHA_MIN_SCORE', 0.5),
    ],

    'cpanel' => [
        'enabled' => filter_var(env('CPANEL_ENABLED', false), FILTER_VALIDATE_BOOL),
        'driver' => env('CPANEL_DRIVER', 'auto'),
        'uapi_binary' => env('CPANEL_UAPI_BINARY'),
        'host' => env('CPANEL_HOST', '127.0.0.1'),
        'port' => (int) env('CPANEL_PORT', 2083),
        'http_fallbacks' => filter_var(env('CPANEL_HTTP_FALLBACKS', true), FILTER_VALIDATE_BOOL),
        'username' => env('CPANEL_USERNAME'),
        'api_token' => env('CPANEL_API_TOKEN'),
        'verify_ssl' => filter_var(env('CPANEL_VERIFY_SSL', true), FILTER_VALIDATE_BOOL),
        'timeout' => (int) env('CPANEL_TIMEOUT', 30),
        'db_user' => env('CPANEL_DB_USER'),
        'db_prefix' => env('CPANEL_DB_PREFIX'),
        'manage_subdomains' => filter_var(env('CPANEL_MANAGE_SUBDOMAINS', true), FILTER_VALIDATE_BOOL),
        'manage_custom_domains' => filter_var(env('CPANEL_MANAGE_CUSTOM_DOMAINS', true), FILTER_VALIDATE_BOOL),
        'cpapi2_binary' => env('CPANEL_CPAPI2_BINARY'),
        'root_domain' => env('CPANEL_ROOT_DOMAIN'),
        'subdomain_docroot' => env('CPANEL_SUBDOMAIN_DOCROOT'),
    ],

    'custom_domain' => [
        'cname_target' => env('CUSTOM_DOMAIN_CNAME_TARGET'),
        'server_ip' => env('CUSTOM_DOMAIN_SERVER_IP'),
    ],

    'postmark' => [
        'key' => env('POSTMARK_API_KEY'),
    ],

    'resend' => [
        'key' => env('RESEND_API_KEY'),
    ],

    'ses' => [
        'key' => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'us-east-1'),
    ],

    'slack' => [
        'notifications' => [
            'bot_user_oauth_token' => env('SLACK_BOT_USER_OAUTH_TOKEN'),
            'channel' => env('SLACK_BOT_USER_DEFAULT_CHANNEL'),
        ],
    ],

];
