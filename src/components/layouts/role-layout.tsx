import { Link, Outlet } from 'react-router-dom';

export function RoleLayout({ role }: { role: string }) {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <header className="border-b bg-card">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                    <Link to="/" className="font-semibold">CoachingHub</Link>
                    <span className="rounded-full bg-secondary px-3 py-1 text-sm capitalize text-secondary-foreground">{role} portal</span>
                </div>
            </header>
            <Outlet />
        </div>
    );
}
