<?php

namespace Database\Factories;

use App\Models\PromoCode;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<PromoCode>
 */
class PromoCodeFactory extends Factory
{
    public function definition(): array
    {
        return [
            'code' => Str::upper(fake()->unique()->bothify('PROMO-####??')),
            'description' => fake()->sentence(),
            'discount_type' => PromoCode::TYPE_PERCENTAGE,
            'discount_value' => fake()->numberBetween(5, 50),
            'max_redemptions' => null,
            'redeemed_count' => 0,
            'starts_at' => null,
            'expires_at' => null,
            'is_active' => true,
        ];
    }
}
