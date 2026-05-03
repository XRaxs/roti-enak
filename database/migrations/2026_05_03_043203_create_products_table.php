<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('name'); // Nama roti
            $table->text('description')->nullable(); // Deskripsi roti
            $table->integer('price'); // Harga
            $table->integer('stock')->default(0); // Stok tersedia
            $table->string('image')->nullable(); // Foto roti
            $table->boolean('is_active')->default(true); // Status tampil di web
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
