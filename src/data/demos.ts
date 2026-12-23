/**
 * Sample projects ("Dự án mẫu") shown on the site, with their real screenshots.
 *
 * All are working sample products built for fictional shops:
 *   - Hiên Son, a nail, hair and spa salon (Flutter booking app)
 *   - Nhà Mây, a handmade pottery and candle shop (sales chatbot)
 *   - Tám Lành, a fruit tree nursery (web page and Android app; orders go to a test server only)
 * Shop names, customers, phone numbers and prices in the screenshots are made up.
 *
 * TO CHANGE A SCREENSHOT: put the PNG in src/assets/demos/, import it below and
 * point the screen's `src` at it. Astro turns it into AVIF and WebP at build time.
 * `frame` decides how it is drawn: 'phone' for portrait app shots, 'browser'
 * for desktop web shots.
 *
 * Do not add a `link` until there is something a visitor can really open.
 */
import type { ImageMetadata } from 'astro';
import bookingServices from '../assets/demos/booking-01-services.png';
import bookingSlots from '../assets/demos/booking-02-slot-picker.png';
import bookingTicket from '../assets/demos/booking-04-ticket.png';
import bookingVisit from '../assets/demos/booking-11-owner-visit-sheet.png';
import bookingStats from '../assets/demos/booking-07-owner-stats.png';
import chatReadback from '../assets/demos/chatbot-04-chat-correction-readback.png';
import chatTransfer from '../assets/demos/chatbot-08-bank-transfer-mobile.png';
import chatAdmin from '../assets/demos/chatbot-11-admin-orders-mobile.png';
// Cropped on purpose: the laptop picture to the form, so its words stay readable; the app
// pictures below the status bar, because the frame's round corner cut the clock.
import nurseryForm from '../assets/demos/nursery-01-web-form.png';
import nurseryDate from '../assets/demos/nursery-02-app-date.png';
import nurserySent from '../assets/demos/nursery-03-app-sent.png';

type L = { vi: string; en: string };

export type Screen = {
  src: ImageMetadata;
  frame: 'phone' | 'browser';
  /** Short caption under the screen: what it shows, in shop-owner words. */
  caption: L;
  alt: L;
};

export type Demo = {
  id: string;
  /** A public demo or repository. Leave null until one exists. */
  link: string | null;
  title: L;
  line: L;
  /** Tags a client understands (vi) and the tech (en). */
  tags: { vi: string[]; en: string[] };
  screens: Screen[];
};

/** The screen in the hero phone: the booking app's first screen. */
export const heroScreen: Pick<Screen, 'src' | 'alt'> = {
  src: bookingServices,
  alt: {
    vi: 'App đặt lịch Hiên Son (tiệm mẫu): danh sách dịch vụ sơn gel, đắp bột, chăm sóc móng chân, có giá và thời lượng, lọc theo Móng, Tóc, Spa',
    en: 'Hiên Son booking app (sample salon): list of nail, hair and spa services with prices and durations',
  },
};

