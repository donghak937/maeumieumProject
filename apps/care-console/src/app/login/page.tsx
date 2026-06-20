import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "로그인" };

export default function LoginPage() {
  return (
    <main className="grid min-h-screen bg-slate-100 lg:grid-cols-[1.05fr_0.95fr]">
      <section className="hidden overflow-hidden bg-teal-950 p-14 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="flex items-center gap-3 text-2xl font-black">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-500">♥</span>
          마음이음
        </div>
        <div className="max-w-xl">
          <p className="text-sm font-bold tracking-[0.16em] text-teal-200 uppercase">Care with context</p>
          <h1 className="mt-5 text-5xl leading-[1.15] font-black tracking-tight">
            방문 전에,
            <br />마음의 변화를 먼저 봅니다.
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-teal-50/75">
            매일의 음성 안부와 활동 기록을 한곳에서 확인하고, 필요한 돌봄을 사람이 직접 이어갑니다.
          </p>
        </div>
        <p className="text-sm text-teal-100/60">의료 진단이나 자동 신고를 제공하지 않습니다.</p>
      </section>

      <section className="flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-900/5 md:p-10">
          <div className="mb-8 lg:hidden">
            <span className="text-2xl font-black text-teal-800">♥ 마음이음</span>
          </div>
          <p className="text-sm font-bold text-teal-700">사회복지사 전용</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950">돌봄 콘솔 로그인</h2>
          <p className="mt-2 text-slate-500">데모 계정이 미리 입력되어 있습니다.</p>
          <form className="mt-8 space-y-5">
            <label className="block text-sm font-bold text-slate-700">
              이메일
              <input
                type="email"
                defaultValue="worker@maeum.org"
                className="mt-2 h-12 w-full rounded-xl border border-slate-300 px-4 outline-none focus:border-teal-600 focus:ring-3 focus:ring-teal-100"
              />
            </label>
            <label className="block text-sm font-bold text-slate-700">
              비밀번호
              <input
                type="password"
                defaultValue="demo-password"
                className="mt-2 h-12 w-full rounded-xl border border-slate-300 px-4 outline-none focus:border-teal-600 focus:ring-3 focus:ring-teal-100"
              />
            </label>
            <Link
              href="/dashboard"
              className="flex h-12 w-full items-center justify-center rounded-xl bg-teal-700 font-bold text-white hover:bg-teal-800"
            >
              데모 콘솔 들어가기
            </Link>
          </form>
          <div className="mt-6 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-800">
            실제 인증은 연결되지 않은 화면 미리보기입니다.
          </div>
        </div>
      </section>
    </main>
  );
}

