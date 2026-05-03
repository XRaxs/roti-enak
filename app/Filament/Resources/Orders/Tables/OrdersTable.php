<?php

namespace App\Filament\Resources\Orders\Tables;

use Filament\Actions\Action;
use Filament\Actions\BulkActionGroup;
use Filament\Actions\DeleteBulkAction;
use Filament\Actions\ViewAction;
use Filament\Tables\Columns\SelectColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;

class OrdersTable
{
    public static function configure(Table $table): Table
    {
        return $table
            ->columns([
                TextColumn::make('created_at')
                    ->label('Waktu Pesan')
                    ->dateTime('d M Y, H:i')
                    ->sortable(),
                
                TextColumn::make('customer_name')
                    ->label('Pelanggan')
                    ->searchable(),
                
                TextColumn::make('order_type')
                    ->label('Tipe')
                    ->badge()
                    ->color(fn (string $state): string => match ($state) {
                        'pickup' => 'info',
                        'delivery' => 'warning',
                        default => 'gray',
                    }),
                
                TextColumn::make('total_price')
                    ->label('Total Belanja')
                    ->money('IDR')
                    ->sortable(),
                
                // Dropdown untuk langsung ganti status pesanan
                SelectColumn::make('status')
                    ->label('Status')
                    ->options([
                        'pending' => 'Pending (Baru)',
                        'processing' => 'Sedang Diproses',
                        'completed' => 'Selesai / Terkirim',
                        'cancelled' => 'Dibatalkan',
                    ])
                    ->sortable(),
            ])
            ->defaultSort('created_at', 'desc')
            ->filters([
                // Anda bisa menambahkan filter nanti (misal: hanya Pesanan Pending)
            ])
            ->actions([
                ViewAction::make(),
                Action::make('chat_wa')
                    ->label('Hubungi WA')
                    ->icon('heroicon-o-chat-bubble-left-right')
                    ->color('success')
                    ->url(function ($record) {
                        // Format nomor WA agar depannya 62
                        $phone = preg_replace('/^0/', '62', $record->customer_phone);
                        $message = "Halo {$record->customer_name}, pesanan roti Anda sedang kami proses/sudah siap. Terima kasih!";
                        return "https://wa.me/{$phone}?text=" . urlencode($message);
                    })
                    ->openUrlInNewTab(),
            ])
            ->bulkActions([
                BulkActionGroup::make([
                    DeleteBulkAction::make(),
                ]),
            ]);
    }
}