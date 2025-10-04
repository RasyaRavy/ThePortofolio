import AppLayout from '@/layouts/app-layout';
import { dashboard } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { DashboardStats } from '@/components/dashboard-stats';
import { DashboardChart } from '@/components/dashboard-chart';
import { RecentActivity } from '@/components/recent-activity';
import { DataTable } from '@/components/data-table';
import { QuickActions } from '@/components/quick-actions';
import { NotificationsPanel } from '@/components/notifications-panel';
import { SystemMonitoring } from '@/components/system-monitoring';
import { ReportsSection } from '@/components/reports-section';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: dashboard().url,
    },
];

export default function Dashboard() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
                <div className="flex items-center justify-between space-y-2">
                    <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                </div>
                
                <Tabs defaultValue="overview" className="space-y-4">
                    <TabsList>
                        <TabsTrigger value="overview">Overview</TabsTrigger>
                        <TabsTrigger value="analytics">Analytics</TabsTrigger>
                        <TabsTrigger value="reports">Reports</TabsTrigger>
                        <TabsTrigger value="notifications">Notifications</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="overview" className="space-y-4">
                        <DashboardStats />
                        
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                            <DashboardChart />
                            <RecentActivity />
                        </div>
                        
                        <QuickActions />
                        
                        <DataTable />
                    </TabsContent>
                    
                    <TabsContent value="analytics" className="space-y-4">
                        <DashboardStats />
                        
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                            <DashboardChart />
                            <RecentActivity />
                        </div>
                        
                        <SystemMonitoring />
                    </TabsContent>
                    
                    <TabsContent value="reports" className="space-y-4">
                        <ReportsSection />
                        <DataTable />
                    </TabsContent>
                    
                    <TabsContent value="notifications" className="space-y-4">
                        <NotificationsPanel />
                    </TabsContent>
                </Tabs>
            </div>
        </AppLayout>
    );
}
