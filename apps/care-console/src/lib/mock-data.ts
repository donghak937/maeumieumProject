export type RiskLevel = "SAFE" | "CAUTION" | "DANGER";

export const elders = [
  {
    id: "1",
    name: "김마음",
    age: 79,
    risk: "DANGER" as RiskLevel,
    response: "응답 완료",
    lastCheckIn: "오늘 09:14",
    worker: "이지은",
    trend: "최근 식사량 감소",
  },
  {
    id: "2",
    name: "박봄순",
    age: 83,
    risk: "CAUTION" as RiskLevel,
    response: "응답 완료",
    lastCheckIn: "오늘 08:52",
    worker: "이지은",
    trend: "수면 어려움 3일",
  },
  {
    id: "3",
    name: "이정호",
    age: 76,
    risk: "SAFE" as RiskLevel,
    response: "미응답",
    lastCheckIn: "어제 09:07",
    worker: "이지은",
    trend: "특이 변화 없음",
  },
  {
    id: "4",
    name: "최영자",
    age: 81,
    risk: "SAFE" as RiskLevel,
    response: "응답 완료",
    lastCheckIn: "오늘 10:03",
    worker: "한수민",
    trend: "활동량 회복",
  },
  {
    id: "5",
    name: "윤길동",
    age: 74,
    risk: "CAUTION" as RiskLevel,
    response: "2일 미응답",
    lastCheckIn: "6월 17일",
    worker: "한수민",
    trend: "연속 미응답",
  },
];

export const alerts = [
  {
    id: "A-2401",
    elderId: "1",
    elder: "김마음",
    level: "DANGER" as RiskLevel,
    time: "오늘 09:18",
    signal: "식사를 못 했고 사라지고 싶다는 표현",
    evidence: "요즘 밥도 못 먹고 그냥 사라지고 싶을 때가 있어.",
    status: "미확인",
    owner: "이지은",
  },
  {
    id: "A-2400",
    elderId: "2",
    elder: "박봄순",
    level: "CAUTION" as RiskLevel,
    time: "오늘 08:57",
    signal: "수면 문제와 외로움",
    evidence: "며칠째 잠이 잘 안 오고 만날 사람도 없어.",
    status: "확인함",
    owner: "이지은",
  },
  {
    id: "A-2398",
    elderId: "5",
    elder: "윤길동",
    level: "CAUTION" as RiskLevel,
    time: "오늘 08:30",
    signal: "연속 미응답",
    evidence: "예정된 안부 응답이 이틀 연속 확인되지 않았습니다.",
    status: "전화 시도",
    owner: "한수민",
  },
];

export const activities = [
  { title: "햇빛 보며 10분 걷기", category: "신체", difficulty: "쉬움", active: true },
  { title: "좋아하는 노래 한 곡 듣기", category: "정서", difficulty: "쉬움", active: true },
  { title: "가족에게 안부 전화하기", category: "관계", difficulty: "보통", active: true },
  { title: "따뜻한 차 마시며 호흡하기", category: "이완", difficulty: "쉬움", active: true },
];

export const auditLogs = [
  { time: "오늘 10:22", actor: "이지은", action: "ALERT_ACKNOWLEDGED", target: "A-2400", ip: "10.0.2.15" },
  { time: "오늘 10:05", actor: "한수민", action: "ELDER_VIEWED", target: "윤길동", ip: "10.0.2.21" },
  { time: "오늘 09:42", actor: "이지은", action: "CARE_NOTE_CREATED", target: "김마음", ip: "10.0.2.15" },
  { time: "오늘 09:20", actor: "시스템", action: "ALERT_CREATED", target: "A-2401", ip: "-" },
];

