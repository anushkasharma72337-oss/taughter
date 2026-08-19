import type { ReactNode } from 'react';

export function PagePlaceholder({ title, description, children }: {
    title: string;
    description?: string;
    children?: ReactNode;
}) {
    return (
        <section className="mx-auto w-full max-w-6xl px-6 py-10">
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.18em] text-primary">CoachingHub</p>
            <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
            {description && <p className="mt-2 max-w-2xl text-muted-foreground">{description}</p>}
            {children}
        </section>
    );
}
