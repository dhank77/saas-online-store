<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use App\Models\Store;
use App\Models\User;
use App\Services\StoreProvisioner;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $user = User::firstOrCreate(
            ['email' => 'test@example.com'],
            ['name' => 'Test User', 'password' => 'password', 'email_verified_at' => now()],
        );

        $store = Store::firstOrCreate(
            ['slug' => 'toko-demo'],
            [
                'user_id' => $user->id,
                'name' => 'Toko Demo',
                'description' => 'Contoh toko dari seeder — silakan edit atau hapus.',
                'phone' => '081234567890',
                'address' => 'Jl. Merdeka No. 1, Jakarta',
                'is_active' => true,
                'subscription_status' => 'active',
            ],
        );

        app(StoreProvisioner::class)->provision($store);

        app(StoreProvisioner::class)->withTenant($store, function (): void {
            $categories = [
                'Minuman' => [
                    ['Kopi Susu Gula Aren', 18000, 24],
                    ['Es Teh Manis Jumbo', 8000, 50],
                    ['Matcha Latte', 22000, 0],
                ],
                'Makanan' => [
                    ['Nasi Bungkus Komplit', 25000, 15],
                    ['Keripik Singkong Pedas', 12000, 40],
                ],
            ];

            foreach ($categories as $categoryName => $products) {
                $category = Category::firstOrCreate(
                    ['slug' => Str::slug($categoryName)],
                    ['name' => $categoryName],
                );

                foreach ($products as [$name, $price, $stock]) {
                    Product::firstOrCreate(
                        ['slug' => Str::slug($name)],
                        [
                            'category_id' => $category->id,
                            'name' => $name,
                            'description' => 'Produk contoh dari seeder.',
                            'price' => $price,
                            'stock' => $stock,
                            'image_url' => 'https://picsum.photos/seed/'.Str::slug($name).'/600/600',
                            'is_active' => true,
                        ],
                    );
                }
            }
        });
    }
}
