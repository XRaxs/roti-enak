<?php

namespace App\Filament\Widgets;

use Filament\Widgets\ChartWidget;

class SalesChart extends ChartWidget
{
    protected ?string $heading = 'Sales Chart';

    protected function getData(): array
    {
        return [
            'datasets' => [
                [
                    'label' => 'Pesanan Masuk',
                    'data' => [0, 10, 5, 2, 21, 32, 45], // Nantinya bisa dihubungkan ke query DB
                    'backgroundColor' => 'rgba(255, 159, 64, 0.2)',
                    'borderColor' => 'rgb(255, 159, 64)',
                ],
            ],
            'labels' => ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
        ];
    }

    protected function getType(): string
    {
        return 'line'; // Grafik garis agar terlihat trennya
    }
}
