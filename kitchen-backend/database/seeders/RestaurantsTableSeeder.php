<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\File;

class RestaurantsTableSeeder extends Seeder
{
    public function run()
    {
        $json = File::get(database_path('data/restaurants.json')); // JSON file path
        $restaurants = json_decode($json, true);

        foreach ($restaurants as $restaurant) {
            DB::table('restaurants')->insert([
                'id' => $restaurant['id'],  // <-- add this line to keep same IDs as JSON
                'name' => $restaurant['name'],
                'city' => $restaurant['location'], // JSON has 'location', not 'city'
                'cuisine' => $restaurant['cuisine'],
                'created_at' => now(),
                'updated_at' => now()
            ]);
            
        }
    }
}
