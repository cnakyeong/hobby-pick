'use client';

import { useEffect } from 'react';
import { Bookmark, Check, Clock3, X } from 'lucide-react';
import type { Hobby } from '@/types/hobby';

type Props = { hobby: Hobby | null; bookmarked: boolean; bookmarkPending?: boolean; onClose: () => void; onBookmark: () => void };

export function HobbyDetailModal({ hobby, bookmarked, bookmarkPending = false, onClose, onBookmark }: Props) {
  useEffect(() => {
    if (!hobby) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', closeOnEscape);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', closeOnEscape); document.body.style.overflow = ''; };
  }, [hobby, onClose]);

  if (!hobby) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#14231e]/55 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="hobby-detail-title" className="relative max-h-[92vh] w-full max-w-[620px] overflow-y-auto rounded-[10px] bg-[#fbfcf8] shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="relative h-[250px] bg-[#dfe7da] sm:h-[300px]">
          <img src={hobby.image} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
          <button aria-label="상세 창 닫기" onClick={onClose} className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-white/90 text-[#24342e] hover:bg-white"><X size={19} /></button>
          <span className="absolute bottom-5 left-6 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#365347]">{hobby.category}</span>
        </div>
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div><p className="mb-2 text-xs font-bold uppercase tracking-[.14em] text-[#87938a]">HOBBY NOTE</p><h2 id="hobby-detail-title" className="text-3xl font-bold text-[#20382e]">{hobby.name}</h2></div>
            <button disabled={bookmarkPending} onClick={onBookmark} aria-label={bookmarked ? '북마크 해제' : '북마크 추가'} className={`grid size-11 shrink-0 place-items-center rounded-full border transition disabled:cursor-wait disabled:opacity-60 ${bookmarked ? 'border-[#183f36] bg-[#183f36] text-white' : 'border-[#dbe2d9] text-[#42574a] hover:border-[#183f36]'}`}><Bookmark size={18} fill={bookmarked ? 'currentColor' : 'none'} /></button>
          </div>
          <p className="mt-4 text-[15px] leading-7 text-[#647169]">{hobby.description}</p>
          <div className="my-6 grid grid-cols-3 divide-x divide-[#e2e8df] border-y border-[#e2e8df] py-4">
            <div className="px-2"><p className="text-xs text-[#87938a]">난이도</p><p className="mt-1 font-bold text-[#30453a]">{hobby.difficulty}</p></div>
            <div className="px-4"><p className="text-xs text-[#87938a]">초기 비용</p><p className="mt-1 font-bold text-[#30453a]">{hobby.cost}</p></div>
            <div className="px-4"><p className="text-xs text-[#87938a]">추천 시간</p><p className="mt-1 flex items-center gap-1 font-bold text-[#30453a]"><Clock3 size={14} /> {hobby.duration}</p></div>
          </div>
          <h3 className="mb-3 text-sm font-bold text-[#30453a]">처음 준비할 것</h3>
          <div className="flex flex-wrap gap-2">{hobby.supplies.map((supply) => <span key={supply} className="inline-flex items-center gap-1.5 rounded-full bg-[#edf1e8] px-3 py-2 text-sm text-[#53625a]"><Check size={14} />{supply}</span>)}</div>
        </div>
      </section>
    </div>
  );
}