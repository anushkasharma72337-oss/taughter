import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/supabase/client';

export function LoginPage() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError('');
        setLoading(true);

        const { error: loginError } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (loginError) {
            setError(loginError.message);
            setLoading(false);
            return;
        }

        navigate('/dashboard');
    }

    return (
        <div className="flex min-h-screen items-center justify-center px-4 py-12">
            <div className="w-full max-w-md rounded-lg border bg-card p-6 shadow-sm">
                <h1 className="text-2xl font-semibold">Welcome back</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    Sign in to continue to your CoachingHub workspace.
                </p>
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    <div>
                        <label htmlFor="email" className="mb-2 block text-sm font-medium">
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="you@example.com"
                            required
                            className="w-full rounded-md border px-3 py-2"
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="mb-2 block text-sm font-medium">
                            Password
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="Your password"
                            required
                            className="w-full rounded-md border px-3 py-2"
                        />
                        <Link
                            className="mt-2 inline-block text-sm text-primary underline"
                            to="/auth/forgot-password"
                        >
                            Forgot password?
                        </Link>
                    </div>
                    {error && (
                        <div className="rounded-md border border-red-500/50 bg-red-500/10 p-3 text-sm text-red-600">
                            {error}
                        </div>
                    )}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground disabled:opacity-50"
                    >
                        {loading ? 'Signing in...' : 'Sign in'}
                    </button>
                </form>
                <p className="mt-6 text-center text-sm">
                    Don&apos;t have an account?{' '}
                    <Link className="text-primary underline" to="/auth/signup">
                        Create an account
                    </Link>
                </p>
            </div>
        </div>
    );
}
