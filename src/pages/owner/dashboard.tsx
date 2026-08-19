import { motion } from 'framer-motion';
import {
    Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts';
import {
    BookOpen, Calendar, ChevronRight, Clock, Download, DollarSign, Plus, TrendingDown,
    TrendingUp, UserCog, Users,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const attendanceData = [
    { name: 'Mon', present: 85, absent: 15 }, { name: 'Tue', present: 78, absent: 22 },
    { name: 'Wed', present: 92, absent: 8 }, { name: 'Thu', present: 88, absent: 12 },
    { name: 'Fri', present: 95, absent: 5 }, { name: 'Sat', present: 82, absent: 18 },
];

const feeData = [
    { name: 'Jan', collected: 45000, pending: 15000 }, { name: 'Feb', collected: 52000, pending: 8000 },
    { name: 'Mar', collected: 48000, pending: 12000 }, { name: 'Apr', collected: 61000, pending: 9000 },
    { name: 'May', collected: 56000, pending: 14000 }, { name: 'Jun', collected: 59000, pending: 11000 },
];

const recentActivities = [
    { action: 'Rahul Sharma was marked absent', time: '2 mins ago', type: 'attendance' },
    { action: 'Homework assigned to Class 12 Maths', time: '15 mins ago', type: 'homework' },
    { action: 'INR 2,000 fee received from Priya Patel', time: '1 hour ago', type: 'fee' },
    { action: 'New notice published: Holiday on Monday', time: '3 hours ago', type: 'notice' },
    { action: 'Aman Singh joined JEE Batch', time: '5 hours ago', type: 'student' },
];

type Trend = 'up' | 'down' | 'neutral';
type Stat = { title: string; value: string; change: string; trend: Trend; icon: typeof Users; color: string; iconColor: string };

const stats: Stat[] = [
    { title: 'Total Students', value: '248', change: '+12%', trend: 'up', icon: Users, color: 'from-blue-500/10 to-blue-600/10', iconColor: 'text-blue-500' },
    { title: 'Teachers', value: '18', change: '+2', trend: 'up', icon: UserCog, color: 'from-purple-500/10 to-purple-600/10', iconColor: 'text-purple-500' },
    { title: 'Batches', value: '12', change: '0', trend: 'neutral', icon: BookOpen, color: 'from-green-500/10 to-green-600/10', iconColor: 'text-green-500' },
    { title: "Today's Attendance", value: '92%', change: '+5%', trend: 'up', icon: Calendar, color: 'from-orange-500/10 to-orange-600/10', iconColor: 'text-orange-500' },
] as const;

const quickActions = [
    { label: 'Add Student', icon: Users, color: 'from-blue-500/10 to-blue-600/10', iconColor: 'text-blue-500' },
    { label: 'Add Teacher', icon: UserCog, color: 'from-purple-500/10 to-purple-600/10', iconColor: 'text-purple-500' },
    { label: 'Create Homework', icon: BookOpen, color: 'from-green-500/10 to-green-600/10', iconColor: 'text-green-500' },
    { label: 'Mark Attendance', icon: Calendar, color: 'from-orange-500/10 to-orange-600/10', iconColor: 'text-orange-500' },
    { label: 'Create Notice', icon: Clock, color: 'from-red-500/10 to-red-600/10', iconColor: 'text-red-500' },
    { label: 'Record Fee', icon: DollarSign, color: 'from-yellow-500/10 to-yellow-600/10', iconColor: 'text-yellow-500' },
];

export function OwnerDashboard() {
    return (
        <div className="space-y-6">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div><h2 className="text-2xl font-bold">Good morning, Admin</h2><p className="text-muted-foreground">Here&apos;s what&apos;s happening with your coaching today</p></div>
                <div className="flex gap-2"><Button variant="outline" size="sm"><Download className="mr-2 h-4 w-4" />Export Report</Button><Button size="sm" className="bg-gradient-to-r from-primary to-purple-600"><Plus className="mr-2 h-4 w-4" />Quick Action</Button></div>
            </motion.div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, index) => <motion.div key={stat.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}><Card className="transition-shadow hover:shadow-lg"><CardContent className="p-6"><div className="flex items-center justify-between"><div className={`rounded-lg bg-gradient-to-br p-3 ${stat.color}`}><stat.icon className={`h-5 w-5 ${stat.iconColor}`} /></div><Badge variant={stat.trend === 'up' ? 'default' : stat.trend === 'down' ? 'destructive' : 'secondary'}>{stat.change}{stat.trend === 'up' && <TrendingUp className="ml-1 h-3 w-3" />}{stat.trend === 'down' && <TrendingDown className="ml-1 h-3 w-3" />}</Badge></div><div className="mt-4"><p className="text-2xl font-bold">{stat.value}</p><p className="text-sm text-muted-foreground">{stat.title}</p></div></CardContent></Card></motion.div>)}
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <ChartCard title="Attendance Trend" delay={0.2}><AreaChart data={attendanceData}><CartesianGrid strokeDasharray="3 3" className="stroke-muted" /><XAxis dataKey="name" className="text-xs" /><YAxis className="text-xs" /><Tooltip /><Area type="monotone" dataKey="present" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} /><Area type="monotone" dataKey="absent" stackId="1" stroke="#ef4444" fill="#ef4444" fillOpacity={0.2} /></AreaChart></ChartCard>
                <ChartCard title="Fee Collection" delay={0.3}><BarChart data={feeData}><CartesianGrid strokeDasharray="3 3" className="stroke-muted" /><XAxis dataKey="name" className="text-xs" /><YAxis className="text-xs" /><Tooltip /><Bar dataKey="collected" fill="#3b82f6" /><Bar dataKey="pending" fill="#8b5cf6" /></BarChart></ChartCard>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="lg:col-span-2"><Card><CardHeader><CardTitle className="text-base">Recent Activity</CardTitle></CardHeader><CardContent><div className="space-y-4">{recentActivities.map((activity) => <div key={activity.action} className="flex items-start gap-3 border-b pb-3 last:border-0 last:pb-0"><div className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary" /><div className="min-w-0 flex-1"><p className="text-sm">{activity.action}</p><p className="text-xs text-muted-foreground">{activity.time}</p></div><Badge variant="outline" className="text-xs">{activity.type}</Badge></div>)}</div></CardContent></Card></motion.div>
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}><Card><CardHeader><CardTitle className="text-base">Quick Actions</CardTitle></CardHeader><CardContent className="space-y-2">{quickActions.map((action) => <Button key={action.label} variant="ghost" className="w-full justify-start gap-3 hover:bg-muted/50"><div className={`rounded-lg bg-gradient-to-br p-2 ${action.color}`}><action.icon className={`h-4 w-4 ${action.iconColor}`} /></div><span className="flex-1 text-left">{action.label}</span><ChevronRight className="h-4 w-4 text-muted-foreground" /></Button>)}</CardContent></Card></motion.div>
            </div>
        </div>
    );
}

function ChartCard({ title, delay, children }: { title: string; delay: number; children: React.ReactElement }) {
    return <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }}><Card><CardHeader><CardTitle className="text-base">{title}</CardTitle></CardHeader><CardContent><div className="h-[250px]"><ResponsiveContainer width="100%" height="100%">{children}</ResponsiveContainer></div></CardContent></Card></motion.div>;
}
