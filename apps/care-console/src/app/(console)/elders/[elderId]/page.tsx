import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader, Panel, RiskBadge, StatusBadge, buttonPrimary, buttonSecondary } from "@/components/ui";
import { alerts, elders } from "@/lib/mock-data";

export const metadata: Metadata = { title: "대상자 상세" };

export function generateStaticParams() {
  return elders.map((elder) => ({ elderId: elder.id }));
}

export default async function ElderDetailPage({ params }: { params: Promise<{ elderId: string }> }) {
  const { elderId } = await params;
  const elder = elders.find((item) => item.id === elderId) ?? elders[0];
  const elderAlerts = alerts.filter((alert) => alert.elderId === elder.id);

  return (
    <>
      <Link href="/elders" className="mb-4 inline-block text-sm font-bold text-slate-500 hover:text-teal-700">← 대상자 목록</Link>
      <PageHeader
        eyebrow={`담당 사회복지사 · ${elder.worker}`}
        title={`${elder.name} · 만 ${elder.age}세`}
        description="최근 안부, 위험 신호, 활동, 미응답과 조치 기록을 한 화면에서 확인합니다."
        actions={<><button className={buttonSecondary}>케어 노트 작성</button><button className={buttonPrimary}>전화 시도 기록</button></>}
      />

      <div className="mb-6 flex gap-2 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-2">
        {["개요", "타임라인", "리포트", "활동", "케어 노트", "설정"].map((tab, index) => (
          <button key={tab} className={`shrink-0 rounded-xl px-4 py-2 text-sm font-bold ${index === 0 ? "bg-teal-700 text-white" : "text-slate-600 hover:bg-slate-100"}`}>{tab}</button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <Panel className="p-5">
          <p className="text-sm font-bold text-slate-500">현재 상태</p>
          <div className="mt-3 flex items-center gap-3"><RiskBadge level={elder.risk} /><span className="text-sm text-slate-500">오늘 09:18 갱신</span></div>
          <dl className="mt-5 space-y-4 text-sm">
            <div className="flex justify-between"><dt className="text-slate-500">오늘 응답</dt><dd className="font-bold">{elder.response}</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">알림 시간</dt><dd className="font-bold">오전 9:00</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">연속 미응답</dt><dd className="font-bold">0일</dd></div>
            <div className="flex justify-between"><dt className="text-slate-500">기기 연결</dt><dd><StatusBadge tone="teal">정상</StatusBadge></dd></div>
          </dl>
        </Panel>

        <Panel className="p-5 lg:col-span-2">
          <div className="flex items-start justify-between gap-3"><div><p className="text-sm font-bold text-slate-500">오늘의 안부</p><h2 className="mt-1 text-xl font-extrabold">“오늘 하루는 어떻게 보내셨어요?”</h2></div><StatusBadge tone="teal">STT 완료</StatusBadge></div>
          <blockquote className="mt-5 rounded-xl bg-slate-50 p-4 text-base leading-7 text-slate-700">“아침부터 입맛이 없어서 밥은 조금밖에 못 먹었어. 날씨가 좋아서 창문은 열어 놨어.”</blockquote>
          <div className="mt-4 flex flex-wrap gap-2"><StatusBadge tone="amber">식욕 저하</StatusBadge><StatusBadge>외출 감소</StatusBadge></div>
        </Panel>

        <Panel className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between"><h2 className="text-lg font-extrabold">최근 타임라인</h2><button className="text-sm font-bold text-teal-700">전체 보기</button></div>
          <div className="mt-5 space-y-5 border-l-2 border-teal-100 pl-5">
            {[
              ["오늘 09:18", "위험 분석 완료", "식욕 저하 신호가 확인되어 검토가 필요합니다."],
              ["오늘 09:14", "안부 응답 완료", "음성 답변 1분 12초가 전달되었습니다."],
              ["어제 16:30", "활동 완료", "햇빛 보며 10분 걷기를 완료했습니다."],
              ["6월 17일", "케어 노트", "전화 통화, 수면 상태 양호."],
            ].map(([time, title, detail]) => (
              <div key={`${time}-${title}`} className="relative"><span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full bg-teal-600 ring-4 ring-white" /><p className="text-xs font-bold text-slate-400">{time}</p><p className="mt-1 font-extrabold">{title}</p><p className="mt-1 text-sm text-slate-600">{detail}</p></div>
            ))}
          </div>
        </Panel>

        <div className="space-y-5">
          <Panel className="p-5"><h2 className="text-lg font-extrabold">위험 알림</h2>{elderAlerts.length ? elderAlerts.map((alert) => <div key={alert.id} className="mt-4 rounded-xl bg-rose-50 p-4"><div className="flex items-center justify-between"><RiskBadge level={alert.level} /><span className="text-xs text-rose-500">{alert.time}</span></div><p className="mt-3 text-sm font-bold text-rose-900">{alert.signal}</p><button className="mt-3 text-sm font-extrabold text-rose-700">알림 처리하기 →</button></div>) : <p className="mt-4 text-sm text-slate-500">열린 알림이 없습니다.</p>}</Panel>
          <Panel className="p-5"><h2 className="text-lg font-extrabold">오늘의 활동</h2><p className="mt-3 font-bold">햇빛 보며 10분 걷기</p><p className="mt-1 text-sm text-slate-500">완료 · 오늘 16:30</p></Panel>
        </div>
      </div>
    </>
  );
}

