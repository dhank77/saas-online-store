import { Link, usePage } from '@inertiajs/react';
import {
    Activity,
    BookOpen,
    CreditCard,
    FolderGit2,
    LayoutGrid,
    Package,
    Palette,
    ScrollText,
    ShieldCheck,
    ShoppingBag,
    SlidersHorizontal,
    Store,
    Tags,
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
    SidebarSeparator,
} from '@/components/ui/sidebar';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { dashboard, pricing } from '@/routes';
import { dashboard as adminDashboard } from '@/routes/admin';
import { index as adminAuditIndex } from '@/routes/admin/audit';
import { index as adminOperationsIndex } from '@/routes/admin/operations';
import { index as adminPromosIndex } from '@/routes/admin/promos';
import { index as adminTenantsIndex } from '@/routes/admin/tenants';
import { index as categoriesIndex } from '@/routes/categories';
import { index as ordersIndex } from '@/routes/orders';
import { index as productsIndex } from '@/routes/products';
import {
    edit as editStore,
    index as storesIndex,
    show as showStore,
} from '@/routes/stores';
import { edit as editStoreTemplate } from '@/routes/stores/template';
import type { Auth, NavItem } from '@/types';

type ActiveStoreProp = {
    name: string;
    slug: string;
};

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
    const { auth, store } = usePage<{
        auth: Auth;
        store?: ActiveStoreProp | null;
    }>().props;
    const { currentUrl, isCurrentUrl, isCurrentOrParentUrl } = useCurrentUrl();
    const isAdmin = auth.user?.role === 'admin';
    const activeStore =
        store &&
        typeof store.slug === 'string' &&
        currentUrl.startsWith('/stores/')
            ? store
            : null;

    const storeNavItems: NavItem[] = activeStore
        ? [
              {
                  title: 'Kelola',
                  href: showStore(activeStore),
                  icon: SlidersHorizontal,
                  isActive:
                      isCurrentUrl(showStore(activeStore)) ||
                      isCurrentUrl(editStore(activeStore)),
              },
              {
                  title: 'Produk',
                  href: productsIndex(activeStore),
                  icon: Package,
                  isActive: isCurrentOrParentUrl(productsIndex(activeStore)),
              },
              {
                  title: 'Kategori',
                  href: categoriesIndex(activeStore),
                  icon: Tags,
                  isActive: isCurrentOrParentUrl(categoriesIndex(activeStore)),
              },
              {
                  title: 'Pesanan',
                  href: ordersIndex(activeStore),
                  icon: ShoppingBag,
                  isActive: isCurrentOrParentUrl(ordersIndex(activeStore)),
              },
              {
                  title: 'Template',
                  href: editStoreTemplate(activeStore),
                  icon: Palette,
                  isActive: isCurrentUrl(editStoreTemplate(activeStore)),
              },
          ]
        : [];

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
                {activeStore && (
                    <>
                        <SidebarSeparator />
                        <NavMain
                            items={storeNavItems}
                            label={activeStore.name}
                        />
                    </>
                )}
                {isAdmin && (
                    <>
                        {activeStore && <SidebarSeparator />}
                        <NavMain items={adminNavItems} label="Admin" />
                    </>
                )}
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
