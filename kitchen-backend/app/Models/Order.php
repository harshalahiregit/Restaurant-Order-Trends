<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Restaurant;

class Order extends Model
{
    use HasFactory;

    // Relationship: An order belongs to a restaurant
    public function restaurant()
    {
        return $this->belongsTo(Restaurant::class);
    }
}
