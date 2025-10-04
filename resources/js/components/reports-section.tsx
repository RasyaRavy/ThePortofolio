import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
    FileText, 
    Download, 
    Calendar,
    TrendingUp,
    Users,
    ShoppingCart,
    DollarSign
} from 'lucide-react';

interface Report {
    id: string;
    title: string;
    description: string;
    type: 'sales' | 'users' | 'analytics' | 'financial';
    lastGenerated: string;
    status: 'ready' | 'generating' | 'error';
    size: string;
}

export function ReportsSection() {
    const reports: Report[] = [
        {
            id: '1',
            title: 'Laporan Penjualan Bulanan',
            description: 'Ringkasan penjualan dan revenue bulan ini',
            type: 'sales',
            lastGenerated: '2024-03-15 10:30',
            status: 'ready',
            size: '2.4 MB'
        },
        {
            id: '2',
            title: 'Analisis Pengguna',
            description: 'Data aktivitas dan demografi pengguna',
            type: 'users',
            lastGenerated: '2024-03-15 09:15',
            status: 'ready',
            size: '1.8 MB'
        },
        {
            id: '3',
            title: 'Laporan Keuangan',
            description: 'Laporan keuangan dan cash flow',
            type: 'financial',
            lastGenerated: '2024-03-14 16:45',
            status: 'generating',
            size: '-'
        },
        {
            id: '4',
            title: 'Analytics Dashboard',
            description: 'Metrik performa website dan aplikasi',
            type: 'analytics',
            lastGenerated: '2024-03-14 14:20',
            status: 'ready',
            size: '3.1 MB'
        }
    ];

    const getTypeIcon = (type: Report['type']) => {
        switch (type) {
            case 'sales':
                return <ShoppingCart className="h-4 w-4" />;
            case 'users':
                return <Users className="h-4 w-4" />;
            case 'financial':
                return <DollarSign className="h-4 w-4" />;
            case 'analytics':
                return <TrendingUp className="h-4 w-4" />;
            default:
                return <FileText className="h-4 w-4" />;
        }
    };

    const getTypeBadge = (type: Report['type']) => {
        switch (type) {
            case 'sales':
                return <Badge variant="default" className="bg-blue-100 text-blue-800">Penjualan</Badge>;
            case 'users':
                return <Badge variant="default" className="bg-green-100 text-green-800">Pengguna</Badge>;
            case 'financial':
                return <Badge variant="default" className="bg-purple-100 text-purple-800">Keuangan</Badge>;
            case 'analytics':
                return <Badge variant="default" className="bg-orange-100 text-orange-800">Analytics</Badge>;
            default:
                return <Badge variant="secondary">{type}</Badge>;
        }
    };

    const getStatusBadge = (status: Report['status']) => {
        switch (status) {
            case 'ready':
                return <Badge variant="default" className="bg-green-100 text-green-800">Siap</Badge>;
            case 'generating':
                return <Badge variant="secondary">Generating...</Badge>;
            case 'error':
                return <Badge variant="destructive">Error</Badge>;
            default:
                return <Badge variant="outline">{status}</Badge>;
        }
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-medium">Laporan Sistem</h3>
                    <p className="text-sm text-muted-foreground">
                        Generate dan download berbagai laporan
                    </p>
                </div>
                <Button>
                    <FileText className="mr-2 h-4 w-4" />
                    Buat Laporan Baru
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                {reports.map((report) => (
                    <Card key={report.id}>
                        <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                    {getTypeIcon(report.type)}
                                    <CardTitle className="text-base">{report.title}</CardTitle>
                                </div>
                                {getTypeBadge(report.type)}
                            </div>
                            <CardDescription>{report.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">Status:</span>
                                    {getStatusBadge(report.status)}
                                </div>
                                
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">Terakhir dibuat:</span>
                                    <div className="flex items-center space-x-1">
                                        <Calendar className="h-3 w-3" />
                                        <span>{report.lastGenerated}</span>
                                    </div>
                                </div>
                                
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">Ukuran file:</span>
                                    <span>{report.size}</span>
                                </div>
                                
                                <div className="flex space-x-2 pt-2">
                                    <Button 
                                        variant="outline" 
                                        size="sm" 
                                        className="flex-1"
                                        disabled={report.status !== 'ready'}
                                    >
                                        <Download className="mr-2 h-3 w-3" />
                                        Download
                                    </Button>
                                    <Button 
                                        variant="outline" 
                                        size="sm"
                                        disabled={report.status === 'generating'}
                                    >
                                        Generate Ulang
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}