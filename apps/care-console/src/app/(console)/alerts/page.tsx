import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader, Panel, RiskBadge, StatusBadge, buttonPrimary, buttonSecondary } from "@/components/ui";
import { alerts } from "@/lib/mock-data";

export const metadata: Metadata = { title: "위험 알림" };

export default function AlertsPage() {
  return (
    <>
      <PageHeader eyebrow="Alerts" title="위험 알림" description="AI 분석은 판단을 보조합니다. 최종 확인과 조치는 사회복지사가 직접 수행합니다." />
      <div className="mb-5 flex flex-wrap gap-2"><button className={buttonPrimary}>열린 알림 3</button><button className={buttonSecondary}>미확인 1</button><button className={buttonSecondary}>처리 중 1</button><button className={buttonSecondary}>해결 완료</button></div>
      <div className="space-y-4">
        {alerts.map((alert) => (
          <Panel key={alert.id} className="p-5">
            <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2"><RiskBadge level={alert.level} /><StatusBadge tone={alert.status === "미확인" ? "rose" : "slate"}>{alert.status}</StatusBadge><span className="text-xs font-bold text-slate-400">{alert.id} · {alert.time}</span></div>
                <div className="mt-4 flex items-baseline gap-3"><Link href={`/elders/${alert.elderId}`} className="text-xl font-extrabold text-slate-950 hover:text-teal-700">{alert.elder}</Link><span className="text-sm text-slate-500">담당 {alert.owner}</span></div>
                <p className="mt-3 font-bold text-slate-800">감지 신호: {alert.signal}</p>
                <blockquote className="mt-3 rounded-xl bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-600">근거 문장 · “{alert.evidence}”</blockquote>
              </div>
              <div className="flex flex-wrap gap-2 xl:max-w-sm xl:justify-end"><button className={buttonSecondary}>확인함</button><button className={buttonSecondary}>전화 시도</button><button className={buttonSecondary}>방문 필요</button><button className={buttonPrimary}>해결 완료</button></div>
            </div>
          </Panel>
        ))}
      </div>
    </>
  );
}

