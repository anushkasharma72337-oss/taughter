import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CalendarCheck, ClipboardList, CreditCard, Users } from 'lucide-react';
import { useAuth } from '@/lib/hooks/use-auth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const roleContent = {
    teacher: {
        title: 'Teacher workspace',
        description: 'Keep your classes, attendance, and assignments moving.',
        links: [
            { label: 'My batches', href: '/teacher/batches', icon: Users },
            { label: 'Mark attendance', href: '/teacher/attendance', icon: CalendarCheck },
            { label: 'Manage homework', href: '/teacher/homework', icon: ClipboardList },
        ],
    },
    student: {
        title: 'Student workspace',
        description: 'See your learning activity and institute updates in one place.',
        links: [
            { label: 'My attendance', href: '/student/attendance', icon: CalendarCheck },
            { label: 'My homework', href: '/student/homework', icon: ClipboardList },
            { label: 'My fees', href: '/student/fees', icon: CreditCard },
            { label: 'Notices', href: '/student/notices', icon: BookOpen },
        ],
    },
    parent: {
        title: 'Parent workspace',
        description: 'Follow your children\'s progress and institute updates.',
        links: [
            { label: 'My children', href: '/parent/children', icon: Users },
            { label: 'Notices', href: '/parent', icon: BookOpen },
        ],
    },
} as const;

type Role = keyof typeof roleContent;

export function RoleDashboard({ role }: { role: Role }) {
    const { user, institute } = useAuth();
    const content = roleContent[role];

    return (
        <section className="space-y-6">
            <div>
                <p className="text-sm text-muted-foreground">{institute?.name ?? 'CoachingHub'}</p>
                <h2 className="mt-1 text-2xl font-semibold">
                    {content.title}{user?.full_name ? `, ${user.full_name.split(' ')[0]}` : ''}
                </h2>
                <p className="mt-2 text-muted-foreground">{content.description}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {content.links.map(({ label, href, icon: Icon }) => (
                    <Link key={href} to={href}>
                        <Card className="h-full transition-colors hover:border-primary/50 hover:bg-muted/30">
                            <CardHeader className="flex-row items-center justify-between space-y-0">
                                <CardTitle className="text-base">{label}</CardTitle>
                                <Icon className="h-5 w-5 text-primary" />
                            </CardHeader>
                            <CardContent className="flex items-center justify-between pt-0 text-sm text-muted-foreground">
                                Open workspace <ArrowRight className="h-4 w-4" />
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </section>
    );
}
