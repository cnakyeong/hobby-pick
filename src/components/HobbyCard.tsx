'use client';

import { Bookmark, Clock3, MoveUpRight } from 'lucide-react';
import type { Hobby } from '@/types/hobby';

const categoryStyle: Record<Hobby['category'], string> = {
  운동형: 'bg-[#e5f1df] text-[#3f6944]',
  지능형: 'bg-[#e3edf4] text-[#3e637b]',
  예술형: 'bg-[#f7e9dd] text-[#966044]',
};

type Props = {
  hobby: Hobby;
  bookmarked: boolean;
  bookmarkPending?: boolean;
  onOpen: () => void;
  onBookmark: () => void;
};

export function HobbyCard({ hobby, bookmarked, bookmarkPending = false, onOpen, onBookmark }: Props) {
  return (
    <article className="group overflow-hidden rounded-[8px] border border-[#e5e9e2] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#c9d6c8] hover:shadow-[0_16px_42px_-28px_rgba(24,63,54,.35)]">
      <div className="relative h-[190px] overflow-hidden bg-[#dfe7da]">
        <button onClick={onOpen} className="absolute inset-0 h-full w-full text-left" aria-label={`${hobby.name} 상세 보기`}>
          <img src={hobby.image} alt="" className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
          <span className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-bold ${categoryStyle[hobby.category]}`}>{hobby.category}</span>
          <span className="absolute bottom-4 left-4 flex items-center gap-1.5 text-xs font-medium text-white/90"><Clock3 size={13} /> {hobby.duration}</span>
        </button>
        <button disabled={bookmarkPending} onClick={(event) => { event.stopPropagation(); onBookmark(); }} aria-label={bookmarked ? '북마크 해제' : '북마크 추가'} className={`absolute right-3 top-3 grid size-10 place-items-center rounded-full shadow-sm transition disabled:cursor-wait disabled:opacity-60 ${bookmarked ? 'bg-[#183f36] text-white' : 'bg-white/95 text-[#46544d] hover:bg-white hover:text-[#183f36]'}`}>
          <Bookmark size={17} fill={bookmarked ? 'currentColor' : 'none'} />
        </button>
      </div>
      <button onClick={onOpen} className="block w-full p-5 text-left">
        <div className="mb-2 flex items-center justify-between gap-2">
          <h2 className="text-[18px] font-bold text-[#23352d]">{hobby.name}</h2>
          <MoveUpRight size={16} className="shrink-0 text-[#98a39a] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#183f36]" />
        </div>
        <p className="min-h-[42px] text-sm leading-[1.55] text-[#69766e]">{hobby.summary}</p>
        <div className="mt-4 flex items-center justify-between border-t border-[#eef0ec] pt-3 text-xs text-[#7d8981]">
          <span>난이도 <b className="ml-1 font-semibold text-[#46544d]">{hobby.difficulty}</b></span>
          <span>{hobby.cost}</span>
        </div>
      </button>
    </article>
  );
}