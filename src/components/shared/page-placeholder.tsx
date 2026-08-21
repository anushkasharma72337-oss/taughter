import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { Plus, RefreshCw, Search } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';
import { useAuth } from '@/lib/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const resourceTables: Record<string, string> = {
    'Student management': 'users',
    'Teacher management': 'users',
    'Batch management': 'batches',
    Attendance: 'attendance',
    Homework: 'homework',
    Notices: 'notices',
    Fees: 'fees',
    'My attendance': 'attendance',
    'My homework': 'homework',
    'My fees': 'fees',
};

export function PagePlaceholder({ title, description, children }: {
    title: string;
    description?: string;
    children?: ReactNode;
}) {
    const { user } = useAuth();
    const table = resourceTables[title];
    const [records, setRecords] = useState<Record<string, unknown>[]>([]);
    const [query, setQuery] = useState('');
    const [newTitle, setNewTitle] = useState('');
    const [newDescription, setNewDescription] = useState('');
    const [loading, setLoading] = useState(Boolean(table));
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const loadRecords = useCallback(async () => {
        if (!table) return;
        setLoading(true);
        setError('');
        let request = supabase.from(table).select('*').limit(50);
        if (table === 'users' && (title === 'Student management' || title === 'Teacher management')) {
            request = request.eq('role', title === 'Student management' ? 'student' : 'teacher');
        }
        const { data, error: queryError } = await request;
        if (queryError) setError(queryError.message);
        else setRecords((data ?? []) as Record<string, unknown>[]);
        setLoading(false);
    }, [table, title]);

    useEffect(() => {
        queueMicrotask(() => void loadRecords());
    }, [loadRecords]);

    async function createRecord() {
        if (!table || !newTitle.trim()) return;
        setSaving(true);
        setError('');
        const payload: Record<string, unknown> = table === 'users'
            ? { full_name: newTitle.trim(), email: newDescription.trim() || `${newTitle.trim().toLowerCase().replaceAll(' ', '.')}@pending.local`, role: title === 'Student management' ? 'student' : 'teacher', institute_id: user?.institute_id }
            : { title: newTitle.trim(), description: newDescription.trim() || null, institute_id: user?.institute_id };
        const { error: insertError } = await supabase.from(table).insert(payload);
        if (insertError) setError(insertError.message);
        else {
            setNewTitle('');
            setNewDescription('');
            await loadRecords();
        }
        setSaving(false);
    }

    const filteredRecords = records.filter((record) => JSON.stringify(record).toLowerCase().includes(query.toLowerCase()));

    return (
        <section className="mx-auto w-full max-w-6xl px-6 py-10">
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.18em] text-primary">CoachingHub</p>
            <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
            {description && <p className="mt-2 max-w-2xl text-muted-foreground">{description}</p>}
            {children}
            {table && (
                <div className="mt-8 space-y-4">
                    <Card>
                        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <CardTitle className="text-base">Workspace records</CardTitle>
                            <div className="flex gap-2">
                                <label className="relative">
                                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search records" className="h-9 rounded-md border pl-9 pr-3 text-sm" />
                                </label>
                                <Button variant="outline" size="sm" onClick={() => void loadRecords()} disabled={loading} aria-label="Refresh records"><RefreshCw className="h-4 w-4" /></Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
                                <input value={newTitle} onChange={(event) => setNewTitle(event.target.value)} placeholder={table === 'users' ? 'Full name' : 'Title'} className="rounded-md border px-3 py-2 text-sm" />
                                <input value={newDescription} onChange={(event) => setNewDescription(event.target.value)} placeholder={table === 'users' ? 'Email (optional)' : 'Description (optional)'} className="rounded-md border px-3 py-2 text-sm" />
                                <Button onClick={() => void createRecord()} disabled={saving || !newTitle.trim()}><Plus className="mr-2 h-4 w-4" />Add</Button>
                            </div>
                            {error && <p className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">{error}</p>}
                            {loading ? <p className="text-sm text-muted-foreground">Loading records...</p> : filteredRecords.length === 0 ? <p className="text-sm text-muted-foreground">No records found.</p> : <div className="divide-y rounded-md border">{filteredRecords.map((record, index) => <div key={String(record.id ?? index)} className="flex items-center justify-between gap-4 p-3 text-sm"><span className="font-medium">{String(record.full_name ?? record.title ?? record.name ?? record.email ?? 'Record')}</span><span className="text-muted-foreground">{String(record.status ?? record.role ?? record.created_at ?? '')}</span></div>)}</div>}
                        </CardContent>
                    </Card>
                </div>
            )}
        </section>
    );
}
