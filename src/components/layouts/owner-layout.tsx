import { useState } from 'react';
import { Link, Navigate, Outlet, useLocation } from 'react-router-dom';
import {
    BarChart3, Bell, BookOpen, Building2, Calendar, ChevronDown, CreditCard,
    FileText, Home, LayoutDashboard, LogOut, Menu, Settings, UserCog, Users, X,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/lib/hooks/use-auth';
import { supabase } from '@/lib/supabase/client';
import { ThemeToggle } from '@/components/theme-toggle';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
    DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Students', href: '/dashboard/students', icon: Users },
    { name: 'Teachers', href: '/dashboard/teachers', icon: UserCog },
    { name: 'Batches', href: '/dashboard/batches', icon: BookOpen },
    { name: 'Attendance', href: '/dashboard/attendance', icon: Calendar },
    { name: 'Homework', href: '/dashboard/homework', icon: FileText },
    { name: 'Notices', href: '/dashboard/notices', icon: Bell },
    { name: 'Fees', href: '/dashboard/fees', icon: CreditCard },
    { name: 'Reports', href: '/dashboard/reports', icon: BarChart3 },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export function OwnerLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();
    const { user, institute } = useAuth();

    if (!user || user.role !== 'owner') return <Navigate to="/" replace />;

    const handleLogout = async () => {
        await supabase.auth.signOut();
    };

    const currentPage = navigation.find((item) => location.pathname === item.href || (item.href !== '/dashboard' && location.pathname.startsWith(item.href)))?.name ?? 'Dashboard';

    return (
        <div className="min-h-screen bg-background">
            {sidebarOpen && <div className="fixed inset-0 z-50 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />}

            <aside className={cn('fixed inset-y-0 left-0 z-50 w-72 border-r bg-card transition-transform duration-300 lg:translate-x-0', sidebarOpen ? 'translate-x-0' : '-translate-x-full')}>
                <div className="flex h-16 items-center justify-between border-b px-6">
                    <Link to="/dashboard" className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-purple-600"><span className="text-sm font-bold text-white">CH</span></div>
                        <span className="gradient-text text-lg font-bold">CoachingHub</span>
                    </Link>
                    <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(false)} aria-label="Close navigation"><X className="h-5 w-5" /></Button>
                </div>

                <div className="flex h-[calc(100vh-4rem)] flex-col">
                    <div className="border-b px-4 py-4">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                                {institute?.logo_url ? <img src={institute.logo_url} alt={institute.name} className="h-8 w-8 rounded object-cover" /> : <Building2 className="h-5 w-5 text-primary" />}
                            </div>
                            <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{institute?.name || 'My Institute'}</p><p className="truncate text-xs text-muted-foreground">{user.email}</p></div>
                        </div>
                    </div>

                    <nav className="flex-1 overflow-y-auto px-3 py-4"><TooltipProvider>
                        {navigation.map((item) => {
                            const isActive = location.pathname === item.href || (item.href !== '/dashboard' && location.pathname.startsWith(item.href));
                            return <Tooltip key={item.name} delayDuration={0}><TooltipTrigger asChild><Link to={item.href} onClick={() => setSidebarOpen(false)} className={cn('flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all', isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground')}><item.icon className={cn('h-5 w-5', isActive ? 'text-primary' : 'text-muted-foreground')} /><span>{item.name}</span></Link></TooltipTrigger><TooltipContent side="right" className="lg:hidden">{item.name}</TooltipContent></Tooltip>;
                        })}
                    </TooltipProvider></nav>

                    <div className="space-y-2 border-t p-4">
                        <Link to="/" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-all hover:bg-muted hover:text-foreground"><Home className="h-5 w-5" /><span>Back to Home</span></Link>
                        <button type="button" onClick={handleLogout} className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-destructive transition-all hover:bg-destructive/10"><LogOut className="h-5 w-5" /><span>Logout</span></button>
                    </div>
                </div>
            </aside>

            <div className="lg:pl-72">
                <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                    <div className="flex h-16 items-center justify-between px-4 sm:px-6">
                        <div className="flex items-center gap-4"><Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(true)} aria-label="Open navigation"><Menu className="h-5 w-5" /></Button><h1 className="text-lg font-semibold">{currentPage}</h1></div>
                        <div className="flex items-center gap-3"><ThemeToggle /><DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" className="relative h-9 rounded-full px-3"><Avatar className="h-8 w-8"><AvatarImage src={user.avatar_url} alt={user.full_name} /><AvatarFallback className="bg-primary/10 text-primary">{user.full_name?.charAt(0) || 'U'}</AvatarFallback></Avatar><ChevronDown className="ml-2 h-4 w-4" /></Button></DropdownMenuTrigger><DropdownMenuContent align="end" className="w-56"><DropdownMenuLabel><div className="flex flex-col space-y-1"><p className="text-sm font-medium">{user.full_name}</p><p className="text-xs text-muted-foreground">{user.email}</p></div></DropdownMenuLabel><DropdownMenuSeparator /><DropdownMenuItem>Profile</DropdownMenuItem><DropdownMenuItem>Settings</DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem onClick={handleLogout} className="text-destructive">Logout</DropdownMenuItem></DropdownMenuContent></DropdownMenu></div>
                    </div>
                </header>
                <main className="p-4 sm:p-6"><Outlet /></main>
            </div>
        </div>
    );
}
