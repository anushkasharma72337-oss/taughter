import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/lib/supabase/client';

export function SignupPage() {
    const [fullName, setFullName] = useState('');
    const [instituteName, setInstituteName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError('');
        setSuccess('');
        setLoading(true);

        const { error: signupError } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: fullName,
                    institute_name: instituteName,
                    role: 'owner',
                },
            },
        });

        if (signupError) {
            setError(signupError.message);
        } else {
            setSuccess('Account created. Check your email to confirm your account.');
        }

        setLoading(false);
    }

    return (
        <div className="flex min-h-screen items-center justify-center px-4 py-12">
            <div className="w-full max-w-md rounded-lg border bg-card p-6 shadow-sm">
                <h1 className="text-2xl font-semibold">Create your account</h1>
                <p className="mt-2 text-sm text-muted-foreground">
                    Set up your CoachingHub workspace.
                </p>
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    <div>
                        <label htmlFor="full-name" className="mb-2 block text-sm font-medium">
                            Your name
                        </label>
                        <input
                            id="full-name"
                            type="text"
                            value={fullName}
                            onChange={(event) => setFullName(event.target.value)}
                            placeholder="Your full name"
                            required
                            className="w-full rounded-md border px-3 py-2"
                        />
                    </div>
                    <div>
                        <label htmlFor="institute-name" className="mb-2 block text-sm font-medium">
                            Coaching institute name
                        </label>
                        <input
                            id="institute-name"
                            type="text"
                            value={instituteName}
                            onChange={(event) => setInstituteName(event.target.value)}
                            placeholder="Your institute name"
                            required
                            className="w-full rounded-md border px-3 py-2"
                        />
                    </div>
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
                            placeholder="Create a password"
                            minLength={6}
                            required
                            className="w-full rounded-md border px-3 py-2"
                        />
                    </div>
                    {error && (
                        <div className="rounded-md border border-red-500/50 bg-red-500/10 p-3 text-sm text-red-600">
                            {error}
                        </div>
                    )}
                    {success && (
                        <div className="rounded-md border border-green-500/50 bg-green-500/10 p-3 text-sm text-green-600">
                            {success}
                        </div>
                    )}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-md bg-primary px-4 py-2 font-medium text-primary-foreground disabled:opacity-50"
                    >
                        {loading ? 'Creating account...' : 'Create account'}
                    </button>
                </form>
                <p className="mt-6 text-center text-sm">
                    Already have an account?{' '}
                    <Link className="text-primary underline" to="/auth/login">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
}
