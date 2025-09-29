<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;

class OrdersTableSeeder extends Seeder
{
    public function run()
    {
        $json = File::get(database_path('data/orders.json')); // JSON file path
        $orders = json_decode($json, true);

        foreach ($orders as $order) {
            // DB::table('orders')->insert([
            //     'restaurant_id' => $order['restaurant_id'],
            //     // 'total_amount' => $order['total_amount'],
            //     'total_amount' => $order['order_amount'], // change from 'total_amount' to 'order_amount'

            //     'items' => json_encode($order['items']), // Items as JSON
            //     'created_at' => $order['created_at'],
            //     'updated_at' => now()
            // ]);
            DB::table('orders')->insert([
                'restaurant_id' => $order['restaurant_id'],
                'total_amount' => $order['order_amount'], // change from 'total_amount' to 'order_amount'
                'items' => json_encode($order['items'] ?? []), // Items as JSON, if missing set empty array
                'created_at' => $order['order_time'], // match your JSON field
                'updated_at' => now()
            ]);
        }
    }
}
