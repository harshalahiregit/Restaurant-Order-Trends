<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Order;
use Illuminate\Support\Facades\DB;

class AnalyticsController extends Controller
{

// public function topRestaurants(Request $request) {
//     return response()->json(['message' => 'OK']); // temporary test
// }



    public function restaurantAnalytics($id, Request $request)
    {
        $start = $request->start_date ?? now()->subDays(7)->toDateString();
        $end = $request->end_date ?? now()->toDateString();

        $dailyOrders = Order::select(DB::raw('DATE(created_at) as date'), DB::raw('COUNT(*) as count'))
            ->where('restaurant_id', $id)
            ->whereBetween('created_at', [$start, $end])
            ->groupBy('date')
            ->get();

        $dailyRevenue = Order::select(DB::raw('DATE(created_at) as date'), DB::raw('SUM(amount) as revenue'))
            ->where('restaurant_id', $id)
            ->whereBetween('created_at', [$start, $end])
            ->groupBy('date')
            ->get();

       
        $avgOrderValue = Order::select(DB::raw('DATE(created_at) as date'), DB::raw('AVG(amount) as aov'))
            ->where('restaurant_id', $id)
            ->whereBetween('created_at', [$start, $end])
            ->groupBy('date')
            ->get();

     
        $peakHours = Order::select(DB::raw('DATE(created_at) as date'), DB::raw('HOUR(created_at) as hour'), DB::raw('COUNT(*) as count'))
            ->where('restaurant_id', $id)
            ->whereBetween('created_at', [$start, $end])
            ->groupBy('date', 'hour')
            ->orderBy('count', 'desc')
            ->get()
            ->groupBy('date')
            ->map(function ($day) {
                return $day->first();
            })
            ->values();

        return response()->json([
            'daily_orders' => $dailyOrders,
            'daily_revenue' => $dailyRevenue,
            'avg_order_value' => $avgOrderValue,
            'peak_hours' => $peakHours,
        ]);
    }

    

    public function topRestaurants(Request $request)
    {
        $start = $request->query('start', now()->subWeek()->toDateString());
        $end = $request->query('end', now()->toDateString());
    
        $topRestaurants = Order::select('restaurant_id')
            ->selectRaw('SUM(total_amount) as revenue')
            ->whereBetween('created_at', [$start, $end])
            ->groupBy('restaurant_id')
            ->orderByDesc('revenue')
            ->limit(3)
            ->get();
    
        $topRestaurants->load('restaurant');
    
        return response()->json($topRestaurants);
    }


}
