import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader, Panel, RiskBadge, StatusBadge, buttonPrimary } from "@/components/ui";
import { elders } from "@/lib/mock-data";

export const metadata: Metadata = { title: "대상자" };

export default function EldersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Elders"
        title="돌봄 대상자"
        description="담당 대상자의 오늘 응답과 최근 상태 변화를 빠르게 찾습니다."
        actions={<button className={buttonPrimary}>＋ 대상자 등록</button>}
      />
      <Panel className="mb-5 p-4">
        <div className="grid gap-3 md:grid-cols-[1.5fr_repeat(3,0.7fr)]">
          <input aria-label="이름 검색" placeholder="이름 검색" className="h-11 rounded-xl border border-slate-300 px-4 outline-none focus:border-teal-600" />
          <select aria-label="위험 단계" className="h-11 rounded-xl border border-slate-300 px-3"><option>모든 위험 단계</option><option>위험</option><option>주의</option><option>안전</option></select>
          <select aria-label="응답 여부" className="h-11 rounded-xl border border-slate-300 px-3"><option>모든 응답 상태</option><option>응답 완료</option><option>미응답</option></select>
          <select aria-label="담당자" className="h-11 rounded-xl border border-slate-300 px-3"><option>모든 담당자</option><option>이지은</option><option>한수민</option></select>
        </div>
      </Panel>
      <Panel className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50 text-xs tracking-wide text-slate-500 uppercase">
              <tr>{["대상자", "위험 단계", "오늘 응답", "최근 안부", "최근 변화", "담당자", ""].map((label) => <th key={label} className="px-5 py-4 font-bold">{label}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {elders.map((elder) => (
                <tr key={elder.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4"><div className="font-extrabold">{elder.name}</div><div className="text-sm text-slate-500">만 {elder.age}세</div></td>
                  <td className="px-5 py-4"><RiskBadge level={elder.risk} /></td>
                  <td className="px-5 py-4"><StatusBadge tone={elder.response.includes("미응답") ? "amber" : "teal"}>{elder.response}</StatusBadge></td>
                  <td className="px-5 py-4 text-sm text-slate-600">{elder.lastCheckIn}</td>
                  <td className="px-5 py-4 text-sm font-medium text-slate-700">{elder.trend}</td>
                  <td className="px-5 py-4 text-sm text-slate-600">{elder.worker}</td>
                  <td className="px-5 py-4"><Link href={`/elders/${elder.id}`} className="font-bold text-teal-700 hover:text-teal-900">상세 보기 →</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}

