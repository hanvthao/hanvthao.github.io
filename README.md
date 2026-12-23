# Website portfolio và dịch vụ freelance (Hàn Văn Thạo)

*English below.*

## Đây là gì

Trang web giới thiệu dịch vụ freelance: làm app Android/iPhone, landing page, chatbot bán hàng, tự động hoá công việc và sửa app hay văng, chạy chậm. Đây là đường link gửi cho khách trên Facebook, Freelancer.com và Upwork. Tiếng Việt là mặc định (`/`), tiếng Anh ở `/en/`.

## Khách hàng thấy gì

1. Lời hứa chính và nút **Nhắn Zalo** / **Nhắn Messenger**, kèm hai nhãn: 8+ năm làm app (Android, Flutter, React Native) và giá chatbot từ 5 triệu. Trang tiếng Anh để email lên trước.
2. Năm dịch vụ. "Sửa app hay văng, chạy chậm" là ô lớn nhất, kể ngắn "bạn gửi gì, bạn nhận gì".
3. Vì sao chọn tôi: thẻ tên (không cần ảnh), từng làm cho công ty lớn, hiểu người bán hàng, làm cùng AI để bạn trả ít giờ công hơn.
4. Ba sản phẩm mẫu chạy thật, có ảnh chụp màn hình thật: app đặt lịch cho tiệm Hiên Son (không trùng lịch, chủ tiệm gọi/Zalo và bấm "Khách đã đến", doanh thu theo dịch vụ và người làm), chatbot bán hàng cho shop Nhà Mây (đọc lại đơn và chỉ chốt khi khách xác nhận, sửa đơn bằng lời thường, thẻ chuyển khoản minh hoạ, báo chủ shop qua Telegram), trang web và app Android đặt cây cho trại cây giống Tám Lành (số cây đọc lại bằng chữ, ngày âm lịch, gửi lỗi không mất chữ; đơn chỉ gửi tới máy chủ thử). Một dòng chữ cho việc đang làm thêm. Ảnh trong khung điện thoại ở đầu trang cũng là app đặt lịch thật.
5. Các loại app đã làm: giao hàng, thương mại điện tử, gọi video, game. Không ghi tên công ty.
6. Bốn bước làm việc.
7. Bảng giá khởi điểm (chủ trang đã duyệt ngày 17/12/2026, giá landing page ngày 23/12/2026).
8. Sáu câu hỏi thường gặp.
9. Liên hệ: Zalo, Messenger, email, LinkedIn, GitHub.

Trên điện thoại, khi kéo qua phần đầu trang, một thanh nút Zalo/Messenger hiện ở cuối màn hình. Thanh này ẩn đi khi tới phần liên hệ, vì ở đó đã có nút.

## Công nghệ

