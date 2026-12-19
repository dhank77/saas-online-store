<?php

namespace Database\Factories;

use App\Models\Order;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends Factory<Order>
 */
class OrderFactory extends Factory
{
    /**
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        $subtotal = fake()->numberBetween(10000, 500000);

        return [
            'code' => 'ORD-'.strtoupper(Str::random(8)),
            'buyer_name' => fake()->name(),
            'buyer_phone' => '08'.fake()->numerify('##########'),
            'buyer_address' => fake()->address(),
            'notes' => null,
            'shipping_method' => 'flat',
            'shipping_cost' => 0,
            'subtotal' => $subtotal,
            'total' => $subtotal,
            'payment_method' => Order::PAYMENT_MANUAL_TRANSFER,
            'status' => Order::STATUS_NEW,
            'payment_proof_path' => null,
        ];
    }
}
