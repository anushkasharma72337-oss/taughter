export function LoadingScreen() {
    return (
        <main className="grid min-h-screen place-items-center bg-background text-foreground">
            <div className="text-center">
                <div className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                <p className="text-sm text-muted-foreground">Loading CoachingHub...</p>
            </div>
        </main>
    );
}
