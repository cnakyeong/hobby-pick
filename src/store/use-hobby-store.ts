'use client';

import type { User } from '@supabase/supabase-js';
import { create } from 'zustand';

export type BookmarkRecord = {
  id: string;
  user_id: string;
  hobby_id: string;
  category: string;
  created_at: string;
};

type HobbyState = {
  user: User | null;
  authLoading: boolean;
  bookmarksLoading: boolean;
  bookmarks: BookmarkRecord[];
  setUser: (user: User | null) => void;
  setAuthLoading: (loading: boolean) => void;
  setBookmarksLoading: (loading: boolean) => void;
  setBookmarks: (bookmarks: BookmarkRecord[]) => void;
  addBookmark: (bookmark: BookmarkRecord) => void;
  removeBookmark: (hobbyId: string) => void;
};

export const useHobbyStore = create<HobbyState>((set) => ({
  user: null,
  authLoading: true,
  bookmarksLoading: true,
  bookmarks: [],
  setUser: (user) => set({ user }),
  setAuthLoading: (authLoading) => set({ authLoading }),
  setBookmarksLoading: (bookmarksLoading) => set({ bookmarksLoading }),
  setBookmarks: (bookmarks) => set({ bookmarks }),
  addBookmark: (bookmark) => set((state) => ({
    bookmarks: [bookmark, ...state.bookmarks.filter((item) => item.id !== bookmark.id)],
  })),
  removeBookmark: (hobbyId) => set((state) => ({
    bookmarks: state.bookmarks.filter((bookmark) => bookmark.hobby_id !== hobbyId),
  })),
}));