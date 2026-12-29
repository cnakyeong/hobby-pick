# 🌿 HobbyPick - 나에게 맞는 취미 탐색 웹서비스

**운동형, 지능형, 예술형 3가지 카테고리로 취미를 탐색하고 관심 취미를 북마크해 관리하는 웹 서비스**

![Next.js](https://img.shields.io/badge/Next.js-latest-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-latest-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?style=flat-square&logo=supabase)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat-square&logo=tailwind-css)

## 🔗 링크

* **데모 사이트:** <a href="https://hobby-pick-xi.vercel.app" target="_blank" rel="noopener noreferrer" title="hobby-pick 사이트로 새 창 이동하기">https://hobby-pick-xi.vercel.app</a>
* **GitHub 저장소:** <a href="https://github.com/cnakyeong/hobby-pick" target="_blank" rel="noopener noreferrer" title="hobby-pick 깃허브 저장소로 새 창 이동하기">https://github.com/cnakyeong/hobby-pick</a>

## 🎯 프로젝트 개요

* **HobbyPick**은 운동형, 지능형, 예술형 3가지 분류를 기준으로 다양한 취미를 탐색하고, 관심 있는 취미를 북마크해 마이페이지 통계로 관리할 수 있는 웹 플랫폼입니다.
* NextAuth 없이 **Supabase Auth 단독 인증과 RLS(행 수준 보안) 기반 DB 연동** 구조로 구현했습니다.

## 🎨 UI 디자인 컨셉

* **자연 친화적 톤앤매너:** 딥 포레스트 그린(`#1B4332`) 포인트 컬러와 깨끗한 화이트·아이보리 배경을 조합해 시각적 피로도를 낮춘 미니멀 스타일을 적용했습니다.
* **직관적인 카드형 그리드:** 카테고리 필터 탭과 카드 그리드, 상세 모달을 통해 한눈에 취미 정보를 비교하고 즉시 북마크할 수 있는 UX를 제공합니다.

## ✨ 주요 기능

* **🔍 카테고리별 취미 탐색:** 전체, 운동형, 지능형, 예술형 필터링 및 상세 모달 조회
* **🔐 Supabase Auth 회원 인증 및 계정 관리:**
  * **회원가입 및 이메일 인증:** 이메일 도메인 유효성 검증 및 Custom SMTP를 통한 전용 인증 메일 발송
  * **로그인 및 세션 동기화:** `@supabase/ssr` 기반 인증 상태 유지 및 비로그인 접근 제어
  * **비밀번호 변경:** 마이페이지 내 새 비밀번호 검증 및 실시간 변경(`updateUser`)
  * **회원탈퇴:** 보안 RPC 함수(`delete_user`)를 통한 계정 영구 삭제 및 연관 데이터 자동 정리
* **🔖 북마크 및 마이페이지 통계:** `bookmarks` 테이블 실시간 CRUD 및 카테고리별 북마크 비율 시각화

## 🛠 기술 스택 및 사용 언어

### Languages
* TypeScript, JavaScript (ES6+), HTML5, CSS3, SQL (PostgreSQL)

### Frontend
* Next.js (`latest`), React (`latest`), React DOM (`latest`), Tailwind CSS, Shadcn/ui, Lucide React

### Backend & Database
* Supabase (Auth, PostgreSQL, Row Level Security, RPC Functions, Custom SMTP)

### Tools & Deployment
* GitHub Copilot, ESLint, PostCSS, Vercel

## 🚀 시작하기

### 1. 저장소 클론
    git clone git@github.com:cnakyeong/hobby-pick.git
    cd hobby-pick

### 2. 의존성 설치 (`latest` 버전 기준)
    npm install
    # 핵심 패키지 최신 버전 설치: npm install next@latest react@latest react-dom@latest

### 3. 환경 변수 설정
프로젝트 루트에 `.env.local` 파일을 만들고 아래 변수들을 설정하세요:

    NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

### 4. Supabase 설정
1. [Supabase](https://supabase.com)에서 새 프로젝트를 생성합니다.
2. **Project Settings → API**에서 `Project URL`과 `anon public` 키를 복사해 `.env.local`에 입력합니다.
3. **회원 테이블(`auth.users`):** 별도의 커스텀 `users` 테이블을 만들지 않고, **Supabase Auth의 기본 내장 테이블인 `auth.users`**를 그대로 사용했습니다.
4. **북마크 테이블 및 탈퇴 함수 생성:** SQL Editor에서 아래 쿼리를 실행합니다.
   * `supabase/migrations/000001_create_bookmarks.sql` 실행 (`public.bookmarks` 테이블 및 RLS 정책 생성)
   * `public.delete_user()` RPC 함수 생성 (본인 계정 삭제 처리)

### 5. 개발 서버 실행
    npm run dev

브라우저에서 `http://localhost:3000`을 열어 결과를 확인할 수 있습니다.

## 🌌 피드백

* **GitHub:** @cnakyeong
* **Email:** c.nakyeong@gmail.com
