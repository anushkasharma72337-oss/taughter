import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    ArrowRight,
    BarChart3,
    BookOpen,
    Building2,
    Calendar,
    CheckCircle,
    CreditCard,
    MessageSquare,
    Shield,
    Smartphone,
    Sparkles,
    Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ThemeToggle } from '@/components/theme-toggle';

const features = [
    { icon: Users, title: 'Student Management', description: 'Complete student profiles with attendance, fees, and performance tracking.' },
    { icon: Calendar, title: 'Attendance Tracking', description: 'Mark attendance in seconds. View reports and analytics instantly.' },
    { icon: BookOpen, title: 'Homework Management', description: 'Create, assign, and track homework in one clear workspace.' },
    { icon: Building2, title: 'Batch Management', description: 'Organize students into batches, assign teachers, and track progress.' },
    { icon: CreditCard, title: 'Fee Tracking', description: 'Track payments, generate receipts, and monitor fee status.' },
    { icon: MessageSquare, title: 'Notices & Announcements', description: 'Send important updates to students, teachers, and parents instantly.' },
    { icon: Smartphone, title: 'Mobile Friendly', description: 'Teachers can mark attendance from their phone in seconds.' },
    { icon: Shield, title: 'Secure & Private', description: 'Each institute gets its own private workspace.' },
    { icon: BarChart3, title: 'Analytics & Reports', description: 'Track attendance trends, fee collection, and student growth.' },
];

const stats = [
    ['500+', 'Coaching Institutes'],
    ['50K+', 'Students Managed'],
    ['2K+', 'Teachers Using'],
    ['1M+', 'Attendance Marked'],
];

const steps = [
    ['1', 'Create Institute', 'Sign up and set up your coaching institute with its essential details.'],
    ['2', 'Add Batches & Teachers', 'Create batches, assign teachers, and start adding students.'],
    ['3', 'Start Managing', 'Mark attendance, assign homework, track fees, and send notices.'],
];

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

