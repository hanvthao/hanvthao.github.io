/**
 * Prices and terms, approved by the owner on 2026-12-17; the landing page price on 2026-12-23.
 * All prices are "starting from" in VND.
 * The USD figure on the English page is derived from `usdRate` below.
 */

/** Rough rate used only to show "≈ $…" on the English page. */
export const usdRate = 25_000;

export type Package = {
  id: string;
  /** Lowest price, in VND. */
  from: number;
  /** Typical upper end, in VND. */
  typicalTo: number;
  name: { vi: string; en: string };
  scope: { vi: string; en: string };
  time: { vi: string; en: string };
  tint: 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';
};

/**
 * Landing page: approved as a "from" price only, so the usual range and the time
 * say in words that they depend on the job. Small web apps have no list price.
 */
export const landing = {
  id: 'landing',
  from: 2_000_000,
  name: { vi: 'Landing page', en: 'Landing page' },
  scope: {
    vi: 'Một trang giới thiệu, xem tốt trên điện thoại.',
    en: 'One page that works well on phones.',
  },
  typical: { vi: 'Tuỳ nội dung', en: 'Depends on content' },
  time: { vi: 'Hẹn khi báo giá', en: 'Set in the quote' },
};

export const packages: Package[] = [
  {
    id: 'fix',
    from: 3_000_000,
    typicalTo: 15_000_000,
    name: { vi: 'Sửa app crash, chạy chậm', en: 'Fix a crashing app' },
    scope: {
      vi: 'Tìm lỗi gốc từ log, sửa, đo lại.',
      en: 'Root cause, fix, measure again.',
    },
    time: { vi: '3 đến 10 ngày', en: '3 to 10 days' },
    tint: 'thu',
  },
  {
    id: 'automation',
    from: 3_000_000,
    typicalTo: 12_000_000,
    name: { vi: 'Tự động hoá công việc', en: 'Automation' },
    scope: {
      vi: 'Một quy trình, ví dụ gom đơn về Google Sheets.',
      en: 'One workflow, e.g. orders into Sheets.',
    },
    time: { vi: '1 đến 2 tuần', en: '1 to 2 weeks' },
    tint: 'wed',
  },
  {
    id: 'chatbot',
    from: 5_000_000,
    typicalTo: 20_000_000,
    name: { vi: 'Chatbot bán hàng, chăm sóc khách', en: 'Sales chatbot' },
    scope: {
      vi: 'Một kênh chat, trả lời theo dữ liệu shop.',
      en: 'One channel, answers from your data.',
    },
    time: { vi: '1 đến 3 tuần', en: '1 to 3 weeks' },
    tint: 'fri',
  },
  {
    id: 'app',
    from: 25_000_000,
    typicalTo: 80_000_000,
    name: { vi: 'App Android và iOS', en: 'Android and iOS app' },
    scope: {
      vi: 'Flutter, trang quản lý, đưa lên hai chợ app.',
      en: 'Flutter, admin page, both stores.',
    },
    time: { vi: '4 đến 10 tuần', en: '4 to 10 weeks' },
    tint: 'tue',
  },
];

/** Terms quoted in the FAQ and the process steps. */
export const terms = {
  /** Free bug fixing after hand-over, in days. */
  supportDays: 30,
  /** Monthly maintenance, starting from, in VND. */
  maintenanceFrom: 1_500_000,
  /** Payment split for projects. */
  deposit: 30,
  midpoint: 40,
  final: 30,
  /** Jobs under this amount are paid 50% up front, 50% on hand-over. */
  smallJobLimit: 5_000_000,
};

export function vnd(n: number): string {
  return n.toLocaleString('vi-VN').replace(/,/g, '.') + 'đ';
}

/** "3 triệu" / "VND 3M" for headline prices. */
export function trieu(n: number, lang: 'vi' | 'en'): string {
  const m = n / 1_000_000;
  const s = Number.isInteger(m) ? String(m) : m.toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-US');
  return lang === 'vi' ? `${s} triệu` : `VND ${s}M`;
}

export function usd(n: number): string {
  const v = Math.round(n / usdRate / 10) * 10;
  return '$' + v.toLocaleString('en-US');
}

/** "3 đến 15 triệu" / "3M to 15M". */
export function range(from: number, to: number, lang: 'vi' | 'en'): string {
  const m = (n: number) => { const v = n / 1_000_000; return Number.isInteger(v) ? String(v) : v.toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-US'); };
  return lang === 'vi' ? `${m(from)} đến ${m(to)} triệu` : `${m(from)}M to ${m(to)}M`;
}
