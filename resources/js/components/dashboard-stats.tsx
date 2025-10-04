import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
    Users, 
    ShoppingCart, 
    DollarSign, 
    TrendingUp,
    TrendingDown,
    Activity
} from 'lucide-react';

interface StatCardProps {
    title: string;
    value: string;
    change: string;
    changeType: 'increase' | 'decrease';
    icon: React.ReactNode;
}

function StatCard({ title, value, change, changeType, icon }: StatCardProps) {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{title}</CardTitle>
                <div className="h-4 w-4 text-muted-foreground">
                    {icon}
                </div>
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{value}</div>
                <div className="flex items-center text-xs text-muted-foreground">
                    {changeType === 'increase' ? (
                        <TrendingUp className="mr-1 h-3 w-3 text-green-500" />
                    ) : (
                        <TrendingDown className="mr-1 h-3 w-3 text-red-500" />
                    )}
                    <span className={changeType === 'increase' ? 'text-green-500' : 'text-red-500'}>
                        {change}
                    </span>
                    <span className="ml-1">dari bulan lalu</span>
                </div>
            </CardContent>
        </Card>
    );
}

export function DashboardStats() {
    const stats = [
        {
            title: 'Total Pengguna',
            value: '2,350',
            change: '+20.1%',
            changeType: 'increase' as const,
            icon: <Users className="h-4 w-4" />
        },
        {
            title: 'Penjualan',
            value: 'Rp 45,231,000',
            change: '+15.3%',
            changeType: 'increase' as const,
            icon: <DollarSign className="h-4 w-4" />
        },
        {
            title: 'Pesanan',
            value: '1,234',
            change: '+8.2%',
            changeType: 'increase' as const,
            icon: <ShoppingCart className="h-4 w-4" />
        },
        {
            title: 'Aktivitas',
            value: '573',
            change: '-2.4%',
            changeType: 'decrease' as const,
            icon: <Activity className="h-4 w-4" />
        }
    ];

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
                <StatCard key={index} {...stat} />
            ))}
        </div>
    );
}