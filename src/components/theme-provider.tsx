import { useEffect, useState, type ReactNode } from 'react';
import { ThemeContext } from './theme-context';
import type { Theme } from './theme-context';

export function ThemeProvider({
    children,
    defaultTheme = 'system',
    storageKey = 'theme',
}: {
    children: ReactNode;
    defaultTheme?: Theme;
    storageKey?: string;
}) {
    const [theme, setTheme] = useState<Theme>(() =>
        (localStorage.getItem(storageKey) as Theme | null) ?? defaultTheme,
    );

    useEffect(() => {
        const root = document.documentElement;
        const resolvedTheme = theme === 'system'
            ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
            : theme;
        root.classList.toggle('dark', resolvedTheme === 'dark');
        localStorage.setItem(storageKey, theme);
    }, [storageKey, theme]);

    return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}
