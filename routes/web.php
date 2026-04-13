<?php

use Illuminate\Support\Facades\Route;

// Route::get('/', function () {
//     return view('frontend.app');
// });


Route::get('/{any}', function () {
    return view('frontend.app');
})->where('any', '.*');
