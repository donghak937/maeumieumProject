import type { Metadata } from "next";

import { PageHeader, Panel, StatusBadge, buttonPrimary, buttonSecondary } from "@/components/ui";

export const metadata: Metadata = { title: "주간 리포트" };

export default function ReportsPage() {
  const days = [72, 86, 79, 91, 83, 67, 71];
  return (
    <>
      <PageHeader eyebrow="Weekly Reports" title="주간 리포트" description="안부 응답, 위험 신호, 활동 변화의 주간 흐름을 요약합니다." actions={<><button className={buttonSecondary}>기간 선택</button><button className={buttonPrimary}>리포트 내보내기</button></>} />
      <div className="grid gap-5 lg:grid-cols-3">
        <Panel className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between"><div><h2 className="text-lg font-extrabold">주간 응답률</h2><p className="mt-1 text-sm text-slate-500">6월 13일 – 6월 19일</p></div><p className="text-3xl font-black text-teal-700">78%</p></div>
          <div className="mt-8 flex h-56 items-end justify-between gap-3 border-b border-slate-200 px-2">
            {days.map((value, index) => <div key={index} className="flex h-full flex-1 flex-col items-center justify-end gap-2"><span className="text-xs font-bold text-slate-500">{value}%</span><div className="w-full max-w-12 rounded-t-lg bg-teal-600" style={{ height: `${value}%` }} /><span className="pb-3 text-xs text-slate-500">{["금", "토", "일", "월", "화", "수", "목"][index]}</span></div>)}
          </div>
        </Panel>
        <Panel className="p-5"><h2 className="text-lg font-extrabold">이번 주 신호</h2><div className="mt-5 space-y-4">{[["수면 문제", "5명", "amber"], ["식욕 저하", "3명", "rose"], ["외로움", "4명", "amber"], ["활동 감소", "2명", "slate"]].map(([label, count, tone]) => <div key={label} className="flex items-center justify-between"><span className="text-sm font-bold text-slate-700">{label}</span><StatusBadge tone={tone as "amber" | "rose" | "slate"}>{count}</StatusBadge></div>)}</div></Panel>
        <Panel className="p-6 lg:col-span-3"><div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between"><div><p className="text-xs font-bold tracking-wider text-teal-700 uppercase">AI 요약 초안</p><h2 className="mt-2 text-xl font-extrabold">이번 주 돌봄 요약</h2></div><StatusBadge tone="amber">사회복지사 검토 필요</StatusBadge></div><div className="mt-5 grid gap-4 md:grid-cols-3"><div className="rounded-xl bg-slate-50 p-4"><p className="font-extrabold">관찰된 변화</p><p className="mt-2 text-sm leading-6 text-slate-600">수면 어려움 응답이 전주보다 증가했고, 2명은 연속 미응답 상태입니다.</p></div><div className="rounded-xl bg-slate-50 p-4"><p className="font-extrabold">우선 확인 대상</p><p className="mt-2 text-sm leading-6 text-slate-600">김마음, 박봄순, 윤길동 대상자의 최근 안부와 연락 기록을 확인하세요.</p></div><div className="rounded-xl bg-slate-50 p-4"><p className="font-extrabold">활동 변화</p><p className="mt-2 text-sm leading-6 text-slate-600">가벼운 걷기 활동의 완료율은 64%로 지난주보다 8% 상승했습니다.</p></div></div></Panel>
      </div>
    </>
  );
}

