import type { Metadata } from "next";

import { PageHeader, Panel, StatusBadge, buttonPrimary } from "@/components/ui";

export const metadata: Metadata = { title: "사용자 관리" };

export default function UsersPage() {
  const users = [["이지은", "worker@maeum.org", "사회복지사", "담당 24명", "활성"], ["한수민", "sumin@maeum.org", "사회복지사", "담당 18명", "활성"], ["정관리", "admin@maeum.org", "기관 관리자", "-", "활성"], ["오휴직", "leave@maeum.org", "사회복지사", "담당 0명", "중지"]];
  return <><PageHeader eyebrow="Institution Admin" title="사용자 관리" description="기관 내 사용자와 담당 대상자 배정을 관리합니다." actions={<button className={buttonPrimary}>＋ 사용자 초대</button>} /><Panel className="overflow-hidden"><div className="overflow-x-auto"><table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-slate-50 text-slate-500"><tr>{["이름", "이메일", "권한", "배정", "상태", ""].map((label) => <th key={label} className="px-5 py-4 font-bold">{label}</th>)}</tr></thead><tbody className="divide-y divide-slate-100">{users.map((user) => <tr key={user[1]}>{user.map((cell, index) => <td key={index} className="px-5 py-4">{index === 4 ? <StatusBadge tone={cell === "활성" ? "teal" : "slate"}>{cell}</StatusBadge> : <span className={index === 0 ? "font-extrabold" : "text-slate-600"}>{cell}</span>}</td>)}<td className="px-5 py-4"><button className="font-bold text-teal-700">관리</button></td></tr>)}</tbody></table></div></Panel></>;
}

