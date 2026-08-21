import { useEffect, useState } from 'react';
import type { User as SupabaseUser } from '@supabase/supabase-js';
import { isSupabaseConfigured, supabase } from '@/lib/supabase/client';
import type { Institute, User as AppUser } from '@/types/database';

interface AuthState {
    user: AppUser | null;
    supabaseUser: SupabaseUser | null;
    institute: Institute | null;
    loading: boolean;
    error: Error | null;
}

export function useAuth() {
    const [state, setState] = useState<AuthState>({
        user: null,
        supabaseUser: null,
        institute: null,
        loading: true,
        error: null,
    });

    useEffect(() => {
        let active = true;

        if (!isSupabaseConfigured) {
            queueMicrotask(() => {
                if (active) setState((previous) => ({ ...previous, loading: false }));
            });
            return () => {
                active = false;
            };
        }

        async function loadSession() {
            try {
                const { data: { session }, error } = await supabase.auth.getSession();
                if (error) throw error;

                if (session?.user) {
                    await fetchUserData(session.user);
                } else if (active) {
                    setState((previous) => ({ ...previous, loading: false }));
                }
            } catch (error) {
                if (active) {
                    setState((previous) => ({
                        ...previous,
                        loading: false,
                        error: error instanceof Error ? error : new Error(String(error)),
                    }));
                }
            }
        }

        async function fetchUserData(supabaseUser: SupabaseUser) {
            try {
                const { data: userData, error: userError } = await supabase
                    .from('users')
                    .select('*')
                    .eq('id', supabaseUser.id)
                    .single();

                if (userError) throw userError;

                let instituteData: Institute | null = null;
                if (userData.institute_id) {
                    const { data: fetchedInstitute, error: instituteError } = await supabase
                        .from('institutes')
                        .select('*')
                        .eq('id', userData.institute_id)
                        .single();

                    if (!instituteError) {
                        instituteData = fetchedInstitute as Institute;
                    }
                }

                if (active) {
                    setState({
                        user: userData as AppUser,
                        supabaseUser,
                        institute: instituteData,
                        loading: false,
                        error: null,
                    });
                }
            } catch (error) {
                if (active) {
                    setState((previous) => ({
                        ...previous,
                        loading: false,
                        error: error instanceof Error ? error : new Error(String(error)),
                    }));
                }
            }
        }

        void loadSession();

        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (event, session) => {
                if (event === 'SIGNED_IN' && session?.user) {
                    void fetchUserData(session.user);
                } else if (event === 'SIGNED_OUT' && active) {
                    setState({
                        user: null,
                        supabaseUser: null,
                        institute: null,
                        loading: false,
                        error: null,
                    });
                }
            },
        );

        return () => {
            active = false;
            subscription.unsubscribe();
        };
    }, []);

    return state;
}
