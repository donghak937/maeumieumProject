"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const navGroups = [
  {
    label: "돌봄 업무",
    items: [
      { href: "/dashboard", label: "대시보드", icon: "▦" },
      { href: "/elders", label: "대상자", icon: "♡" },
      { href: "/alerts", label: "위험 알림", icon: "!" },
      { href: "/reports", label: "주간 리포트", icon: "▥" },
      { href: "/activities", label: "활동 카드", icon: "＋" },
    ],
  },
  {
    label: "기관 관리",
    items: [
      { href: "/admin/users", label: "사용자 관리", icon: "◎" },
      { href: "/admin/audit-logs", label: "감사 로그", icon: "≡" },
      { href: "/settings", label: "설정", icon: "⚙" },
    ],
  },
];

function NavLinks({ compact = false }: { compact?: boolean }) {
  const pathname = usePathname();
  const items = navGroups.flatMap((group) => group.items);

  if (compact) {
    return (
      <nav className="flex gap-2 overflow-x-auto px-4 pb-3 lg:hidden" aria-label="모바일 메뉴">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`shrink-0 rounded-full px-3 py-2 text-sm font-bold ${pathname.startsWith(item.href) ? "bg-teal-700 text-white" : "bg-white text-slate-600 ring-1 ring-slate-200"}`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    );
  }

  return (
    <nav className="flex-1 space-y-7 overflow-y-auto px-4 pb-4" aria-label="주요 메뉴">
      {navGroups.map((group) => (
        <div key={group.label}>
          <p className="mb-2 px-3 text-[11px] font-bold tracking-[0.16em] text-teal-100/60 uppercase">
            {group.label}
          </p>
          <div className="space-y-1">
            {group.items.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold transition ${active ? "bg-white text-teal-950 shadow-sm" : "text-teal-50/80 hover:bg-white/10 hover:text-white"}`}
                >
                  <span className={`grid h-8 w-8 place-items-center rounded-lg text-base ${active ? "bg-teal-100 text-teal-800" : "bg-white/10"}`}>
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

export function ConsoleShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 flex-col bg-teal-950 lg:flex">
        <Link href="/dashboard" className="flex items-center gap-3 px-7 py-7 text-white">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-teal-500 text-xl">♥</span>
          <span>
            <span className="block text-xl font-black tracking-tight">마음이음</span>
            <span className="text-xs font-medium text-teal-100/70">돌봄 콘솔</span>
          </span>
        </Link>
        <NavLinks />
        <div className="m-4 rounded-2xl bg-white/10 p-4 text-white">
          <p className="text-sm font-bold">이지은 사회복지사</p>
          <p className="mt-1 text-xs text-teal-100/70">마음복지관 · 담당 24명</p>
          <Link href="/login" className="mt-3 inline-block text-xs font-bold text-teal-200 hover:text-white">
            로그아웃 미리보기 →
          </Link>
        </div>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-slate-50/95 backdrop-blur">
          <div className="flex h-16 items-center justify-between px-4 md:px-8">
            <Link href="/dashboard" className="flex items-center gap-2 font-black text-teal-900 lg:hidden">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal-700 text-white">♥</span>
              마음이음
            </Link>
            <div className="ml-auto flex items-center gap-3">
              <span className="hidden rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700 sm:inline-flex">
                목업 데이터
              </span>
              <button className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white text-lg" aria-label="알림">
                ♢
              </button>
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-teal-100 text-sm font-black text-teal-800">이지</div>
            </div>
          </div>
          <NavLinks compact />
        </header>
        <main className="mx-auto w-full max-w-[1560px] p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}

