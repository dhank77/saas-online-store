<?php

namespace Database\Factories;

use App\Models\Store;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Store>
 */
class StoreFactory extends Factory
{
    /** @return array<string, mixed> */
    public function definition(): array
    {
        $name = fake()->unique()->company();

        return [
            'user_id' => User::factory(),
            'tenant_id' => null,
            'name' => $name,
            'slug' => Str::slug($name).'-'.fake()->unique()->numberBetween(10000, 999999),
            'description' => fake()->sentence(),
            'phone' => fake()->phoneNumber(),
            'address' => fake()->address(),
            'shipping_mode' => 'flat',
            'shipping_flat_cost' => 0,
            'shipping_per_kg_cost' => 0,
            'is_active' => true,
            'subscription_status' => 'trial',
            'trial_ends_at' => now()->addDays(7),
        ];
    }

    public function inactive(): static
    {
        return $this->state(fn (array $attributes) => ['is_active' => false]);
    }
}
