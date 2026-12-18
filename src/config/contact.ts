/**
 * ALL contact details for the site live in this one file.
 * Confirmed by the owner on 2026-12-17: every channel below may be public.
 *
 * Rules enforced at build time (see src/layouts/Base.astro):
 * - a shown channel whose value contains "TODO" fails `npm run build`;
 * - a channel with an empty `href` is hidden from the page.
 */
export type ContactChannel = {
  id: 'zalo' | 'messenger' | 'email' | 'linkedin' | 'github';
  label: string;
  /** What the visitor sees, e.g. the address or handle. */
  display: string;
  /** Where the link goes. Empty string hides the channel. */
  href: string;
  show: boolean;
};

export const contact = {
  zalo: {
    id: 'zalo',
    label: 'Zalo',
    display: '0962 490 961',
    href: 'https://zalo.me/0962490961',
    show: true,
  },
  messenger: {
    id: 'messenger',
    label: 'Messenger',
    display: 'nguoitrongkhoaitay',
    href: 'https://m.me/nguoitrongkhoaitay',
    show: true,
  },
  email: {
    id: 'email',
    label: 'Email',
    display: 'hanvthao@gmail.com',
    href: 'mailto:hanvthao@gmail.com',
    show: true,
  },
  linkedin: {
    id: 'linkedin',
    label: 'LinkedIn',
    display: 'linkedin.com/in/thaohan',
    href: 'https://www.linkedin.com/in/thaohan',
    show: true,
  },
  github: {
    id: 'github',
    label: 'GitHub',
    display: 'github.com/potato16',
    href: 'https://github.com/potato16',
    show: true,
  },
} satisfies Record<string, ContactChannel>;

/** The owner's public name, with diacritics. */
export const ownerName = 'Hàn Văn Thạo';
/** ASCII form, only for places that need it (file names, URLs). */
export const ownerNameAscii = 'Han Van Thao';

/**
 * Optional portrait. Put a photo in public/ (portrait, about 800 x 1000) and set
 * the path here, e.g. '/portrait.jpg'. While null, the site shows a name card.
 */
export const ownerPhoto: string | null = null;

const hasTodo = (c: ContactChannel) => /TODO/i.test(c.href) || /TODO/i.test(c.display);

/** Channels shown on the page: switched on and with a real link. */
export const channels: ContactChannel[] = Object.values(contact).filter((c) => c.show && c.href.trim() !== '');

/** Shown channels that still hold a placeholder. The build fails while any exist. */
export const placeholders = channels.filter(hasTodo);
