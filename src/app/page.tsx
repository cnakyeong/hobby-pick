'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import { HobbyCard } from '@/components/HobbyCard';
import { HobbyDetailModal } from '@/components/HobbyDetailModal';
import { LoginRequiredModal } from '@/components/LoginRequiredModal';
import { getHobbies } from '@/data/hobbies';
import { useBookmarks } from '@/hooks/use-bookmarks';
import { useHobbyStore } from '@/store/use-hobby-store';
import type { Hobby } from '@/types/hobby';

const filters = ['전체', '운동형', '지능형', '예술형'] as const;
type Filter = (typeof filters)[number];

export default function Home() {
  const [hobbies, setHobbies] = useState<Hobby[]>([]);
  const [activeFilter, setActiveFilter] = useState<Filter>('전체');
  const [selectedHobby, setSelectedHobby] = useState<Hobby | null>(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const user = useHobbyStore((state) => state.user);
  const bookmarks = useHobbyStore((state) => state.bookmarks);
  const authLoading = useHobbyStore((state) => state.authLoading);
  const { toggleBookmark, pendingBookmarkIds } = useBookmarks();

  useEffect(() => {
    void getHobbies().then(setHobbies);
  }, []);

  const visibleHobbies = useMemo(
    () => activeFilter === '전체' ? hobbies : hobbies.filter((hobby) => hobby.category === activeFilter),
    [activeFilter, hobbies],
  );

  const handleBookmark = (hobby: Hobby) => {
    if (authLoading) return;
    if (!user) {
      setShowLoginModal(true);
      return;
    }
    void toggleBookmark(hobby);
  };

  return (
    <main>
      <section className="relative overflow-hidden bg-[#e9eee5]">
        <div className="absolute -right-28 -top-40 size-[470px] rounded-full border border-[#d4dfd1]" />
        <div className="absolute -right-12 -top-24 size-[330px] rounded-full border border-[#d4dfd1]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-5 pb-12 pt-12 md:grid-cols-[1.05fr_.95fr] md:items-center md:px-8 md:pb-16 md:pt-16">
          <div className="animate-rise">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#cdd9c9] bg-white/55 px-3 py-1.5 text-xs font-bold tracking-normal text-[#496b54]"><Sparkles size={14} /> 당신의 다음 취미를 발견하는 곳</p>
            <h1 className="max-w-[620px] text-[42px] font-semibold leading-[1.12] text-[#20382e] sm:text-[54px] md:text-[62px]">좋아하는 일을<br /><span className="font-[family-name:var(--font-display)] font-normal italic text-[#527753]">하나씩 모아</span> 보세요.</h1>
            <p className="mt-5 max-w-[460px] text-[15px] leading-7 text-[#647169]">움직이고, 생각하고, 만들어보는 시간.<br className="hidden sm:block" /> 지금의 나에게 어울리는 취미를 찾아보세요.</p>
            <a href="#explore" className="mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-[#183f36] px-6 text-sm font-semibold text-white transition hover:bg-[#285b4d]">취미 둘러보기 <ArrowDown size={16} /></a>
          </div>
          <div className="relative mx-auto grid w-full max-w-[500px] grid-cols-[1fr_.78fr] items-center gap-3 md:ml-auto">
            <div className="relative mt-8 aspect-[.82] overflow-hidden rounded-[8px] bg-[#d3ded0] shadow-[0_20px_50px_-32px_rgba(24,63,54,.55)]">
              <img src="https://picsum.photos/seed/hobbypick-hero-a/700/850" alt="야외에서 취미를 즐기는 풍경" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1b3329]/45 to-transparent" />
              <p className="absolute bottom-5 left-5 text-xs font-medium text-white">A little time, just for you</p>
            </div>
            <div className="relative -mt-8 aspect-[.9] overflow-hidden rounded-[8px] bg-[#d8e0d4] shadow-[0_20px_50px_-32px_rgba(24,63,54,.45)]">
              <img src="https://picsum.photos/seed/hobbypick-hero-b/600/720" alt="작업대에서 창작 활동을 하는 모습" className="h-full w-full object-cover" />
              <span className="absolute bottom-4 right-4 grid size-[54px] place-items-center rounded-full bg-[#dce9ad] text-[#304938]"><Sparkles size={22} /></span>
            </div>
            <div className="absolute -bottom-4 left-[34%] rounded-[8px] border border-[#e0e7dd] bg-[#fbfcf8] px-4 py-3 shadow-lg">
              <p className="text-[10px] font-semibold uppercase tracking-[.12em] text-[#88948b]">PICK YOUR PACE</p>
              <p className="mt-1 text-sm font-bold text-[#30453a]">오늘은 어떤 취미?</p>
            </div>
          </div>
        </div>
      </section>

      <section id="explore" className="mx-auto max-w-7xl px-5 pb-20 pt-16 md:px-8 md:pt-20">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div><p className="mb-2 text-xs font-bold uppercase tracking-[.16em] text-[#66806a]">THE HOBBY EDIT</p><h2 className="text-[30px] font-bold text-[#20382e] md:text-[36px]">작은 호기심에서 시작해요</h2><p className="mt-2 text-sm text-[#78837b]">마음이 가는 취미를 발견하고, 나만의 목록에 담아보세요.</p></div>
          <p className="text-sm font-medium text-[#7c8880]">{visibleHobbies.length}개의 취미</p>
        </div>
        <div className="mb-7 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="취미 카테고리">
          {filters.map((filter) => <button key={filter} role="tab" aria-selected={activeFilter === filter} onClick={() => setActiveFilter(filter)} className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition ${activeFilter === filter ? 'bg-[#183f36] text-white' : 'bg-[#f0f3ed] text-[#67756c] hover:bg-[#e6ece3] hover:text-[#30453a]'}`}>{filter}</button>)}
        </div>
        {visibleHobbies.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleHobbies.map((hobby) => <HobbyCard key={hobby.id} hobby={hobby} bookmarked={bookmarks.some((bookmark) => bookmark.hobby_id === hobby.id)} bookmarkPending={authLoading || pendingBookmarkIds.includes(hobby.id)} onOpen={() => setSelectedHobby(hobby)} onBookmark={() => handleBookmark(hobby)} />)}
        </div> : <div className="grid min-h-56 place-items-center rounded-[8px] border border-dashed border-[#d8e0d7] text-sm text-[#7a867e]">취미를 불러오고 있어요.</div>}
        <div className="mt-12 flex items-center justify-between border-t border-[#e6eae3] pt-6 text-sm text-[#77837b]"><span>취미는 잘하는 것보다, 계속 궁금한 것이니까요.</span><span className="hidden items-center gap-1 font-semibold text-[#496b54] sm:inline-flex">다음 취미 찾기 <ArrowRight size={15} /></span></div>
      </section>
      <HobbyDetailModal hobby={selectedHobby} bookmarked={selectedHobby ? bookmarks.some((bookmark) => bookmark.hobby_id === selectedHobby.id) : false} bookmarkPending={authLoading || (selectedHobby ? pendingBookmarkIds.includes(selectedHobby.id) : false)} onClose={() => setSelectedHobby(null)} onBookmark={() => { if (selectedHobby) handleBookmark(selectedHobby); }} />
      {showLoginModal && <LoginRequiredModal onClose={() => setShowLoginModal(false)} />}
    </main>
  );
}