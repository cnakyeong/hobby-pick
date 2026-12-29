'use client';

import Link from 'next/link';
import { BookmarkCheck, X } from 'lucide-react';

export function LoginRequiredModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#14231e]/50 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="login-required-title" className="relative w-full max-w-[420px] rounded-[10px] bg-[#fbfcf8] p-8 text-center shadow-2xl">
        <button aria-label="안내 닫기" onClick={onClose} className="absolute right-4 top-4 grid size-9 place-items-center rounded-full text-[#738078] hover:bg-[#edf1e8]"><X size={18} /></button>
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-[#e7efdf] text-[#315748]"><BookmarkCheck size={25} /></span>
        <h2 id="login-required-title" className="mt-5 text-xl font-bold text-[#20382e]">로그인이 필요한 기능입니다</h2>
        <p className="mt-2 text-sm leading-6 text-[#6f7b73]">로그인하고 마음에 드는 취미를 저장해 보세요.</p>
        <div className="mt-7 flex gap-2">
          <button onClick={onClose} className="h-11 flex-1 rounded-full border border-[#dce3da] text-sm font-semibold text-[#53625a] hover:bg-[#f0f3ed]">닫기</button>
          <Link href="/login" onClick={onClose} className="flex h-11 flex-1 items-center justify-center rounded-full bg-[#183f36] text-sm font-semibold text-white hover:bg-[#285b4d]">로그인하기</Link>
        </div>
      </section>
    </div>
  );
}