import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
    Server, 
    Database, 
    Cpu, 
    HardDrive,
    Wifi,
    Activity
} from 'lucide-react';

interface SystemMetric {
    name: string;
    value: number;
    status: 'good' | 'warning' | 'critical';
    icon: React.ReactNode;
    unit: string;
}

export function SystemMonitoring() {
    const systemMetrics: SystemMetric[] = [
        {
            name: 'CPU Usage',
            value: 45,
            status: 'good',
            icon: <Cpu className="h-4 w-4" />,
            unit: '%'
        },
        {
            name: 'Memory Usage',
            value: 72,
            status: 'warning',
            icon: <Activity className="h-4 w-4" />,
            unit: '%'
        },
        {
            name: 'Disk Usage',
            value: 85,
            status: 'critical',
            icon: <HardDrive className="h-4 w-4" />,
            unit: '%'
        },
        {
            name: 'Network',
            value: 23,
            status: 'good',
            icon: <Wifi className="h-4 w-4" />,
            unit: 'Mbps'
        },
        {
            name: 'Database',
            value: 56,
            status: 'good',
            icon: <Database className="h-4 w-4" />,
            unit: '%'
        },
        {
            name: 'Server Load',
            value: 34,
            status: 'good',
            icon: <Server className="h-4 w-4" />,
            unit: '%'
        }
    ];

    const getStatusColor = (status: SystemMetric['status']) => {
        switch (status) {
            case 'good':
                return 'bg-green-500';
            case 'warning':
                return 'bg-yellow-500';
            case 'critical':
                return 'bg-red-500';
            default:
                return 'bg-gray-500';
        }
    };

    const getStatusBadge = (status: SystemMetric['status']) => {
        switch (status) {
            case 'good':
                return <Badge variant="default" className="bg-green-100 text-green-800">Normal</Badge>;
            case 'warning':
                return <Badge variant="default" className="bg-yellow-100 text-yellow-800">Peringatan</Badge>;
            case 'critical':
                return <Badge variant="destructive">Kritis</Badge>;
            default:
                return <Badge variant="secondary">Unknown</Badge>;
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                    <Server className="h-5 w-5" />
                    <span>Monitoring Sistem</span>
                </CardTitle>
                <CardDescription>
                    Status real-time performa sistem
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {systemMetrics.map((metric, index) => (
                        <div key={index} className="space-y-3 p-4 border rounded-lg">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                    {metric.icon}
                                    <span className="text-sm font-medium">{metric.name}</span>
                                </div>
                                {getStatusBadge(metric.status)}
                            </div>
                            
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span>Usage</span>
                                    <span>{metric.value}{metric.unit}</span>
                                </div>
                                <Progress 
                                    value={metric.value} 
                                    className="h-2"
                                />
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                    <h4 className="text-sm font-medium mb-2">Status Keseluruhan Sistem</h4>
                    <div className="flex items-center space-x-2">
                        <div className="h-3 w-3 bg-green-500 rounded-full"></div>
                        <span className="text-sm text-muted-foreground">
                            Sistem berjalan normal. 1 peringatan terdeteksi.
                        </span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}