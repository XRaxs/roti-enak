<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class OrderItem extends Model
{
    use HasFactory;

    // Buka gerbang agar data dari form bisa masuk
    protected $guarded = [];

    public function product()
    {
        return $this->belongsTo(Product::class);
    }
}