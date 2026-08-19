import { Link, Outlet } from 'react-router-dom';

export function AuthLayout() {
    return (
        <main className="min-h-screen bg-background text-foreground">
            <nav className="mx-auto max-w-6xl px-6 py-6"><Link to="/" className="font-semibold">CoachingHub</Link></nav>
            <Outlet />
        </main>
    );
}
