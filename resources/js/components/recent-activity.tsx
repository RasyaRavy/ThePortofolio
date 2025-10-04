import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

interface Activity {
    id: string;
    user: {
        name: string;
        email: string;
        avatar?: string;
    };
    action: string;
    time: string;
    status: 'success' | 'pending' | 'failed';
}

export function RecentActivity() {
    const activities: Activity[] = [
        {
            id: '1',
            user: {
                name: 'Ahmad Rizki',
                email: 'ahmad@example.com',
                avatar: '/avatars/01.png'
            },
            action: 'Membuat pesanan baru',
            time: '2 menit yang lalu',
            status: 'success'
        },
        {
            id: '2',
            user: {
                name: 'Siti Nurhaliza',
                email: 'siti@example.com',
                avatar: '/avatars/02.png'
            },
            action: 'Memperbarui profil',
            time: '5 menit yang lalu',
            status: 'success'
        },
        {
            id: '3',
            user: {
                name: 'Budi Santoso',
                email: 'budi@example.com',
                avatar: '/avatars/03.png'
            },
            action: 'Pembayaran gagal',
            time: '10 menit yang lalu',
            status: 'failed'
        },
        {
            id: '4',
            user: {
                name: 'Maya Sari',
                email: 'maya@example.com',
                avatar: '/avatars/04.png'
            },
            action: 'Menunggu verifikasi',
            time: '15 menit yang lalu',
            status: 'pending'
        },
        {
            id: '5',
            user: {
                name: 'Doni Pratama',
                email: 'doni@example.com',
                avatar: '/avatars/05.png'
            },
            action: 'Registrasi berhasil',
            time: '20 menit yang lalu',
            status: 'success'
        }
    ];

    const getStatusBadge = (status: Activity['status']) => {
        switch (status) {
            case 'success':
                return <Badge variant="default" className="bg-green-100 text-green-800">Berhasil</Badge>;
            case 'pending':
                return <Badge variant="secondary">Pending</Badge>;
            case 'failed':
                return <Badge variant="destructive">Gagal</Badge>;
            default:
                return null;
        }
    };

    const getInitials = (name: string) => {
        return name.split(' ').map(n => n[0]).join('').toUpperCase();
    };

    return (
        <Card className="col-span-3">
            <CardHeader>
                <CardTitle>Aktivitas Terbaru</CardTitle>
                <CardDescription>
                    Aktivitas pengguna dalam 1 jam terakhir
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {activities.map((activity) => (
                        <div key={activity.id} className="flex items-center space-x-4">
                            <Avatar className="h-9 w-9">
                                <AvatarImage src={activity.user.avatar} alt={activity.user.name} />
                                <AvatarFallback>
                                    {getInitials(activity.user.name)}
                                </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 space-y-1">
                                <p className="text-sm font-medium leading-none">
                                    {activity.user.name}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    {activity.action}
                                </p>
                            </div>
                            <div className="flex flex-col items-end space-y-1">
                                {getStatusBadge(activity.status)}
                                <p className="text-xs text-muted-foreground">
                                    {activity.time}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}