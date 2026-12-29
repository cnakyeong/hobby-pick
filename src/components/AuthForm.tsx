'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, AtSign, KeyRound, Sparkles } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { LOGIN_FORM_RESET_EVENT, SIGNUP_FORM_RESET_EVENT } from '@/lib/auth-form-events';
import { normalizeEmail } from '@/lib/normalize-email';
import { createClient } from '@/lib/supabase/client';
import { useHobbyStore } from '@/store/use-hobby-store';

const COMMON_MISTYPED_DOMAINS = new Set([
  'gmil.com',
  'gmai.com',
  'gmial.com',
  'gmail.con',
  'naver.con',
  'naver.cmo',
  'hanmail.con',
  'hanmail.cmo',
]);

export function AuthForm({ mode }: { mode: 'login' | 'signup' }) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState('');
  const [notice, setNotice] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const supabase = useMemo(() => createClient(), []);
  const user = useHobbyStore((state) => state.user);
  const authLoading = useHobbyStore((state) => state.authLoading);
  const isSignup = mode === 'signup';

  useEffect(() => { if (!authLoading && user) router.replace('/'); }, [authLoading, router, user]);

  useEffect(() => {
    const resetForm = () => {
      setEmail('');
      setPassword('');
      setFormError('');
      setNotice('');
    };

    const resetEvent = isSignup ? SIGNUP_FORM_RESET_EVENT : LOGIN_FORM_RESET_EVENT;
    window.addEventListener(resetEvent, resetForm);
    return () => window.removeEventListener(resetEvent, resetForm);
  }, [isSignup]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');
    setNotice('');

    const normalizedEmail = normalizeEmail(email);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setFormError('올바른 이메일 주소를 입력해 주세요.');
      return;
    }
    const domain = normalizedEmail.split('@')[1].toLowerCase();
    if (isSignup && (domain.split('.')[0].length < 2 || COMMON_MISTYPED_DOMAINS.has(domain))) {
      setFormError('유효한 이메일 도메인을 입력해 주세요.');
      return;
    }
    if (password.length < 6) {
      setFormError('비밀번호는 6자 이상 입력해 주세요.');
      return;
    }

    setIsSubmitting(true);
    try {
      const { data, error } = isSignup
        ? await supabase.auth.signUp({ email: normalizedEmail, password })
        : await supabase.auth.signInWithPassword({ email: normalizedEmail, password });

      if (error) {
        const message = error.message.toLowerCase();
        if (message.includes('already registered') || message.includes('user already registered')) {
          setFormError('이미 가입된 이메일입니다. 로그인해 주세요.');
        } else if (message.includes('invalid login credentials')) {
          setFormError('이메일 또는 비밀번호가 올바르지 않습니다.');
        } else if (message.includes('email not confirmed')) {
          setFormError('이메일 인증을 완료한 뒤 로그인해 주세요.');
        } else {
          setFormError(error.message);
        }
        return;
      }

      if (isSignup && data.user && !data.session) {
        setNotice('입력하신 이메일로 인증 링크를 발송했습니다. 메일함에서 인증을 완료한 후 로그인해 주세요.');
        return;
      }

      if (isSignup && (!data.user || !data.session)) {
        setFormError('회원가입을 완료하지 못했습니다. 입력 정보를 확인한 뒤 다시 시도해 주세요.');
        return;
      }

      toast({ description: isSignup ? 'HobbyPick에 오신 것을 환영합니다' : '로그인되었습니다' });
      router.replace('/');
    } catch {
      setFormError('인증 요청을 처리하지 못했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="grid min-h-[calc(100vh-72px)] bg-[#f5f7f2] lg:grid-cols-[1fr_.92fr]">
      <section className="relative hidden overflow-hidden bg-[#183f36] px-12 py-14 text-white lg:flex lg:flex-col lg:justify-between xl:px-20">
        <div className="absolute -right-40 -top-40 size-[560px] rounded-full border border-white/10" /><div className="absolute -right-16 -top-16 size-[320px] rounded-full border border-white/10" />
        <div className="relative"><div className="grid size-12 place-items-center rounded-2xl bg-[#dce9ad] text-[#183f36]"><Sparkles size={23} /></div><p className="mt-20 text-xs font-bold uppercase tracking-[.18em] text-[#bed29b]">A HOBBY, A LITTLE HAPPINESS</p><h1 className="mt-5 max-w-[510px] text-[56px] font-semibold leading-[1.12]">나를 위한 시간을<br />찾아보세요.</h1><p className="mt-6 max-w-[390px] text-[15px] leading-7 text-white/65">가벼운 호기심이 새로운 일상이 되도록.<br />HobbyPick에서 다음 취미를 발견해요.</p></div>
        <div className="relative flex items-center justify-between border-t border-white/15 pt-5 text-xs text-white/55"><span>운동하고 · 생각하고 · 만들어보기</span><span>HobbyPick © 2026</span></div>
      </section>
      <section className="flex items-center justify-center px-5 py-14 sm:px-10">
        <div className="w-full max-w-[420px]">
          <Link href="/" className="mb-12 inline-flex items-center gap-2 text-sm font-semibold text-[#68756d] transition hover:text-[#183f36]"><ArrowLeft size={16} /> 홈으로</Link>
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#66806a]">{isSignup ? 'START YOUR COLLECTION' : 'WELCOME BACK'}</p>
          <h2 className="mt-3 text-[34px] font-bold text-[#20382e]">{isSignup ? '새로운 취미를 담아봐요' : '다시 만나 반가워요'}</h2>
          <p className="mt-2 text-sm text-[#748078]">{isSignup ? '간단한 정보로 HobbyPick을 시작하세요.' : '로그인하고 저장해 둔 취미를 확인하세요.'}</p>
          <form onSubmit={handleSubmit} className="mt-9 space-y-5">
            <label className="block"><span className="mb-2 block text-sm font-semibold text-[#405148]">이메일</span><span className="relative block"><AtSign size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94a098]" /><input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="name@example.com" className="h-[50px] w-full rounded-[6px] border border-[#dce3da] bg-white pl-11 pr-4 text-sm text-[#263a30] outline-none transition placeholder:text-[#a3aca5] focus:border-[#62806a] focus:ring-2 focus:ring-[#62806a]/15" /></span></label>
            <label className="block"><span className="mb-2 block text-sm font-semibold text-[#405148]">비밀번호</span><span className="relative block"><KeyRound size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94a098]" /><input type="password" autoComplete={isSignup ? 'new-password' : 'current-password'} minLength={6} required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="6자 이상 입력" className="h-[50px] w-full rounded-[6px] border border-[#dce3da] bg-white pl-11 pr-4 text-sm text-[#263a30] outline-none transition placeholder:text-[#a3aca5] focus:border-[#62806a] focus:ring-2 focus:ring-[#62806a]/15" /></span></label>
            {formError && <p role="alert" className="rounded-[6px] bg-[#f8e9e4] px-4 py-3 text-sm leading-5 text-[#8a493d]">{formError}</p>}
            {notice && <p role="status" className="rounded-[6px] bg-[#e8f0e3] px-4 py-3 text-sm leading-5 text-[#365b3d]">{notice}</p>}
            <button type="submit" disabled={isSubmitting} className="flex h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#183f36] text-sm font-semibold text-white transition hover:bg-[#285b4d] disabled:cursor-wait disabled:opacity-60">{isSubmitting ? '처리 중...' : isSignup ? '회원가입하기' : '로그인'} {!isSubmitting && <ArrowRight size={16} />}</button>
          </form>
          <p className="mt-6 text-center text-sm text-[#748078]">{isSignup ? '이미 계정이 있나요?' : '아직 계정이 없나요?'} <Link href={isSignup ? '/login' : '/signup'} className="ml-1 font-bold text-[#315748] underline decoration-[#a9bda6] underline-offset-4">{isSignup ? '로그인' : '회원가입'}</Link></p>
        </div>
      </section>
    </main>
  );
}