<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Product Photo Storage Quota
    |--------------------------------------------------------------------------
    |
    | Maximum total bytes of product photos a single store may keep. Photos are
    | compressed before storage and this limit keeps one tenant from filling
    | the shared hosting disk that all tenants rely on.
    |
    */

    'image_storage_quota_bytes' => (int) env('PRODUCT_IMAGE_STORAGE_QUOTA_BYTES', 100 * 1024 * 1024),

];
