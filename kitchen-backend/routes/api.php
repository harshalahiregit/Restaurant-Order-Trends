<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\RestaurantController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\AnalyticsController;


Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});


Route::get('/restaurants', [RestaurantController::class, 'index']);
Route::get('/restaurants/{id}', [RestaurantController::class, 'show']);


Route::get('/orders', [OrderController::class, 'index']);
Route::get('/orders/restaurant/{restaurant_id}', [OrderController::class, 'ordersByRestaurant']);


Route::get('/analytics/restaurant/{id}', [AnalyticsController::class, 'restaurantAnalytics']);
Route::get('/analytics/top-restaurants', [AnalyticsController::class, 'topRestaurants']);

Route::get('/restaurants/{id}/trends', [RestaurantController::class, 'trends']);



?>