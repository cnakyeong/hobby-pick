'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AlertTriangle, ArrowRight, Bookmark, Compass, Eye, EyeOff, KeyRound, Sparkles, X } from 'lucide-react';
import { HobbyCard } from '@/components/HobbyCard';
import { HobbyDetailModal } from '@/components/HobbyDetailModal';
import { getHobbies } from '@/data/hobbies';
import { toast } from '@/hooks/use-toast';
import { useBookmarks } from '@/hooks/use-bookmarks';
import { createClient } from '@/lib/supabase/client';
import { useHobbyStore } from '@/store/use-hobby-store';
import { HOBBY_CATEGORIES, type Hobby, type HobbyCategory } from '@/types/hobby';

const colorByCategory: Record<HobbyCategory, string> = { 운동형: '#668b59', 지능형: '#668ba0', 예술형: '#c8845e' };
const listFilters = ['전체', ...HOBBY_CATEGORIES] as const;
type ListFilter = (typeof listFilters)[number];

export default function MyPage() {
  const router = useRouter();
  const [allHobbies, setAllHobbies] = useState<Hobby[]>([]);
  const [activeFilter, setActiveFilter] = useState<ListFilter>('전체');
  const [selectedHobby, setSelectedHobby] = useState<Hobby | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const supabase = useMemo(() => createClient(), []);
  const user = useHobbyStore((state) => state.user);
  const authLoading = useHobbyStore((state) => state.authLoading);
  const bookmarksLoading = useHobbyStore((state) => state.bookmarksLoading);
  const bookmarks = useHobbyStore((state) => state.bookmarks);
  const setUser = useHobbyStore((state) => state.setUser);
  const setBookmarks = useHobbyStore((state) => state.setBookmarks);
  const setBookmarksLoading = useHobbyStore((state) => state.setBookmarksLoading);
  const { toggleBookmark, pendingBookmarkIds } = useBookmarks();

  useEffect(() => { void getHobbies().then(setAllHobbies); }, []);
  useEffect(() => { if (!authLoading && !user) router.replace('/login'); }, [authLoading, router, user]);

  const savedHobbies = useMemo(() => bookmarks.map((bookmark) => allHobbies.find((hobby) => hobby.id === bookmark.hobby_id)).filter((hobby): hobby is Hobby => Boolean(hobby)), [allHobbies, bookmarks]);
  const filteredHobbies = activeFilter === '전체' ? savedHobbies : savedHobbies.filter((hobby) => hobby.category === activeFilter);
  const counts = HOBBY_CATEGORIES.map((category) => ({ category, count: bookmarks.filter((bookmark) => bookmark.category === category).length }));
  const leadingCategory = counts.reduce<(typeof counts)[number] | null>((best, item) => item.count > (best?.count ?? 0) ? item : best, null);
  const ring = savedHobbies.length ? `conic-gradient(${counts.map(({ category, count }, index) => {
    const start = counts.slice(0, index).reduce((sum, item) => sum + item.count, 0) / savedHobbies.length * 100;
    const end = start + count / savedHobbies.length * 100;
    return `${colorByCategory[category]} ${start}% ${end}%`;
  }).join(', ')})` : 'conic-gradient(#e7ece5 0% 100%)';

  const handleDeleteAccount = async () => {
    setIsDeleting(true);
    try {
      const { error } = await supabase.rpc('delete_user');
      if (error) throw error;

      const { error: signOutError } = await supabase.auth.signOut();
      if (signOutError) await supabase.auth.signOut({ scope: 'local' });
      setUser(null);
      setBookmarks([]);
      setBookmarksLoading(false);
      toast({ description: '회원탈퇴가 완료되었습니다.' });
      router.replace('/');
      router.refresh();
    } catch (error) {
      const message = error instanceof Error ? error.message : '잠시 후 다시 시도해 주세요.';
      toast({ title: '회원탈퇴에 실패했습니다', description: message, variant: 'destructive' });
      setIsDeleting(false);
    }
  };

  const handlePasswordChange = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPasswordError('');

    const trimmedNewPassword = newPassword.trim();
    const trimmedConfirmPassword = confirmPassword.trim();

    if (trimmedNewPassword.length < 6) {
      setPasswordError('비밀번호는 6자 이상이어야 합니다.');
      return;
    }
    if (trimmedNewPassword !== trimmedConfirmPassword) {
      setPasswordError('비밀번호가 일치하지 않습니다.');
      return;
    }

    setIsUpdatingPassword(true);
    try {
      const { data, error } = await supabase.auth.updateUser({ password: trimmedNewPassword });
      if (error) {
        setPasswordError(error.message);
        return;
      }
      if (!data.user) {
        setPasswordError('비밀번호 변경 결과를 확인하지 못했습니다. 다시 시도해 주세요.');
        return;
      }

      setNewPassword('');
      setConfirmPassword('');
      setShowNewPassword(false);
      setShowConfirmPassword(false);
      toast({ description: '비밀번호가 변경되었습니다.' });
    } catch (error) {
      setPasswordError(error instanceof Error ? error.message : '비밀번호 변경 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  if (authLoading || bookmarksLoading || !user) return <main className="grid min-h-[65vh] place-items-center text-sm text-[#758078]">마이페이지를 불러오고 있어요.</main>;

  return (
    <main className="mx-auto min-h-[calc(100vh-72px)] max-w-7xl px-5 pb-20 pt-10 md:px-8 md:pt-14">
      <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="mb-2 text-xs font-bold uppercase tracking-[.16em] text-[#66806a]">YOUR HOBBY SHELF</p><h1 className="text-[34px] font-bold text-[#20382e]">마이페이지</h1><p className="mt-2 text-sm text-[#748078]">{user.email}님의 취미 기록을 살펴보세요.</p></div><Link href="/" className="inline-flex h-10 items-center gap-2 self-start rounded-full border border-[#dce3da] px-4 text-sm font-semibold text-[#41574a] transition hover:border-[#183f36] hover:bg-white sm:self-auto"><Compass size={16} /> 취미 더 찾기</Link></div>
      {savedHobbies.length === 0 ? (
        <section className="grid min-h-[410px] place-items-center rounded-[8px] border border-[#e2e8df] bg-white px-6 py-12 text-center">
          <div><span className="mx-auto grid size-16 place-items-center rounded-full bg-[#edf1e8] text-[#57725d]"><Bookmark size={25} /></span><h2 className="mt-5 text-xl font-bold text-[#30453a]">아직 저장된 취미가 없습니다</h2><p className="mt-2 text-sm text-[#7b877f]">마음이 가는 취미를 발견하면 여기에 모아둘게요.</p><Link href="/" className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-[#183f36] px-5 text-sm font-semibold text-white transition hover:bg-[#285b4d]">취미 둘러보기 <ArrowRight size={16} /></Link></div>
        </section>
      ) : <>
        <section className="grid gap-4 md:grid-cols-[.9fr_1.5fr]">
          <div className="flex min-h-[240px] items-center gap-5 rounded-[8px] bg-[#183f36] p-6 text-white sm:p-8"><div className="relative grid size-[132px] shrink-0 place-items-center rounded-full sm:size-[148px]" style={{ background: ring }}><span className="grid size-[88px] place-items-center rounded-full bg-[#183f36] sm:size-[100px]"><span className="text-center"><b className="block text-3xl leading-none">{savedHobbies.length}</b><span className="mt-1 block text-[11px] text-white/60">저장한 취미</span></span></span></div><div><p className="text-xs font-bold uppercase tracking-[.14em] text-[#c7d5a6]">YOUR COLLECTION</p><h2 className="mt-2 text-xl font-bold">나만의 취미 선반</h2><p className="mt-2 text-sm leading-6 text-white/65">{leadingCategory ? `${leadingCategory.category} 취미에 가장 관심이 많으시네요!` : '취향이 자라고 있어요.'}</p><span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#d7e2be]"><Sparkles size={13} /> 취향은 저장할수록 선명해져요</span></div></div>
          <div className="rounded-[8px] border border-[#e2e8df] bg-white p-6 sm:p-8"><div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-[.14em] text-[#87938a]">CATEGORY BALANCE</p><h2 className="mt-1 text-lg font-bold text-[#30453a]">카테고리별 취향</h2></div><span className="text-xs text-[#8a968d]">총 {savedHobbies.length}개</span></div><div className="mt-6 space-y-5">{counts.map(({ category, count }) => { const percentage = Math.round(count / savedHobbies.length * 100); return <div key={category}><div className="mb-2 flex items-center justify-between text-sm"><span className="flex items-center gap-2 font-semibold text-[#46574d]"><span className="size-2.5 rounded-full" style={{ background: colorByCategory[category] }} />{category}</span><span className="text-[#7e8a81]">{count}개 <b className="ml-2 text-[#344a3e]">{percentage}%</b></span></div><div className="h-[7px] overflow-hidden rounded-full bg-[#edf0eb]"><div className="h-full rounded-full transition-all duration-500" style={{ width: `${percentage}%`, background: colorByCategory[category] }} /></div></div>; })}</div></div>
        </section>
        <section className="mt-12">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="mb-1 text-xs font-bold uppercase tracking-[.15em] text-[#66806a]">SAVED HOBBIES</p><h2 className="text-2xl font-bold text-[#20382e]">저장한 취미 <span className="ml-1 text-base font-medium text-[#87938a]">{savedHobbies.length}</span></h2></div><div className="flex gap-1 overflow-x-auto" aria-label="북마크 카테고리 필터">{listFilters.map((filter) => <button key={filter} onClick={() => setActiveFilter(filter)} aria-pressed={activeFilter === filter} className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${activeFilter === filter ? 'bg-[#e5ece2] text-[#315748]' : 'text-[#78847c] hover:bg-white'}`}>{filter}</button>)}</div></div>
          {filteredHobbies.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{filteredHobbies.map((hobby) => <HobbyCard key={hobby.id} hobby={hobby} bookmarked bookmarkPending={pendingBookmarkIds.includes(hobby.id)} onOpen={() => setSelectedHobby(hobby)} onBookmark={() => { void toggleBookmark(hobby); }} />)}</div> : <div className="grid min-h-40 place-items-center rounded-[8px] border border-dashed border-[#d8e0d7] text-sm text-[#7a867e]">이 카테고리에 저장한 취미가 없습니다.</div>}
        </section>
      </>}
      <section className="mt-16 border-t border-[#e5e9e4] pt-8">
        <div className="mb-5">
          <p className="mb-1 text-xs font-bold uppercase tracking-[.15em] text-[#66806a]">ACCOUNT SECURITY</p>
          <h2 className="text-xl font-bold text-[#20382e]">비밀번호 변경</h2>
          <p className="mt-1 text-sm text-[#748078]">새 비밀번호를 설정해 계정을 안전하게 관리하세요.</p>
        </div>
        <form onSubmit={handlePasswordChange} className="max-w-xl space-y-4">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-[#405148]">새 비밀번호</span>
            <span className="relative block">
              <KeyRound size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94a098]" />
              <input type={showNewPassword ? 'text' : 'password'} autoComplete="new-password" required value={newPassword} onChange={(event) => setNewPassword(event.target.value)} placeholder="6자 이상 입력" className="h-[48px] w-full rounded-[6px] border border-[#dce3da] bg-white pl-11 pr-12 text-sm text-[#263a30] outline-none transition placeholder:text-[#a3aca5] focus:border-[#62806a] focus:ring-2 focus:ring-[#62806a]/15" />
              <button type="button" aria-label={showNewPassword ? '새 비밀번호 숨기기' : '새 비밀번호 보기'} aria-pressed={showNewPassword} onClick={() => setShowNewPassword((visible) => !visible)} className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full text-[#78847c] hover:bg-[#edf1e8]">
                {showNewPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </span>
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-[#405148]">새 비밀번호 확인</span>
            <span className="relative block">
              <KeyRound size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94a098]" />
              <input type={showConfirmPassword ? 'text' : 'password'} autoComplete="new-password" required value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="새 비밀번호를 다시 입력" className="h-[48px] w-full rounded-[6px] border border-[#dce3da] bg-white pl-11 pr-12 text-sm text-[#263a30] outline-none transition placeholder:text-[#a3aca5] focus:border-[#62806a] focus:ring-2 focus:ring-[#62806a]/15" />
              <button type="button" aria-label={showConfirmPassword ? '확인 비밀번호 숨기기' : '확인 비밀번호 보기'} aria-pressed={showConfirmPassword} onClick={() => setShowConfirmPassword((visible) => !visible)} className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full text-[#78847c] hover:bg-[#edf1e8]">
                {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </span>
          </label>
          {passwordError && <p role="alert" className="rounded-[6px] bg-[#f8e9e4] px-4 py-3 text-sm leading-5 text-[#8a493d]">{passwordError}</p>}
          <button type="submit" disabled={isUpdatingPassword} className="inline-flex h-11 items-center gap-2 rounded-full bg-[#183f36] px-5 text-sm font-semibold text-white transition hover:bg-[#285b4d] disabled:cursor-wait disabled:opacity-60">
            {isUpdatingPassword ? '변경 중...' : '비밀번호 변경'}
          </button>
        </form>
      </section>
      <footer className="mt-16 border-t border-[#e5e9e4] pt-6 text-center">
        <button onClick={() => setShowDeleteDialog(true)} className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-[#9a6258] transition hover:text-[#8a3f35]">
          회원탈퇴
        </button>
      </footer>
      {showDeleteDialog && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#14231e]/55 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget && !isDeleting) setShowDeleteDialog(false); }}>
          <section role="alertdialog" aria-modal="true" aria-labelledby="delete-account-title" aria-describedby="delete-account-description" className="relative w-full max-w-[440px] rounded-[10px] bg-[#fbfcf8] p-7 shadow-2xl sm:p-8">
            <button disabled={isDeleting} aria-label="확인 창 닫기" onClick={() => setShowDeleteDialog(false)} className="absolute right-4 top-4 grid size-9 place-items-center rounded-full text-[#78847c] transition hover:bg-[#edf1e8] disabled:opacity-40"><X size={18} /></button>
            <span className="grid size-12 place-items-center rounded-full bg-[#f7e9e4] text-[#9a5146]"><AlertTriangle size={22} /></span>
            <h2 id="delete-account-title" className="mt-5 text-xl font-bold text-[#283b31]">정말 탈퇴하시겠습니까?</h2>
            <p id="delete-account-description" className="mt-3 text-sm leading-6 text-[#6f7b73]">저장된 모든 북마크 데이터가 영구적으로 삭제되며 복구할 수 없습니다.</p>
            <div className="mt-7 flex gap-2">
              <button disabled={isDeleting} onClick={() => setShowDeleteDialog(false)} className="h-11 flex-1 rounded-full border border-[#dce3da] text-sm font-semibold text-[#53625a] transition hover:bg-[#f0f3ed] disabled:opacity-50">취소</button>
              <button disabled={isDeleting} onClick={() => void handleDeleteAccount()} className="h-11 flex-1 rounded-full bg-[#a64d40] text-sm font-semibold text-white transition hover:bg-[#8c3e33] disabled:cursor-wait disabled:opacity-60">{isDeleting ? '탈퇴 처리 중...' : '탈퇴하기'}</button>
            </div>
          </section>
        </div>
      )}
      <HobbyDetailModal hobby={selectedHobby} bookmarked={selectedHobby ? bookmarks.some((bookmark) => bookmark.hobby_id === selectedHobby.id) : false} bookmarkPending={selectedHobby ? pendingBookmarkIds.includes(selectedHobby.id) : false} onClose={() => setSelectedHobby(null)} onBookmark={() => { if (selectedHobby) void toggleBookmark(selectedHobby); }} />
    </main>
  );
}