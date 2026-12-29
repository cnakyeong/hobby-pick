'use client';

import { useEffect, useMemo } from 'react';
import type { ReactNode } from 'react';
import { toast } from '@/hooks/use-toast';
import { createClient } from '@/lib/supabase/client';
import { useHobbyStore } from '@/store/use-hobby-store';

export function AuthProvider({ children }: { children: ReactNode }) {
  const supabase = useMemo(() => createClient(), []);
  const setUser = useHobbyStore((state) => state.setUser);
  const setAuthLoading = useHobbyStore((state) => state.setAuthLoading);
  const setBookmarks = useHobbyStore((state) => state.setBookmarks);
  const setBookmarksLoading = useHobbyStore((state) => state.setBookmarksLoading);
  const user = useHobbyStore((state) => state.user);
  const userId = user?.id;

  useEffect(() => {
    let active = true;
    let authEventReceived = false;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      authEventReceived = true;
      setUser(session?.user ?? null);
      setAuthLoading(false);
    });

    void supabase.auth.getUser().then(({ data, error }) => {
      if (!active || authEventReceived) return;
      setUser(error ? null : data.user);
      setAuthLoading(false);
    }).catch(() => {
      if (!active || authEventReceived) return;
      setUser(null);
      setAuthLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [setAuthLoading, setUser, supabase]);

  useEffect(() => {
    let active = true;
    setBookmarks([]);
    if (!userId) {
      setBookmarksLoading(false);
      return () => { active = false; };
    }
    setBookmarksLoading(true);

    void (async () => {
      try {
        const { data, error } = await supabase
          .from('bookmarks')
          .select('id, user_id, hobby_id, category, created_at')
          .eq('user_id', userId)
          .order('created_at', { ascending: false });

        if (!active) return;
        if (error) {
          toast({ title: '북마크를 불러오지 못했습니다', description: error.message, variant: 'destructive' });
          return;
        }
        setBookmarks(data ?? []);
      } catch (error) {
        if (!active) return;
        const message = error instanceof Error ? error.message : '잠시 후 다시 시도해 주세요.';
        toast({ title: '북마크를 불러오지 못했습니다', description: message, variant: 'destructive' });
      } finally {
        if (active) setBookmarksLoading(false);
      }
    })();

    return () => { active = false; };
  }, [setBookmarks, setBookmarksLoading, supabase, userId]);

  return children;
}
