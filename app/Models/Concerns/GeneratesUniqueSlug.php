<?php

namespace App\Models\Concerns;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

trait GeneratesUniqueSlug
{
    protected static function bootGeneratesUniqueSlug(): void
    {
        static::creating(function (Model $model): void {
            static::assignUniqueSlug($model);
        });

        static::updating(function (Model $model): void {
            if ($model->isDirty('name')) {
                $model->setAttribute('slug', null);
                static::assignUniqueSlug($model);
            }
        });
    }

    protected static function assignUniqueSlug(Model $model): void
    {
        $base = Str::slug((string) ($model->getAttribute('slug') ?: $model->getAttribute('name'))) ?: 'item';
        $slug = $base;
        $counter = 2;

        while (static::slugTaken($model, $slug)) {
            $slug = $base.'-'.$counter++;
        }

        $model->setAttribute('slug', $slug);
    }

    protected static function slugTaken(Model $model, string $slug): bool
    {
        $query = static::query()->where('slug', $slug);

        if (array_key_exists('store_id', $model->getAttributes())) {
            $query->where('store_id', $model->getAttribute('store_id'));
        }

        if ($model->exists) {
            $query->whereKeyNot($model->getKey());
        }

        return $query->exists();
    }
}
