<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Http; // Tambahkan ini di bagian atas

class CheckoutController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'customer_name' => 'required|string|max:255',
            'customer_phone' => 'required|string|max:20',
            'order_type' => 'required|in:delivery,pickup',
            'delivery_address' => 'nullable|string',
            'total_price' => 'required|numeric',
            'items' => 'required|array',
        ]);

        DB::transaction(function () use ($request) {
            $order = Order::create([
                'customer_name' => $request->customer_name,
                'customer_phone' => $request->customer_phone,
                'order_type' => $request->order_type,
                'delivery_address' => $request->order_type === 'delivery' ? $request->delivery_address : null,
                'total_price' => $request->total_price,
                'status' => 'pending',
            ]);

            foreach ($request->items as $item) {
                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $item['id'],
                    'quantity' => $item['quantity'],
                    'unit_price' => $item['price'],
                ]);

                Product::where('id', $item['id'])->decrement('stock', $item['quantity']);
            }

            // --- LOGIKA NOTIFIKASI TELEGRAM ---
            $token = "8768091273:AAG8DI4rKGrZ6VAyioEI4FH9ZrXTSoy3lcE";
            $chatId = "-5276070669";

            $text = "🔔 *PESANAN BARU MASUK!* \n\n";
            $text .= "👤 *Pelanggan:* " . $request->customer_name . "\n";
            $text .= "📞 *WhatsApp:* " . $request->customer_phone . "\n";
            $text .= "🚚 *Tipe:* " . strtoupper($request->order_type) . "\n";
            $text .= "💰 *Total:* Rp " . number_format($request->total_price, 0, ',', '.') . "\n\n";
            $text .= "Cek detail pesanan di Dashboard Admin.";

            // Tambahkan ->withoutVerifying() untuk melewati proteksi SSL localhost
            $response = Http::withoutVerifying()->post("https://api.telegram.org/bot{$token}/sendMessage", [
                'chat_id' => $chatId,
                'text' => $text,
                'parse_mode' => 'Markdown',
            ]);

            // Cek di terminal/log jika gagal
            if ($response->failed()) {
                Log::error("Telegram Error: " . $response->body());
            }
        });

        return redirect()->back();
    }
}
