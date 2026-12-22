(() => {
  "use strict";

  const EMAIL = "thanhwindofficial@gmail.com";
  const CONSENT_KEY = "tw_cookie_consent";
  const LANG_KEY = "site_lang";
  const THEME_KEY = "theme";
  const CONSENT_TTL = 180 * 24 * 60 * 60 * 1000;
  const ICONS = {
    moon: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.2 15.1A8.3 8.3 0 0 1 8.9 3.8 8.4 8.4 0 1 0 20.2 15.1Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  };

  const UI = {
    vi: {
      nav: { main: "Điều hướng chính", mobile: "Điều hướng di động", menu: "Mở menu", home: "Trang chủ", phones: "Điện thoại", news: "Tin tức" },
      theme: { toggle: "Chuyển giao diện", dark: "Chuyển sang giao diện tối", light: "Chuyển sang giao diện sáng" },
      footer: {
        legal: "Tài liệu pháp lý",
        privacy: "Chính sách bảo mật",
        terms: "Điều khoản sử dụng",
        cookies: "Chính sách Cookie",
        copyright: "© 2022 - 2026 Thanh Wind Official · Liên hệ:",
      },
      toc: "Mục lục",
      info: "Thông tin tài liệu",
      updated: "Cập nhật",
      version: "Phiên bản",
      owner: "Đơn vị vận hành",
      status: "Trạng thái",
      active: "Đang áp dụng",
      operator: "Thanh Wind Official",
      back: "← Quay lại trang chủ",
      related: "Tài liệu liên quan",
      relatedOpen: "Xem tài liệu",
      cookieTitle: "Quyền riêng tư của bạn",
      cookieBody: "Cookie thiết yếu giúp website hoạt động. Chúng tôi chỉ bật cookie tùy chọn khi bạn đồng ý. Bạn có thể xem chi tiết trong Chính sách Cookie.",
      acceptAll: "Chấp nhận tất cả",
      rejectAll: "Từ chối tất cả",
      customize: "Tùy chỉnh",
      saveChoices: "Lưu lựa chọn",
      cookieSettings: "Tùy chỉnh cookie",
      withdraw: "Rút lại sự đồng ý",
      modalDescription: "Cookie thiết yếu luôn hoạt động để bảo đảm chức năng cơ bản. Các nhóm khác được tắt cho đến khi bạn cho phép.",
      essential: "Thiết yếu",
      functional: "Chức năng",
      analytics: "Phân tích",
      marketing: "Tiếp thị / quảng cáo",
      alwaysOn: "Luôn bật · không thể tắt",
      functionalHelp: "Ghi nhớ tùy chọn tiện ích và nội dung nhúng bạn chủ động mở.",
      analyticsHelp: "Đo lường tổng hợp để hiểu cách website được sử dụng.",
      marketingHelp: "Hỗ trợ nội dung quảng cáo hoặc đo lường chiến dịch nếu được triển khai.",
      close: "Đóng",
      saved: "Lựa chọn Cookie của bạn đã được lưu.",
      withdrawn: "Đã rút lại sự đồng ý đối với Cookie tùy chọn.",
      cookieExpiry: "Lựa chọn được lưu tối đa 180 ngày.",
      openSettings: "Mở tùy chỉnh cookie",
    },
    en: {
      nav: { main: "Main navigation", mobile: "Mobile navigation", menu: "Open menu", home: "Home", phones: "Phones", news: "News" },
      theme: { toggle: "Toggle appearance", dark: "Switch to dark mode", light: "Switch to light mode" },
      footer: {
        legal: "Legal documents",
        privacy: "Privacy Policy",
        terms: "Terms of Use",
        cookies: "Cookie Policy",
        copyright: "© 2022 - 2026 Thanh Wind Official · Contact:",
      },
      toc: "Contents",
      info: "Document information",
      updated: "Updated",
      version: "Version",
      owner: "Operated by",
      status: "Status",
      active: "In effect",
      operator: "Thanh Wind Official",
      back: "← Back to home",
      related: "Related documents",
      relatedOpen: "View document",
      cookieTitle: "Your privacy choices",
      cookieBody: "Essential storage helps this website work. Optional cookies are used only with your consent. See the Cookie Policy for details.",
      acceptAll: "Accept all",
      rejectAll: "Reject all",
      customize: "Customize",
      saveChoices: "Save choices",
      cookieSettings: "Customize cookies",
      withdraw: "Withdraw consent",
      modalDescription: "Essential cookies are always on to provide core functions. Other categories stay off unless you enable them.",
      essential: "Essential",
      functional: "Functional",
      analytics: "Analytics",
      marketing: "Marketing / advertising",
      alwaysOn: "Always on · cannot be disabled",
      functionalHelp: "Remember convenience preferences and embeds you choose to open.",
      analyticsHelp: "Measure aggregated usage to understand how the website is used.",
      marketingHelp: "Support advertising content or campaign measurement if implemented.",
      close: "Close",
      saved: "Your cookie choices have been saved.",
      withdrawn: "Optional consent has been withdrawn.",
      cookieExpiry: "Your choice is stored for up to 180 days.",
      openSettings: "Open cookie preferences",
    },
    zh: {
      nav: { main: "主导航", mobile: "移动导航", menu: "打开菜单", home: "首页", phones: "手机", news: "新闻" },
      theme: { toggle: "切换显示模式", dark: "切换到深色模式", light: "切换到浅色模式" },
      footer: {
        legal: "法律文件",
        privacy: "隐私政策",
        terms: "使用条款",
        cookies: "Cookie 政策",
        copyright: "© 2022 - 2026 Thanh Wind Official · 联系方式：",
      },
      toc: "目录",
      info: "文件信息",
      updated: "更新日期",
      version: "版本",
      owner: "运营方",
      status: "状态",
      active: "生效中",
      operator: "Thanh Wind Official",
      back: "← 返回首页",
      related: "相关文件",
      relatedOpen: "查看文件",
      cookieTitle: "您的隐私选择",
      cookieBody: "必要存储用于保障网站正常运行。仅在您同意后，我们才会启用可选 Cookie。详情请查看 Cookie 政策。",
      acceptAll: "全部接受",
      rejectAll: "全部拒绝",
      customize: "自定义",
      saveChoices: "保存选择",
      cookieSettings: "自定义 Cookie",
      withdraw: "撤回同意",
      modalDescription: "必要 Cookie 始终启用以提供基本功能。其他类别在您允许前保持关闭。",
      essential: "必要",
      functional: "功能",
      analytics: "分析",
      marketing: "营销 / 广告",
      alwaysOn: "始终启用 · 不可关闭",
      functionalHelp: "记住便捷选项和您主动打开的嵌入内容。",
      analyticsHelp: "通过汇总数据了解网站的使用情况。",
      marketingHelp: "如有相关功能，用于广告内容或活动效果衡量。",
      close: "关闭",
      saved: "您的 Cookie 选择已保存。",
      withdrawn: "可选 Cookie 同意已撤回。",
      cookieExpiry: "选择最多保存 180 天。",
      openSettings: "打开 Cookie 设置",
    },
  };

  const POLICIES = {
    privacy: {
      title: { vi: "Chính sách bảo mật", en: "Privacy Policy", zh: "隐私政策" },
      description: {
        vi: "Minh bạch về dữ liệu, cách dữ liệu được sử dụng và các lựa chọn của bạn khi truy cập Thanh Wind Official.",
        en: "Learn what data may be processed, how it is used, and the choices available when you visit Thanh Wind Official.",
        zh: "了解访问 Thanh Wind Official 时可能处理的数据、使用方式以及您可行使的选择。",
      },
      kicker: {
        vi: "VĂN BẢN PHÁP LÝ · BẢO VỆ DỮ LIỆU",
        en: "LEGAL · DATA PROTECTION",
        zh: "法律文件 · 数据保护",
      },
      version: "2026.12",
      count: 12,
      sections: [
        {
          title: { vi: "Phạm vi áp dụng", en: "Scope", zh: "适用范围" },
          body: {
            vi: ["Chính sách này áp dụng cho website và các dịch vụ trực tuyến do Thanh Wind Official vận hành."],
            en: ["This policy applies to the website and online services operated by Thanh Wind Official."],
            zh: ["本政策适用于 Thanh Wind Official 运营的网站及在线服务。"],
          },
          lists: {
            vi: ["Khu vực công khai: danh mục công nghệ, thông số thiết bị và tin tức có thể được xem mà không cần tài khoản.", "Khu vực tương tác hoặc tài khoản: chỉ áp dụng nếu tính năng gửi biểu mẫu, đăng ký hoặc giao dịch được kích hoạt.", "Khu vực quản trị được giới hạn cho người có thẩm quyền.", "Các website bên thứ ba mà bạn truy cập qua liên kết có chính sách riêng và nằm ngoài phạm vi kiểm soát trực tiếp của chúng tôi."],
            en: ["Public areas include technology listings, device specifications, and news that can be viewed without an account.", "Interactive or account areas apply only if forms, registration, or transaction features are enabled.", "Administrative areas are restricted to authorized personnel.", "Third-party websites reached through links have their own policies and are outside our direct control."],
            zh: ["公开区域包括无需账户即可浏览的科技产品目录、设备参数和新闻。", "仅在启用表单、注册或交易功能时，互动区域或账户相关条款才适用。", "管理区域仅限获授权人员访问。", "通过链接访问的第三方网站适用其自身政策，不受我们直接控制。"],
          },
        },
        {
          title: { vi: "Loại dữ liệu có thể được thu thập", en: "Types of data", zh: "可能收集的数据类型" },
          lists: {
            vi: ["Dữ liệu kỹ thuật như loại trình duyệt, thiết bị, thời điểm truy cập và thông tin vận hành cần thiết.", "Tùy chọn giao diện, ngôn ngữ, bộ lọc và trạng thái đồng ý Cookie được lưu trong trình duyệt.", "Thông tin liên hệ hoặc phản hồi do bạn tự nguyện gửi.", "Dữ liệu tài khoản hoặc giao dịch chỉ phát sinh nếu tính năng tương ứng được kích hoạt.", "Nội dung bạn gửi, bao gồm văn bản hoặc tệp đính kèm trong biểu mẫu hỗ trợ."],
            en: ["Technical data such as browser and device type, access time, and necessary operational information.", "Interface, language, filter, and cookie-consent preferences stored in your browser.", "Contact details or feedback that you choose to submit.", "Account or transaction data only if the relevant feature is enabled.", "Content you submit, including text or attachments in support forms."],
            zh: ["浏览器和设备类型、访问时间及必要的运行信息等技术数据。", "存储在浏览器中的界面、语言、筛选和 Cookie 同意偏好。", "您主动提交的联系方式或反馈。", "仅在启用相应功能时产生账户或交易数据。", "您提交的内容，包括支持表单中的文字或附件。"],
          },
        },
        {
          title: { vi: "Mục đích xử lý dữ liệu", en: "Purposes of processing", zh: "数据处理目的" },
          lists: {
            vi: ["Hiển thị danh mục công nghệ, thông số thiết bị và tin tức.", "Ghi nhớ giao diện, ngôn ngữ và bộ lọc để cải thiện trải nghiệm.", "Phản hồi yêu cầu hỗ trợ, phản ánh bản quyền và các liên hệ khác.", "Bảo vệ dịch vụ, phát hiện spam hoặc bot và xử lý sự cố kỹ thuật.", "Ghi nhận, quản lý và thực hiện lựa chọn đồng ý Cookie của bạn."],
            en: ["Display technology listings, device specifications, and news.", "Remember appearance, language, and filters to improve your experience.", "Respond to support requests, copyright reports, and other enquiries.", "Protect the service, detect spam or bots, and troubleshoot technical issues.", "Record and honour your cookie-consent choices."],
            zh: ["展示科技产品目录、设备参数和新闻。", "记住显示模式、语言和筛选条件，以改善使用体验。", "回复支持请求、版权投诉及其他联系。", "保护服务、识别垃圾信息或机器人并排查技术问题。", "记录并遵循您的 Cookie 同意选择。"],
          },
        },
        {
          title: { vi: "Cơ sở pháp lý", en: "Legal basis", zh: "法律依据" },
          body: {
            vi: ["Việc xử lý dữ liệu được thực hiện trên cơ sở sự đồng ý của bạn khi pháp luật yêu cầu, nhu cầu cung cấp dịch vụ hoặc phản hồi yêu cầu, lợi ích hợp pháp phù hợp và nghĩa vụ pháp lý hiện hành. Các văn bản tham chiếu gồm Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15, Nghị định 13/2023/NĐ-CP, Nghị định 147/2024/NĐ-CP và các quy định pháp luật Việt Nam hiện hành. Việc áp dụng cụ thể phụ thuộc vào tính năng được triển khai và quy định có hiệu lực tại thời điểm xử lý."],
            en: ["Processing is based on your consent where required, the need to provide a service or respond to a request, appropriate legitimate interests, and applicable legal obligations. References include Vietnam's Personal Data Protection Law No. 91/2025/QH15, Decree 13/2023/ND-CP, Decree 147/2024/ND-CP, and other applicable Vietnamese law. The specific basis depends on the feature in use and rules in force at the time."],
            zh: ["在法律要求时，数据处理以您的同意为依据；也可能基于提供服务或回复请求的需要、适当的合法利益及适用的法律义务。参考法规包括越南《个人数据保护法》91/2025/QH15号、13/2023/ND-CP号法令、147/2024/ND-CP号法令及越南现行法律。具体依据取决于所使用的功能及处理时有效的规定。"],
          },
        },
        {
          title: { vi: "Cookie và công nghệ theo dõi", en: "Cookies and tracking technologies", zh: "Cookie 与跟踪技术" },
          body: {
            vi: ['Cookie hoặc bộ nhớ trình duyệt thiết yếu có thể được dùng để vận hành website. Cookie không thiết yếu chỉ được bật sau khi bạn đồng ý và có thể được thay đổi hoặc rút lại bất cứ lúc nào. Xem <a href="./cookie-policy.html">Chính sách Cookie</a> để biết cách quản lý lựa chọn.'],
            en: ['Essential cookies or browser storage may be used to operate the website. Non-essential cookies are enabled only after you consent, and you may change or withdraw that choice at any time. See the <a href="./cookie-policy.html">Cookie Policy</a> for details.'],
            zh: ['网站运行可能需要必要 Cookie 或浏览器存储。非必要 Cookie 仅在您同意后启用，您可随时更改或撤回选择。管理方式请参阅<a href="./cookie-policy.html">Cookie 政策</a>。'],
          },
        },
        {
          title: { vi: "Chia sẻ dữ liệu với bên thứ ba", en: "Sharing data with third parties", zh: "与第三方共享数据" },
          body: {
            vi: ["Chúng tôi không mua bán dữ liệu cá nhân. Dữ liệu chỉ có thể được xử lý trong phạm vi cần thiết bởi hạ tầng lưu trữ/phân phối nội dung như Vercel hoặc CDN; dịch vụ nhúng của Google/YouTube khi bạn chủ động tương tác; hoặc cơ quan có thẩm quyền khi pháp luật yêu cầu. Nhà cung cấp bên ngoài có thể áp dụng điều khoản và chính sách riêng."],
            en: ["We do not buy or sell personal data. Data may be processed only as necessary by hosting or content-delivery infrastructure such as Vercel or a CDN; Google/YouTube embedded services when you actively interact with them; or competent authorities where required by law. External providers may have their own terms and policies."],
            zh: ["我们不会买卖个人数据。数据仅在必要范围内由 Vercel 或 CDN 等托管/内容分发基础设施处理；您主动与 Google/YouTube 嵌入服务互动时由相关服务处理；或在法律要求时提供给主管机关。外部服务提供商可能适用其自身条款和政策。"],
          },
        },
        {
          title: { vi: "Lưu trữ và thời hạn", en: "Storage and retention", zh: "存储与保留期限" },
          lists: {
            vi: ["Tùy chọn giao diện và ngôn ngữ được lưu trong bộ nhớ trình duyệt cho đến khi bạn xóa hoặc thay đổi.", "Lựa chọn đồng ý Cookie được lưu tối đa 180 ngày, sau đó có thể cần xác nhận lại.", "Nhật ký bảo mật và vận hành, nếu được tạo, được lưu trong khoảng thời gian cần thiết và dọn định kỳ; thời hạn dự kiến từ 24 giờ đến 30 ngày tùy mục đích và yêu cầu pháp lý."],
            en: ["Appearance and language preferences remain in browser storage until you clear or change them.", "Cookie-consent choices are stored for up to 180 days; you may then be asked to confirm again.", "Security and operational logs, if generated, are retained only as needed and periodically cleaned; expected retention ranges from 24 hours to 30 days depending on purpose and legal requirements."],
            zh: ["显示模式和语言偏好保存在浏览器中，直到您清除或更改。", "Cookie 同意选择最多保存 180 天，之后可能需要重新确认。", "如生成安全和运行日志，仅在必要期间保存并定期清理；根据用途和法律要求，预计保存 24 小时至 30 天。"],
          },
        },
        {
          title: { vi: "Biện pháp bảo mật", en: "Security measures", zh: "安全措施" },
          body: {
            vi: ["Các biện pháp có thể bao gồm HTTPS/TLS, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy và giới hạn yêu cầu phù hợp. Không có biện pháp truyền hoặc lưu trữ nào bảo đảm an toàn tuyệt đối; chúng tôi rà soát và điều chỉnh khi cần thiết."],
            en: ["Measures may include HTTPS/TLS, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, and appropriate request rate limits. No transmission or storage method can guarantee absolute security; we review and adjust safeguards as appropriate."],
            zh: ["安全措施可能包括 HTTPS/TLS、HSTS、X-Frame-Options、X-Content-Type-Options、Referrer-Policy 及适当的请求频率限制。任何传输或存储方式都无法保证绝对安全；我们会在适当时审查并调整保护措施。"],
          },
        },
        {
          title: { vi: "Quyền của người dùng", en: "Your rights", zh: "您的权利" },
          body: {
            vi: ['Tùy theo pháp luật áp dụng, bạn có thể yêu cầu kiểm tra, chỉnh sửa hoặc xóa dữ liệu cá nhân; phản đối hoặc hạn chế việc xử lý khi có căn cứ; và rút lại đồng ý Cookie. Gửi yêu cầu đến <a href="mailto:thanhwindofficial@gmail.com">thanhwindofficial@gmail.com</a>. Chúng tôi có thể cần xác minh danh tính và sẽ phản hồi theo thời hạn luật định.'],
            en: ['Subject to applicable law, you may request access to, correction of, or deletion of personal data; object to or restrict processing where applicable; and withdraw cookie consent. Contact <a href="mailto:thanhwindofficial@gmail.com">thanhwindofficial@gmail.com</a>. We may need to verify your identity and will respond within applicable legal time limits.'],
            zh: ["在适用法律允许的范围内，您可请求查阅、更正或删除个人数据；在适用情况下反对或限制处理；并撤回 Cookie 同意。请联系 <a href=\"mailto:thanhwindofficial@gmail.com\">thanhwindofficial@gmail.com</a>。我们可能需要核实身份，并将在法定期限内回复。"],
          },
        },
        {
          title: { vi: "Trẻ vị thành niên và rủi ro trực tuyến", en: "Minors and online risks", zh: "未成年人及网络风险" },
          body: {
            vi: ["Website không chủ động thu thập dữ liệu cá nhân của trẻ em. Người chưa thành niên nên truy cập Internet và cung cấp thông tin cá nhân dưới sự hướng dẫn, giám sát của cha mẹ hoặc người giám hộ. Nếu bạn cho rằng trẻ đã gửi dữ liệu không phù hợp, vui lòng liên hệ để chúng tôi xem xét."],
            en: ["The website does not knowingly seek to collect children's personal data. Minors should use the internet and provide personal information with guidance and supervision from a parent or guardian. Contact us if you believe a child has submitted inappropriate data so we can review it."],
            zh: ["本网站不会主动收集儿童个人数据。未成年人应在父母或监护人的指导和监督下使用互联网并提供个人信息。如您认为儿童提交了不适当的数据，请联系我们进行核查。"],
          },
        },
        {
          title: { vi: "Quy trình xử lý vi phạm dữ liệu", en: "Data incident response", zh: "数据事件处理流程" },
          lists: {
            vi: ["Ghi nhận: tiếp nhận cảnh báo và đánh giá phạm vi sự cố.", "Cô lập: hạn chế truy cập hoặc luồng xử lý bị ảnh hưởng.", "Khắc phục: xử lý nguyên nhân, khôi phục dịch vụ và rà soát biện pháp bảo vệ.", "Thông báo: thông tin cho người bị ảnh hưởng hoặc cơ quan có thẩm quyền khi pháp luật yêu cầu."],
            en: ["Record: receive the alert and assess the incident's scope.", "Contain: restrict affected access or processing.", "Remediate: address the cause, restore service, and review safeguards.", "Notify: inform affected people or competent authorities when required by law."],
            zh: ["记录：接收警报并评估事件范围。", "隔离：限制受影响的访问或处理流程。", "修复：处理根因、恢复服务并审查保护措施。", "通知：在法律要求时告知受影响人员或主管机关。"],
          },
        },
        {
          title: { vi: "Liên hệ và thay đổi chính sách", en: "Contact and policy updates", zh: "联系与政策更新" },
          body: {
            vi: ['Mọi câu hỏi, yêu cầu về dữ liệu hoặc phản ánh liên quan đến chính sách này vui lòng gửi đến <a href="mailto:thanhwindofficial@gmail.com">thanhwindofficial@gmail.com</a>. Chính sách có thể được cập nhật khi dịch vụ hoặc quy định thay đổi; phiên bản mới sẽ được đăng trên trang này.'],
            en: ['For questions, data requests, or concerns about this policy, email <a href="mailto:thanhwindofficial@gmail.com">thanhwindofficial@gmail.com</a>. This policy may be updated as services or rules change; the current version will be posted here.'],
            zh: ['如对本政策有疑问、数据请求或意见，请发送邮件至 <a href="mailto:thanhwindofficial@gmail.com">thanhwindofficial@gmail.com</a>。服务或法规变化时，本政策可能更新；最新版本将在此页面发布。'],
          },
        },
      ],
    },
    terms: {
      title: { vi: "Điều khoản sử dụng", en: "Terms of Use", zh: "使用条款" },
      description: {
        vi: "Các điều kiện áp dụng khi bạn truy cập và sử dụng nội dung, tính năng của Thanh Wind Official.",
        en: "The terms that apply when you access and use content and features on Thanh Wind Official.",
        zh: "访问和使用 Thanh Wind Official 内容与功能时适用的条款。",
      },
      kicker: {
        vi: "VĂN BẢN PHÁP LÝ · ĐIỀU KHOẢN DỊCH VỤ",
        en: "LEGAL · SERVICE TERMS",
        zh: "法律文件 · 服务条款",
      },
      version: "2026.12",
      count: 12,
      sections: [
        {
          title: { vi: "Chấp nhận điều khoản", en: "Acceptance of these terms", zh: "接受条款" },
          body: {
            vi: ["Khi truy cập hoặc sử dụng website, bạn xác nhận đã đọc và đồng ý với Điều khoản sử dụng này cùng các chính sách được dẫn chiếu. Nếu không đồng ý, vui lòng ngừng sử dụng website."],
            en: ["By accessing or using this website, you confirm that you have read and agree to these Terms of Use and the policies referenced here. If you do not agree, please stop using the website."],
            zh: ["访问或使用本网站即表示您已阅读并同意本使用条款及其中引用的政策。如不同意，请停止使用本网站。"],
          },
        },
        {
          title: { vi: "Giới thiệu về website", en: "About this website", zh: "关于本网站" },
          body: {
            vi: ["Thanh Wind Official là nền tảng độc lập chia sẻ danh mục công nghệ, thông số thiết bị, tin tức và nội dung sáng tạo. Website không phải trang chính thức, không được bảo trợ hoặc đại diện cho các hãng sản xuất, nhà phát hành hay dịch vụ bên thứ ba."],
            en: ["Thanh Wind Official is an independent platform featuring technology listings, device specifications, news, and original content. It is not an official website, and is not sponsored by or affiliated with manufacturers, publishers, or third-party services."],
            zh: ["Thanh Wind Official 是一个独立平台，分享科技产品目录、设备参数、新闻及原创内容。本网站并非制造商、发行商或第三方服务的官方网站，也不代表或受其赞助。"],
          },
        },
        {
          title: { vi: "Quyền sở hữu trí tuệ", en: "Intellectual property", zh: "知识产权" },
          body: {
            vi: ["Thiết kế, văn bản và nội dung do Thanh Wind Official tự tạo thuộc quyền của chủ sở hữu tương ứng và được bảo vệ theo pháp luật. Tên thương hiệu, hình ảnh hoặc tài sản của bên thứ ba vẫn thuộc chủ sở hữu hợp pháp. Việc trích dẫn phải hợp lý, đúng nguồn và không làm sai lệch nội dung. Nghiêm cấm sao chép, phân phối hoặc khai thác thương mại trái phép."],
            en: ["Original design, text, and content created by Thanh Wind Official belong to their respective rights holders and are protected by law. Third-party names, images, and assets remain the property of their lawful owners. Quotations must be fair, attributed, and not misleading. Unauthorized copying, distribution, or commercial exploitation is prohibited."],
            zh: ["Thanh Wind Official 创作的设计、文字和内容归相应权利人所有，并受法律保护。第三方名称、图片及资产仍归其合法权利人所有。引用应合理、注明来源且不得歪曲原意。禁止未经授权复制、分发或用于商业开发。"],
          },
        },
        {
          title: { vi: "Tài nguyên và thương hiệu bên thứ ba", en: "Third-party assets and brands", zh: "第三方资源与品牌" },
          body: {
            vi: ['Tên hãng, hình ảnh thiết bị, logo, tài nguyên trò chơi và nền tảng thuộc chủ sở hữu hợp pháp. Nếu bạn là chủ thể quyền hoặc đại diện và cần yêu cầu gỡ bỏ, vui lòng gửi URL, nội dung cần xem xét và căn cứ quyền đến <a href="mailto:thanhwindofficial@gmail.com">thanhwindofficial@gmail.com</a>. Chúng tôi sẽ tiếp nhận và xem xét yêu cầu phù hợp.'],
            en: ['Brand names, device images, logos, game assets, and platform materials belong to their lawful owners. Rights holders or representatives may request review or removal by emailing the relevant URL, material, and evidence of rights to <a href="mailto:thanhwindofficial@gmail.com">thanhwindofficial@gmail.com</a>. We will review appropriate requests.'],
            zh: ['品牌名称、设备图片、标志、游戏资源和平台素材归其合法权利人所有。权利人或其代表可将相关网址、内容及权利证明发送至 <a href="mailto:thanhwindofficial@gmail.com">thanhwindofficial@gmail.com</a>，申请审查或删除。我们将对适当请求进行审查。'],
          },
        },
        {
          title: { vi: "Hành vi bị cấm", en: "Prohibited conduct", zh: "禁止行为" },
          lists: {
            vi: ["Dò quét lỗ hổng, làm gián đoạn hoặc tìm cách truy cập trái phép vào website, máy chủ hay tài khoản.", "Scraping, sử dụng bot hoặc tự động hóa gây tải bất thường khi chưa được cho phép.", "Phát tán mã độc, nội dung lừa đảo hoặc thông tin sai lệch có chủ đích.", "Xâm phạm bản quyền, quyền riêng tư hoặc quyền hợp pháp của người khác.", "Gian lận, mạo danh hoặc sử dụng website trái pháp luật."],
            en: ["Probe for vulnerabilities, disrupt, or attempt unauthorized access to the website, servers, or accounts.", "Scrape or use bots or automation in a way that creates abnormal load without authorization.", "Distribute malware, deceptive material, or intentionally false information.", "Infringe copyright, privacy, or another person's legal rights.", "Commit fraud, impersonate others, or use the website unlawfully."],
            zh: ["探测漏洞、干扰网站，或试图未经授权访问网站、服务器或账户。", "未经许可抓取内容或使用机器人、自动化工具造成异常负载。", "传播恶意软件、欺骗性材料或故意虚假信息。", "侵犯版权、隐私或他人的合法权利。", "实施欺诈、冒充他人或违法使用网站。"],
          },
        },
        {
          title: { vi: "Nội dung do người dùng gửi", en: "User-submitted content", zh: "用户提交的内容" },
          body: {
            vi: ["Bạn chịu trách nhiệm về nội dung gửi lên và cần bảo đảm có quyền cung cấp nội dung đó. Không gửi thông tin bí mật, dữ liệu cá nhân của người khác nếu không có căn cứ phù hợp, nội dung bất hợp pháp hoặc tài liệu vi phạm quyền. Khi gửi nội dung để chúng tôi phản hồi hoặc đăng tải theo yêu cầu, bạn cho phép xử lý nội dung trong phạm vi cần thiết cho mục đích đó."],
            en: ["You are responsible for submitted content and must have the right to provide it. Do not submit confidential information, another person's personal data without a proper basis, unlawful material, or infringing content. When you submit content for a response or requested publication, you permit its processing to the extent necessary for that purpose."],
            zh: ["您对提交内容负责，并应确保有权提供该内容。请勿提交机密信息、缺乏适当依据的他人个人数据、违法材料或侵权内容。为获得回复或按请求发布而提交内容时，您允许我们在实现该目的所必需的范围内处理该内容。"],
          },
        },
        {
          title: { vi: "Liên kết và dịch vụ bên thứ ba", en: "Third-party links and services", zh: "第三方链接与服务" },
          body: {
            vi: ["Website có thể liên kết hoặc nhúng nội dung từ Google, YouTube, Vercel/CDN và trang chủ của hãng. Các dịch vụ đó do bên thứ ba cung cấp, chịu điều khoản, chính sách quyền riêng tư và tình trạng sẵn có riêng. Bạn tự cân nhắc trước khi truy cập hoặc cung cấp dữ liệu cho họ."],
            en: ["The website may link to or embed content from Google, YouTube, Vercel/CDNs, and manufacturers' official sites. These services are provided by third parties and are subject to their own terms, privacy policies, and availability. Consider their terms before visiting or providing data."],
            zh: ["本网站可能链接或嵌入 Google、YouTube、Vercel/CDN 及制造商官网的内容。这些服务由第三方提供，适用其自身条款、隐私政策及可用性安排。访问或向其提供数据前，请自行审阅相关条款。"],
          },
        },
        {
          title: { vi: "Tài nguyên và giao dịch", en: "Resources and transactions", zh: "资源与交易" },
          body: {
            vi: ['Nội dung về tài nguyên hoặc giao dịch (nếu có) chỉ được sử dụng theo phạm vi và giấy phép được công bố. Thông tin giá, tình trạng hàng và tính năng có thể thay đổi. Website không xử lý thanh toán hoặc bảo đảm giao dịch với bên thứ ba trừ khi có thông báo rõ ràng. Báo sự cố qua <a href="mailto:thanhwindofficial@gmail.com">thanhwindofficial@gmail.com</a>.'],
            en: ['Any resource or transaction content (if available) may be used only within its stated scope and licence. Prices, availability, and features may change. The website does not process payments or guarantee third-party transactions unless expressly stated. Report issues to <a href="mailto:thanhwindofficial@gmail.com">thanhwindofficial@gmail.com</a>.'],
            zh: ["如提供资源或交易内容，仅可在公布的范围和许可条件内使用。价格、库存和功能可能变化。除非另有明确说明，本网站不处理付款，也不保证与第三方进行的交易。如遇问题，请联系 <a href=\"mailto:thanhwindofficial@gmail.com\">thanhwindofficial@gmail.com</a>。"],
          },
        },
        {
          title: { vi: "Xử lý vi phạm và báo cáo", en: "Enforcement and reports", zh: "违规处理与举报" },
          body: {
            vi: ['Chúng tôi có thể hạn chế quyền truy cập, ẩn nội dung hoặc áp dụng biện pháp phù hợp khi có dấu hiệu vi phạm điều khoản hoặc pháp luật. Để báo cáo vi phạm, vui lòng mô tả sự việc, cung cấp URL và tài liệu liên quan qua <a href="mailto:thanhwindofficial@gmail.com">thanhwindofficial@gmail.com</a>.'],
            en: ['We may restrict access, remove content, or take appropriate action when there are indications of a terms or legal violation. To report an issue, describe it and include relevant URLs and supporting material at <a href="mailto:thanhwindofficial@gmail.com">thanhwindofficial@gmail.com</a>.'],
            zh: ['如发现可能违反条款或法律的情形，我们可限制访问、移除内容或采取适当措施。举报时请描述情况，并通过 <a href="mailto:thanhwindofficial@gmail.com">thanhwindofficial@gmail.com</a> 提供相关网址和证明材料。'],
          },
        },
        {
          title: { vi: "Miễn trừ và giới hạn trách nhiệm", en: "Disclaimers and limitation of liability", zh: "免责声明与责任限制" },
          body: {
            vi: ["Thông tin được cung cấp nhằm mục đích tham khảo và có thể thay đổi theo thị trường, khu vực hoặc thời điểm; hãy kiểm tra với nhà cung cấp trước khi quyết định. Website được cung cấp trên cơ sở khả dụng trong phạm vi pháp luật cho phép. Bạn có trách nhiệm bảo vệ thiết bị, tài khoản và bản sao dữ liệu của mình. Không điều khoản nào loại trừ trách nhiệm mà pháp luật không cho phép loại trừ."],
            en: ["Information is provided for reference and may vary by market, region, or time; verify details with the provider before making a decision. The website is provided on an availability basis to the extent permitted by law. You are responsible for protecting your devices, accounts, and data backups. Nothing here excludes liability that cannot lawfully be excluded."],
            zh: ["本网站信息仅供参考，可能因市场、地区或时间而变化；作出决定前请向供应方核实。在法律允许范围内，本网站按可用状态提供。您应负责保护自己的设备、账户及数据备份。本条款不排除法律不允许排除的责任。"],
          },
        },
        {
          title: { vi: "Luật áp dụng và tranh chấp", en: "Governing law and disputes", zh: "适用法律与争议" },
          body: {
            vi: ["Điều khoản này được điều chỉnh bởi pháp luật Việt Nam. Các bên ưu tiên giải quyết tranh chấp bằng trao đổi và thương lượng thiện chí; nếu không đạt được thỏa thuận, tranh chấp được xử lý bởi cơ quan có thẩm quyền theo quy định pháp luật."],
            en: ["These terms are governed by the laws of Vietnam. The parties will first seek to resolve disputes through good-faith discussion and negotiation. If no agreement is reached, the dispute may be referred to a competent authority under applicable law."],
            zh: ["本条款适用越南法律。双方应优先通过善意沟通和协商解决争议；如未能达成一致，可依适用法律提交主管机构处理。"],
          },
        },
        {
          title: { vi: "Cập nhật điều khoản", en: "Updates to these terms", zh: "条款更新" },
          body: {
            vi: ['Chúng tôi có thể cập nhật Điều khoản khi website hoặc yêu cầu pháp lý thay đổi. Bản mới sẽ được đăng tại trang này và có hiệu lực từ ngày công bố, trừ khi nêu khác. Nếu có câu hỏi, liên hệ <a href="mailto:thanhwindofficial@gmail.com">thanhwindofficial@gmail.com</a>.'],
            en: ['We may update these terms as the website or legal requirements change. The revised version will be posted here and take effect on publication unless stated otherwise. Questions may be sent to <a href="mailto:thanhwindofficial@gmail.com">thanhwindofficial@gmail.com</a>.'],
            zh: ['网站或法律要求变化时，我们可能更新本条款。除非另有说明，修订版本将在此发布并自发布之日起生效。如有疑问，请联系 <a href="mailto:thanhwindofficial@gmail.com">thanhwindofficial@gmail.com</a>。'],
          },
        },
      ],
    },
    cookies: {
      title: { vi: "Chính sách Cookie", en: "Cookie Policy", zh: "Cookie 政策" },
      description: {
        vi: "Tìm hiểu cách Cookie và bộ nhớ trình duyệt hoạt động, cũng như cách quản lý lựa chọn của bạn.",
        en: "Learn how cookies and browser storage work and how to manage your preferences.",
        zh: "了解 Cookie 和浏览器存储的用途，以及如何管理您的选择。",
      },
      kicker: {
        vi: "VĂN BẢN PHÁP LÝ · TÙY CHỌN COOKIE",
        en: "LEGAL · COOKIE PREFERENCES",
        zh: "法律文件 · COOKIE 偏好设置",
      },
      version: "TW-COOKIE-2026-12-15",
      count: 9,
      sections: [
        {
          title: { vi: "Cookie là gì", en: "What are cookies?", zh: "什么是 Cookie" },
          body: {
            vi: ["Cookie là các tệp dữ liệu nhỏ mà website có thể lưu trong trình duyệt. Website cũng có thể sử dụng localStorage hoặc công nghệ tương tự để ghi nhớ tùy chọn. Các công nghệ này có thể hỗ trợ chức năng, bảo mật hoặc ghi nhớ lựa chọn của bạn."],
            en: ["Cookies are small data files that a website may store in your browser. A website may also use localStorage or similar technologies to remember preferences. These technologies can support functionality, security, or your choices."],
            zh: ["Cookie 是网站可能保存在浏览器中的小型数据文件。网站也可能使用 localStorage 等类似技术记住偏好设置。这些技术可用于支持功能、安全保护或记录您的选择。"],
          },
        },
        {
          title: { vi: "Phân loại Cookie", en: "Cookie categories", zh: "Cookie 分类" },
          body: {
            vi: ["Bảng dưới đây mô tả các nhóm có thể được sử dụng. Cookie không thiết yếu chỉ được bật sau khi có sự đồng ý. Thời hạn thực tế còn phụ thuộc vào trình duyệt và nhà cung cấp."],
            en: ["The table below describes categories that may be used. Non-essential cookies are enabled only after consent. Actual duration may also depend on your browser and provider."],
            zh: ["下表说明可能使用的类别。非必要 Cookie 仅在获得同意后启用。实际期限也可能取决于您的浏览器和服务提供方。"],
          },
          cookieTable: true,
        },
        {
          title: { vi: "Cookie và bộ nhớ trình duyệt hiện có", en: "Current cookies and browser storage", zh: "现有 Cookie 与浏览器存储" },
          body: {
            vi: ["Website có thể dùng các khóa hoặc dữ liệu sau tùy theo tính năng đang bật. Các khóa tùy chọn lưu trực tiếp trong trình duyệt không tự gửi cho website khác."],
            en: ["Depending on enabled features, the website may use the following keys or data. Optional keys stored in your browser are not automatically sent to other websites."],
            zh: ["根据启用的功能，网站可能使用以下键或数据。保存在浏览器中的可选键不会自动发送给其他网站。"],
          },
          lists: {
            vi: ["theme: ghi nhớ chế độ sáng/tối hoặc lựa chọn giao diện.", "tw_cookie_consent: lưu trạng thái đồng ý và thời điểm hết hạn (tối đa 180 ngày).", "tw_popup_snooze và tw_recent_search: chỉ được dùng nếu tính năng tương ứng được triển khai; nếu chưa có, website không tạo các khóa này.", "Cookie bảo mật của hạ tầng: có thể do nền tảng lưu trữ/CDN thiết lập để vận hành và bảo vệ dịch vụ."],
            en: ["theme: remembers light/dark mode or appearance preference.", "tw_cookie_consent: stores consent choices and expiry (up to 180 days).", "tw_popup_snooze and tw_recent_search: used only if the corresponding feature is implemented; the website does not create these keys otherwise.", "Infrastructure security cookies: may be set by the hosting platform/CDN to operate and protect the service."],
            zh: ["theme：记住浅色/深色模式或显示偏好。", "tw_cookie_consent：保存同意选择及到期时间（最多 180 天）。", "tw_popup_snooze 和 tw_recent_search：仅在实现相应功能时使用；否则网站不会创建这些键。", "基础设施安全 Cookie：托管平台/CDN 可能为运行和保护服务而设置。"],
          },
        },
        {
          title: { vi: "Bảng thông báo lựa chọn", en: "Consent notice and choices", zh: "同意提示与选项" },
          body: {
            vi: ["Thông báo Cookie cung cấp các lựa chọn Chấp nhận tất cả, Từ chối tất cả và Tùy chỉnh. Bạn có thể mở lại phần tùy chỉnh để đổi lựa chọn hoặc rút lại sự đồng ý bất cứ lúc nào. Nhóm thiết yếu luôn bật. Lựa chọn được lưu tối đa 180 ngày."],
            en: ["The cookie notice offers Accept all, Reject all, and Customize. You can reopen preferences to change your choice or withdraw consent at any time. Essential storage always remains on. Choices are stored for up to 180 days."],
            zh: ["Cookie 提示提供“全部接受”“全部拒绝”和“自定义”选项。您可随时重新打开设置以更改选择或撤回同意。必要存储始终启用。选择最多保存 180 天。"],
          },
          withdrawButton: true,
        },
        {
          title: { vi: "Chặn mã theo dõi không thiết yếu", en: "Blocking non-essential tracking scripts", zh: "阻止非必要跟踪脚本" },
          body: {
            vi: ["Các mã phân tích, tiếp thị hoặc nội dung nhúng không thiết yếu phải được giữ tắt cho đến khi có sự đồng ý phù hợp. Website không chủ động nạp các mã đó trước khi có lựa chọn. Nếu một dịch vụ bên thứ ba được mở trực tiếp, dịch vụ đó có thể xử lý dữ liệu theo chính sách riêng."],
            en: ["Non-essential analytics, marketing, or embedded-content scripts must remain off until appropriate consent is provided. The website does not intentionally load those scripts before a choice is made. If you open a third-party service directly, it may process data under its own policy."],
            zh: ["非必要分析、营销或嵌入内容脚本应在取得适当同意前保持关闭。网站不会在您作出选择前主动加载这些脚本。若您直接打开第三方服务，该服务可能依据自身政策处理数据。"],
          },
        },
        {
          title: { vi: "Bật, tắt và thay đổi lựa chọn Cookie", en: "Enable, disable, or change consent", zh: "启用、关闭或修改同意选择" },
          body: {
            vi: ["Dùng nút bên dưới để mở hộp thoại tùy chỉnh. Nhóm thiết yếu luôn bật và bị khóa; bạn có thể bật hoặc tắt các nhóm chức năng, phân tích và marketing. Chọn Lưu lựa chọn để áp dụng. Chấp nhận tất cả bật mọi nhóm tùy chọn; Từ chối tất cả tắt các nhóm này. Lựa chọn mới thay thế lựa chọn trước đó."],
            en: ["Use the button below to open preferences. Essential storage is always on and locked; you can enable or disable functional, analytics, and marketing categories. Select Save choices to apply. Accept all enables every optional category; Reject all disables them. New choices replace the previous selection."],
            zh: ["点击下方按钮打开设置。必要存储始终启用且不可修改；您可启用或关闭功能、分析及营销类别。点击“保存选择”以应用设置。“全部接受”会启用所有可选类别；“全部拒绝”会关闭这些类别。新选择将替换先前设置。"],
          },
          settingsButton: true,
        },
        {
          title: { vi: "Cách xóa Cookie trong trình duyệt", en: "Deleting cookies in your browser", zh: "在浏览器中删除 Cookie" },
          lists: {
            vi: ["Chrome/Edge: mở Cài đặt → Quyền riêng tư và bảo mật → Cookie và dữ liệu trang web, sau đó chọn xóa dữ liệu hoặc quản lý theo website.", "Safari: mở Cài đặt/Settings → Quyền riêng tư/Privacy → Quản lý dữ liệu trang web/Manage Website Data rồi xóa dữ liệu cần thiết.", "Firefox: mở Cài đặt → Quyền riêng tư & Bảo mật → Cookie và dữ liệu trang web → Xóa dữ liệu."],
            en: ["Chrome/Edge: open Settings → Privacy and security → Cookies and site data, then clear data or manage it by site.", "Safari: open Settings → Privacy → Manage Website Data, then remove the data you choose.", "Firefox: open Settings → Privacy & Security → Cookies and Site Data → Clear Data."],
            zh: ["Chrome/Edge：打开“设置”→“隐私和安全”→“Cookie 和网站数据”，然后清除数据或按网站管理。", "Safari：打开“设置”→“隐私”→“管理网站数据”，然后删除所需数据。", "Firefox：打开“设置”→“隐私与安全”→“Cookie 和网站数据”→“清除数据”。"],
          },
        },
        {
          title: { vi: "Cookie của bên thứ ba", en: "Third-party cookies", zh: "第三方 Cookie" },
          body: {
            vi: ["Liên kết hoặc nội dung nhúng từ Google, YouTube, Vercel/CDN và nhà cung cấp khác có thể dùng công nghệ riêng khi bạn truy cập hoặc tương tác. Chúng tôi không kiểm soát Cookie do bên thứ ba đặt. Hãy xem chính sách của nhà cung cấp và đóng nội dung nhúng nếu không muốn tương tác."],
            en: ["Links or embeds from Google, YouTube, Vercel/CDNs, and other providers may use their own technologies when you visit or interact with them. We do not control third-party cookies. Review the provider's policy and avoid interacting with an embed if you do not want to engage with it."],
            zh: ["来自 Google、YouTube、Vercel/CDN 及其他服务商的链接或嵌入内容，可能在您访问或互动时使用其自身技术。我们无法控制第三方 Cookie。请查阅服务商政策；如不希望互动，请勿打开相关嵌入内容。"],
          },
        },
        {
          title: { vi: "Liên hệ và cập nhật Chính sách Cookie", en: "Contact and Cookie Policy updates", zh: "联系与 Cookie 政策更新" },
          body: {
            vi: ['Nếu có câu hỏi hoặc muốn thực hiện quyền liên quan đến lựa chọn Cookie, liên hệ <a href="mailto:thanhwindofficial@gmail.com">thanhwindofficial@gmail.com</a>. Chính sách có thể được cập nhật khi tính năng hoặc quy định thay đổi.'],
            en: ['For questions or requests about your cookie choices, contact <a href="mailto:thanhwindofficial@gmail.com">thanhwindofficial@gmail.com</a>. This policy may be updated when features or rules change.'],
            zh: ['如对 Cookie 选择有疑问或需要行使相关权利，请联系 <a href="mailto:thanhwindofficial@gmail.com">thanhwindofficial@gmail.com</a>。功能或法规变化时，本政策可能更新。'],
          },
        },
      ],
    },
  };

  const COOKIE_ROWS = {
    vi: [
      ["Cookie thiết yếu", "Vận hành và bảo mật", "Cookie phiên, thông tin vận hành", "Không cần sự đồng ý khi thực sự cần thiết", "Phiên hoặc theo cấu hình hạ tầng", "Một số chức năng có thể không hoạt động"],
      ["Cookie chức năng", "Ghi nhớ giao diện, tùy chọn tiện ích", "Tùy chọn giao diện, ngôn ngữ", "Cần sự đồng ý", "Tối đa 180 ngày hoặc theo nhà cung cấp", "Tùy chọn phải nhập lại"],
      ["Cookie phân tích", "Thống kê tổng hợp lượt dùng và hiệu năng", "Dữ liệu sử dụng tổng hợp", "Cần sự đồng ý", "Theo cấu hình dịch vụ; tối đa theo thông báo", "Không ảnh hưởng chức năng cốt lõi"],
      ["Tiếp thị / quảng cáo", "Đo lường chiến dịch hoặc cá nhân hóa quảng cáo", "Mã định danh quảng cáo nếu có", "Cần sự đồng ý", "Theo cấu hình nhà cung cấp", "Không ảnh hưởng chức năng cốt lõi"],
      ["Cookie bên thứ ba", "Nội dung nhúng, CDN hoặc dịch vụ ngoài", "Dữ liệu do nhà cung cấp xử lý", "Tùy mục đích và chính sách bên thứ ba", "Do nhà cung cấp quy định", "Một số nội dung nhúng có thể không hoạt động"],
    ],
    en: [
      ["Essential cookies", "Operation and security", "Session and operational data", "No consent where strictly necessary", "Session or infrastructure configuration", "Some features may not work"],
      ["Functional cookies", "Remember appearance and convenience preferences", "Appearance and language preferences", "Consent required", "Up to 180 days or provider settings", "Preferences may need to be re-entered"],
      ["Analytics cookies", "Aggregated usage and performance measurement", "Aggregated usage data", "Consent required", "Service settings; subject to notice", "Core features remain available"],
      ["Marketing / advertising", "Campaign measurement or ad personalization", "Advertising identifiers, if used", "Consent required", "Provider settings", "Core features remain available"],
      ["Third-party cookies", "Embedded content, CDN, or external services", "Data processed by the provider", "Depends on purpose and third-party policy", "Set by the provider", "Some embeds may not work"],
    ],
    zh: [
      ["必要 Cookie", "网站运行与安全", "会话及运行数据", "严格必要时无需同意", "会话期间或基础设施配置期限", "部分功能可能无法使用"],
      ["功能 Cookie", "记住显示模式及便捷偏好", "显示和语言偏好", "需要同意", "最多 180 天或服务商设置", "可能需要重新设置偏好"],
      ["分析 Cookie", "汇总衡量使用情况和性能", "汇总使用数据", "需要同意", "依服务设置并遵循相关提示", "核心功能不受影响"],
      ["营销 / 广告", "衡量营销活动或个性化广告", "如使用广告标识符", "需要同意", "由服务商设置", "核心功能不受影响"],
      ["第三方 Cookie", "嵌入内容、CDN 或外部服务", "由服务商处理的数据", "取决于用途及第三方政策", "由服务商规定", "部分嵌入内容可能无法使用"],
    ],
  };

  const RELATED = {
    privacy: ["terms", "cookies"],
    terms: ["privacy", "cookies"],
    cookies: ["privacy", "terms"],
  };
  const ROUTES = {
    privacy: "./privacy-policy.html",
    terms: "./terms-of-use.html",
    cookies: "./cookie-policy.html",
  };
  const LANG_NAMES = { vi: "VN", en: "EN", zh: "CN" };
  let language = "vi";
  let observer = null;
  let lastModalTrigger = null;
  let toastTimer = 0;

  function getLanguage() {
    try {
      const candidates = [LANG_KEY, "webtt_lang", "lg_nav_lang", "lang"];
      for (const key of candidates) {
        const raw = String(localStorage.getItem(key) || "").trim().toLowerCase();
        if (raw === "en" || raw.startsWith("en-")) return "en";
        if (raw === "zh" || raw.startsWith("zh-") || raw === "cn") return "zh";
        if (raw === "vi" || raw.startsWith("vi-") || raw === "vn") return "vi";
      }
      return "vi";
    } catch (error) {
      console.error("Unable to read the selected language.", error);
      return "vi";
    }
  }

  function localize(value) {
    if (typeof value === "string") return value;
    return value[language] || value.vi || "";
  }

  function policyPageKey() {
    return document.documentElement.dataset.policyPage;
  }

  function activePolicy() {
    return POLICIES[policyPageKey()];
  }

  function renderBody(section, index) {
    const paragraphs = section.body ? section.body[language] : [];
    const bullets = section.lists ? section.lists[language] : [];
    const paragraphHtml = (paragraphs || []).map((text) => `<p>${text}</p>`).join("");
    const listHtml = bullets && bullets.length
      ? `<ul>${bullets.map((text) => `<li>${text}</li>`).join("")}</ul>`
      : "";
    let extra = "";

    if (section.cookieTable) extra += renderCookieTable();
    if (section.settingsButton) {
      extra += `<p><button class="lg-glass lg-button" type="button" data-open-cookie-settings>${UI[language].cookieSettings}</button></p>`;
    }
    if (section.withdrawButton) {
      extra += `<p><button class="lg-glass lg-button" type="button" data-withdraw-cookie-consent>${UI[language].withdraw}</button></p>`;
    }
    return `<section class="lg-glass legal-section" id="section-${index + 1}" data-legal-section><h2><span class="legal-section-number">${String(index + 1).padStart(2, "0")}</span><span>${localize(section.title)}</span></h2>${paragraphHtml}${listHtml}${extra}</section>`;
  }

  function renderCookieTable() {
    const labels = {
      vi: ["Nhóm", "Mục đích", "Dữ liệu / công nghệ", "Yêu cầu đồng ý", "Thời hạn", "Khi từ chối"],
      en: ["Category", "Purpose", "Data / technology", "Consent", "Duration", "If declined"],
      zh: ["类别", "用途", "数据 / 技术", "同意要求", "期限", "拒绝后的影响"],
    }[language];
    const rows = COOKIE_ROWS[language].map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("");
    return `<div class="legal-table-wrap" role="region" tabindex="0" aria-label="${language === "vi" ? "Bảng phân loại Cookie" : language === "en" ? "Cookie categories table" : "Cookie 分类表"}"><table class="legal-table"><thead><tr>${labels.map((label) => `<th scope="col">${label}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>`;
  }

  function renderPage() {
    const policy = activePolicy();
    const ui = UI[language];
    if (!policy) return;
    document.documentElement.lang = language === "zh" ? "zh-CN" : language;
    document.title = `${localize(policy.title)} | Thanh Wind Official`;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = localize(policy.description);

    const summary = [
      [ui.updated, language === "vi" ? "15/12/2026" : language === "en" ? "15 Dec 2026" : "2026年12月15日"],
      [ui.version, policy.version],
      [ui.status, ui.active],
      [ui.owner, ui.operator],
    ].map(([label, value]) => `<div class="legal-summary-card"><span>${label}</span><strong>${value}</strong></div>`).join("");

    const toc = policy.sections.map((section, index) => `<a href="#section-${index + 1}" data-toc-link="${index + 1}"><span>${String(index + 1).padStart(2, "0")}</span><span>${localize(section.title)}</span></a>`).join("");
    const sections = policy.sections.map((section, index) => renderBody(section, index)).join("");
    const info = `<section class="lg-glass legal-info-card"><h2>${ui.info}</h2><div class="legal-info-item"><span>${ui.updated}</span><strong>${language === "vi" ? "15 tháng 12 năm 2026" : language === "en" ? "15 December 2026" : "2026年12月15日"}</strong></div><div class="legal-info-item"><span>${ui.version}</span><strong>${policy.version}</strong></div><div class="legal-info-item"><span>${ui.owner}</span><strong>${ui.operator}</strong></div><div class="legal-info-item"><span>${language === "vi" ? "Liên hệ" : language === "en" ? "Contact" : "联系"}</span><a href="mailto:${EMAIL}">${EMAIL}</a></div></section>`;
    const related = RELATED[policyPageKey()].map((key) => `<a class="lg-glass legal-related-card" href="${ROUTES[key]}"><span>${ui.relatedOpen}</span><strong>${localize(POLICIES[key].title)}</strong></a>`).join("");

    document.getElementById("legal-page-root").innerHTML = `
      <div class="legal-page">
        <section class="lg-glass legal-hero">
          <p class="legal-kicker">${localize(policy.kicker)}</p>
          <h1>${localize(policy.title)}</h1>
          <p class="legal-hero-description">${localize(policy.description)}</p>
          <a class="lg-glass lg-button" href="./index.html">${ui.back}</a>
          <div class="legal-summary-grid">${summary}</div>
        </section>
        <div class="legal-layout">
          <aside class="lg-glass legal-toc" aria-label="${ui.toc}">
            <h2>${ui.toc}</h2>
            <nav class="legal-toc-list">${toc}</nav>
          </aside>
          <div class="legal-content">
            ${info}
            ${sections}
            <section class="legal-related-section" aria-label="${ui.related}">
              <h2>${ui.related}</h2>
              <div class="legal-related">${related}</div>
            </section>
          </div>
        </div>
      </div>`;
    updateHeaderLabels();
    observeSections();
  }

  function updateHeaderLabels() {
    const ui = UI[language];
    document.querySelectorAll("[data-legal-i18n]").forEach((element) => {
      const key = element.dataset.legalI18n.split(".");
      let value = UI[language];
      for (const part of key) value = value && value[part];
      if (typeof value === "string") element.textContent = value;
    });
    document.querySelectorAll("[data-legal-aria]").forEach((element) => {
      const key = element.dataset.legalAria.split(".");
      let value = UI[language];
      for (const part of key) value = value && value[part];
      if (typeof value === "string") element.setAttribute("aria-label", value);
    });

    const isDark = document.documentElement.classList.contains("dark");
    const themeButton = document.querySelector("[data-legal-theme-toggle]");
    if (themeButton) {
      themeButton.innerHTML = isDark ? ICONS.sun : ICONS.moon;
      const label = isDark ? ui.theme.light : ui.theme.dark;
      themeButton.setAttribute("aria-label", label);
      themeButton.title = label;
      themeButton.setAttribute("aria-pressed", String(isDark));
    }
    const languageButton = document.querySelector("[data-legal-language-toggle]");
    if (languageButton) languageButton.textContent = LANG_NAMES[language];
    const mobileButton = document.querySelector("[data-legal-mobile-toggle]");
    if (mobileButton) {
      mobileButton.innerHTML = ICONS.menu;
      mobileButton.setAttribute("aria-label", ui.nav.menu);
    }
    document.querySelectorAll("[data-legal-language]").forEach((button) => {
      button.setAttribute("aria-current", String(button.dataset.legalLanguage === language));
      button.textContent = button.dataset.legalLanguage === "vi"
        ? "VN · Tiếng Việt"
        : button.dataset.legalLanguage === "en"
          ? "EN · English"
          : "CN · 简体中文";
    });
  }

  function setLanguage(nextLanguage) {
    const raw = String(nextLanguage || "").trim().toLowerCase();
    const normalized =
      raw === "cn" || raw.startsWith("zh")
        ? "zh"
        : raw.startsWith("en")
          ? "en"
          : "vi";
    if (!UI[normalized] || normalized === language) return;
    language = normalized;
    try {
      localStorage.setItem(LANG_KEY, language);
    } catch (error) {
      console.error("Unable to save the selected language.", error);
    }
    renderPage();
    updateHeaderLabels();
    renderCookieConsent();
  }

  function observeSections() {
    if (observer) observer.disconnect();
    if (!("IntersectionObserver" in window)) return;
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const index = entry.target.id.replace("section-", "");
        document.querySelectorAll("[data-toc-link]").forEach((link) => {
          const current = link.dataset.tocLink === index;
          if (current) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
        document.querySelectorAll("[data-legal-section]").forEach((section) => {
          section.classList.toggle("is-reading", section === entry.target);
        });
      });
    }, { rootMargin: "-18% 0px -68% 0px", threshold: 0 });
    document.querySelectorAll("[data-legal-section]").forEach((section) => observer.observe(section));
  }

  function readConsent() {
    try {
      const raw = localStorage.getItem(CONSENT_KEY);
      if (!raw) return null;
      const consent = JSON.parse(raw);
      if (!consent || typeof consent !== "object" || !Number.isFinite(consent.expiresAt)) return null;
      if (consent.expiresAt <= Date.now()) {
        localStorage.removeItem(CONSENT_KEY);
        return null;
      }
      return consent;
    } catch (error) {
      console.error("Unable to read cookie consent preferences.", error);
      return null;
    }
  }

  function saveConsent(preferences) {
    const now = Date.now();
    const consent = {
      version: 1,
      essential: true,
      functional: Boolean(preferences.functional),
      analytics: Boolean(preferences.analytics),
      marketing: Boolean(preferences.marketing),
      updatedAt: now,
      expiresAt: now + CONSENT_TTL,
    };
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
    } catch (error) {
      console.error("Unable to save cookie consent preferences.", error);
      showToast(language === "vi"
        ? "Không thể lưu lựa chọn Cookie. Hãy kiểm tra cài đặt trình duyệt."
        : language === "en"
          ? "Cookie choices could not be saved. Check your browser settings."
          : "无法保存 Cookie 选择，请检查浏览器设置。");
      return false;
    }
    renderCookieConsent();
    showToast(UI[language].saved);
    return true;
  }

  function renderCookieConsent() {
    const root = document.getElementById("cookie-consent-root");
    if (!root) return;
    const ui = UI[language];
    const consent = readConsent();
    const isCookiePolicy = policyPageKey() === "cookies";
    const banner = consent ? "" : `
      <aside class="lg-glass cookie-banner" aria-label="${ui.cookieTitle}" data-cookie-banner>
        <div class="cookie-banner-inner">
          <div class="cookie-banner-copy"><strong>${ui.cookieTitle}</strong><p>${ui.cookieBody} <a href="./cookie-policy.html">${UI[language].footer.cookies}</a></p></div>
          <div class="cookie-banner-actions">
            <button class="lg-glass lg-button" type="button" data-cookie-action="accept">${ui.acceptAll}</button>
            <button class="lg-glass lg-button" type="button" data-cookie-action="reject">${ui.rejectAll}</button>
            <button class="lg-glass lg-button" type="button" data-cookie-action="customize">${ui.customize}</button>
          </div>
        </div>
      </aside>`;
    const modal = `
      <div class="cookie-modal-backdrop" data-cookie-backdrop hidden>
        <section class="lg-glass cookie-modal" role="dialog" aria-modal="true" aria-labelledby="cookie-modal-title" aria-describedby="cookie-modal-description">
          <div class="cookie-modal-heading"><h2 id="cookie-modal-title">${ui.cookieSettings}</h2><button class="lg-glass legal-icon-button" type="button" data-cookie-close aria-label="${ui.close}">×</button></div>
          <p class="cookie-modal-description" id="cookie-modal-description">${ui.modalDescription}</p>
          ${renderConsentCategory("essential", ui.essential, ui.alwaysOn, true, true)}
          ${renderConsentCategory("functional", ui.functional, ui.functionalHelp, Boolean(consent && consent.functional))}
          ${renderConsentCategory("analytics", ui.analytics, ui.analyticsHelp, Boolean(consent && consent.analytics))}
          ${renderConsentCategory("marketing", ui.marketing, ui.marketingHelp, Boolean(consent && consent.marketing))}
          <div class="cookie-modal-actions">
            <button class="lg-glass lg-button" type="button" data-cookie-action="accept">${ui.acceptAll}</button>
            <button class="lg-glass lg-button" type="button" data-cookie-action="reject">${ui.rejectAll}</button>
            <button class="lg-glass lg-button" type="button" data-cookie-action="save">${ui.saveChoices}</button>
          </div>
        </section>
      </div>`;
    const settingsButton = isCookiePolicy && consent
      ? `<button class="lg-glass legal-icon-button cookie-policy-settings" type="button" data-open-cookie-settings aria-label="${ui.openSettings}" title="${ui.openSettings}">⚙</button>`
      : "";
    root.innerHTML = `${banner}${modal}${settingsButton}`;
  }

  function renderConsentCategory(key, label, help, checked, disabled = false) {
    const id = `consent-${key}`;
    return `<div class="cookie-category"><div class="cookie-category-copy"><strong>${label}</strong><span>${help}</span></div><label class="consent-switch" for="${id}"><input id="${id}" type="checkbox" data-consent-category="${key}"${checked ? " checked" : ""}${disabled ? " disabled" : ""}><span class="consent-switch-track" aria-hidden="true"></span></label></div>`;
  }

  function showToast(message) {
    const existing = document.querySelector(".cookie-toast");
    if (existing) existing.remove();
    const toast = document.createElement("div");
    toast.className = "cookie-toast";
    toast.setAttribute("role", "status");
    toast.textContent = message;
    document.body.appendChild(toast);
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.remove(), 3200);
  }

  function openCookieModal(trigger) {
    const backdrop = document.querySelector("[data-cookie-backdrop]");
    if (!backdrop) return;
    lastModalTrigger = trigger || document.activeElement;
    backdrop.hidden = false;
    const closeButton = backdrop.querySelector("[data-cookie-close]");
    if (closeButton) closeButton.focus();
    document.body.classList.add("cookie-modal-open");
  }

  function closeCookieModal() {
    const backdrop = document.querySelector("[data-cookie-backdrop]");
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    document.body.classList.remove("cookie-modal-open");
    if (lastModalTrigger && typeof lastModalTrigger.focus === "function") lastModalTrigger.focus();
  }

  function getModalPreferences() {
    const get = (key) => {
      const input = document.querySelector(`[data-consent-category="${key}"]`);
      return Boolean(input && input.checked);
    };
    return { functional: get("functional"), analytics: get("analytics"), marketing: get("marketing") };
  }

  function processCookieAction(action, trigger) {
    if (action === "customize") {
      openCookieModal(trigger);
      return;
    }
    if (action === "accept") {
      saveConsent({ functional: true, analytics: true, marketing: true });
      closeCookieModal();
      return;
    }
    if (action === "reject") {
      saveConsent({ functional: false, analytics: false, marketing: false });
      closeCookieModal();
      return;
    }
    if (action === "save") {
      saveConsent(getModalPreferences());
      closeCookieModal();
    }
  }

  function withdrawConsent() {
    if (!saveConsent({ functional: false, analytics: false, marketing: false })) return;
    showToast(UI[language].withdrawn);
    closeCookieModal();
  }

  function normalizeThemePreference() {
    let savedTheme = null;
    try {
      savedTheme = localStorage.getItem(THEME_KEY);
      if (!savedTheme || savedTheme === "system" || (savedTheme !== "light" && savedTheme !== "dark")) {
        savedTheme = "light";
        localStorage.setItem(THEME_KEY, "light");
      }
    } catch (error) {
      savedTheme = "light";
    }
    document.documentElement.classList.toggle("dark", savedTheme === "dark");
  }

  function initialize() {
    if (!document.documentElement.dataset.policyPage) return;
    normalizeThemePreference();
    language = getLanguage();
    renderPage();
    renderCookieConsent();
    updateHeaderLabels();

    document.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;
      const languageChoice = target.closest("[data-legal-language]");
      if (languageChoice) {
        setLanguage(languageChoice.dataset.legalLanguage);
        const menu = document.getElementById("legal-language-menu");
        if (menu) menu.hidden = true;
        const toggle = document.querySelector("[data-legal-language-toggle]");
        if (toggle) toggle.setAttribute("aria-expanded", "false");
        return;
      }
      const languageToggle = target.closest("[data-legal-language-toggle]");
      if (languageToggle) {
        const menu = document.getElementById("legal-language-menu");
        if (menu) {
          menu.hidden = !menu.hidden;
          languageToggle.setAttribute("aria-expanded", String(!menu.hidden));
        }
        return;
      }
      const themeToggle = target.closest("[data-legal-theme-toggle]");
      if (themeToggle) {
        const isDark = document.documentElement.classList.contains("dark");
        const nextTheme = isDark ? "light" : "dark";
        document.documentElement.classList.toggle("dark", nextTheme === "dark");
        try {
          localStorage.setItem(THEME_KEY, nextTheme);
        } catch (error) {
          console.error("Unable to save the selected appearance.", error);
        }
        updateHeaderLabels();
        return;
      }
      const mobileToggle = target.closest("[data-legal-mobile-toggle]");
      if (mobileToggle) {
        const menu = document.getElementById("legal-mobile-nav");
        if (menu) {
          menu.hidden = !menu.hidden;
          mobileToggle.setAttribute("aria-expanded", String(!menu.hidden));
        }
        return;
      }
      const openSettings = target.closest("[data-open-cookie-settings]");
      if (openSettings) {
        openCookieModal(openSettings);
        return;
      }
      const action = target.closest("[data-cookie-action]");
      if (action) {
        processCookieAction(action.dataset.cookieAction, action);
        return;
      }
      if (target.closest("[data-cookie-close]")) {
        closeCookieModal();
        return;
      }
      if (target.matches("[data-cookie-backdrop]")) {
        closeCookieModal();
        return;
      }
      if (target.closest("[data-withdraw-cookie-consent]")) {
        withdrawConsent();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeCookieModal();
        const menu = document.getElementById("legal-language-menu");
        if (menu) menu.hidden = true;
      }
    });
    window.addEventListener("storage", (event) => {
      if (event.key === LANG_KEY) {
        language = getLanguage();
        renderPage();
        updateHeaderLabels();
        renderCookieConsent();
      }
      if (event.key === THEME_KEY) {
        const nextTheme = event.newValue === "dark" ? "dark" : "light";
        document.documentElement.classList.toggle("dark", nextTheme === "dark");
        updateHeaderLabels();
      }
      if (event.key === CONSENT_KEY) renderCookieConsent();
    });
    document.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      const link = target && target.closest("[data-toc-link]");
      if (link) {
        event.preventDefault();
        const section = document.getElementById(`section-${link.dataset.tocLink}`);
        if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
    document.addEventListener("click", (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target || target.closest(".legal-language")) return;
      const menu = document.getElementById("legal-language-menu");
      const toggle = document.querySelector("[data-legal-language-toggle]");
      if (menu && !menu.hidden) {
        menu.hidden = true;
        if (toggle) toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();
