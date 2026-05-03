<?php

namespace App\Filament\Resources\Orders\Schemas;

use Filament\Forms\Components\Repeater;
use Filament\Forms\Components\Select;
use Filament\Forms\Components\Textarea;
use Filament\Forms\Components\TextInput;
use Filament\Schemas\Components\Section;
use Filament\Schemas\Schema;

class OrderForm
{
    public static function configure(Schema $schema): Schema
    {
        return $schema
            ->components([
                Section::make('Informasi Pelanggan')->schema([
                    TextInput::make('customer_name')->label('Nama Pelanggan')->disabled(),
                    TextInput::make('customer_phone')->label('No. WhatsApp')->disabled(),
                    TextInput::make('order_type')->label('Tipe Pesanan')->disabled(),
                    Textarea::make('delivery_address')->label('Alamat Pengiriman')->disabled()->columnSpanFull(),
                ])->columns(2),

                Section::make('Daftar Roti yang Dipesan')->schema([
                    Repeater::make('items')
                        ->relationship() // Mengambil data dari tabel order_items
                        ->schema([
                            Select::make('product_id')
                                ->relationship('product', 'name')
                                ->label('Nama Roti')
                                ->disabled(),
                            TextInput::make('quantity')
                                ->label('Jumlah')
                                ->numeric()
                                ->disabled(),
                            TextInput::make('unit_price')
                                ->label('Harga Satuan')
                                ->numeric()
                                ->prefix('Rp')
                                ->disabled(),
                        ])
                        ->columns(3)
                        ->addable(false)
                        ->deletable(false)
                ]),
            ]);
    }
}