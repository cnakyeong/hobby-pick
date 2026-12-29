'use client';

import { useMemo, useRef, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { addBookmark, deleteBookmark } from '@/lib/bookmarks';
import { toast } from '@/hooks/use-toast';
import { useHobbyStore } from '@/store/use-hobby-store';
import type { Hobby } from '@/types/hobby';

export function useBookmarks() {
  const supabase = useMemo(() => createClient(), []);
  const user = useHobbyStore((state) => state.user);
  const bookmarks = useHobbyStore((state) => state.bookmarks);
  const addToStore = useHobbyStore((state) => state.addBookmark);
  const removeFromStore = useHobbyStore((state) => state.removeBookmark);
  const pendingIds = useRef(new Set<string>());
  const [pendingBookmarkIds, setPendingBookmarkIds] = useState<string[]>([]);

  const toggleBookmark = async (hobby: Hobby) => {
    if (!user || pendingIds.current.has(hobby.id)) return;

    pendingIds.current.add(hobby.id);
    setPendingBookmarkIds([...pendingIds.current]);
    const saved = bookmarks.some((bookmark) => bookmark.hobby_id === hobby.id);

    try {
      if (saved) {
        await deleteBookmark(supabase, user.id, hobby.id);
        removeFromStore(hobby.id);
        toast({ description: '북마크에서 삭제했습니다' });
      } else {
        const bookmark = await addBookmark(supabase, user.id, hobby);
        addToStore(bookmark);
        toast({ description: '북마크에 추가했습니다' });
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : '잠시 후 다시 시도해 주세요.';
      toast({ title: '북마크를 변경하지 못했습니다', description: message, variant: 'destructive' });
    } finally {
      pendingIds.current.delete(hobby.id);
      setPendingBookmarkIds([...pendingIds.current]);
    }
  };

  return { toggleBookmark, pendingBookmarkIds };
}