- [Astro](https://astro.build) 7, xuất ra file tĩnh trong `dist/`. Không có JavaScript framework phía trình duyệt, chỉ vài dòng script nhỏ.
- Font Be Vietnam Pro và DM Mono, tự host qua Fontsource.
- Đăng trên GitHub Pages tại https://hanvthao.github.io/ (repo công khai `hanvthao/hanvthao.github.io` chỉ chứa thư mục `website/`). Cách đăng và cập nhật: xem `DEPLOY.md`.

## Chạy thử

```sh
cd website
npm install
npm run dev              # http://localhost:4321
npm run build            # xuất ra dist/
npm run preview          # xem bản build
npm run check:contacts   # kiểm tra thông tin liên hệ còn chữ TODO không
```

`npm run build` sẽ **báo lỗi và dừng** nếu một kênh liên hệ đang hiện mà còn chữ TODO. Kênh nào chưa có thông tin thì đặt `show: false` hoặc để `href` trống, trang sẽ ẩn kênh đó.

Địa chỉ mặc định là `https://hanvthao.github.io/` (trong `astro.config.mjs`). Chỉ cần đặt `SITE_URL` (và `BASE_PATH` nếu là project site) khi đổi sang địa chỉ khác.

## Sửa nội dung ở đâu

| Nội dung | File |
| --- | --- |
| Zalo, Messenger, email, LinkedIn, GitHub, tên hiển thị, ảnh chân dung | `src/config/contact.ts` (một file duy nhất) |
| Bảng giá, điều khoản thanh toán, số ngày hỗ trợ | `src/data/pricing.ts` |
| Dự án mẫu, ảnh chụp màn hình, dữ liệu cửa hàng giả lập | `src/data/demos.ts` |
| Kinh nghiệm làm việc | `src/data/experience.ts` |
| Toàn bộ chữ trên trang (Việt và Anh) | `src/i18n/copy.ts` |
| Màu, font, khoảng cách | `src/styles/tokens.css`, `src/styles/site.css`, xem `DESIGN.md` |

**Đổi ảnh chụp màn hình dự án mẫu:** chép file PNG vào `src/assets/demos/`, import nó ở đầu `src/data/demos.ts` rồi trỏ `src` của màn hình đó tới file mới. `frame: 'phone'` cho ảnh app dọc, `'browser'` cho ảnh website ngang. Astro tự đổi sang AVIF (WebP dự phòng) và cắt cỡ khi build. Ảnh ở khung điện thoại đầu trang là `heroScreen` trong cùng file. Chỉ điền `link` khi đã có trang thật để khách mở. Dòng "Đang làm thêm" nằm ở `nextUp`.

**Thêm ảnh chân dung (tuỳ chọn):** chép ảnh vào `public/` rồi đặt `ownerPhoto = '/ten-anh.jpg'` trong `src/config/contact.ts`. Ảnh hiện trên thẻ tên. Khi để `null`, thẻ tên chỉ có chữ.

**Ảnh chia sẻ (Open Graph) và favicon:** `npm run og` tạo lại `public/og-image.png`, `og-image-en.png`, `favicon-32.png`, `apple-touch-icon.png`.

## Ảnh chụp màn hình

| | Tiếng Việt | English |
| --- | --- | --- |
| Desktop 1440px | ![](docs/screenshots/desktop-vi.png) | ![](docs/screenshots/desktop-en.png) |
| Desktop 1280px | ![](docs/screenshots/desktop-1280-vi.png) | ![](docs/screenshots/desktop-1280-en.png) |
| Điện thoại 390px | ![](docs/screenshots/mobile-vi.png) | ![](docs/screenshots/mobile-en.png) |

Ảnh cả trang: `docs/screenshots/*-full.png`. Chụp lại: chạy `npm run preview`, rồi `npm run screenshots`.

Không dùng ảnh stock nào. Hình trên trang là ảnh chụp từ ba sản phẩm mẫu. "Hiên Son", "Nhà Mây" và "Tám Lành" là cửa hàng tưởng tượng; tên khách, số điện thoại và giá trong ảnh đều là ví dụ.

---

# Freelance portfolio and services website (Hàn Văn Thạo)

## What it is

The site a client gets sent from Facebook, Freelancer.com or Upwork. It sells five kinds of work: Android and iOS apps, landing pages, sales chatbots, workflow automation, and fixing crashing or slow apps. Vietnamese is the default (`/`); English is at `/en/`.

## What a client sees

1. One promise with **Zalo** / **Messenger** buttons on the Vietnamese page (**Email** / **LinkedIn** on the English page), plus two labels: 8+ years building apps (Android, Flutter, React Native) and the sales chatbot starting price.
2. Five services. Fixing apps is the largest tile, with a short "you send / you get" story.
3. Why me: a name card (no photo needed), work for large companies, retail experience, and working with AI so clients pay for fewer hours.
4. Three working sample products with real screenshots: a booking app for the fictional salon Hiên Son, a sales chatbot for the fictional shop Nhà Mây, and a web page and Android app for ordering trees from the fictional nursery Tám Lành (its orders go to a test server only). One line says what is being built next. The hero phone also shows the real booking app.
5. The kinds of apps built (delivery, e-commerce, video call, games), with no company names.
6. Four steps of working together.
7. Starting prices in VND, approved by the owner on 2026-12-17 (landing page 2026-12-23), with an approximate USD figure on the English page.
8. Six FAQs.
9. Contact: Zalo, Messenger, email, LinkedIn, GitHub.

On phones, a Zalo/Messenger dock appears once the hero scrolls away and hides again while the contact section's buttons are on screen.

## Tech

Astro 7, static output in `dist/`, no client framework. Be Vietnam Pro and DM Mono self-hosted via Fontsource. Published on GitHub Pages at https://hanvthao.github.io/ from a public repo that holds only this folder; see `DEPLOY.md`. The build also emits `404.html`, `sitemap.xml` and `robots.txt`.

## Run it

```sh
cd website
npm install
npm run dev              # http://localhost:4321
npm run build            # static files in dist/
npm run preview          # serve the build
npm run check:contacts   # report any contact value that still says TODO
```

`npm run build` **fails** if a shown contact channel still contains TODO. To hide a channel, set `show: false` or leave its `href` empty.

`astro.config.mjs` defaults to `https://hanvthao.github.io` with base `/`. Set `SITE_URL` (and `BASE_PATH` for a project site) only if the address changes.

## Where to edit

Contacts, display name and the optional portrait (`ownerPhoto`) in `src/config/contact.ts`; prices and terms in `src/data/pricing.ts`; demos, their screenshots and the "next" line in `src/data/demos.ts`; kinds of apps built in `src/data/experience.ts` (never put employer or product names or their figures on the site); all page text in `src/i18n/copy.ts`; design tokens in `src/styles/` (see `DESIGN.md`).

To change a demo screenshot, put the PNG in `src/assets/demos/`, import it in `src/data/demos.ts` and point that screen's `src` at it (`frame: 'phone'` or `'browser'`; the hero phone is `heroScreen`). Astro outputs AVIF with a WebP fallback at build time. Add a `link` only when there is something real to open. `npm run og` regenerates the share image and icons.

## Screenshots

See the table above, or `docs/screenshots/`.

No stock photos are used. The pictures are screenshots of the three sample products; the shops, customers and prices in them are fictional.

## Checks run

- `npm run build`: 2 pages built, no warnings. `npm run check:contacts`: all contact values filled in.
- Lighthouse 12, mobile: Vietnamese page 96 / 100 / 100 / 100, English page 97 / 100 / 100 / 100 (performance, accessibility, best practices, SEO).
- Hallmark `sloplint --render` on both pages: 0 FAIL, 0 WARN (5 dismissed with reasons in the stamp at the top of `src/styles/site.css`).
