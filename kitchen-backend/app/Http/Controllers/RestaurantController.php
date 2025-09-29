<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Restaurant;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Cache;

class RestaurantController extends Controller
{
   
    public function index(Request $request)
    {
        $query = Restaurant::query();
    
        if ($request->has('search')) {
            $query->where('name', 'like', '%' . $request->search . '%');
        }
    
        if ($request->sort === 'name') {
            $query->orderBy('name');
        } elseif ($request->sort === 'revenue') {
            $query->orderBy('revenue', 'desc');
        }
    
        $perPage = $request->get('per_page', 10); // default 10
        $restaurants = $query->paginate($perPage);
    
        return response()->json($restaurants);
    }
    
   
    public function trends($id, Request $request)
    {
      
        $startDate = $request->get('startDate', null);
        $endDate   = $request->get('endDate', null);
        $minAmount = $request->get('minAmount', 0);
        $maxAmount = $request->get('maxAmount', PHP_INT_MAX);
        $startHour = $request->get('startHour', 0);
        $endHour   = $request->get('endHour', 23);
    
       
        $cacheKey = "trends_{$id}_{$startDate}_{$endDate}_{$minAmount}_{$maxAmount}_{$startHour}_{$endHour}";
    
        $data = Cache::remember($cacheKey, 600, function () use ($id, $startDate, $endDate, $minAmount, $maxAmount, $startHour, $endHour) {
            $query = DB::table('orders')
                ->select(
                    DB::raw('DATE(created_at) as date'),
                    DB::raw('COUNT(*) as daily_count'),
                    DB::raw('SUM(total_amount) as daily_revenue'),
                    DB::raw('ROUND(SUM(total_amount)/COUNT(*),2) as avg_order_value'),
                    DB::raw('HOUR(MAX(created_at)) as peak_hour')
                )
                ->where('restaurant_id', $id)
                ->whereBetween('total_amount', [$minAmount, $maxAmount]);
    
          
            if ($startDate && $endDate) {
                $query->whereBetween('created_at', [$startDate . ' 00:00:00', $endDate . ' 23:59:59']);
            }
    
            
            $query->whereRaw("HOUR(created_at) BETWEEN ? AND ?", [$startHour, $endHour]);
    
            return $query->groupBy('date')
                         ->orderBy('date', 'asc')
                         ->get();
        });
    
     
        $dailyOrders = $data->map(fn($row) => ['date' => $row->date, 'count' => $row->daily_count]);
        $dailyRevenue = $data->map(fn($row) => ['date' => $row->date, 'revenue' => $row->daily_revenue]);
        $averageOrderValue = $data->map(fn($row) => ['date' => $row->date, 'avgValue' => $row->avg_order_value]);
        $peakHours = $data->map(fn($row) => ['date' => $row->date, 'peakHour' => $row->peak_hour]);
    
        return response()->json([
            'dailyOrders' => $dailyOrders,
            'dailyRevenue' => $dailyRevenue,
            'averageOrderValue' => $averageOrderValue,
            'peakHours' => $peakHours
        ]);
    }
    
   
    public function show($id)
    {
        $restaurant = Restaurant::find($id);
        if (!$restaurant) {
            return response()->json(['message' => 'Restaurant not found'], 404);
        }
        return response()->json($restaurant);
    }
}
