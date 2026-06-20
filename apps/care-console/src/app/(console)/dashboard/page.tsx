import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader, Panel, RiskBadge, StatCard, StatusBadge, buttonPrimary } from "@/components/ui";
import { alerts } from "@/lib/mock-data";

export const metadata: Metadata = { title: "대시보드" };

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        eyebrow="2026년 6월 19일 금요일"
        title="좋은 아침이에요, 이지은 님"
        description="오늘 확인이 필요한 안부와 위험 알림을 먼저 모았습니다."
        actions={<Link href="/alerts" className={buttonPrimary}>위험 알림 전체 보기</Link>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="담당 대상자" value="24명" hint="이번 달 신규 2명" tone="teal" />
        <StatCard label="오늘 응답" value="17 / 24" hint="응답률 71%" tone="blue" />
        <StatCard label="주의 알림" value="2건" hint="1건 확인 필요" tone="amber" />
        <StatCard label="위험 알림" value="1건" hint="즉시 확인 권장" tone="rose" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.45fr_0.85fr]">
        <Panel>
          <div className="flex items-center justify-between border-b border-slate-200 p-5">
            <div>
              <h2 className="text-lg font-extrabold">우선 확인 알림</h2>
              <p className="mt-1 text-sm text-slate-500">근거 문장과 처리 상태를 함께 확인합니다.</p>
            </div>
            <StatusBadge tone="rose">미확인 1건</StatusBadge>
          </div>
          <div className="divide-y divide-slate-100">
            {alerts.map((alert) => (
              <Link key={alert.id} href={`/elders/${alert.elderId}`} className="block p-5 transition hover:bg-slate-50">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-extrabold text-slate-950">{alert.elder}</p>
                      <RiskBadge level={alert.level} />
                      <StatusBadge>{alert.status}</StatusBadge>
                    </div>
                    <p className="mt-2 text-sm font-bold text-slate-700">{alert.signal}</p>
                    <p className="mt-2 max-w-3xl rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-600">“{alert.evidence}”</p>
                  </div>
                  <span className="text-xs font-medium text-slate-400">{alert.time}</span>
                </div>
              </Link>
            ))}
          </div>
        </Panel>

        <div className="space-y-6">
          <Panel className="p-5">
            <h2 className="text-lg font-extrabold">오늘 안부 현황</h2>
            <div className="mt-6 flex items-center gap-5">
              <div className="grid h-28 w-28 shrink-0 place-items-center rounded-full bg-[conic-gradient(#0f766e_0_71%,#e2e8f0_71%_100%)]">
                <div className="grid h-20 w-20 place-items-center rounded-full bg-white text-center">
                  <span className="text-2xl font-black">71%</span>
                </div>
              </div>
              <div className="space-y-3 text-sm">
                <p className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-teal-600" /> 응답 완료 <b>17명</b></p>
                <p className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-slate-300" /> 미응답 <b>7명</b></p>
                <p className="text-slate-500">재알림 예정 4명</p>
              </div>
            </div>
          </Panel>

          <Panel className="p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold">연속 미응답</h2>
              <StatusBadge tone="amber">확인 필요</StatusBadge>
            </div>
            <div className="mt-4 space-y-3">
              {[
                ["윤길동", "2일 미응답"],
                ["송미자", "2일 미응답"],
                ["이정호", "오늘 미응답"],
              ].map(([name, state]) => (
                <div key={name} className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                  <span className="font-bold">{name}</span>
                  <span className="text-sm text-amber-700">{state}</span>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </>
  );
}

