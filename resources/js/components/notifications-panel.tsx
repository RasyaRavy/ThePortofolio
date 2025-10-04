import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
    Bell, 
    AlertCircle, 
    CheckCircle, 
    Info, 
    X,
    Clock
} from 'lucide-react';

interface Notification {
    id: string;
    title: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error';
    time: string;
    read: boolean;
}

export function NotificationsPanel() {
    const notifications: Notification[] = [
        {
            id: '1',
            title: 'Sistem Berhasil Diperbarui',
            message: 'Sistem telah berhasil diperbarui ke versi 2.1.0',
            type: 'success',
            time: '5 menit yang lalu',
            read: false
        },
        {
            id: '2',
            title: 'Peringatan Kapasitas Storage',
            message: 'Kapasitas storage mencapai 85%. Pertimbangkan untuk membersihkan file lama.',
            type: 'warning',
            time: '1 jam yang lalu',
            read: false
        },
        {
            id: '3',
            title: 'Backup Otomatis Selesai',
            message: 'Backup database harian telah selesai dilakukan.',
            type: 'info',
            time: '2 jam yang lalu',
            read: true
        },
        {
            id: '4',
            title: 'Error Koneksi Database',
            message: 'Terjadi error sementara pada koneksi database. Sistem telah pulih.',
            type: 'error',
            time: '3 jam yang lalu',
            read: true
        },
        {
            id: '5',
            title: 'Pengguna Baru Terdaftar',
            message: '15 pengguna baru telah mendaftar hari ini.',
            type: 'info',
            time: '4 jam yang lalu',
            read: true
        }
    ];

    const getNotificationIcon = (type: Notification['type']) => {
        switch (type) {
            case 'success':
                return <CheckCircle className="h-4 w-4 text-green-500" />;
            case 'warning':
                return <AlertCircle className="h-4 w-4 text-yellow-500" />;
            case 'error':
                return <AlertCircle className="h-4 w-4 text-red-500" />;
            case 'info':
            default:
                return <Info className="h-4 w-4 text-blue-500" />;
        }
    };

    const getNotificationBadge = (type: Notification['type']) => {
        switch (type) {
            case 'success':
                return <Badge variant="default" className="bg-green-100 text-green-800">Sukses</Badge>;
            case 'warning':
                return <Badge variant="default" className="bg-yellow-100 text-yellow-800">Peringatan</Badge>;
            case 'error':
                return <Badge variant="destructive">Error</Badge>;
            case 'info':
            default:
                return <Badge variant="secondary">Info</Badge>;
        }
    };

    return (
        <div className="space-y-4">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                        <Bell className="h-5 w-5" />
                        <span>Notifikasi Sistem</span>
                    </CardTitle>
                    <CardDescription>
                        Notifikasi dan peringatan sistem terbaru
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {notifications.map((notification) => (
                            <div 
                                key={notification.id} 
                                className={`flex items-start space-x-4 p-3 rounded-lg border ${
                                    !notification.read ? 'bg-muted/50' : ''
                                }`}
                            >
                                <div className="flex-shrink-0 mt-1">
                                    {getNotificationIcon(notification.type)}
                                </div>
                                <div className="flex-1 space-y-1">
                                    <div className="flex items-center justify-between">
                                        <p className="text-sm font-medium leading-none">
                                            {notification.title}
                                        </p>
                                        <div className="flex items-center space-x-2">
                                            {getNotificationBadge(notification.type)}
                                            {!notification.read && (
                                                <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                                            )}
                                        </div>
                                    </div>
                                    <p className="text-sm text-muted-foreground">
                                        {notification.message}
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <p className="text-xs text-muted-foreground flex items-center">
                                            <Clock className="mr-1 h-3 w-3" />
                                            {notification.time}
                                        </p>
                                        <Button variant="ghost" size="sm">
                                            <X className="h-3 w-3" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}