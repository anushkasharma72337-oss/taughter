import { forwardRef, type HTMLAttributes, type ImgHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export const Avatar = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => <div ref={ref} className={cn('relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full', className)} {...props} />);
Avatar.displayName = 'Avatar';

export const AvatarImage = forwardRef<HTMLImageElement, ImgHTMLAttributes<HTMLImageElement>>(({ className, ...props }, ref) => <img ref={ref} className={cn('aspect-square h-full w-full object-cover', className)} {...props} />);
AvatarImage.displayName = 'AvatarImage';

export function AvatarFallback({ className, ...props }: HTMLAttributes<HTMLDivElement>) { return <div className={cn('flex h-full w-full items-center justify-center rounded-full bg-muted', className)} {...props} />; }