export const demos: Demo[] = [
  {
    id: 'booking-app',
    link: null,
    title: { vi: 'App đặt lịch cho tiệm móng, tóc, spa', en: 'Booking app for a salon' },
    line: {
      vi: 'Tiệm mẫu Hiên Son. Khách tự đặt giờ trên điện thoại, chủ tiệm quản lý lịch và doanh thu trong cùng app.',
      en: 'Sample salon Hiên Son: clients book by phone; the owner runs the day.',
    },
    tags: { vi: ['Android', 'iPhone'], en: ['Flutter', 'Android', 'iOS'] },
    screens: [
      {
        src: bookingSlots,
        frame: 'phone',
        caption: { vi: 'Chỉ hiện giờ còn trống, không trùng lịch', en: 'Free slots only, no double bookings' },
        alt: {
          vi: 'Màn hình chọn ngày giờ: giờ đã có khách bị gạch, khách chọn 18:00 thứ Sáu 18/12',
          en: 'Slot picker: taken times are struck out, the customer picks 18:00 on Friday 18/12',
        },
      },
      {
        src: bookingTicket,
        frame: 'phone',
        caption: { vi: 'Vé hẹn có nút gọi tiệm, Zalo, chỉ đường', en: 'Ticket with call and Zalo' },
        alt: {
          vi: 'Vé lịch hẹn 18:00–18:45: dịch vụ sơn gel tay, người làm, giá 180.000đ, mã hẹn, nút Chỉ đường, Gọi tiệm, Zalo, Thêm vào lịch',
          en: 'Booking ticket 18:00–18:45 with service, staff, price, booking code and buttons for directions, call, Zalo and calendar',
        },
      },
      {
        src: bookingVisit,
        frame: 'phone',
        caption: { vi: 'Chủ tiệm gọi, nhắn Zalo, bấm “Khách đã đến”', en: 'Owner checks customers in' },
        alt: {
          vi: 'Lịch tiệm hôm nay, mở một lượt hẹn: tên và số điện thoại khách, nút Gọi, Zalo và Khách đã đến',
          en: 'Today’s salon schedule with one booking open: customer name and phone, Call, Zalo and Checked-in buttons',
        },
      },
      {
        src: bookingStats,
        frame: 'phone',
        caption: { vi: 'Doanh thu theo ngày, dịch vụ và người làm', en: 'Revenue by service and staff' },
        alt: {
          vi: 'Thống kê tuần: tổng đã thu, số lượt xong, lượt đặt, không đến, biểu đồ doanh thu theo ngày và doanh thu theo dịch vụ',
          en: 'Weekly stats: revenue, completed, booked and no-show counts, a daily revenue chart and revenue by service',
        },
      },
    ],
  },
  {
    id: 'shop-chatbot',
    link: null,
    title: { vi: 'Chatbot bán hàng cho shop online', en: 'Sales chatbot for an online shop' },
    line: {
      vi: 'Shop mẫu Nhà Mây. Bot trả lời từ dữ liệu của shop, nhận đơn ngay trong khung chat. Câu nào không biết, bot báo chủ shop qua Telegram.',
      en: 'Sample shop Nhà Mây: answers from shop data, takes orders, hands the rest to the owner on Telegram.',
    },
    tags: { vi: ['Website', 'Telegram'], en: ['Claude API', 'Web', 'Telegram'] },
    screens: [
      {
        src: chatReadback,
        frame: 'browser',
        caption: { vi: 'Khách sửa số điện thoại, bot đọc lại đơn, chỉ chốt khi khách xác nhận', en: 'Reads the order back, saves it only after Confirm' },
        alt: {
          vi: 'Trang shop Nhà Mây với khung chat: khách sửa số điện thoại, bot đọc lại đơn gồm nến thơm và hộp quà, tổng 604.000đ, chờ khách xác nhận',
          en: 'Nhà Mây shop page with the chat open: the customer corrects a phone number and the bot reads back the order, 604.000đ, waiting for confirmation',
        },
      },
      {
        src: chatTransfer,
        frame: 'phone',
        caption: { vi: 'Thẻ chuyển khoản kèm mã đơn (bản demo)', en: 'Bank transfer card (demo)' },
        alt: {
          vi: 'Khung chat trên điện thoại: thẻ chuyển khoản minh hoạ với số tiền 424.000đ, nội dung là mã đơn và mã QR, ghi rõ là bản demo, đừng chuyển tiền',
          en: 'Chat on a phone: an illustrative bank transfer card with amount, order code and QR, clearly marked as a demo',
        },
      },
      {
        src: chatAdmin,
        frame: 'phone',
        caption: { vi: 'Chủ shop xem đơn, tải file cho Google Sheets', en: 'Owner sees orders, exports CSV' },
        alt: {
          vi: 'Trang quản trị trên điện thoại: số đơn hôm nay và 7 ngày qua, nút tải file CSV, danh sách đơn có tên, số điện thoại, địa chỉ và trạng thái',
          en: 'Admin page on a phone: orders today and in the last 7 days, CSV download, and the order list with status',
        },
      },
    ],
  },
  {
    id: 'nursery-orders',
    link: null,
    title: { vi: 'Trang web và app đặt cây giống', en: 'Web page and app for ordering trees' },
    line: {
      vi: 'Trại mẫu Tám Lành. Trang web và app chung một thiết kế. Gửi không được thì chữ đã ghi vẫn còn, kèm nút gọi trại. Bản mẫu chỉ gửi đơn tới máy chủ thử.',
      en: 'Sample nursery Tám Lành: one design for web and app. If sending fails, nothing typed is lost and a call button appears. Orders go to a test server.',
    },
    tags: { vi: ['Website', 'Android'], en: ['Web', 'Kotlin', 'Android'] },
    screens: [
      {
        src: nurseryForm,
        frame: 'browser',
        caption: { vi: 'Số cây được đọc lại bằng chữ, gõ dư số 0 là thấy ngay', en: 'The number of trees is repeated in words, so a zero too many shows' },
        alt: {
          vi: 'Phần đặt cây trên trang web Tám Lành: ô sầu riêng ghi 200, bên dưới có chữ “hai trăm cây”; nhánh cây đã ghép bằng dây xanh, chỗ chưa điền số điện thoại còn hở trên thân cây',
          en: 'Order form on the Tám Lành web page: 200 durian trees with “two hundred trees” in Vietnamese words below; answered questions are bound on the drawn tree, the missing phone number is an open cut',
        },
      },
      {
        src: nurseryDate,
        frame: 'phone',
        caption: { vi: 'Ngày dương có kèm ngày âm lịch', en: 'Lunar date beside the solar one' },
        alt: {
          vi: 'App đặt cây: giao về Xã Cái Bè, ngày 9 tháng 1, bên dưới ghi Thứ Bảy 9/1/2027 và âm lịch mùng 2 tháng Chạp, số điện thoại ví dụ, nút Gửi yêu cầu đặt cây',
          en: 'Order app: delivery place, 9 January with the weekday and the lunar date below, a sample phone number and the send button',
        },
      },
      {
        src: nurserySent,
        frame: 'phone',
        caption: { vi: 'Gửi xong, đọc lại được đơn', en: 'After sending, the order again' },
        alt: {
          vi: 'App báo “Đã gửi, trại sẽ gọi lại”, bên dưới là đơn: 200 cây sầu riêng, 50 cây bưởi da xanh, giao về Xã Cái Bè',
          en: 'App screen saying the order was sent and the nursery will call back, with the order below: 200 durian and 50 pomelo trees and the delivery place',
        },
      },
    ],
  },
];

/** Work in progress, shown as one plain line under the demos. Set to null to hide. */
export const nextUp: L | null = {
  vi: 'Đang làm thêm: tự động gom đơn từ Facebook, Zalo và website về một Google Sheet.',
  en: 'Next: orders from every channel into one Google Sheet.',
};
