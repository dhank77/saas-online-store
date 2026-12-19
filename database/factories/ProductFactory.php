<?php

namespace Database\Factories;

use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Product>
 */
class ProductFactory extends Factory
{
    /** @return array<string, mixed> */
    public function definition(): array
    {
        $name = rtrim(fake()->unique()->sentence(3), '.');
        $seed = Str::slug($name).'-'.fake()->unique()->numberBetween(10000, 999999);

        return [
            'category_id' => null,
            'name' => $name,
            'slug' => $seed,
            'description' => fake()->paragraph(),
            'price' => fake()->numberBetween(5000, 500000),
            'stock' => fake()->numberBetween(0, 100),
            'weight_grams' => fake()->numberBetween(200, 3000),
            'image_path' => null,
            'is_active' => true,
        ];
    }

    public function inactive(): static
    {
        return $this->state(fn (array $attributes) => ['is_active' => false]);
    }

    public function outOfStock(): static
    {
        return $this->state(fn (array $attributes) => ['stock' => 0]);
    }
}
