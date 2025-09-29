<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Order;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $query = Order::query();

      
        if ($request->has('restaurant_id')) {
            $query->where('restaurant_id', $request->restaurant_id);
        }

      
        if ($request->has('start_date') && $request->has('end_date')) {
            $query->whereBetween('created_at', [$request->start_date, $request->end_date]);
        }

       
        if ($request->has('min_amount') && $request->has('max_amount')) {
            $query->whereBetween('amount', [$request->min_amount, $request->max_amount]);
        }

       
        if ($request->has('start_hour') && $request->has('end_hour')) {
            $query->whereRaw('HOUR(created_at) BETWEEN ? AND ?', [
                $request->start_hour,
                $request->end_hour
            ]);
        }

        return response()->json($query->get());
    }
}
