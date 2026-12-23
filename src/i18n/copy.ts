import { terms, trieu, usd } from '../data/pricing';

export type Lang = 'vi' | 'en';

const t = terms;

export const copy = {
  vi: {
    htmlLang: 'vi',
    title: 'Hàn Văn Thạo: làm app, chatbot và tự động hoá cho cửa hàng nhỏ',
    description:
      'Hàn Văn Thạo, 8 năm làm app ở TP.HCM. Làm app Android/iOS, chatbot bán hàng và tự động hoá cho shop, spa, quán ăn: nhanh, gọn, giá hợp lý nhờ làm cùng AI.',
    skip: 'Bỏ qua, đến nội dung',
    banner: 'Đang nhận dự án mới. Tư vấn miễn phí qua Zalo.',
    nav: { services: 'Dịch vụ', work: 'Dự án mẫu', prices: 'Bảng giá', faq: 'Hỏi đáp', contact: 'Liên hệ' },
    langSwitch: { label: 'English', short: 'EN', href: 'en/', hreflang: 'en' },
    menu: 'Mở menu',
    hero: {
      h1: 'App, chatbot và tự động hoá cho cửa hàng nhỏ',
      lead: 'Cho shop, spa, quán ăn và doanh nghiệp nhỏ: nhanh, gọn, giá hợp lý nhờ làm cùng AI.',
      primary: 'Nhắn Zalo',
      secondary: 'Nhắn Messenger',
      note: 'Trả lời trong ngày. Tư vấn không tính phí.',
      label1Title: 'Làm app di động từ 2017',
      label1Figure: '8+ năm',
      label1Unit: 'Android, Flutter, React Native',
      label2Title: 'Chatbot bán hàng',
      label2Figure: `Từ ${trieu(5_000_000, 'vi')}`,
      label2Unit: 'báo giá cố định trước khi làm',
      stamp: 'Làm ở công ty lớn',
    },
    services: {
      h2: 'Năm việc tôi nhận làm',
      lead: 'Việc nào cũng có giá khởi điểm rõ ràng ở bảng giá bên dưới.',
      items: [
        {
          id: 'fix',
          title: 'Sửa app hay văng, chạy chậm',
          line: 'Việc tôi làm giỏi nhất. App cũ do ai làm cũng được.',
          tags: [] as string[],
          story: [
            { k: 'Bạn gửi', v: 'App hay tự tắt, mở lâu, khách than phiền.' },
            { k: 'Bạn nhận', v: 'Lỗi gốc được sửa, kèm số liệu trước và sau.' },
          ],
        },
        {
          id: 'app',
          title: 'App Android và iOS',
          line: 'Một app chạy cả Android và iPhone. Đặt lịch, bán hàng, tích điểm.',
          tags: ['Android', 'iPhone'],
        },
        {
          id: 'chatbot',
          title: 'Chatbot bán hàng, chăm sóc khách',
          line: 'Trả lời khách cả đêm: hỏi giá, còn hàng, chốt đơn.',
          tags: ['Website', 'Messenger', 'Zalo', 'Telegram'],
        },
        {
          id: 'automation',
          title: 'Tự động hoá công việc',
          line: 'Gom đơn, nhắc lịch hẹn, báo cáo cuối ngày. Bớt nhập tay.',
          tags: ['Google Sheets', 'Zalo', 'Email'],
        },
        {
          id: 'web',
          title: 'Trang web giới thiệu (landing page)',
          line: 'Một trang giới thiệu cửa hàng, có nút gọi và nhắn Zalo.',
          tags: ['Website'],
        },
      ],
    },
    why: {
      statement: '8 năm làm app thật. Giờ làm cùng AI, nên nhanh hơn và rẻ hơn.',
      card: {
        role: 'Làm app di động',
        facts: [
          { k: 'Làm việc tại', v: 'TP. Hồ Chí Minh' },
          { k: 'Làm app từ', v: '2017' },
          { k: 'Zalo', v: '0962 490 961' },
        ],
        photoAlt: 'Ảnh Hàn Văn Thạo',
      },
      points: [
        {
          h: 'Từng làm cho công ty lớn',
          p: 'App giao hàng, thương mại điện tử, gọi video và game. Chạy ổn trên cả máy cũ, máy rẻ.',
        },
        {
          h: 'Hiểu người bán hàng',
          p: 'Từng làm app cho người bán lẻ: bán hàng, nhập hàng, đăng lên Facebook, TikTok.',
        },
        {
          h: 'AI làm phần lặp lại',
          p: 'Tôi dùng AI cho phần việc lặp lại, tự kiểm tra từng phần trước khi giao. Bạn trả ít giờ công hơn.',
        },
      ],
    },
    work: {
      h2: 'Ví dụ app tôi làm cho cửa hàng',
      lead: 'Ba sản phẩm mẫu chạy thật, làm cho ba cửa hàng tưởng tượng. Tên tiệm, tên trại, khách và giá trong ảnh đều là ví dụ.',
      open: 'Mở bản chạy thử',
      screens: 'Ảnh chụp màn hình',
    },
    exp: {
      h2: 'Đã làm những app gì',
      lead: '8+ năm làm app Android, Flutter, React Native cho công ty lớn.',
      cv: 'Hồ sơ trên LinkedIn',
    },
    process: {
      h2: 'Làm việc với tôi thế nào',
      steps: [
        { h: 'Tư vấn miễn phí', p: 'Nhắn Zalo, kể cửa hàng đang vướng ở đâu.' },
        { h: 'Báo giá và mốc giao', p: 'Giá cố định, ngày giao từng phần, bằng văn bản.' },
        { h: 'Demo vài ngày một lần', p: 'Cài thử trên điện thoại của bạn, góp ý sớm.' },
        { h: 'Bàn giao và hỗ trợ', p: `Giao mã nguồn, sửa lỗi miễn phí ${t.supportDays} ngày.` },
      ],
    },
    prices: {
      h2: 'Giá khởi điểm',
      lead: 'Giá tham khảo. Báo giá cố định trước khi bắt đầu.',
      pkg: 'Gói',
      from: 'Từ',
      typical: 'Thường',
      to: 'đến',
      time: 'Thời gian',
      ask: 'Hỏi giá việc của bạn',
    },
    faq: {
      h2: 'Chủ shop hay hỏi',
      items: [
        {
          q: 'Làm một app hay chatbot hết bao nhiêu tiền?',
          a: `Tuỳ phạm vi. Chatbot từ ${trieu(5_000_000, 'vi')}, app Android và iOS từ ${trieu(25_000_000, 'vi')}. Sau buổi tư vấn bạn nhận báo giá cố định, không phát sinh nếu không đổi yêu cầu.`,
        },
        {
          q: 'Bao lâu thì xong?',
          a: 'Tự động hoá và chatbot thường 1 đến 3 tuần, app 4 đến 10 tuần. Vài ngày bạn nhận một bản demo để xem tiến độ.',
        },
        {
          q: 'Mã nguồn thuộc về ai?',
          a: 'Về bạn, khi thanh toán đủ. Tôi giao toàn bộ mã nguồn và tài khoản. App đăng bằng tài khoản Google Play và App Store đứng tên bạn.',
        },
        {
          q: 'Sau khi giao, ai lo bảo trì?',
          a: `Tôi sửa lỗi miễn phí ${t.supportDays} ngày. Sau đó có gói bảo trì từ ${trieu(t.maintenanceFrom, 'vi')} mỗi tháng, hoặc tính theo từng lần sửa.`,
        },
        {
          q: 'Thanh toán thế nào?',
          a: `Chuyển khoản theo đợt: ${t.deposit}% khi bắt đầu, ${t.midpoint}% khi demo đủ tính năng, ${t.final}% khi bàn giao. Việc dưới ${trieu(t.smallJobLimit, 'vi')}: một nửa trước, một nửa khi xong.`,
        },
        {
          q: 'Tôi không rành công nghệ thì có làm được không?',
          a: 'Được. Bạn chỉ cần kể cửa hàng đang vận hành thế nào. Tôi giải thích bằng lời thường, demo ngay trên điện thoại của bạn và hướng dẫn đến khi bạn tự dùng được.',
        },
      ],
    },
    contact: {
      h2: 'Kể tôi nghe việc của bạn',
      lead: 'Nhắn Zalo là nhanh nhất. Vài dòng là đủ: bạn bán gì, đang vướng ở đâu.',
      others: 'Hoặc liên hệ qua',
    },
    footer: {
      statement: 'Một người làm, trả lời trực tiếp, giao đúng hẹn.',
      top: 'Lên đầu trang',
    },
  },

  en: {
    htmlLang: 'en',
    title: 'Hàn Văn Thạo: apps, chatbots and automation for small businesses',
    description:
      'Hàn Văn Thạo, senior mobile engineer in Ho Chi Minh City with 8+ years of experience. Android and iOS apps, sales chatbots and workflow automation, built fast with AI coding agents.',
    skip: 'Skip to content',
    banner: 'Taking new projects now. The first call is free.',
    nav: { services: 'Services', work: 'Demos', prices: 'Prices', faq: 'FAQ', contact: 'Contact' },
    langSwitch: { label: 'Tiếng Việt', short: 'VI', href: '', hreflang: 'vi' },
    menu: 'Open menu',
    hero: {
      h1: 'Apps, chatbots and automation for small businesses',
      lead: 'For shops, spas and restaurants: built fast and priced fairly with AI coding agents.',
      primary: 'Email me',
      secondary: 'LinkedIn profile',
      note: 'Replies the same day. The first call is free.',
      label1Title: 'Building mobile apps since 2017',
      label1Figure: '8+ years',
      label1Unit: 'Android, Flutter, React Native',
      label2Title: 'Sales chatbot',
      label2Figure: `From ${usd(5_000_000)}`,
      label2Unit: 'fixed quote before work starts',
      stamp: 'Built for big firms',
    },
    services: {
      h2: 'Five kinds of work I take',
      lead: 'Each has a starting price, listed below.',
      items: [
        {
          id: 'fix',
          title: 'Fix a crashing or slow app',
          line: 'What I do best, whoever wrote the app.',
          tags: ['Kotlin', 'Flutter', 'React Native'],
          story: [
            { k: 'You send', v: 'An app that crashes or starts slowly.' },
            { k: 'You get', v: 'The root cause fixed, measured before and after.' },
          ],
        },
        {
          id: 'app',
          title: 'Android and iOS apps',
          line: 'Flutter for both platforms. Booking, selling, loyalty.',
          tags: ['Flutter', 'Kotlin'],
        },
        {
          id: 'chatbot',
          title: 'Sales and support chatbots',
          line: 'Answers customers all night: prices, stock, orders.',
          tags: ['Web', 'Messenger', 'Telegram'],
        },
        {
          id: 'automation',
          title: 'Workflow automation',
          line: 'Collect orders, remind bookings, send the daily report.',
          tags: ['n8n', 'Google Sheets'],
        },
        {
          id: 'web',
          title: 'Landing page websites',
          line: 'One page that shows your shop, with call and chat buttons.',
          tags: ['Web'],
        },
      ],
    },
    why: {
      statement: 'Eight years of shipping real apps. Now with AI, so it is faster and costs less.',
      card: {
        role: 'Senior mobile engineer',
        facts: [
          { k: 'Based in', v: 'Ho Chi Minh City' },
          { k: 'Shipping apps since', v: '2017' },
          { k: 'Time zone', v: 'GMT+7' },
        ],
        photoAlt: 'Photo of Hàn Văn Thạo',
      },
      points: [
        {
          h: 'Apps for large companies',
          p: 'Delivery, e-commerce, video-call and game apps.',
        },
        {
          h: 'Built for retail sellers',
          p: 'Seller apps that post to Facebook and TikTok.',
        },
        {
          h: 'AI does the repetitive part',
          p: 'AI drafts, I review and test. You pay for fewer hours.',
        },
      ],
    },
    work: {
      h2: 'What I build for shops',
      lead: 'Working samples for three fictional shops.',
      open: 'Open the live demo',
      screens: 'Screenshots',
    },
    exp: {
      h2: 'Apps I have built',
      lead: '8+ years of mobile work for large companies.',
      cv: 'LinkedIn profile',
    },
    process: {
      h2: 'How we work together',
      steps: [
        { h: 'Free consultation', p: 'Tell me where the business is stuck.' },
        { h: 'Quote and timeline', p: 'A fixed price and dated milestones, in writing.' },
        { h: 'A demo every few days', p: 'Try it on your phone and steer early.' },
        { h: 'Hand-over and support', p: `Source code plus ${t.supportDays} days of free bug fixes.` },
      ],
    },
    prices: {
      h2: 'Starting prices',
      lead: 'A fixed quote comes before any work starts.',
      pkg: 'Package',
      from: 'From',
      typical: 'Usually',
      to: 'to',
      time: 'Time',
      ask: 'Ask about your project',
    },
    faq: {
      h2: 'Questions owners ask',
      items: [
        {
          q: 'How much does an app or a chatbot cost?',
          a: `It depends on scope. Chatbots start at ${trieu(5_000_000, 'en')}, Android and iOS apps at ${trieu(25_000_000, 'en')}. After the first call you get a fixed quote that only changes if the scope does.`,
        },
        {
          q: 'How long does it take?',
          a: 'Automation and chatbots usually take 1 to 3 weeks, apps 4 to 10 weeks. You get a working demo every few days.',
        },
        {
          q: 'Who owns the code?',
          a: 'You do, once it is paid for. I hand over all source code and accounts. Apps are published under your own Google Play and App Store accounts.',
        },
        {
          q: 'Who maintains it afterwards?',
          a: `I fix bugs for free for ${t.supportDays} days. After that there is a maintenance plan from ${trieu(t.maintenanceFrom, 'en')} a month, or pay per fix.`,
        },
        {
          q: 'How do payments work?',
          a: `Bank transfer in stages: ${t.deposit}% to start, ${t.midpoint}% when the demo is feature-complete, ${t.final}% at hand-over. Jobs under ${trieu(t.smallJobLimit, 'en')}: half up front, half on delivery.`,
        },
        {
          q: 'I am not technical. Is that a problem?',
          a: 'No. Tell me how your business runs. I explain things in plain words, demo on your own phone and walk you through it until you can use it alone.',
        },
      ],
    },
    contact: {
      h2: 'Tell me about your project',
      lead: 'A few lines is enough: what you sell and where you are stuck.',
      others: 'Or reach me on',
    },
    footer: {
      statement: 'One person, direct replies, delivered on the agreed date.',
      top: 'Back to top',
    },
  },
} as const;

export type Copy = (typeof copy)[Lang];
