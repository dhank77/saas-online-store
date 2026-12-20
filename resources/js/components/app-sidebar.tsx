import { Link, usePage } from '@inertiajs/react';
import {
    Activity,
    BookOpen,
    CreditCard,
    FolderGit2,
    LayoutGrid,
    ScrollText,
    ShieldCheck,
    Store,
    TicketPercent,
    Users,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard, pricing } from '@/routes';
import { dashboard as adminDashboard } from '@/routes/admin';
import { index as adminAuditIndex } from '@/routes/admin/audit';
import { index as adminOperationsIndex } from '@/routes/admin/operations';
import { index as adminPromosIndex } from '@/routes/admin/promos';
import { index as adminTenantsIndex } from '@/routes/admin/tenants';
import { index as storesIndex } from '@/routes/stores';
import type { Auth, NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Toko Saya',
        href: storesIndex(),
        icon: Store,
    },
    {
        title: 'Harga & Langganan',
        href: pricing(),
        icon: CreditCard,
    },
];

const adminNavItems: NavItem[] = [
    {
        title: 'Ringkasan Admin',
        href: adminDashboard(),
        icon: ShieldCheck,
    },
    {
        title: 'Tenant',
        href: adminTenantsIndex(),
        icon: Users,
    },
    {
        title: 'Kode Promo',
        href: adminPromosIndex(),
        icon: TicketPercent,
    },
    {
        title: 'Audit Log',
        href: adminAuditIndex(),
        icon: ScrollText,
    },
    {
        title: 'Operasional',
        href: adminOperationsIndex(),
        icon: Activity,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/laravel/react-starter-kit',
        icon: FolderGit2,
    },
    {
        title: 'Documentation',
        href: 'https://laravel.com/docs/starter-kits#react',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    const { auth } = usePage<{ auth: Auth }>().props;
    const isAdmin = auth.user?.role === 'admin';

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
                {isAdmin && <NavMain items={adminNavItems} label="Admin" />}
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
