import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

export function DashboardChart() {
    const chartData = [
        { month: 'Jan', value: 65 },
        { month: 'Feb', value: 78 },
        { month: 'Mar', value: 52 },
        { month: 'Apr', value: 84 },
        { month: 'Mei', value: 91 },
        { month: 'Jun', value: 76 }
    ];

    const maxValue = Math.max(...chartData.map(d => d.value));

    return (
        <Card className="col-span-4">
            <CardHeader>
                <CardTitle>Grafik Penjualan</CardTitle>
                <CardDescription>
                    Performa penjualan 6 bulan terakhir
                </CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
                <div className="space-y-4">
                    {chartData.map((data, index) => (
                        <div key={index} className="flex items-center space-x-4">
                            <div className="w-12 text-sm font-medium">
                                {data.month}
                            </div>
                            <div className="flex-1">
                                <Progress 
                                    value={(data.value / maxValue) * 100} 
                                    className="h-2"
                                />
                            </div>
                            <div className="w-12 text-sm text-muted-foreground text-right">
                                {data.value}%
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}