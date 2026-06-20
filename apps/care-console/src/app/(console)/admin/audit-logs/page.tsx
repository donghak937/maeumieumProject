import type { Metadata } from "next";

import { PageHeader, Panel, StatusBadge, buttonSecondary } from "@/components/ui";
import { auditLogs } from "@/lib/mock-data";

export const metadata: Metadata = { title: "감사 로그" };

export default function AuditLogsPage() {
  return <><PageHeader eyebrow="Security" title="감사 로그" description="민감정보 접근과 주요 업무 변경 이력을 삭제 없이 확인합니다." actions={<button className={buttonSecondary}>CSV 내보내기</button>} /><Panel className="mb-5 p-4"><div className="grid gap-3 md:grid-cols-4"><input placeholder="사용자 또는 대상 검색" className="h-11 rounded-xl border border-slate-300 px-4" /><select className="h-11 rounded-xl border border-slate-300 px-3"><option>모든 작업</option><option>대상자 조회</option><option>알림 처리</option><option>노트 작성</option></select><input type="date" defaultValue="2026-06-19" className="h-11 rounded-xl border border-slate-300 px-3" /><button className={buttonSecondary}>필터 적용</button></div></Panel><Panel className="overflow-hidden"><div className="overflow-x-auto"><table className="w-full min-w-[820px] text-left text-sm"><thead className="bg-slate-50 text-slate-500"><tr>{["시간", "행위자", "작업", "대상", "IP 주소", "결과"].map((label) => <th key={label} className="px-5 py-4 font-bold">{label}</th>)}</tr></thead><tbody className="divide-y divide-slate-100">{auditLogs.map((log) => <tr key={`${log.time}-${log.action}`}><td className="px-5 py-4 text-slate-500">{log.time}</td><td className="px-5 py-4 font-bold">{log.actor}</td><td className="px-5 py-4 font-mono text-xs text-slate-700">{log.action}</td><td className="px-5 py-4">{log.target}</td><td className="px-5 py-4 text-slate-500">{log.ip}</td><td className="px-5 py-4"><StatusBadge tone="teal">성공</StatusBadge></td></tr>)}</tbody></table></div></Panel></>;
}

