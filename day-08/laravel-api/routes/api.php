<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\FacilityController;
use App\Http\Controllers\Api\InspectionController;
use App\Http\Controllers\Api\ComplaintController;

Route::apiResource('facilities', FacilityController::class);

Route::get('inspections', [InspectionController::class, 'index']);
Route::post('inspections', [InspectionController::class, 'store']);

Route::get('complaints', [ComplaintController::class, 'index']);
Route::post('complaints', [ComplaintController::class, 'store']);
