'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useMemo } from 'react';
import { Bookmark, LogIn, LogOut, UserRound, UserRoundPlus } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { LOGIN_FORM_RESET_EVENT, SIGNUP_FORM_RESET_EVENT } from '@/lib/auth-form-events';
import { createClient } from '@/lib/supabase/client';
import { useHobbyStore } from '@/store/use-hobby-store';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const supabase = useMemo(() => createClient(), []);
  const user = useHobbyStore((state) => state.user);
  const authLoading = useHobbyStore((state) => state.authLoading);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast({ title: '로그아웃하지 못했습니다', description: error.message, variant: 'destructive' });
      return;
    }
    router.push('/');
  };

  const handleLoginClick = () => {
    if (window.location.pathname === '/login') {
      window.dispatchEvent(new Event(LOGIN_FORM_RESET_EVENT));
    }
  };

  const handleSignupClick = () => {
    if (window.location.pathname === '/signup') {
      window.dispatchEvent(new Event(SIGNUP_FORM_RESET_EVENT));
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#e5e9e4] bg-[#fbfcf8]/90 backdrop-blur-xl">
      <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 md:px-8" aria-label="주요 메뉴">
        <Link href="/" className="group flex items-center gap-2.5" aria-label="HobbyPick 홈">
          <span className="grid size-9 place-items-center rounded-xl bg-[#183f36] text-[#e5f0b5] transition-transform group-hover:-rotate-6">
            <Bookmark size={18} strokeWidth={2.5} />
          </span>
          <span className="font-[family-name:var(--font-display)] text-[22px] font-bold tracking-normal text-[#183f36]">HobbyPick</span>
        </Link>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Link href="/mypage" className="hidden items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-[#183f36] transition hover:bg-[#edf1e8] sm:inline-flex" title={user.email ?? undefined}>
                <UserRound size={16} /> 마이페이지
              </Link>
              <span className="hidden max-w-48 truncate text-xs text-[#78847c] lg:inline">{user.email}</span>
              <button onClick={() => void handleLogout()} className="inline-flex items-center gap-2 rounded-full border border-[#dce3da] px-4 py-2 text-sm font-semibold text-[#53625a] transition hover:border-[#183f36] hover:text-[#183f36]">
                <LogOut size={16} /><span className="hidden sm:inline">로그아웃</span>
              </button>
            </>
          ) : authLoading ? (
            <span className="px-3 py-2 text-xs text-[#78847c]">세션 확인 중</span>
          ) : (
            <>
              <Link href="/login" onClick={handleLoginClick} aria-current={pathname === '/login' ? 'page' : undefined} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold transition ${pathname === '/login' ? 'bg-[#183f36] text-white hover:bg-[#285b4d]' : 'text-[#46544d] hover:bg-[#edf1e8]'}`}>
                <LogIn size={16} /> 로그인
              </Link>
              <Link href="/signup" onClick={handleSignupClick} aria-current={pathname === '/signup' ? 'page' : undefined} className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition ${pathname === '/signup' ? 'bg-[#183f36] text-white hover:bg-[#285b4d]' : 'text-[#46544d] hover:bg-[#edf1e8]'}`}>
                <UserRoundPlus size={16} /> 회원가입
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}