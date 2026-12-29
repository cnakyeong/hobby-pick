import type { SupabaseClient } from '@supabase/supabase-js';
import type { Hobby } from '@/types/hobby';
import type { BookmarkRecord } from '@/store/use-hobby-store';

type BookmarkClient = SupabaseClient;

export async function addBookmark(client: BookmarkClient, userId: string, hobby: Hobby) {
  const { data, error } = await client
    .from('bookmarks')
    .insert({ user_id: userId, hobby_id: hobby.id, category: hobby.category })
    .select('id, user_id, hobby_id, category, created_at')
    .single();

  if (error) throw error;
  return data as BookmarkRecord;
}

export async function deleteBookmark(client: BookmarkClient, userId: string, hobbyId: string) {
  const { data, error } = await client
    .from('bookmarks')
    .delete()
    .eq('user_id', userId)
    .eq('hobby_id', hobbyId)
    .select('id');

  if (error) throw error;
  if (!data?.length) throw new Error('저장된 북마크를 찾을 수 없습니다.');
}