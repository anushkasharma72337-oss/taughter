import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
    }).format(amount);
}

export function formatDate(date: string): string {
    return new Date(date).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
}

export function formatTime(date: string): string {
    return new Date(date).toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
    });
}

export function getInitials(name: string): string {
    return name
        .split(' ')
        .map((word) => word[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
}

export function getStatusColor(status: string): string {
    const colors: Record<string, string> = {
        present: 'text-green-500 bg-green-500/10',
        absent: 'text-red-500 bg-red-500/10',
        late: 'text-yellow-500 bg-yellow-500/10',
        paid: 'text-green-500 bg-green-500/10',
        pending: 'text-yellow-500 bg-yellow-500/10',
        overdue: 'text-red-500 bg-red-500/10',
        active: 'text-green-500 bg-green-500/10',
        completed: 'text-blue-500 bg-blue-500/10',
        archived: 'text-gray-500 bg-gray-500/10',
    };
    return colors[status] || 'text-gray-500 bg-gray-500/10';
}
