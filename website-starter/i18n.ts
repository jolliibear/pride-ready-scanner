// Pride Ready Scanner website translation starter.
// Language choice is explicit; missing keys fall back to English.
export const supportedLocales = ["th", "en", "zh-CN", "ja"] as const;
export type Locale = (typeof supportedLocales)[number];
export const defaultLocale: Locale = "th";

export const messages = {
  th: {
    title: "Pride Ready Scanner",
    subtitle: "ตรวจความพร้อมของธุรกิจในการต้อนรับผู้ใช้บริการ LGBTQ+",
    start: "เริ่มประเมิน",
    signIn: "เข้าสู่ระบบ",
    evidence: "ข้อค้นพบพร้อมหลักฐาน",
    actions: "แผนปรับปรุงที่นำไปใช้ได้",
    review: "ส่งให้ผู้เชี่ยวชาญตรวจทาน",
    disclaimer: "ผลประเมินเป็นข้อเสนอเพื่อการพัฒนา ไม่ใช่ใบรับรอง",
  },
  en: {
    title: "Pride Ready Scanner",
    subtitle: "Review your business readiness to welcome LGBTQ+ visitors",
    start: "Start a review",
    signIn: "Sign in",
    evidence: "Evidence-linked findings",
    actions: "Practical improvement plan",
    review: "Request expert review",
    disclaimer: "Findings support improvement and are not a certification",
  },
  "zh-CN": {
    title: "Pride Ready Scanner",
    subtitle: "评估企业接待 LGBTQ+ 访客的服务准备情况",
    start: "开始评估",
    signIn: "登录",
    evidence: "有证据支持的发现",
    actions: "可执行的改进计划",
    review: "申请专家审核",
    disclaimer: "评估结果仅用于改进，不构成认证",
  },
  ja: {
    title: "Pride Ready Scanner",
    subtitle: "LGBTQ+の旅行者を迎えるための事業者の対応状況を確認",
    start: "評価を始める",
    signIn: "ログイン",
    evidence: "根拠に基づく確認結果",
    actions: "実行可能な改善計画",
    review: "専門家レビューを依頼",
    disclaimer: "結果は改善を支援するもので、認証ではありません",
  },
} as const;

export function normalizeLocale(value: string | null | undefined): Locale {
  if (value && (supportedLocales as readonly string[]).includes(value)) return value as Locale;
  return defaultLocale;
}
export function t(locale: Locale, key: keyof typeof messages.en): string {
  return messages[locale]?.[key] ?? messages.en[key];
}