export function LandingPage() {
    useEffect(() => window.scrollTo(0, 0), []);

    return (
        <div className="min-h-screen overflow-hidden bg-background">
            <nav className="fixed top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-16 items-center justify-between">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-purple-600">
                            <span className="text-sm font-bold text-white">CH</span>
                        </div>
                        <span className="gradient-text text-xl font-bold">CoachingHub</span>
                    </Link>
                    <div className="hidden items-center gap-6 md:flex">
                        <a href="#features" className="text-sm text-muted-foreground hover:text-foreground">Features</a>
                        <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground">How It Works</a>
                        <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground">Pricing</a>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3">
                        <ThemeToggle />
                        <Link to="/auth/login"><Button variant="ghost" size="sm">Log in</Button></Link>
                        <Link to="/auth/signup">
                            <Button size="sm" className="bg-gradient-to-r from-primary to-purple-600 hover:shadow-lg hover:shadow-primary/25">
                                <span className="hidden sm:inline">Start Free</span><span className="sm:hidden">Start</span><ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </nav>

            <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40">
                <div className="absolute inset-0 -z-10">
                    <div className="absolute -right-24 top-0 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />
                    <div className="absolute -left-24 bottom-0 h-[400px] w-[400px] rounded-full bg-purple-500/5 blur-3xl" />
                </div>
                <div className="container">
                    <motion.div initial="hidden" animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }} className="mx-auto max-w-4xl text-center">
                        <motion.div variants={fadeInUp}>
                            <Badge className="mb-6 border-none bg-gradient-to-r from-primary/10 to-purple-600/10 px-4 py-2 text-primary">
                                <Sparkles className="mr-2 h-4 w-4" /> Built for Indian Coaching Institutes
                            </Badge>
                        </motion.div>
                        <motion.h1 variants={fadeInUp} className="text-4xl font-bold tracking-tight sm:text-6xl">
                            Run your coaching institute from <span className="gradient-text">one place</span>
                        </motion.h1>
                        <motion.p variants={fadeInUp} className="mx-auto mt-6 max-w-2xl text-xl text-muted-foreground">
                            Attendance, homework, fees, notices, and student management in one simple platform designed for Indian coaching institutes.
                        </motion.p>
                        <motion.div variants={fadeInUp} className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
                            <Link to="/auth/signup"><Button size="lg" className="bg-gradient-to-r from-primary to-purple-600 px-8 text-base hover:shadow-xl hover:shadow-primary/30">Start Free Trial<ArrowRight className="ml-2 h-5 w-5" /></Button></Link>
                            <a href="#how-it-works"><Button size="lg" variant="outline" className="px-8 text-base">See How It Works<ArrowRight className="ml-2 h-5 w-5" /></Button></a>
                        </motion.div>
                        <motion.div variants={fadeInUp} className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
                            {['No credit card required', '14-day free trial', 'Free setup'].map((item) => <span key={item} className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-green-500" />{item}</span>)}
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            <section className="border-y border-border/50 py-12">
                <div className="container grid grid-cols-2 gap-8 md:grid-cols-4">
                    {stats.map(([value, label], index) => <motion.div key={label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} viewport={{ once: true }} className="text-center"><div className="gradient-text text-2xl font-bold md:text-3xl">{value}</div><div className="mt-1 text-sm text-muted-foreground">{label}</div></motion.div>)}
                </div>
            </section>

            <section id="features" className="scroll-mt-16 py-24">
                <div className="container">
                    <motion.div initial={fadeInUp.hidden} whileInView={fadeInUp.visible} viewport={{ once: true }} className="mx-auto mb-16 max-w-3xl text-center">
                        <Badge className="mb-4">Features</Badge>
                        <h2 className="text-3xl font-bold md:text-4xl">Everything you need to run your coaching</h2>
                        <p className="mt-4 text-lg text-muted-foreground">No more juggling between WhatsApp, Excel, and paper registers. Everything in one place.</p>
                    </motion.div>
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {features.map(({ icon: Icon, title, description }, index) => <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} viewport={{ once: true }} className="group rounded-xl border bg-card p-6 hover:-translate-y-1 hover:shadow-lg">
                            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 group-hover:bg-primary/20"><Icon className="h-6 w-6 text-primary" /></div>
                            <h3 className="mb-2 text-lg font-semibold">{title}</h3><p className="text-sm text-muted-foreground">{description}</p>
                        </motion.div>)}
                    </div>
                </div>
            </section>

            <section id="how-it-works" className="scroll-mt-16 bg-muted/30 py-24">
                <div className="container">
                    <motion.div initial={fadeInUp.hidden} whileInView={fadeInUp.visible} viewport={{ once: true }} className="mx-auto mb-16 max-w-3xl text-center">
                        <Badge className="mb-4">How It Works</Badge><h2 className="text-3xl font-bold md:text-4xl">Get started in 5 minutes</h2><p className="mt-4 text-lg text-muted-foreground">Set up your coaching institute and start managing daily operations.</p>
                    </motion.div>
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                        {steps.map(([step, title, description], index) => <motion.div key={step} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }} viewport={{ once: true }} className="relative text-center">
                            {index < 2 && <div className="absolute left-full top-1/2 hidden h-0.5 w-12 -translate-y-1/2 bg-gradient-to-r from-primary to-purple-600 md:block" />}
                            <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-purple-600 text-2xl font-bold text-white shadow-lg shadow-primary/25">{step}</div>
                            <h3 className="mb-2 text-xl font-semibold">{title}</h3><p className="text-muted-foreground">{description}</p>
                        </motion.div>)}
                    </div>
                </div>
            </section>

            <section id="pricing" className="relative overflow-hidden scroll-mt-16 py-24">
                <div className="absolute inset-0 -z-10"><div className="absolute left-0 top-0 h-[400px] w-[400px] rounded-full bg-primary/10 blur-3xl" /><div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-purple-600/10 blur-3xl" /></div>
                <div className="container"><motion.div initial={fadeInUp.hidden} whileInView={fadeInUp.visible} viewport={{ once: true }} className="mx-auto max-w-3xl text-center">
                    <h2 className="text-3xl font-bold md:text-4xl">Ready to transform your coaching?</h2><p className="mt-4 text-lg text-muted-foreground">Join hundreds of coaching institutes already using CoachingHub to manage daily operations.</p>
                    <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row"><Link to="/auth/signup"><Button size="lg" className="bg-gradient-to-r from-primary to-purple-600 px-8 text-base hover:shadow-xl hover:shadow-primary/30">Start Free Trial<ArrowRight className="ml-2 h-5 w-5" /></Button></Link><a href="mailto:sales@coachinghub.example"><Button size="lg" variant="outline" className="px-8 text-base">Contact Sales</Button></a></div><p className="mt-4 text-sm text-muted-foreground">Free for 14 days. No credit card required.</p>
                </motion.div></div>
            </section>

            <footer className="border-t py-12"><div className="container flex flex-col items-center justify-between gap-4 md:flex-row"><Link to="/" className="flex items-center gap-2"><div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-purple-600"><span className="text-sm font-bold text-white">CH</span></div><span className="gradient-text text-xl font-bold">CoachingHub</span></Link><div className="flex items-center gap-6 text-sm text-muted-foreground"><a href="#features" className="hover:text-foreground">Features</a><a href="#how-it-works" className="hover:text-foreground">How it works</a><Link to="/auth/login" className="hover:text-foreground">Support</Link></div><p className="text-sm text-muted-foreground">Made for modern coaching institutes.</p></div></footer>
        </div>
    );
}
