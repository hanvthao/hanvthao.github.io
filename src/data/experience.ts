/**
 * Kinds of apps the owner has built, by field. No employer or product names,
 * no dates that point to one company, and no figures from those companies' apps.
 */
export type Area = {
  /** Main languages and frameworks, one per line in the mono column. */
  stack: string[];
  title: { vi: string; en: string };
  role: { vi: string; en: string };
  line: { vi: string; en: string };
};

export const areas: Area[] = [
  {
    stack: ['Kotlin', 'Android'],
    title: { vi: 'App giao hàng', en: 'Delivery apps' },
    role: { vi: 'Lập trình viên Android', en: 'Android developer' },
    line: {
      vi: 'Bản đồ, theo dõi đơn, thanh toán. Sửa văng app, mở app nhanh hơn.',
      en: 'Maps, order tracking, payments, crash fixes, faster start-up.',
    },
  },
  {
    stack: ['Flutter', 'React Native'],
    title: { vi: 'App thương mại điện tử', en: 'E-commerce apps' },
    role: { vi: 'Lập trình viên app', en: 'Mobile engineer' },
    line: {
      vi: 'Cho người bán lẻ: bán hàng, nhập hàng, đăng lên Facebook, TikTok.',
      en: 'Seller apps: sales, restocking, Facebook and TikTok posts.',
    },
  },
  {
    stack: ['Flutter'],
    title: { vi: 'App gọi video', en: 'Video-call apps' },
    role: { vi: 'Lập trình viên app', en: 'Flutter developer' },
    line: {
      vi: 'Làm mờ và thay nền khi gọi video, để máy không bị nóng.',
      en: 'GPU video-call backgrounds that keep phones cool.',
    },
  },
  {
    stack: ['Java', 'Android'],
    title: { vi: 'Game di động', en: 'Mobile games' },
    role: { vi: 'Lập trình viên Android', en: 'Android developer' },
    line: {
      vi: 'Game Android viết bằng Java.',
      en: 'Android games in Java.',
    },
  },
];
