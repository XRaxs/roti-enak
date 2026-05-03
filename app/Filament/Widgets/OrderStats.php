<?php

namespace App\Filament\Widgets;

use Filament\Widgets\StatsOverviewWidget;
use Filament\Widgets\StatsOverviewWidget\Stat;
use App\Models\Order;

class OrderStats extends StatsOverviewWidget
{
    protected function getStats(): array
{
    return [
        Stat::make('Total Pesanan', Order::count())
            ->description('Semua pesanan yang masuk')
            ->chart([7, 2, 10, 3, 15, 4, 17])
            ->color('success'),
        Stat::make('Total Pendapatan', 'Rp ' . number_format(Order::where('status', 'completed')->sum('total_price'), 0, ',', '.'))
            ->description('Dari pesanan yang sudah selesai')
            ->color('primary'),
    ];
}
}
