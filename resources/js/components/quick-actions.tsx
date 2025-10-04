import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
    Plus, 
    Users, 
    FileText, 
    Settings, 
    Download,
    Upload
} from 'lucide-react';

export function QuickActions() {
    const actions = [
        {
            title: 'Tambah Pengguna',
            description: 'Buat akun pengguna baru',
            icon: <Plus className="h-4 w-4" />,
            action: () => console.log('Add user')
        },
        {
            title: 'Kelola Pengguna',
            description: 'Lihat dan edit pengguna',
            icon: <Users className="h-4 w-4" />,
            action: () => console.log('Manage users')
        },
        {
            title: 'Buat Laporan',
            description: 'Generate laporan baru',
            icon: <FileText className="h-4 w-4" />,
            action: () => console.log('Create report')
        },
        {
            title: 'Pengaturan',
            description: 'Konfigurasi sistem',
            icon: <Settings className="h-4 w-4" />,
            action: () => console.log('Settings')
        },
        {
            title: 'Export Data',
            description: 'Download data dalam format CSV',
            icon: <Download className="h-4 w-4" />,
            action: () => console.log('Export data')
        },
        {
            title: 'Import Data',
            description: 'Upload data dari file',
            icon: <Upload className="h-4 w-4" />,
            action: () => console.log('Import data')
        }
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Aksi Cepat</CardTitle>
                <CardDescription>
                    Akses cepat ke fitur-fitur utama
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                    {actions.map((action, index) => (
                        <Button
                            key={index}
                            variant="outline"
                            className="h-auto flex-col items-start p-4 text-left"
                            onClick={action.action}
                        >
                            <div className="flex items-center space-x-2 mb-2">
                                {action.icon}
                                <span className="font-medium">{action.title}</span>
                            </div>
                            <span className="text-xs text-muted-foreground">
                                {action.description}
                            </span>
                        </Button>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}