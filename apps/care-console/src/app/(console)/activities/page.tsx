import type { Metadata } from "next";

import { PageHeader, Panel, StatusBadge, buttonPrimary, buttonSecondary } from "@/components/ui";
import { activities } from "@/lib/mock-data";

export const metadata: Metadata = { title: "활동 카드" };

export default function ActivitiesPage() {
  return (
    <>
      <PageHeader eyebrow="Activity Cards" title="활동 카드" description="대상자에게 가볍고 구체적인 일상 활동을 처방하고 완료 결과를 확인합니다." actions={<button className={buttonPrimary}>＋ 새 활동 카드</button>} />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {activities.map((activity, index) => (
          <Panel key={activity.title} className="overflow-hidden">
            <div className={`grid h-32 place-items-center text-5xl ${["bg-orange-50", "bg-violet-50", "bg-blue-50", "bg-emerald-50"][index]}`}>{["↗", "♫", "☎", "◌"][index]}</div>
            <div className="p-5"><div className="flex items-center gap-2"><StatusBadge tone="teal">{activity.category}</StatusBadge><StatusBadge>{activity.difficulty}</StatusBadge></div><h2 className="mt-4 text-lg font-extrabold">{activity.title}</h2><p className="mt-2 text-sm leading-6 text-slate-500">음성 설명과 쉬운 단계 안내가 포함된 활동입니다.</p><button className={`${buttonSecondary} mt-5 w-full`}>대상자에게 처방</button></div>
          </Panel>
        ))}
      </div>
      <Panel className="mt-6 overflow-hidden"><div className="border-b border-slate-200 p-5"><h2 className="text-lg font-extrabold">최근 활동 처방</h2></div><div className="overflow-x-auto"><table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-slate-50 text-slate-500"><tr>{["대상자", "활동", "처방일", "상태", "피드백"].map((label) => <th key={label} className="px-5 py-3 font-bold">{label}</th>)}</tr></thead><tbody className="divide-y divide-slate-100">{[["김마음", "햇빛 보며 10분 걷기", "오늘", "완료", "좋았어요"], ["박봄순", "좋아하는 노래 듣기", "오늘", "대기", "-"], ["이정호", "가족에게 안부 전화하기", "어제", "어려움", "전화 연결이 어려움"]].map((row) => <tr key={row.join()}>{row.map((cell, index) => <td key={index} className="px-5 py-4">{index === 3 ? <StatusBadge tone={cell === "완료" ? "teal" : cell === "어려움" ? "amber" : "slate"}>{cell}</StatusBadge> : cell}</td>)}</tr>)}</tbody></table></div></Panel>
    </>
  );
}

