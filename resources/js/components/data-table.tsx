import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
    Table, 
    TableBody, 
    TableCell, 
    TableHead, 
    TableHeader, 
    TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Eye, Edit, Trash2 } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    status: 'active' | 'inactive' | 'pending';
    joinDate: string;
}

export function DataTable() {
    const users: User[] = [
        {
            id: '1',
            name: 'Ahmad Rizki',
            email: 'ahmad@example.com',
            role: 'Admin',
            status: 'active',
            joinDate: '2024-01-15'
        },
        {
            id: '2',
            name: 'Siti Nurhaliza',
            email: 'siti@example.com',
            role: 'User',
            status: 'active',
            joinDate: '2024-02-20'
        },
        {
            id: '3',
            name: 'Budi Santoso',
            email: 'budi@example.com',
            role: 'Moderator',
            status: 'inactive',
            joinDate: '2024-01-10'
        },
        {
            id: '4',
            name: 'Maya Sari',
            email: 'maya@example.com',
            role: 'User',
            status: 'pending',
            joinDate: '2024-03-05'
        },
        {
            id: '5',
            name: 'Doni Pratama',
            email: 'doni@example.com',
            role: 'User',
            status: 'active',
            joinDate: '2024-02-28'
        }
    ];

    const getStatusBadge = (status: User['status']) => {
        switch (status) {
            case 'active':
                return <Badge variant="default" className="bg-green-100 text-green-800">Aktif</Badge>;
            case 'inactive':
                return <Badge variant="secondary">Tidak Aktif</Badge>;
            case 'pending':
                return <Badge variant="outline">Pending</Badge>;
            default:
                return null;
        }
    };

    const getRoleBadge = (role: string) => {
        switch (role) {
            case 'Admin':
                return <Badge variant="destructive">Admin</Badge>;
            case 'Moderator':
                return <Badge variant="default">Moderator</Badge>;
            case 'User':
                return <Badge variant="secondary">User</Badge>;
            default:
                return <Badge variant="outline">{role}</Badge>;
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Data Pengguna</CardTitle>
                <CardDescription>
                    Daftar pengguna terdaftar dalam sistem
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Nama</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Role</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Tanggal Bergabung</TableHead>
                            <TableHead className="text-right">Aksi</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {users.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell className="font-medium">{user.name}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>{getRoleBadge(user.role)}</TableCell>
                                <TableCell>{getStatusBadge(user.status)}</TableCell>
                                <TableCell>{new Date(user.joinDate).toLocaleDateString('id-ID')}</TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" className="h-8 w-8 p-0">
                                                <span className="sr-only">Buka menu</span>
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuLabel>Aksi</DropdownMenuLabel>
                                            <DropdownMenuItem>
                                                <Eye className="mr-2 h-4 w-4" />
                                                Lihat Detail
                                            </DropdownMenuItem>
                                            <DropdownMenuItem>
                                                <Edit className="mr-2 h-4 w-4" />
                                                Edit
                                            </DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem className="text-red-600">
                                                <Trash2 className="mr-2 h-4 w-4" />
                                                Hapus
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}