/* ==========================================================
   PORTFOLIO — logic hiển thị
   Bạn KHÔNG cần sửa file này để cập nhật nội dung.
   Nội dung nằm trong thư mục /content (*.json).
   ========================================================== */
(function () {
  "use strict";

  /* ---------- Chữ cố định của giao diện (3 ngôn ngữ) ---------- */
  const UI = {
    vi: { briefBtn: "Liên hệ hợp tác", briefTitle: "Gửi brief", briefName: "Họ và tên", briefEmail: "Email", briefPhone: "Điện thoại / LINE / Zalo", briefType: "Bạn quan tâm đến", briefMsg: "Nội dung", briefPh: "Chia sẻ ý tưởng, thời gian và ngân sách dự kiến (nếu có)…", briefSend: "Gửi tin nhắn", briefNote: "Bấm gửi sẽ mở ứng dụng email của bạn với nội dung đã điền sẵn.", briefTypes: ["Nhận diện thương hiệu / logo", "Bao bì sản phẩm", "Key visual / poster", "3D sản phẩm / render", "Thực tập / tuyển dụng", "Khác"], briefReq: "Vui lòng điền đủ các mục có dấu *.", logoCap: "Logo cá nhân · dựng trên lưới 45°", detail: "Xem chi tiết", moreBe: "Xem thêm dự án trên Behance", moreBeHint: "Quét mã QR bằng điện thoại hoặc bấm để mở trang Behance của tôi.", openBe: "Mở Behance", scene: "Phân cảnh", buyLine: "Mua trên LINE", stkPreview: "Xem trước một số sticker", protoTap: "Chạm để chạy prototype", protoNote: "Prototype được tải trực tiếp từ Figma. Nếu khung không hiện, hãy dùng nút mở trên Figma bên dưới.", tabWork: "Dự án cá nhân", tabAbout: "Giới thiệu", tabAwards: "Giải thưởng", tabStories: "Social & Stories", tabContact: "Liên hệ",
          cvBtn: "Tải CV", projects: "Dự án", awards: "Giải thưởng", langsCount: "Ngôn ngữ",
          all: "Tất cả", education: "Học vấn", experience: "Kinh nghiệm làm việc", activities: "Hoạt động ngoại khoá", languages: "Ngôn ngữ",
          skills: "Kỹ năng", workExp: "Kinh nghiệm làm việc", projExp: "Kinh nghiệm dự án", toolsAux: "Phần mềm bổ trợ", tools: "Công cụ", toolsSkills: "Kỹ năng & công cụ", toolsUsed: "Công cụ đã dùng",
          year: "Năm", client: "Khách hàng", category: "Loại", viewProject: "Xem dự án",
          openLink: "Mở liên kết", visit: "Xem bản đầy đủ", copied: "Đã sao chép liên kết", copiedEmail: "Đã sao chép email",
          empty: "Chưa có dự án trong mục này.", emptyTool: "Chưa có dự án nào dùng công cụ này.", phone: "Điện thoại", featured: "Nổi bật", back: "Quay lại",
          prev: "Trước", next: "Tiếp theo", copy: "Sao chép email", share: "Chia sẻ", close: "Đóng",
          ask: "Hỏi về dự án này", askSubject: "Về dự án", madeWith: "Thực hiện bằng", clearFilter: "Bỏ lọc", byTool: "Lọc theo công cụ",
          intro30: "Giới thiệu 30s", hello: "Xin chào, tôi là", journey: "Hành trình", achievements: "Thành tựu",
          featuredWork: "Dự án nổi bật", seeAll: "Xem tất cả dự án", letsTalk: "Liên hệ",
          ctaTitle: "Cùng hợp tác nhé?", ctaText: "Mình luôn sẵn lòng trao đổi về cơ hội thực tập, việc làm và dự án mới.", sendEmail: "Gửi email",
          storiesIntro: "Vlog, khoảnh khắc đời thường và những câu chuyện mình muốn chia sẻ ngoài thiết kế.", follow: "Theo dõi mình trên",
          readMore: "Đọc tiếp", storyEmpty: "Chưa có câu chuyện nào.",
          tag_story: "Câu chuyện", tag_vlog: "Vlog", tag_inspiration: "Cảm hứng", tag_daily: "Thường ngày", tag_milestone: "Cột mốc", layout: "Đổi bố cục (2 cột / 1 cột)", toSingle: "Bố cục 1 cột – thông tin cá nhân nằm trong mục Giới thiệu", toSplit: "Bố cục 2 cột", moments: "Khoảnh khắc đời thường", posts: "Bài viết", photos: "ảnh", vlogs: "Vlog", introHint: "Xem nhanh hồ sơ", fullProject: "Xem toàn bộ dự án", featuredAw: "Giải thưởng nổi bật", earlier: "Trước đó", expSoon: "Nội dung đang được cập nhật.", experience2: "Kinh nghiệm", theme: "Chế độ sáng / tối", projUnit: "dự án", toLight: "Đã chuyển sang chế độ sáng", toDark: "Đã chuyển sang chế độ tối", hello2: "Lời chào", otherYear: "Khác", qrTitle: "Portfolio QR", qrHint: "Quét bằng điện thoại để mở portfolio", qrShort: "Quét để xem trên điện thoại", storiesIntro2: "",
          loadError: "Không tải được nội dung. Hãy mở trang qua GitHub Pages hoặc một máy chủ cục bộ (xem README)." },
    en: { briefBtn: "Work with me", briefTitle: "Send a brief", briefName: "Full name", briefEmail: "Email", briefPhone: "Phone / LINE", briefType: "You are interested in", briefMsg: "Message", briefPh: "Share your idea, timeline and budget (if any)…", briefSend: "Send message", briefNote: "Sending opens your email app with everything filled in.", briefTypes: ["Brand identity / logo", "Packaging", "Key visual / poster", "3D product / rendering", "Internship / job", "Other"], briefReq: "Please fill in all fields marked *.", logoCap: "Personal logo · built on a 45° grid", detail: "Details", moreBe: "See more projects on Behance", moreBeHint: "Scan the QR code with your phone or click to open my Behance.", openBe: "Open Behance", scene: "Shot", buyLine: "Buy on LINE", stkPreview: "Sticker preview", protoTap: "Tap to run the prototype", protoNote: "The prototype loads live from Figma. If the frame stays empty, use the Figma button below.", tabWork: "Personal Projects", tabAbout: "About me", tabAwards: "Awards", tabStories: "Social & Stories", tabContact: "Contact",
          cvBtn: "Download CV", projects: "Projects", awards: "Awards", langsCount: "Languages",
          all: "All", education: "Education", experience: "Work experience", activities: "Extracurricular activities", languages: "Languages",
          skills: "Skills", workExp: "Work experience", projExp: "Project experience", toolsAux: "Supporting software", tools: "Tools", toolsSkills: "Skills & tools", toolsUsed: "Tools used",
          year: "Year", client: "Client", category: "Category", viewProject: "View project",
          openLink: "Open link", visit: "View full project", copied: "Link copied", copiedEmail: "Email copied",
          empty: "No projects in this category yet.", emptyTool: "No projects use this tool yet.", phone: "Phone", featured: "Featured", back: "Back",
          prev: "Previous", next: "Next", copy: "Copy email", share: "Share", close: "Close",
          ask: "Ask about this project", askSubject: "About the project", madeWith: "Made with", clearFilter: "Clear filter", byTool: "Filter by tool",
          intro30: "30s intro", hello: "Hi, I'm", journey: "Journey", achievements: "Achievements",
          featuredWork: "Featured projects", seeAll: "See all projects", letsTalk: "Contact",
          ctaTitle: "Let's work together", ctaText: "I'm always happy to talk about internships, roles and new projects.", sendEmail: "Send email",
          storiesIntro: "Vlogs, everyday moments and the stories I want to share beyond design.", follow: "Follow me on",
          readMore: "Read more", storyEmpty: "No stories yet.",
          tag_story: "Story", tag_vlog: "Vlog", tag_inspiration: "Inspiration", tag_daily: "Everyday", tag_milestone: "Milestone", layout: "Switch layout (2 columns / 1 column)", toSingle: "1-column layout – personal info is now under About", toSplit: "2-column layout", moments: "Everyday moments", posts: "Posts", photos: "photos", vlogs: "Vlog", introHint: "Quick profile tour", fullProject: "See the full project", featuredAw: "Highlights", earlier: "Earlier", expSoon: "Coming soon.", experience2: "Experience", theme: "Light / dark mode", projUnit: "projects", toLight: "Light mode on", toDark: "Dark mode on", hello2: "Hello", otherYear: "Other", qrTitle: "Portfolio QR", qrHint: "Scan with your phone to open my portfolio", qrShort: "Scan to view on your phone", storiesIntro2: "",
          loadError: "Could not load content. Open the site via GitHub Pages or a local server (see README)." },
    zh: { briefBtn: "聯絡合作", briefTitle: "傳送合作需求", briefName: "姓名", briefEmail: "Email", briefPhone: "電話 / LINE", briefType: "合作類型", briefMsg: "需求內容", briefPh: "請簡述你的想法、時程與預算（如有）…", briefSend: "送出訊息", briefNote: "送出後將開啟你的郵件程式，內容已自動填好。", briefTypes: ["品牌識別 / 標誌", "產品包裝", "主視覺 / 海報", "3D 產品 / 渲染", "實習 / 工作機會", "其他"], briefReq: "請填寫所有標示 * 的欄位。", logoCap: "個人標誌 · 以 45° 網格構成", detail: "查看詳情", moreBe: "在 Behance 查看更多作品", moreBeHint: "用手機掃描 QR Code，或點擊開啟我的 Behance。", openBe: "開啟 Behance", scene: "分鏡", buyLine: "在 LINE 購買", stkPreview: "部分貼圖預覽", protoTap: "點擊開始試用原型", protoNote: "原型直接從 Figma 載入。若畫面沒有顯示，請點下方按鈕在 Figma 開啟。", tabWork: "個人專案", tabAbout: "關於我", tabAwards: "獎項", tabStories: "社群與故事", tabContact: "聯絡",
          cvBtn: "下載履歷", projects: "專案/作品", awards: "獎項", langsCount: "語言",
          all: "全部", education: "教育背景", experience: "工作經歷", activities: "課外活動", languages: "語言能力",
          skills: "專業技能", workExp: "工作經歷", projExp: "專案經歷", toolsAux: "輔助軟體", tools: "使用工具", toolsSkills: "技能與工具", toolsUsed: "使用工具",
          year: "年份", client: "客戶", category: "類別", viewProject: "查看專案",
          openLink: "開啟連結", visit: "查看完整專案", copied: "已複製連結", copiedEmail: "已複製電子郵件",
          empty: "此類別尚無專案。", emptyTool: "目前沒有使用此工具的專案。", phone: "電話", featured: "精選", back: "返回",
          prev: "上一個", next: "下一個", copy: "複製電子郵件", share: "分享", close: "關閉",
          ask: "詢問此專案", askSubject: "關於專案", madeWith: "使用工具", clearFilter: "清除篩選", byTool: "依工具篩選",
          intro30: "30 秒認識我", hello: "你好，我是", journey: "經歷", achievements: "成就",
          featuredWork: "精選專案", seeAll: "查看所有專案", letsTalk: "聯絡",
          ctaTitle: "一起合作吧！", ctaText: "歡迎與我聊聊實習、工作機會或新專案。", sendEmail: "寄送電子郵件",
          storiesIntro: "設計之外的 Vlog、生活片刻與想分享的故事。", follow: "追蹤我",
          readMore: "閱讀更多", storyEmpty: "目前還沒有故事。",
          tag_story: "故事", tag_vlog: "Vlog", tag_inspiration: "靈感", tag_daily: "日常", tag_milestone: "里程碑", layout: "切換版面（雙欄／單欄）", toSingle: "單欄版面——個人資訊已移至「關於我」", toSplit: "雙欄版面", moments: "生活片刻", posts: "文章", photos: "張照片", vlogs: "Vlog", introHint: "快速認識我", fullProject: "查看完整專案", featuredAw: "代表獎項", earlier: "更早", expSoon: "內容更新中。", experience2: "經歷", theme: "淺色／深色模式", projUnit: "個專案", toLight: "已切換為淺色模式", toDark: "已切換為深色模式", hello2: "自我介紹", otherYear: "其他", qrTitle: "個人作品集 QR", qrHint: "用手機掃描即可開啟作品集", qrShort: "掃描以手機瀏覽", storiesIntro2: "",
          loadError: "無法載入內容。請透過 GitHub Pages 或本機伺服器開啟網站（見 README）。" }
  };
  const LANGS = ["vi", "en", "zh"];
  const HTML_LANG = { vi: "vi", en: "en", zh: "zh-Hant" };
  const LANG_SHORT = { vi: "VI", en: "EN", zh: "繁中" };

  /* ---------- Icon (tự vẽ, nét mảnh) ---------- */
  /* Bộ icon thống nhất: lưới 24px, nét 1.7 bo tròn, góc bo lớn, một màu (currentColor) */
  const P = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICONS = {
    phone: P('<rect x="6" y="2.5" width="12" height="19" rx="4"/><path d="M10.5 18h3"/>'),
    cube: P('<path d="M12 3.2 19.5 7.4v9.2L12 20.8 4.5 16.6V7.4z"/><path d="M4.8 7.6 12 11.8l7.2-4.2M12 11.8v8.7"/>'),
    play: P('<rect x="3" y="5" width="18" height="14" rx="4.5"/><path d="M10.3 9.4v5.2l4.4-2.6z"/>'),
    playc: P('<circle cx="12" cy="12" r="9"/><path d="M10.3 9.2v5.6l4.6-2.8z"/>'),
    poster: P('<rect x="5" y="3" width="14" height="18" rx="4"/><circle cx="12" cy="10" r="2.6"/><path d="M9.5 16.5h5"/>'),
    box: P('<rect x="4" y="8" width="16" height="12" rx="4"/><path d="M7.2 8 8.4 5.3A2 2 0 0 1 10.2 4h3.6a2 2 0 0 1 1.8 1.3L16.8 8M10 13h4"/>'),
    book: P('<path d="M12 6.6C10.2 5 7.8 4.5 4.5 4.5v13.8c3.3 0 5.7.5 7.5 2.2 1.8-1.7 4.2-2.2 7.5-2.2V4.5c-3.3 0-5.7.5-7.5 2.1z"/><path d="M12 6.6v13.6"/>'),
    flask: P('<path d="M9.5 3.5h5M10.5 3.5v5.3l-5.2 8.6A2.1 2.1 0 0 0 7.1 20.5h9.8a2.1 2.1 0 0 0 1.8-3.1l-5.2-8.6V3.5"/><path d="M8 15.5h8"/>'),
    star: P('<path d="M12 3.6l2.5 5.1 5.6.8-4 3.9 1 5.6L12 16.4 6.9 19l1-5.6-4-3.9 5.6-.8z"/>'),
    brush: P('<path d="M4.5 19.5 5.6 15 15.4 5.2a2.2 2.2 0 0 1 3.1 0l.3.3a2.2 2.2 0 0 1 0 3.1L9 18.4z"/><path d="M13.5 7l3.5 3.5"/>'),
    camera: P('<rect x="3" y="6.5" width="18" height="13.5" rx="4.5"/><path d="M8.5 6.5 9.6 4.6a1.3 1.3 0 0 1 1.1-.6h2.6a1.3 1.3 0 0 1 1.1.6l1.1 1.9"/><circle cx="12" cy="13.2" r="3.2"/>'),
    globe: P('<circle cx="12" cy="12" r="9"/><path d="M3.5 12h17M12 3c-2.3 2.5-3.5 5.5-3.5 9s1.2 6.5 3.5 9c2.3-2.5 3.5-5.5 3.5-9S14.3 5.5 12 3z"/>'),
    award: P('<circle cx="12" cy="9.5" r="5.5"/><path d="M8.9 14 7.8 20.3 12 18.2l4.2 2.1L15.1 14"/>'),
    share: P('<path d="M12 14.5V3.8M7.8 7.8 12 3.6l4.2 4.2"/><path d="M5 12.5v4A3.5 3.5 0 0 0 8.5 20h7a3.5 3.5 0 0 0 3.5-3.5v-4"/>'),
    arrow: P('<path d="M7.5 16.5 16.5 7.5M9.5 7.5h7v7"/>'),
    arrowR: P('<path d="M5 12h14M13.5 6.5 19 12l-5.5 5.5"/>'),
    left: P('<path d="M14.5 6 8.5 12l6 6"/>'),
    right: P('<path d="M9.5 6l6 6-6 6"/>'),
    down: P('<path d="M6 9.5l6 6 6-6"/>'),
    close: P('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'),
    pin: P('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>'),
    download: P('<path d="M12 3.8v10.7M7.8 10.3 12 14.5l4.2-4.2"/><path d="M5 15.5v1A3.5 3.5 0 0 0 8.5 20h7a3.5 3.5 0 0 0 3.5-3.5v-1"/>'),
    copy: P('<rect x="8" y="8" width="12.5" height="12.5" rx="4"/><path d="M16 8V7.5A4 4 0 0 0 12 3.5H7.5a4 4 0 0 0-4 4V12a4 4 0 0 0 4 4H8"/><path d="M11.5 16.5h2.5"/>'),
    images: P('<rect x="3.5" y="6.5" width="13" height="13" rx="4"/><path d="M8 3.5h8.5a4 4 0 0 1 4 4V16"/><path d="m6.5 16.5 2.8-3 2.2 2.2 1.5-1.4 1.5 1.6"/>'),
    video: P('<circle cx="12" cy="12" r="9"/><path d="M10.3 9.2v5.6l4.6-2.8z"/>'),
    brief: P('<path d="M13 3.5H8.5A3.5 3.5 0 0 0 5 7v10a3.5 3.5 0 0 0 3.5 3.5h7A3.5 3.5 0 0 0 19 17v-4"/><path d="M8.5 9.5h3.5M8.5 13h2.5M8.5 16.5h5"/><path d="m15.3 11.2 4.9-4.9a1.6 1.6 0 0 0-2.3-2.3L13 8.9l-.6 2.9z"/>'),
    mail: P('<rect x="3" y="5" width="18" height="14" rx="4.5"/><path d="m7 9.5 5 3.5 5-3.5"/>'),
    chat: P('<path d="M7.5 4h9A3.5 3.5 0 0 1 20 7.5v6a3.5 3.5 0 0 1-3.5 3.5H11l-4 3.5V17h0A3.5 3.5 0 0 1 4 13.5v-6A3.5 3.5 0 0 1 7.5 4z"/><path d="M8.5 9h7M8.5 12.3h4.5"/>'),
    work: P('<rect x="3.5" y="7.5" width="17" height="12.5" rx="4"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M10 14h4"/>'),
    school: P('<path d="M2.8 9.3 12 4.8l9.2 4.5L12 13.8z"/><path d="M6.5 11.3v4.4c0 1.4 2.5 3.3 5.5 3.3s5.5-1.9 5.5-3.3v-4.4M21.2 9.3v5"/>'),
    lang: P('<path d="M4 5.5h9M8.5 3.5v2M10.8 5.5c-.6 4-3 7-6.3 8.5M6.3 8.5c1 2.2 2.8 4 5.2 5"/><path d="m12.5 20.5 4-9 4 9M13.9 17.5h5.2"/>'),
    feather: P('<path d="M19.5 4.5c-6.5 0-11.5 4.5-11.5 11v4"/><path d="M8 15.5h5.5c3.5 0 6-4.5 6-11M8 11.5h7.5"/>'),
    grid: P('<rect x="3.5" y="3.5" width="7" height="7" rx="2.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="2.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="2.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="2.5"/>'),
    users: P('<circle cx="9.5" cy="8.5" r="3.5"/><path d="M3.5 19.5c.8-3.2 3.2-5 6-5s5.2 1.8 6 5M15.5 5.2a3.4 3.4 0 0 1 0 6.6M18 14.8c1.3.8 2.2 2.4 2.5 4.7"/>'),
    spark: P('<path d="M12 3.5c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7z"/><path d="M18.5 16.5v3M17 18h3"/>'),
    flag: P('<path d="M5.5 20.5v-16"/><path d="M5.5 4.5h9.8a1 1 0 0 1 .8 1.6L14 9l2.1 2.9a1 1 0 0 1-.8 1.6H5.5"/>'),
    filter: P('<path d="M4.5 5h15M7 12h10M10 19h4"/>'),
    sun: P('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>'),
    moon: P('<path d="M19.5 14.6A7.9 7.9 0 1 1 9.4 4.5a6.4 6.4 0 0 0 10.1 10.1z"/>'),
    layout: P('<rect x="3" y="4" width="18" height="16" rx="4.5"/><path d="M9 8v8"/>'),
    layout1: P('<rect x="3" y="4" width="18" height="16" rx="4.5"/><path d="M7.5 9h9M7.5 12h9M7.5 15h5"/>')
  };
  const TAG_ICON = { story: "feather", vlog: "play", inspiration: "spark", daily: "sun", milestone: "flag" };

  /* ---------- Icon mạng xã hội (dạng đơn giản, đồng bộ nét) ---------- */
  const TX = (s, size) => `<text x="12" y="${size > 9 ? 16 : 15.5}" text-anchor="middle" font-size="${size}" font-weight="800" font-family="Arial, Helvetica, sans-serif" fill="currentColor" stroke="none">${s}</text>`;
  const SOCIAL = {
    behance:   ["Behance",   P('<rect x="3" y="4.5" width="18" height="15" rx="4.5"/>' + TX("Bē", 8))],
    instagram: ["Instagram", P('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".9" fill="currentColor" stroke="none"/>')],
    linkedin:  ["LinkedIn",  P('<rect x="3" y="3" width="18" height="18" rx="4"/>' + TX("in", 9.5))],
    youtube:   ["YouTube",   P('<rect x="3" y="5" width="18" height="14" rx="4.5"/><path d="M10.3 9.4v5.2l4.4-2.6z"/>')],
    tiktok:    ["TikTok",    P('<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 2.8 2.4 4.6 5 5"/>')],
    facebook:  ["Facebook",  P('<circle cx="12" cy="12" r="9"/><path d="M15 8h-1.5A2.5 2.5 0 0 0 11 10.5V21M8.5 13h6"/>')],
    threads:   ["Threads",   P('<path d="M16.5 11.5c-.5-2.6-2.2-3.8-4.4-3.8-2.6 0-4.1 1.8-4.1 4.3s1.6 4.3 4.2 4.3c2.2 0 3.8-1.3 3.8-3.2 0-1.6-1.3-2.6-3.3-2.6-1.7 0-2.7.8-2.7 1.9 0 1 .8 1.7 2 1.7"/><path d="M19 12c0 4.4-2.8 8-7 8s-7-3.6-7-8 2.8-8 7-8c3.2 0 5.6 1.9 6.5 4.8"/>')],
    dribbble:  ["Dribbble",  P('<circle cx="12" cy="12" r="9"/><path d="M5 6.5c4 3 9 4 15 3.5M3.5 13c5-1.5 10-1 14.5 6M9 3.5c3 3.5 5 9 5.5 17"/>')],
    pinterest: ["Pinterest", P('<circle cx="12" cy="12" r="9"/><path d="M11 9.5c0-1.5 1.2-2.5 2.5-2.5 1.6 0 2.5 1.1 2.5 2.6 0 2-1.3 3.9-3 3.9-1 0-1.5-.7-1.3-1.5M11.5 10.5 9 20.5"/>')],
    artstation:["ArtStation",P('<path d="M3 17l2 3h11l-2-3zM9 4h4l8 13-2 3zM6.5 14h7"/>')],
    github:    ["GitHub",    P('<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>')],
    x:         ["X",         P('<path d="M4 4l16 16M20 4 4 20"/>')],
    vimeo:     ["Vimeo",     P('<rect x="3" y="5" width="18" height="14" rx="4.5"/><path d="M10.3 9.4v5.2l4.4-2.6z"/>')],
    website:   ["Website",   ICONS.globe]
  };
  const soc = (pl) => SOCIAL[pl] || [pl || "Link", ICONS.globe];

  /* ---------- Thư viện công cụ (biểu tượng phần mềm) ----------
     Mỗi công cụ: tên, chữ viết tắt, màu nền, màu chữ.
     Muốn thêm công cụ mới: thêm 1 dòng ở đây + thêm id vào .pages.yml */
  const TOOLS = {
    ps:        { name: "Photoshop",      ab: "Ps", img: "images/tools/ps.png",  bg: "#001e36", fg: "#31a8ff" },
    ai:        { name: "Illustrator",    ab: "Ai", img: "images/tools/ai.png",  bg: "#330000", fg: "#ff9a00" },
    id:        { name: "InDesign",       ab: "Id", img: "images/tools/id.png",  bg: "#49021f", fg: "#ff3366" },
    ae:        { name: "After Effects",  ab: "Ae", img: "images/tools/ae.png",  bg: "#00005b", fg: "#9999ff" },
    pr:        { name: "Premiere Pro",   ab: "Pr", img: "images/tools/premiere.png",  bg: "#00005b", fg: "#9999ff" },
    davinci:   { name: "DaVinci Resolve", ab: "Dv", img: "images/tools/davinci-resolve.png", bg: "#1b1b1f", fg: "#ffffff" },
    camera:    { name: "Nhiếp ảnh / Photography", ab: "Cam", img: "images/tools/camera.png", bg: "#1b1b1f", fg: "#ffffff" },
    hand:      { name: "Vẽ tay / Hand drawing", ab: "✎", img: "images/tools/hand.png", bg: "#1b1b1f", fg: "#ffffff" },
    lr:        { name: "Lightroom",      ab: "Lr",  bg: "#001e36", fg: "#31a8ff" },
    xd:        { name: "Adobe XD",       ab: "Xd",  bg: "#470137", fg: "#ff61f6" },
    dn:        { name: "Dimension",      ab: "Dn",  bg: "#001e36", fg: "#4bd7d7" },
    figma:     { name: "Figma",          ab: "Fi", img: "images/tools/figma.png",  bg: "#1e1e1e", fg: "#ff7262" },
    blender:   { name: "Blender",        ab: "Bl", img: "images/tools/blender.png",  bg: "#1f2633", fg: "#f5792a" },
    c4d:       { name: "Cinema 4D",      ab: "C4D", bg: "#011a6a", fg: "#ffffff" },
    procreate: { name: "Procreate",      ab: "Pc", img: "images/tools/procreate.png",  bg: "#141414", fg: "#ffd166" },
    notion:    { name: "Notion",         ab: "N", img: "images/tools/notion.png",   bg: "#ffffff", fg: "#111111", ring: true },
    canva:     { name: "Canva",          ab: "Ca",  bg: "#00c4cc", fg: "#ffffff" },
    spline:    { name: "Spline",         ab: "Sp",  bg: "#1a1a2e", fg: "#c58bff" },
    keyshot:   { name: "KeyShot",        ab: "Ks",  bg: "#1a1a1a", fg: "#ffd400" },
    capcut:    { name: "CapCut",         ab: "Cc",  bg: "#000000", fg: "#ffffff" }
  };
  const toolOf = (id) => TOOLS[id] || { name: id, ab: String(id || "?").slice(0, 2), bg: "#fff", fg: "#111", ring: true };
  // Có logo (images/tools/*.png) thì hiện logo, không có thì hiện ô chữ viết tắt
  const toolIc = (id, cls) => { const x = toolOf(id);
    if (x.img) return `<img class="tic tic--img ${cls || ""}" src="${esc(x.img)}" alt="${esc(x.name)}" title="${esc(x.name)}" loading="lazy">`;
    return `<span class="tic ${cls || ""}${x.ring ? " tic--ring" : ""}" style="background:${x.bg};color:${x.fg}" title="${esc(x.name)}">${esc(x.ab)}</span>`; };
  const toolIds = (arr) => (arr || []).map((x) => (typeof x === "string" ? x : x && (x.id || x.tool))).filter(Boolean);

  /* ---------- Trạng thái ---------- */
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const state = { lang: "vi", tab: "work", cat: "all", tool: "", profile: {}, projects: [], awards: [], categories: [], stories: [], moments: [], list: [], openIdx: -1, layout: "split" };

  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
  // Lấy chữ theo ngôn ngữ; nếu bản dịch trống thì dùng ngôn ngữ khác
  function t(v) {
    if (v == null) return "";
    if (typeof v !== "object") return String(v);
    return v[state.lang] || v.vi || v.en || v.zh || "";
  }
  const ui = (k) => UI[state.lang][k] || UI.vi[k] || k;
  const icon = (n) => ICONS[n] || ICONS.star;
  const pad = (n) => String(n).padStart(2, "0");
  const join = (arr) => arr.filter(Boolean).join(" · ");
  const name = () => t(state.profile.name) || "Portfolio";
  const mailto = (subject) => `mailto:${state.profile.email}${subject ? "?subject=" + encodeURIComponent(subject) : ""}`;
  const isMobile = () => matchMedia("(max-width: 900px)").matches;

  function toast(msg) {
    const el = $("#toast"); el.textContent = msg; el.hidden = false;
    clearTimeout(toast._t); toast._t = setTimeout(() => (el.hidden = true), 1800);
  }
  async function copy(text, msg) {
    try { await navigator.clipboard.writeText(text); toast(msg); }
    catch (e) { toast(text); }
  }
  function shareUrl(hash) {
    const u = new URL(location.href); u.hash = hash || ""; u.searchParams.set("lang", state.lang); return u.toString();
  }
  async function share(url, title) {
    if (navigator.share && matchMedia("(pointer: coarse)").matches) { try { await navigator.share({ url, title }); return; } catch (e) { if (e.name === "AbortError") return; } }
    copy(url, ui("copied"));
  }

  /* ---------- Video: YouTube / Vimeo / file mp4 ---------- */
  function videoEmbed(url) {
    if (!url) return "";
    let m = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);
    if (m) return `<iframe src="https://www.youtube-nocookie.com/embed/${m[1]}" title="video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>`;
    m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (m) return `<iframe src="https://player.vimeo.com/video/${m[1]}" title="video" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
    if (/\.(mp4|webm|mov)(\?|$)/i.test(url)) return `<video src="${esc(url)}" controls playsinline></video>`;
    return "";
  }

  /* ==========================================================
     CỘT TRÁI — thẻ hồ sơ
     ========================================================== */
  const toolCount = (id) => state.projects.filter((p) => toolIds(p.tools).includes(id)).length;
  function kitHTML(p) {
    const tools = toolIds(p.tools), skills = p.skills || [];
    let h = "";
    const ul = (list) => `<ul class="tools">${list.map((id) => `<li><a href="#tool/${esc(id)}" class="${state.tool === id ? "active" : ""}" title="${esc(toolOf(id).name)}">
        ${toolIc(id)}<span class="tool__name">${esc(toolOf(id).name)}</span></a></li>`).join("")}</ul>`;
    const aux = toolIds(p.toolsAux);
    if (tools.length) h += `<h2 class="kit__h">${esc(ui("tools"))}</h2>${ul(tools)}`;
    if (aux.length) h += `<div class="tools__sep"><span>${esc(ui("toolsAux"))}</span></div>${ul(aux)}`;
    if (skills.length) h += `<h2 class="kit__h">${esc(ui("skills"))}</h2><div class="skills">${skills.map((s) => `<span>${esc(t(s))}</span>`).join("")}</div>`;
    return h;
  }
  function renderProfile() {
    const p = state.profile;
    document.title = ({ zh: "玉仁PORTFOLIO", vi: "NGỌC NHÂN PORTFOLIO", en: "NGOC NHAN PORTFOLIO" })[state.lang] || "NGỌC NHÂN PORTFOLIO";
    $("#avatar").src = p.portrait || p.avatar || "";
    $("#avatar").alt = name();
    $("#avatarDot").hidden = !p.available;
    $("#name").textContent = (state.profile && t(state.profile.cardName)) || name(); requestAnimationFrame(fitText);
    $("#role").textContent = t(p.role);
    const st = $("#status");
    st.hidden = !(p.available && t(p.status)); st.textContent = t(p.status);
    $("#sideBio").textContent = t(p.bioShort) || t(p.bio);

    const facts = [[pad(state.projects.length), ui("projects"), "#work"], [pad(state.awards.length), ui("awards"), "#awards"]];
    if ((p.languages || []).length) facts.push([pad(p.languages.length), ui("langsCount"), "#languages"]);
    $("#facts").innerHTML = facts.map(([n, l, h]) => `<a href="${h}"><dt>${esc(n)}</dt><dd>${esc(l)}</dd></a>`).join("");
    $("#facts").style.gridTemplateColumns = `repeat(${facts.length}, 1fr)`;
    $("#kit").innerHTML = kitHTML(p);
    $("#countWork").textContent = state.projects.length || "";
    $("#countAwards").textContent = state.awards.length || "";
    $("#footer").textContent = `© ${new Date().getFullYear()} ${name()}`;
  }

  /* ---------- Ngôn ngữ: thanh 6 nấc; đủ 6 = thanh liền (tiếng mẹ đẻ) ---------- */
  const LANG_MAX = 6;
  function langBar(score) {
    const s = Math.max(0, Math.min(LANG_MAX, Math.round(+score || 0)));
    if (s === LANG_MAX) return `<div class="lng__bar lng__bar--full" aria-label="${s}/${LANG_MAX}"><i class="on"></i></div>`;
    return `<div class="lng__bar" aria-label="${s}/${LANG_MAX}">${Array.from({ length: LANG_MAX }, (_, i) => `<i class="${i < s ? "on" : ""}"></i>`).join("")}</div>`;
  }
  function renderLangs() {
    const L = state.profile.languages || [];
    $("#langbox").innerHTML = L.length ? `<h2 class="kit__h">${esc(ui("languages"))}</h2><ul class="lngs">${L.map((l) => {
      return `<li><div class="lngs__top"><b>${esc(t(l.name))}</b><span>${esc(t(l.level))}</span></div>${langBar(l.score)}</li>`;
    }).join("")}</ul>` : "";
  }

  /* ---------- Liên hệ (cột trái) ---------- */
  function renderContact() {
    const p = state.profile;
    let h = `<h2 class="kit__h">${esc(ui("tabContact"))}</h2>`;
    if (t(p.location)) h += `<div class="reach__row reach__row--loc"><span class="reach__mail"><span class="ico">${ICONS.pin}</span><span class="fit">${esc(t(p.location))}</span></span></div>`;
    if (p.email) h += `<div class="reach__row"><a class="reach__mail" href="${esc(mailto())}" title="${esc(p.email)}"><span class="ico">${ICONS.mail}</span><span class="fit">${esc(p.email)}</span></a>
      <button class="iconbtn iconbtn--sm" data-copy="${esc(p.email)}" aria-label="${esc(ui("copy"))}" title="${esc(ui("copy"))}"><span class="ico">${ICONS.copy}</span></button></div>`;
    if (p.phone) h += `<div class="reach__row"><a class="reach__mail" href="tel:${esc(p.phone.replace(/\s/g, ""))}"><span class="ico">${ICONS.phone}</span><span class="fit">${esc(p.phone)}</span></a></div>`;
    h += `<div class="actions">
      ${p.email ? `<button type="button" class="btn btn--solid" data-brief><span class="ico">${ICONS.brief}</span>${esc(ui("briefBtn"))}</button>` : ""}
      ${p.cv ? `<a class="btn" href="${esc(p.cv)}" target="_blank" rel="noopener"><span class="ico">${ICONS.download}</span>${esc(ui("cvBtn"))}</a>` : ""}
    </div>`;
    const list = (p.socials || []).filter((s) => s.url);
    if (list.length) h += `<div class="reach__soc">${list.map((s) => { const [n, ic] = soc(s.platform);
      return `<a href="${esc(s.url)}" target="_blank" rel="noopener"><span class="soc">${ic}</span>${esc(n)}</a>`; }).join("")}</div>`;
    if (false) h += `<button class="reach__qr" data-qr="open"><img src="${esc(p.qr)}" alt="QR"><span><b>${esc(ui("qrTitle"))}</b><small>${esc(ui("qrShort"))}</small></span><span class="ico">${ICONS.right}</span></button>`;
    $("#reach").innerHTML = h;
    fitText();
  }
  // Thu nhỏ chữ email/điện thoại cho vừa 1 dòng (không bị rớt xuống hàng)
  function fitText() {
    const fit = (el, max, min) => {
      let size = max; el.style.fontSize = size + "px";
      while (el.scrollWidth > el.clientWidth + 0.5 && size > min) { size -= 0.5; el.style.fontSize = size + "px"; }
    };
    $$("#reach .fit").forEach((el) => fit(el, 14, 10.5));
    // Tên và dòng trạng thái luôn nằm trên 1 dòng – chữ tự co theo độ dài
    const nm = $("#name"); if (nm && nm.offsetParent) fit(nm, document.body.classList.contains("single") ? 32 : 26, 15);
    const st = $("#status"); if (st && st.offsetParent && !st.closest(".pcard")) fit(st, 13, 10); else if (st) st.style.fontSize = "";
    // Tên luôn nằm trên 1 dòng, cỡ chữ tự co theo độ dài (đồng nhất giữa các ngôn ngữ)
  }

  /* ---------- Cột trái không có thanh cuộn riêng ----------
     Cột trái cuộn cùng trang; khi đã cuộn tới cuối cột thì "dính" lại. */
  function stickSide() {
    const inner = $(".side__inner");
    if (isMobile() || document.body.classList.contains("single")) { inner.style.top = ""; return; }
    inner.style.top = Math.min(0, innerHeight - inner.offsetHeight) + "px";
  }

  /* ==========================================================
     CỘT PHẢI — Dự án cá nhân
     ========================================================== */
  // Nhóm & thẻ: mỗi dự án có tags dạng "nhóm/thẻ-con" (vd "case/branding"), có thể thuộc nhiều nhóm
  const catOf = (id) => state.categories.find((x) => x.id === id);
  const tagsOf = (p) => (p.tags && p.tags.length ? p.tags : p.category ? [p.category] : []);
  const groupsOf = (p) => [...new Set(tagsOf(p).map((x) => x.split("/")[0]))];
  const subLabel = (tag) => { const [g, s] = tag.split("/"); const c = catOf(g); const sub = c && (c.subs || []).find((x) => x.id === s); return sub ? t(sub.label) : c ? t(c.label) : tag; };
  const catLabel = (id) => { const c = catOf(id); return c ? t(c.label) : id; };
  const inFilter = (p, g, s) => tagsOf(p).some((x) => { const [a, b] = x.split("/"); return a === g && (!s || b === s); });
  const mainTag = (p) => (state.cat !== "all" && tagsOf(p).find((x) => x.startsWith(state.cat + "/"))) || tagsOf(p)[0] || "";
  // Bộ lọc dạng "thư mục": mỗi loại là 1 thư mục, góc dưới hiện logo phần mềm đã dùng
  function folderHTML(href, label, list, active, ic) {
    const parts = String(label).split(" / ");
    const front = `<span class="ico">${icon(ic)}</span><span class="folder__name">${parts.map(esc).join("<br>")}</span>`;
    return `<a class="folder${active ? " active" : ""}" href="${href}"${active ? ' aria-current="true"' : ""}>
      <div class="folder__shape"><i class="folder__back"></i><i class="folder__paper"></i><i class="folder__paper folder__paper--2"></i>
        <div class="folder__front">${front}</div><span class="folder__badge">${list.length}</span></div>
</a>`;
  }
  function renderFilters() {
    let html = "";
    if (state.tool) {
      html = `<span class="chip chip--tool">${toolIc(state.tool, "tic--xs")}${esc(ui("madeWith"))} ${esc(toolOf(state.tool).name)}
        <a href="#work" class="chip__x" aria-label="${esc(ui("clearFilter"))}" title="${esc(ui("clearFilter"))}">${ICONS.close}</a></span>`;
      $("#filters").innerHTML = html; $("#subfilters").innerHTML = ""; return;
    }
    html = folderHTML("#work", ui("all"), state.projects, state.cat === "all", "grid") +
      state.categories.map((c) => [c, state.projects.filter((p) => inFilter(p, c.id))]).filter(([, l]) => l.length)
        .map(([c, l]) => folderHTML(`#work/${esc(c.id)}`, t(c.label), l, state.cat === c.id, c.icon)).join("");
    $("#filters").innerHTML = html;
    // Thẻ lọc con của nhóm đang chọn
    const c = catOf(state.cat);
    if (!c) { $("#subfilters").innerHTML = ""; return; }
    const subs = (c.subs || []).map((s) => [s, state.projects.filter((p) => inFilter(p, c.id, s.id)).length]).filter(([, n]) => n);
    $("#subfilters").innerHTML = `<span class="subf__h">${icon(c.icon)}<b>${esc(t(c.label))}</b></span>
      <a class="subf${state.sub ? "" : " active"}" href="#work/${esc(c.id)}">${esc(ui("all"))}</a>` +
      subs.map(([s, n]) => `<a class="subf${state.sub === s.id ? " active" : ""}" href="#work/${esc(c.id)}/${esc(s.id)}">${esc(t(s.label))}<i>${n}</i></a>`).join("");
  }
  const flatRow = (it) => it.stack ? it.stack.flatMap(flatRow) : it.src ? [it.src] : [];
  const allImages = (p) => (p.images || []).concat(...(p.sections || []).map((s) => (s.images || []).concat(...(s.rows || []).map((r) => r.flatMap(flatRow)))));
  function renderWorks() {
    const sorted = state.projects.slice(); // thứ tự theo projects.json (dự án nổi bật đặt đầu)
    state.list = state.tool ? sorted.filter((p) => toolIds(p.tools).includes(state.tool))
      : state.cat === "all" ? sorted : sorted.filter((p) => inFilter(p, state.cat, state.sub));
    if (!state.list.length) { $("#works").innerHTML = `<div class="empty">${esc(ui(state.tool ? "emptyTool" : "empty"))}</div>`; return; }
    const wide = !state.tool && state.cat === "all";
    $("#works").innerHTML = state.list.map((p, i) => {
      const n = allImages(p).length;
      const tag = p.pinned ? `<span class="work__tag"><span class="ico">${ICONS.star}</span>${esc(ui("featured"))}</span>`
        : (p.video || p.coverVideo) ? `<span class="work__tag"><span class="ico">${ICONS.video}</span>Video</span>`
        : n > 1 ? `<span class="work__tag"><span class="ico">${ICONS.images}</span>${n}</span>` : "";
      const tl = toolIds(p.tools);
      const tools = tl.length ? `<span class="work__tools" title="${esc(ui("toolsUsed"))}">${tl.map((id) => toolIc(id, "tic--xs")).join("")}</span>` : "";
      const badge = t(p.badge) ? (p.badgeType === "join" ? `<span class="work__badge work__badge--join">${esc(t(p.badge))}</span>` : `<span class="work__badge"><span class="ico">${ICONS.award}</span>${esc(t(p.badge))}</span>`) : "";
      return `<a class="work${(p.wide || (p.pinned && wide && !p.coverVideo)) ? " work--wide" : ""}${p.landscape ? " work--land" : ""}" href="#p/${esc(p.slug)}">
        <div class="work__img${p.coverFit ? " work__img--" + esc(p.coverFit) : ""}">${p.coverVideo ? `<video src="${esc(p.coverVideo)}" poster="${esc(p.cover || "")}" muted loop playsinline autoplay preload="metadata"></video>` : `<img src="${esc(p.card || p.cover || allImages(p)[0] || "")}" alt="${esc(t(p.title))}" loading="lazy">`}${tag}${badge}${tools}</div>
        <div class="work__cap"><span class="work__title"><span class="work__idx">${pad(i + 1)}</span>${esc(t(p.title))}${t(p.subtitle) ? `<small class="work__sub">${esc(t(p.subtitle))}</small>` : ""}</span><span class="work__meta">${esc(join([subLabel(mainTag(p)), p.year]))}</span></div></a>`;
    }).join("");
    const be = (state.profile.socials || []).find((x) => x.platform === "behance");
    const mw = $("#moreWork");
    if (mw) mw.innerHTML = be ? `<a class="morebe" href="${esc(be.url)}" target="_blank" rel="noopener">
        <img class="morebe__qr" src="images/qr-behance.png" alt="QR Behance">
        <span class="morebe__t"><small>Behance</small><b>${esc(ui("moreBe"))}</b><span>${esc(ui("moreBeHint"))}</span></span>
        <span class="morebe__go">${esc(ui("openBe"))} <span class="ico">${ICONS.arrow}</span></span></a>` : "";
  }

  /* ---------- Giới thiệu ---------- */
  function renderAbout() {
    const p = state.profile;
    // Mục dạng danh sách: icon | tiêu đề (đậm) · phụ đề · mô tả — thời gian là nhãn nhỏ bên phải
    const items = (arr, ic, titleFn, subFn) => `<ul class="ilist">${(arr || []).map((x) => {
      const when = t(x.period);
      return `<li class="ilist__item"><span class="ilist__ic">${icon(x.icon || ic)}</span>
        <div class="ilist__body"><div class="ilist__top"><b>${esc(titleFn(x))}</b>${when ? `<span class="ilist__when">${esc(when)}</span>` : ""}</div>
        ${subFn(x) ? `<div class="ilist__sub">${esc(subFn(x))}</div>` : ""}
        ${t(x.note) ? `<p class="ilist__note">${esc(t(x.note))}</p>` : ""}${(x.bullets || []).length ? `<ul class="ilist__bul">${x.bullets.map((b) => `<li>${esc(t(b))}</li>`).join("")}</ul>` : ""}</div></li>`;
    }).join("")}</ul>`;
    const sec = (ic, title, inner) => `<div class="sec"><h2><span class="ico">${ICONS[ic]}</span>${esc(title)}</h2>${inner}</div>`;
    const bioP = (q, i) => { q = q.trim(); const m = i ? null : q.match(/^(.+?[。！？]|.+?[.!?](?=\s))\s*/); return `<p${i ? "" : ' class="hello__lead"'}>${m ? `<b>${esc(m[1])}</b> ${esc(q.slice(m[0].length))}` : esc(q)}</p>`; };
    let html = t(p.bio) ? `<section class="hello hello--text"><h2><span class="ico">${ICONS.chat}</span>${esc(ui("hello2"))}</h2>
      <div class="hello__txt">${t(p.bio).split(/\n\s*\n/).map((q, i) => `<p${i ? "" : ' class="hello__lead"'}>${esc(q.trim())}</p>`).join("")}</div></section>` : "";
    // Thứ tự: Học vấn → Kinh nghiệm → Hoạt động ngoại khoá
    if ((p.education || []).length) html += sec("school", ui("education"), timeline(p.education, (x) => {
        const head = `<span class="tl__hd"><b class="tl__t">${esc(t(x.school))}</b><span class="tl__s">${esc([t(x.degree), t(x.note)].filter(Boolean).join(" · "))}</span></span>`;
        return t(x.detail) ? `<details class="tl__more"><summary>${head}<span class="tl__chev">${ICONS.right}</span></summary><p>${esc(t(x.detail))}</p></details>` : head;
      }, "school"));
    // Kinh nghiệm: 2 phần – làm việc & dự án
    const pex = (p.projectExp || []).map((x) => {
      const pr = state.projects.find((q) => q.slug === x.project);
      const th = pr ? (pr.card || pr.cover) : "";
      return `<li class="pex">${th ? `<a class="pex__th" href="#p/${esc(pr.slug)}"><img src="${esc(th)}" alt="" loading="lazy"></a>` : ""}
        <div class="pex__body"><div class="ilist__top"><b>${esc(t(x.title))}</b>${x.period ? `<span class="ilist__when">${esc(x.period)}</span>` : ""}</div>
          <div class="ilist__sub">${esc(join([t(x.type), t(x.field)]))}</div>
          <p class="ilist__note">${esc(t(x.desc))}</p>
          ${(x.tags || []).length ? `<div class="pex__tags">${x.tags.map((g) => `<span>${esc(g)}</span>`).join("")}</div>` : ""}
          ${pr ? `<a class="pex__link" href="#p/${esc(pr.slug)}">${esc(ui("viewProject"))} →</a>` : ""}</div></li>`;
    }).join("");
    html += sec("work", ui("experience2"), `<h3 class="exp__h">${esc(ui("workExp"))}</h3>` +
      ((p.experience || []).length ? timeline(p.experience, (x) => `<b class="tl__t">${esc(t(x.company))}</b><span class="tl__s tl__s--acc">${esc(t(x.position))}</span>${(x.bullets || []).length ? `<ul class="tl__bul">${x.bullets.map((b) => `<li>${esc(t(b))}</li>`).join("")}</ul>` : ""}`, "work") : `<p class="sec__empty">${esc(ui("expSoon"))}</p>`) +
      (pex ? `<h3 class="exp__h">${esc(ui("projExp"))}</h3><div class="pexc" data-n="${(p.projectExp || []).length}">
        <ul class="pexc__track">${pex}</ul>
        <div class="pexc__bar"><button class="pexc__nav" data-d="-1" aria-label="${esc(ui("prev"))}">${ICONS.left}</button>
          <span class="pexc__count"><b>1</b> / ${(p.projectExp || []).length}</span>
          <div class="pexc__dots">${(p.projectExp || []).map((_, i) => `<i class="${i ? "" : "on"}" data-i="${i}"></i>`).join("")}</div>
          <button class="pexc__nav" data-d="1" aria-label="${esc(ui("next"))}">${ICONS.right}</button></div></div>` : ""));
    if ((p.activities || []).length) html += sec("spark", ui("activities"), `<ul class="alist">${p.activities.map((x) => `<li><span class="alist__ic">${icon(x.icon || "spark")}</span><div><b>${esc(t(x.title))}</b>${t(x.note) ? `<small>${esc(t(x.note))}</small>` : ""}</div></li>`).join("")}</ul>`);
    const kit = kitHTML(p);
    if (kit) html += `<div class="sec sec--kit">${kit}</div>`;
    $("#aboutBody").innerHTML = html;
    initPexc(); initFilm();
  }
  // 自我介紹: khung có góc khuyết (vẽ bằng SVG theo kích thước thật) + logo động đã tách nền (màu ở nửa trên, độ trong suốt ở nửa dưới video)
  function helloShape() {
    const s = document.querySelector(".hello--cut"); if (!s) return;
    const path = s.querySelector(".hello__shape path"), cs = getComputedStyle(s);
    const w = s.offsetWidth, h = s.offsetHeight, L = s.querySelector(".hello__logo").offsetWidth, nw = L + (parseFloat(cs.getPropertyValue("--g")) || 14), nh = nw, r = parseFloat(cs.getPropertyValue("--r")) || 18;
    s.querySelector(".hello__shape").setAttribute("viewBox", `0 0 ${w} ${h}`);
    const o = .5; // nét 1px nằm trọn trong khung
    path.setAttribute("d", `M${nw + r},${o} H${w - r} A${r - o},${r - o} 0 0 1 ${w - o},${r} V${h - r} A${r - o},${r - o} 0 0 1 ${w - r},${h - o} H${r} A${r - o},${r - o} 0 0 1 ${o},${h - r} V${nh + r} A${r - o},${r - o} 0 0 1 ${r},${nh + o} H${nw - r} A${r + o},${r + o} 0 0 0 ${nw + o},${nh - r} V${r} A${r - o},${r - o} 0 0 1 ${nw + r},${o} Z`);
  }
  function initFilm() {
    const s = document.querySelector(".hello--lr"); if (!s) return;
    helloShape(); if ("ResizeObserver" in window) { if (window.__helloRO) window.__helloRO.disconnect(); window.__helloRO = new ResizeObserver(() => helloShape()); window.__helloRO.observe(s); }
    const v = s.querySelector("video"), cv = s.querySelector("canvas"), box = s.querySelector(".hello__mark");
    const ctx = cv.getContext("2d"), off = document.createElement("canvas"); off.width = 400; off.height = 800;
    const octx = off.getContext("2d", { willReadFrequently: true }), out = ctx.createImageData(400, 400);
    let drawn = false, user = false; const prog = null, btn = null;
    const sync = () => s.classList.toggle("is-paused", v.paused); v.addEventListener("play", sync); v.addEventListener("pause", sync); sync();
    const draw = () => {
      try {
        octx.drawImage(v, 0, 0, 400, 800);
        const d = octx.getImageData(0, 0, 400, 800).data, o = out.data, A = 400 * 400 * 4;
        for (let i = 0; i < A; i += 4) { o[i] = d[i]; o[i + 1] = d[i + 1]; o[i + 2] = d[i + 2]; o[i + 3] = d[A + i]; }
        ctx.putImageData(out, 0, 0);
        if (!drawn) { drawn = true; box.classList.add("is-live"); }
        if (prog && v.duration) prog.style.transform = `scaleX(${v.currentTime / v.duration})`;
      } catch (e) {}
    };
    const loop = () => { if (v.paused) return; draw(); v.requestVideoFrameCallback ? v.requestVideoFrameCallback(loop) : requestAnimationFrame(loop); };
    v.addEventListener("play", () => loop());
    v.addEventListener("seeked", draw);
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return; // giữ ảnh tĩnh
    const go = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
    if ("IntersectionObserver" in window) new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting && !user) go(); else if (!e.isIntersecting) v.pause(); }), { threshold: .3 }).observe(box);
    else go();
    const wrap = s.querySelector(".hello__logo"), moved = 0;
    const tog = () => { if (v.paused) { user = false; go(); } else { user = true; v.pause(); } };
    wrap.addEventListener("click", () => { if (moved > 6) return; tog(); }); if (btn) btn.addEventListener("click", tog);
  }
  // Logo động: chạy 1 lần khi mở trang, rê chuột / chạm lại thì chạy lại; tôn trọng "giảm chuyển động"
  // Logo đầu trang: hoạt ảnh logo (đã tách nền: màu ở nửa trên, độ trong suốt ở nửa dưới video) vẽ lên canvas trong ô tối
  function initLogoAnim() {
    const v = document.getElementById("logoAnim"); if (!v || v.__on) return; v.__on = true;
    const cv = v.parentNode.querySelector("canvas"), ctx = cv.getContext("2d"), N = cv.width;
    const off = document.createElement("canvas"); off.width = N; off.height = N * 2;
    const octx = off.getContext("2d", { willReadFrequently: true }), out = ctx.createImageData(N, N);
    const box = v.parentNode;
    const draw = () => { try { octx.drawImage(v, 0, 0, N, N * 2); const d = octx.getImageData(0, 0, N, N * 2).data, o = out.data, A = N * N * 4;
      for (let i = 0; i < A; i += 4) { o[i] = d[i]; o[i + 1] = d[i + 1]; o[i + 2] = d[i + 2]; o[i + 3] = d[A + i]; }
      ctx.putImageData(out, 0, 0); box.classList.add("is-live"); } catch (e) {} };
    const loop = () => { if (v.paused) return; draw(); v.requestVideoFrameCallback ? v.requestVideoFrameCallback(loop) : requestAnimationFrame(loop); };
    v.addEventListener("play", loop); v.addEventListener("seeked", draw); v.addEventListener("loadeddata", draw);
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) { v.pause(); v.removeAttribute("autoplay"); return; }
    const go = () => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
    document.addEventListener("visibilitychange", () => { document.hidden ? v.pause() : go(); });
    go(); if (!v.paused) loop();
  }
  function initLogo() {
    const v = document.getElementById("logoVid"); if (!v) return;
    const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    const play = () => { try { v.currentTime = 0; const p = v.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {} };
    if (reduce) { v.removeAttribute("src"); v.load(); return; }
    setTimeout(play, 350);
    const a = v.closest(".logo"); let last = 0;
    a.addEventListener("mouseenter", () => { const n = Date.now(); if (n - last > 2600) { last = n; play(); } });
  }
  // Dòng thời gian (học vấn, kinh nghiệm): cột năm – chấm – nội dung
  const tlWhen = (per) => { const [a, b] = String(per || "").split(/\s*[–-]\s*/); return b ? `<b>${esc(b)}</b><span>${esc(a)}</span>` : `<b>${esc(a || "")}</b>`; };
  const timeline = (list, fn, ic) => `<ol class="tl">${list.map((x) => `<li class="tl__it"><div class="tl__when">${tlWhen(t(x.period))}</div><span class="tl__dot">${icon(x.icon || ic)}</span><div class="tl__body">${fn(x)}</div></li>`).join("")}</ol>`;
  // 專案經歷: bộ thẻ bài xoè (kiểu thẻ Pokémon) – thẻ giữa nổi lên, các thẻ khác xoè hai bên
  function initPexc() {
    document.querySelectorAll(".pexc").forEach((c) => {
      c.classList.add("pexc--fan");
      const tr = c.querySelector(".pexc__track"), cards = [...tr.children], N = cards.length;
      let cur = 0, moved = false;
      cards.forEach((el, i) => {
        const inn = document.createElement("div"); inn.className = "pex__in";
        while (el.firstChild) inn.appendChild(el.firstChild);
        inn.insertAdjacentHTML("afterbegin", `<span class="pex__no">No.${String(i + 1).padStart(2, "0")}<i> / ${String(N).padStart(2, "0")}</i></span>`);
        el.appendChild(inn);
        el.addEventListener("click", (e) => { if (moved || !el.classList.contains("on")) { e.preventDefault(); e.stopPropagation(); if (!moved) go(cur + +el.dataset.d); } moved = false; }, true);
        el.addEventListener("pointermove", (e) => { if (!el.classList.contains("on") || e.pointerType !== "mouse") return; const r = inn.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          inn.style.setProperty("--rx", ((.5 - y) * 9).toFixed(2) + "deg"); inn.style.setProperty("--ry", ((x - .5) * 11).toFixed(2) + "deg");
          inn.style.setProperty("--mx", (x * 100).toFixed(1) + "%"); inn.style.setProperty("--my", (y * 100).toFixed(1) + "%"); inn.classList.add("tilt"); });
        el.addEventListener("pointerleave", () => { inn.classList.remove("tilt"); ["--rx", "--ry", "--mx", "--my"].forEach((k) => inn.style.removeProperty(k)); });
      });
      const size = () => { cards.forEach((el) => (el.style.height = "")); const h = Math.max(...cards.map((el) => el.offsetHeight));
        cards.forEach((el) => (el.style.height = h + "px")); tr.style.height = h + 48 + "px"; };
      const prevD = [];
      const lay = () => {
        const W = tr.offsetWidth, mob = W < 600;
        const w = mob ? Math.round(Math.min(W * .82, 380)) : Math.round(Math.max(300, Math.min(W * .42, 430)));
        const lim = mob ? 1 : (W - w) / (w * .72) >= 4 ? 2 : 1;
        const gap = mob ? w * .9 : Math.min(w * .82, (W - w - 24) / (2 * lim));
        const k = ((cur % N) + N) % N;
        cards.forEach((el, i) => {
          let d = ((i - k) % N + N) % N; if (d > N / 2) d -= N; // vòng vô tận: luôn chọn hướng gần nhất
          const a = Math.abs(d), jump = prevD[i] !== undefined && Math.abs(d - prevD[i]) > 1; prevD[i] = d;
          if (jump) { el.style.transition = "none"; }
          el.style.width = w + "px";
          el.style.transform = `translateX(calc(-50% + ${(d * gap).toFixed(1)}px)) scale(${d ? .86 - (a - 1) * .06 : 1})`;
          el.style.zIndex = 20 - a; el.classList.toggle("on", d === 0); el.dataset.a = Math.min(a, 3); el.dataset.d = d;
          const hide = a > lim + 1; el.style.opacity = hide || jump ? 0 : ""; el.style.pointerEvents = hide ? "none" : "";
          el.setAttribute("aria-hidden", d !== 0); el.querySelectorAll("a").forEach((x) => (x.tabIndex = d ? -1 : 0));
          if (jump) { void el.offsetWidth; requestAnimationFrame(() => { el.style.transition = ""; if (!hide) el.style.opacity = ""; }); }
        });
        c.querySelector(".pexc__count b").textContent = k + 1;
        c.querySelectorAll(".pexc__dots i").forEach((d, j) => d.classList.toggle("on", j === k));
        tr.scrollLeft = 0; c.querySelectorAll(".pexc__nav").forEach((b) => (b.disabled = false)); c.classList.add("is-loop"); };
      const go = (i) => { cur = i; lay(); };
      c.querySelectorAll(".pexc__nav").forEach((b) => b.addEventListener("click", () => go(cur + +b.dataset.d)));
      c.querySelectorAll(".pexc__dots i").forEach((d) => d.addEventListener("click", () => { const k = ((cur % N) + N) % N; let t = +d.dataset.i - k; if (t > N / 2) t -= N; if (t < -N / 2) t += N; go(cur + t); }));
      let sx = null, sy = 0;
      tr.addEventListener("pointerdown", (e) => { sx = e.clientX; sy = e.clientY; moved = false; });
      tr.addEventListener("pointermove", (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 10) moved = true; });
      const end = (e) => { if (sx === null) return; const dx = e.clientX - sx; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - sy)) go(cur + (dx < 0 ? 1 : -1)); sx = null; };
      tr.addEventListener("pointerup", end); tr.addEventListener("pointercancel", () => (sx = null));
      tr.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); } });
      tr.tabIndex = 0; tr.addEventListener("scroll", () => { if (tr.scrollLeft) tr.scrollLeft = 0; });
      new ResizeObserver(() => { lay(); size(); }).observe(c);
      c.querySelectorAll("img").forEach((im) => im.addEventListener("load", () => { lay(); size(); }, { once: true }));
      lay(); size(); requestAnimationFrame(() => c.classList.add("ready"));
    });
  }
  /* ---------- Giải thưởng ---------- */
  // Giải thưởng: Nổi bật → 2026 → 2025 → Trước đó (không có năm hoặc trước 2025)
  function renderAwards() {
    const cur = new Date().getFullYear();
    const awItem = (a, showYear) => {
      const proj = a.project && state.projects.find((p) => p.slug === a.project);
      return `<div class="aw"><div class="row__title">${esc(t(a.title))}</div><div class="row__sub">${esc(join([t(a.organizer), showYear ? a.year : ""]))}</div>
        ${proj ? `<a class="row__link" href="#p/${esc(proj.slug)}">${esc(ui("viewProject"))} →</a>` : ""}
        ${a.link ? `<a class="row__link" href="${esc(a.link)}" target="_blank" rel="noopener">${esc(ui("openLink"))} ↗</a>` : ""}</div>`;
    };
    const feat = state.awards.filter((a) => a.featured).sort((a, b) => (b.pin ? 1 : 0) - (a.pin ? 1 : 0));
    const rest = state.awards.slice();
    const y = (a) => parseInt(a.year, 10) || 0;
    const groups = [[String(cur), rest.filter((a) => y(a) === cur)], [String(cur - 1), rest.filter((a) => y(a) === cur - 1)],
      [ui("earlier"), rest.filter((a) => y(a) < cur - 1).sort((a, b) => y(b) - y(a))]].filter((g) => g[1].length);
    let html = "";
    if (feat.length) html += `<div class="awfeat"><h2 class="awfeat__h"><span class="ico">${ICONS.star}</span>${esc(ui("featuredAw"))}</h2>
      <div class="awfeat__grid">${feat.map((a) => `<div class="awcard"><span class="awcard__year">${esc(a.year || "")}</span><span class="awcard__ic">${ICONS.award}</span>
        <b>${esc(t(a.title))}</b><small>${esc(t(a.organizer))}</small></div>`).join("")}</div></div>`;
    html += `<div class="ygroups">${groups.map(([label, list]) => `
      <div class="ygroup"><div class="ygroup__year${/^\d{4}$/.test(label) ? "" : " ygroup__year--other"}">${esc(label)}</div>
        <div class="ygroup__list">${list.map((a) => awItem(a, !/^\d{4}$/.test(label))).join("")}</div></div>`).join("")}</div>`;
    $("#awardsBody").innerHTML = `<div class="sec">${html}</div>`;
  }

  /* ---------- Câu chuyện ---------- */
  function renderStories() {
    const p = state.profile, ch = (p.channels || []).filter((c) => c.url);
    let html = `<div class="st-head"><p class="st-intro">${esc(ui("storiesIntro"))}</p>
      ${ch.length ? `<div class="st-ch"><span>${esc(ui("follow"))}</span>${ch.map((c) => { const [n, ic] = soc(c.platform);
        return `<a href="${esc(c.url)}" target="_blank" rel="noopener" title="${esc(n)}" aria-label="${esc(n)}"><span class="soc">${ic}</span><b>${esc(n)}</b></a>`; }).join("")}</div>` : ""}</div>`;
    const ytId = (u) => { const m = (u || "").match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/); return m ? m[1] : ""; };
    const vlogs = state.stories.filter((s) => s.tag === "vlog" || s.video);
    const posts = state.stories.filter((s) => !(s.tag === "vlog" || s.video));
    if (vlogs.length) html += `<div class="st-sec"><h2 class="st-h">${esc(ui("vlogs"))} <small>${vlogs.length}</small></h2>
      <div class="vlogs">${vlogs.map((s) => {
        const id = ytId(s.video), img = s.cover || (id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : "");
        return `<a class="vlog" href="#s/${esc(s.slug)}"><div class="vlog__thumb">${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : ""}<span class="vlog__play">${ICONS.video}</span></div>
          <div class="vlog__body"><h3>${esc(t(s.title))}</h3>${s.date ? `<small>${esc(s.date)}</small>` : ""}</div></a>`;
      }).join("")}</div></div>`;
    if (state.moments.length) html += `<div class="st-sec"><h2 class="st-h">${esc(ui("moments"))} <small>${state.moments.length} ${esc(ui("photos"))}</small></h2>
      <div class="moments">${state.moments.map((m, i) => `<button class="moment" data-moment="${i}">
        <img src="${esc(m.image)}" alt="${esc(t(m.caption))}" loading="lazy">
        ${t(m.caption) || m.date ? `<span class="moment__cap">${esc(t(m.caption))}${m.date ? `<small>${esc(m.date)}</small>` : ""}</span>` : ""}</button>`).join("")}</div></div>`;
    if (posts.length) html += `<h2 class="st-h">${esc(ui("posts"))}</h2>`;
    html += posts.length ? `<div class="st-list">${posts.map((s) => {
      const img = s.cover || (s.images || [])[0];
      return `<a class="st" href="#s/${esc(s.slug)}">
        <div class="st__media${img ? "" : " st__media--blank"}">${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : `<span class="ico">${icon(TAG_ICON[s.tag] || "feather")}</span>`}${s.video ? `<span class="st__play">${ICONS.playc}</span>` : ""}</div>
        <div class="st__body">
          <div class="st__meta"><span class="st__tag"><span class="ico">${icon(TAG_ICON[s.tag] || "feather")}</span>${esc(ui("tag_" + (s.tag || "story")))}</span>${s.date ? `<span>${esc(s.date)}</span>` : ""}</div>
          <h3>${esc(t(s.title))}</h3>
          <p>${esc(t(s.excerpt))}</p>
          <span class="st__more">${esc(ui("readMore"))} →</span>
        </div></a>`;
    }).join("")}</div>` : (vlogs.length || state.moments.length ? "" : `<div class="empty">${esc(ui("storyEmpty"))}</div>`);
    $("#storiesBody").innerHTML = html;
  }

  /* ==========================================================
     TRANG CHI TIẾT (dự án & câu chuyện)
     ========================================================== */
  function showSheet(count) {
    $("#sheetCount").textContent = count;
    const sheet = $("#sheet"); sheet.hidden = false; sheet.scrollTop = 0;
    document.body.style.overflow = "hidden";
  }
  function markTall() {
    $$("#case .case__media img").forEach((img) => {
      const mark = () => img.classList.toggle("tall", img.naturalHeight > img.naturalWidth * 1.15);
      img.complete ? mark() : img.addEventListener("load", mark, { once: true });
    });
  }
  // Đoạn văn: tách theo dòng trống
  const paras = (txt, cls) => String(txt || "").split(/\n\s*\n/).filter((x) => x.trim()).map((x) => `<p${cls ? ` class="${cls}"` : ""}>${esc(x.trim())}</p>`).join("");
  const LINK_IC = { youtube: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='8' fill='%23ff0033'/%3E%3Cpath d='M12.5 10.5v11l9.5-5.5z' fill='%23fff'/%3E%3C/svg%3E", behance: "images/tools/behance.png", figma: "images/tools/figma.png", flip: "images/tools/flip.png", line: "images/tools/line.png", longshan: "images/projects/longshan/logo-icon.png" };
  const ctaHTML = (c, mod) => c && c.url ? `<a class="cta${mod ? " cta--" + mod : ""}" href="${esc(c.url)}" target="_blank" rel="noopener">
      ${c.icon ? `<img class="cta__ic" src="${esc(c.icon)}" alt="">` : ""}<span class="cta__tx"><b>${esc(t(c.title))}</b><small>${esc(t(c.note) || c.url.replace(/^https?:\/\//, "").replace(/\/$/, ""))}</small></span>
      <span class="cta__btn">${esc(t(c.btn) || ui("visit"))}<span class="ico">${ICONS.arrow}</span></span></a>` : "";
  const logoGrid = (list) => `<div class="lgrid">${list.map((x) => { const tag = x.project ? "a" : "div";
      const art = x.mono ? `<span class="lgrid__mono" style="-webkit-mask-image:url('${esc(x.src)}');mask-image:url('${esc(x.src)}')" role="img" aria-label="${esc(x.name)}"></span>` : `<img src="${esc(x.src)}" alt="${esc(x.name)}" loading="lazy">`;
      return `<${tag} class="lgrid__it${x.tile ? " lgrid__it--" + x.tile : ""}${x.tint ? " lgrid__it--" + x.tint : ""}"${x.project ? ` href="#p/${esc(x.project)}"` : ""}><span class="lgrid__art lgrid__art--${x.w || "sq"}">${art}</span><span class="lgrid__cap"><b>${esc(x.name)}</b><small>${esc(t(x.sub))}</small></span></${tag}>`; }).join("")}</div>`;
  const monoMark = (x, cls) => `<span class="${cls} ${cls}--${x.w || "sq"}" style="-webkit-mask-image:url('${esc(x.mono)}');mask-image:url('${esc(x.mono)}')" role="img" aria-label="${esc(x.name)}"></span>`;
  const logoWall = (list) => `<div class="lwall">${list.map((x) => `<div class="lwall__it" title="${esc(x.name)}">${monoMark(x, "lwall__m")}</div>`).join("")}</div>`;
  const logoShow = (list) => `<div class="lshow">${list.map((x, i) => { const tag = x.project ? "a" : "div";
      return `<${tag} class="lshow__row"${x.project ? ` href="#p/${esc(x.project)}"` : ""}>
        <div class="lshow__mark">${x.img ? `<img class="lshow__img" src="${esc(x.mono)}" alt="${esc(x.name)}">` : monoMark(x, "lshow__m")}<span class="lshow__no">${String(i + 1).padStart(2, "0")}</span><span class="lshow__name"><b>${esc(x.name)}</b>${esc(t(x.sub))}</span></div>
        <div class="lshow__mock${x.fit ? " lshow__mock--" + x.fit : ""}"${x.mbg ? ` style="background:${esc(x.mbg)}"` : ""}><img src="${esc(x.mock)}" alt="${esc(x.name)} mockup" loading="lazy"></div></${tag}>`; }).join("")}</div>`;
  const linkBtn = (l) => `<a class="btn btn--link btn--${esc(l.kind || "web")}" href="${esc(l.url)}" target="_blank" rel="noopener">${LINK_IC[l.kind] ? `<img class="lk-img" src="${esc(LINK_IC[l.kind])}" alt="">` : `<span class="lk">↗</span>`}${esc(t(l.label))}<span class="ico">${ICONS.arrow}</span></a>`;
  // Xem từng trang (phân cảnh): lướt ngang từng ảnh + dải hình nhỏ
  const slidesHTML = (sd) => `<div class="pg" tabindex="0">
      <div class="pg__stage"><ol class="pg__track">${sd.items.map((src, i) => `<li class="pg__slide"><img src="${esc(src)}" alt="${i + 1}" ${i > 2 ? 'loading="lazy"' : ""} style="aspect-ratio:${sd.r}"></li>`).join("")}</ol>
        <button class="pg__nav pg__nav--l" data-d="-1" aria-label="${esc(ui("prev"))}">${ICONS.left}</button><button class="pg__nav pg__nav--r" data-d="1" aria-label="${esc(ui("next"))}">${ICONS.right}</button></div>
      <div class="pg__bar"><span class="pg__count"><b>1</b> / ${sd.items.length}</span><input class="pg__range" type="range" min="1" max="${sd.items.length}" value="1" aria-label="${esc(ui("scene"))}"></div>
      <div class="pg__thumbs">${sd.items.map((src, i) => `<button class="pg__th${i ? "" : " on"}" data-i="${i}" aria-label="${i + 1}"><img src="${esc(src)}" alt="" loading="lazy"><span>${i + 1}</span></button>`).join("")}</div></div>`;
  function initPages() {
    document.querySelectorAll(".pg").forEach((g) => {
      const tr = g.querySelector(".pg__track"), sl = [...tr.children], N = sl.length, th = [...g.querySelectorAll(".pg__th")], rg = g.querySelector(".pg__range");
      let cur = 0;
      const go = (i, smooth = true) => { i = Math.max(0, Math.min(N - 1, i)); tr.scrollTo({ left: sl[i].offsetLeft - tr.offsetLeft, behavior: smooth ? "smooth" : "auto" }); };
      const sync = () => { const w = sl[0].offsetWidth; if (!w) return; const i = Math.max(0, Math.min(N - 1, Math.round(tr.scrollLeft / w))); if (i === cur && g.dataset.ready) return; cur = i; g.dataset.ready = 1;
        g.querySelector(".pg__count b").textContent = i + 1; rg.value = i + 1;
        th.forEach((b, k) => b.classList.toggle("on", k === i)); const b = th[i]; if (b) { const st = b.parentElement; st.scrollTo({ left: b.offsetLeft - st.clientWidth / 2 + b.offsetWidth / 2, behavior: "smooth" }); }
        g.querySelector(".pg__nav--l").disabled = i === 0; g.querySelector(".pg__nav--r").disabled = i === N - 1; };
      let raf; tr.addEventListener("scroll", () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(sync); }, { passive: true });
      g.querySelectorAll(".pg__nav").forEach((b) => b.addEventListener("click", () => go(cur + +b.dataset.d)));
      th.forEach((b) => b.addEventListener("click", () => go(+b.dataset.i)));
      rg.addEventListener("input", () => go(rg.value - 1, false));
      g.addEventListener("keydown", (e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); } });
      new ResizeObserver(() => { if (!sl[0].offsetWidth) return; tr.scrollLeft = cur * sl[0].offsetWidth; g.dataset.ready = ""; sync(); }).observe(tr);
      sync();
    });
  }
  // Bộ sticker LINE: thẻ từng bộ + nút mua, kèm bảng xem trước
  const stickerHTML = (st) => `<div class="stk">
      <ul class="stk__sets">${st.items.map((x) => `<li><a class="stk__card" href="${esc(x.url)}" target="_blank" rel="noopener">
        <span class="stk__img"><img src="${esc(x.img)}" alt="${esc(x.name)}" loading="lazy"></span>
        <b>${esc(x.name)}</b>${st.price ? `<em class="stk__price">${esc(st.price)}</em>` : ""}<span class="stk__buy">${esc(ui("buyLine"))}</span></a></li>`).join("")}</ul>
      ${(st.sheets || []).length ? `<p class="stk__h">${esc(ui("stkPreview"))}</p><div class="crow">${st.sheets.map((x) => `<div class="ccell ccell--zoom ccell--white" style="flex:${x.r};aspect-ratio:${x.r}"><img src="${esc(x.src)}" data-full="${esc(x.src)}" alt="" loading="lazy"></div>`).join("")}</div>` : ""}</div>`;
  // Prototype Figma nhúng trong khung điện thoại – chỉ tải khi người xem chạm vào
  const protoHTML = (pr) => `<div class="proto"><div class="phone"><div class="phone__screen" data-embed="${esc(pr.embed)}">
      ${pr.poster ? `<img src="${esc(pr.poster)}" alt="" loading="lazy">` : ""}
      <a class="phone__play" href="${esc(pr.url)}" target="_blank" rel="noopener"><span class="phone__pi">▶</span><b>${esc(ui("protoTap"))}</b></a></div><i class="phone__island"></i></div>
    <p class="proto__note">${esc(ui("protoNote"))}</p></div>`;
  function initProto() {
    // Trong khung xem thử (trang bị nhúng) không thể nhúng Figma → nút sẽ mở Figma ở tab mới
    let framed = true; try { framed = window.self !== window.top; } catch (e) {}
    document.querySelectorAll(".phone__screen[data-embed]").forEach((sc) => sc.querySelector(".phone__play").addEventListener("click", (e) => {
      if (framed) return;
      e.preventDefault(); sc.classList.add("is-live");
      sc.insertAdjacentHTML("beforeend", `<iframe src="${esc(sc.dataset.embed)}" title="Figma prototype" allowfullscreen loading="lazy"></iframe>`);
    }));
  }
  // Sách lật trang: trang bìa đứng một mình bên phải, sau đó là từng cặp trang
  function flipHTML(f) {
    return `<div class="flip" data-pages='${esc(JSON.stringify(f.pages))}'>
      <div class="flip__stage"><div class="flip__book"><div class="flip__pg flip__pg--l"></div><div class="flip__pg flip__pg--r"></div>
        <div class="flip__leaf"><div class="flip__face flip__face--f"></div><div class="flip__face flip__face--b"></div></div></div></div>
      <div class="flip__bar"><button type="button" class="flip__btn" data-d="-1" aria-label="prev">‹</button><span class="flip__n"></span><button type="button" class="flip__btn" data-d="1" aria-label="next">›</button></div>
      ${(f.url || f.qr) ? `<div class="flip__ext">${f.qr ? `<img class="flip__qr" src="${esc(f.qr)}" alt="QR">` : ""}<div><p>${esc(t(f.note) || "")}</p>${f.url ? linkBtn({ url: f.url, kind: "flip", label: f.label || { vi: "Mở bản lật trang", en: "Open flipbook", zh: "開啟翻頁版" } }) : ""}</div></div>` : ""}
    </div>`;
  }
  // Xem ảnh toàn màn hình: bấm vào ảnh trong trang dự án
  function initZoom() {
    const list = $$("#case .ccell--zoom img");
    list.forEach((im, i) => im.addEventListener("click", () => openZoom(list.map((x) => x.dataset.full || x.src), i)));
  }
  function openZoom(srcs, i) {
    let lb = $("#lb");
    if (!lb) {
      lb = document.createElement("div"); lb.id = "lb"; lb.className = "lb";
      lb.innerHTML = `<button class="lb__x" aria-label="close">×</button><button class="lb__nav lb__prev" aria-label="prev">‹</button><div class="lb__stage"><img alt=""></div><button class="lb__nav lb__next" aria-label="next">›</button><span class="lb__n"></span>`;
      document.body.appendChild(lb);
      lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lb__stage") || e.target.classList.contains("lb__x")) closeZoom(); });
      lb.querySelector(".lb__prev").addEventListener("click", (e) => { e.stopPropagation(); lb._go(-1); });
      lb.querySelector(".lb__next").addEventListener("click", (e) => { e.stopPropagation(); lb._go(1); });
      lb.querySelector("img").addEventListener("click", (e) => { e.stopPropagation(); lb.classList.toggle("lb--zoom"); });
      document.addEventListener("keydown", (e) => { if (!lb.classList.contains("open")) return; if (e.key === "Escape") closeZoom(); if (e.key === "ArrowRight") lb._go(1); if (e.key === "ArrowLeft") lb._go(-1); });
      let x0 = null; lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
      lb.addEventListener("touchend", (e) => { if (x0 == null || lb.classList.contains("lb--zoom")) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) lb._go(dx < 0 ? 1 : -1); x0 = null; });
    }
    let k = i;
    const show = () => { lb.classList.remove("lb--zoom"); lb.querySelector("img").src = srcs[k]; lb.querySelector(".lb__n").textContent = `${k + 1} / ${srcs.length}`; lb.querySelector(".lb__stage").scrollTo(0, 0); };
    lb._go = (d) => { k = (k + d + srcs.length) % srcs.length; show(); };
    show(); lb.classList.add("open"); document.documentElement.classList.add("lb-on");
  }
  function closeZoom() { const lb = $("#lb"); if (lb) lb.classList.remove("open", "lb--zoom"); document.documentElement.classList.remove("lb-on"); }
  function initFlips() {
    $$("#case .flip").forEach((el) => {
      const pages = JSON.parse(el.dataset.pages || "[]"); const N = pages.length;
      const img = (i) => (i >= 0 && i < N) ? `<img src="${esc(pages[i])}" alt="" draggable="false">` : "";
      const L = el.querySelector(".flip__pg--l"), R = el.querySelector(".flip__pg--r"), leaf = el.querySelector(".flip__leaf");
      const F = el.querySelector(".flip__face--f"), B = el.querySelector(".flip__face--b"), n = el.querySelector(".flip__n");
      const single = () => window.matchMedia("(max-width: 720px)").matches;
      let s = 0, busy = false; // s: chỉ số "trang phải" (desktop: 0,2,4…; mobile: trang hiện tại)
      const draw = () => {
        if (single()) { L.innerHTML = ""; R.innerHTML = img(s); el.classList.add("flip--one"); n.textContent = `${s + 1} / ${N}`; }
        else { el.classList.remove("flip--one"); L.innerHTML = img(s - 1); R.innerHTML = img(s); n.textContent = s === 0 ? `1 / ${N}` : `${s}–${Math.min(s + 1, N)} / ${N}`; }
        el.classList.toggle("flip--cover", !single() && s === 0); el.classList.toggle("flip--end", !single() && s >= N);
      };
      const go = (d) => {
        if (busy) return;
        if (single()) { const ns = s + d; if (ns < 0 || ns >= N) return; s = ns; R.classList.remove("flip__in"); void R.offsetWidth; draw(); R.classList.add("flip__in"); return; }
        const ns = s + 2 * d; if (d > 0 && s + 1 >= N) return; if (d < 0 && s === 0) return;
        busy = true;
        if (d > 0) { F.innerHTML = img(s); B.innerHTML = img(s + 1); R.innerHTML = img(s + 2); leaf.className = "flip__leaf flip__leaf--next"; }
        else { F.innerHTML = img(s - 1); B.innerHTML = img(s - 2); L.innerHTML = img(s - 3); leaf.className = "flip__leaf flip__leaf--prev"; }
        requestAnimationFrame(() => requestAnimationFrame(() => leaf.classList.add("go")));
        setTimeout(() => { s = ns; leaf.className = "flip__leaf"; F.innerHTML = B.innerHTML = ""; draw(); busy = false; }, 720);
      };
      el.querySelectorAll(".flip__btn").forEach((b) => b.addEventListener("click", () => go(+b.dataset.d)));
      el.querySelector(".flip__book").addEventListener("click", (e) => { const r = e.currentTarget.getBoundingClientRect(); go(e.clientX - r.left > r.width / 2 ? 1 : -1); });
      let x0 = null; el.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
      el.addEventListener("touchend", (e) => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); x0 = null; });
      draw();
    });
  }
  function openCase(slug) {
    let idx = state.list.findIndex((p) => p.slug === slug);
    if (idx < 0) { state.cat = "all"; state.tool = ""; renderFilters(); renderWorks(); idx = state.list.findIndex((p) => p.slug === slug); }
    if (idx < 0) return closeSheet(true);
    state.openIdx = idx; state.openStory = "";
    const p = state.list[idx], prev = state.list[idx - 1], next = state.list[idx + 1];
    const imgs = (p.images && p.images.length ? p.images : (p.sections || []).length ? [] : [p.cover]).filter(Boolean);
    const tl = toolIds(p.tools);
    const tagList = tagsOf(p).map((x) => `<a class="case__tag" href="#work/${esc(x)}">${esc(subLabel(x))}</a>`).join("");
    const meta = [[ui("year"), esc(p.year || "")], [ui("client"), esc(p.client || "")]].concat((p.facts || []).map((f) => [t(f.k), esc(t(f.v)).replace(/ · /g, "\u00a0· ")]))
      .filter((x) => x[1]).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join("");
    const awards = state.awards.filter((a) => a.project === p.slug)
      .map((a) => `<p class="case__award"><span class="ico">${ICONS.award}</span>${esc(join([t(a.title), a.year]))}</p>`).join("");
    const rel = p.related && state.projects.find((x) => x.slug === p.related);
    const vid = (src, poster) => { const ym = (src || "").match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/), y = ym ? ym[1] : "";
      if (y) { const framed = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
        return framed ? `<a class="cyt" href="https://www.youtube.com/watch?v=${y}" target="_blank" rel="noopener"><img src="https://img.youtube.com/vi/${y}/maxresdefault.jpg" alt="" onerror="this.remove()"><span class="cyt__play">${ICONS.play}</span><span class="cyt__tx">YouTube ↗</span></a>`
          : `<div class="cyt"><iframe src="https://www.youtube-nocookie.com/embed/${y}" title="video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>`; }
      return vid0(src, poster); };
    const vid0 = (src, poster) => `<div class="cvideo"><video src="${esc(src)}" ${poster ? `poster="${esc(poster)}"` : ""} controls muted loop playsinline autoplay preload="metadata"></video></div>`;
    const sections = (p.sections || []).map((sc, i) => {
      const head = t(sc.title) ? `<header class="csec__h"><span class="csec__n">${pad(i + 1)}</span><h3>${esc(t(sc.title))}</h3>${paras(t(sc.text))}</header>` : "";
      const ims = (sc.images || []).map((src) => `<img src="${esc(src)}" alt="${esc(t(sc.title) || t(p.title))}" loading="lazy">`).join("");
      // Bố cục theo hàng: các ảnh trong 1 hàng cao bằng nhau (độ rộng theo tỉ lệ ảnh); "stack" = cột ảnh xếp chồng
      const cell = (it) => {
        if (it.stack) { const sr = 1 / it.stack.reduce((s, x) => s + 1 / x.r, 0); return `<div class="ccell ccell--stack" style="flex:${sr}">${it.stack.map(cell).join("")}</div>`; }
        const st = `style="flex:${it.r};aspect-ratio:${it.r}"`;
        return it.video ? `<div class="ccell ccell--vid" ${st}><video src="${esc(it.video)}" ${it.poster ? `poster="${esc(it.poster)}"` : ""} muted loop playsinline autoplay controls preload="metadata"></video></div>`
          : `<div class="ccell ccell--zoom" ${st}><img src="${esc(it.src)}"${it.full ? ` data-full="${esc(it.full)}"` : ""} alt="${esc(t(sc.title) || t(p.title))}" loading="lazy"></div>`;
      };
      // Ảnh dọc đứng một mình: giới hạn chiều cao ~1000px, căn giữa
      const rows = (sc.rows || []).map((row) => { const solo = row.length === 1 && row[0].r && (row[0].r < 0.9 || row[0].h); return `<div class="crow"${solo ? ` style="max-width:${Math.round(row[0].r * (row[0].h || 1000))}px;margin-inline:auto;width:100%"` : ""}>${row.map(cell).join("")}</div>`; }).join("");
      const flip = (sc.logoWall ? logoWall(sc.logoWall) : "") + (sc.logoShow ? logoShow(sc.logoShow) : "") + (sc.logos ? logoGrid(sc.logos) : "") + (sc.flip ? flipHTML(sc.flip) : "") + (sc.proto ? protoHTML(sc.proto) : "") + (sc.slides ? slidesHTML(sc.slides) : "");
      const stk = sc.stickers ? stickerHTML(sc.stickers) : "";
      const sl = (sc.links || []).length ? `<div class="csec__links">${sc.links.map(linkBtn).join("")}</div>` : "";
      return `<section class="csec${sc.seam ? " csec--seam" : ""}">${head}${sc.seam && p.cta ? `<div class="cta-row">${[p.cta].concat(p.ctaMore || []).map((c) => ctaHTML(c, "bar")).join("")}</div>` : ""}${flip}${rows ? `<div class="crows">${rows}</div>` : ""}${stk}${sl}${(sc.video || ims) ? `<div class="case__media csec__media">${sc.video ? vid(sc.video, sc.poster) : ""}${ims}</div>` : ""}</section>`;
    }).join("");
    $("#case").innerHTML = `
      <div class="case__kicker"><span class="ico">${icon((catOf(groupsOf(p)[0]) || {}).icon)}</span>${esc(t(p.subtitle) || subLabel(tagsOf(p)[0] || ""))}</div>
      <h2 class="case__title">${esc(t(p.title))}</h2>
      <div class="case__intro">
        <div>${awards}${paras(t(p.description), "case__desc")}
          ${t(p.keywords) ? `<p class="case__kw">${esc(t(p.keywords))}</p>` : ""}
          ${rel ? `<a class="case__rel" href="#p/${esc(rel.slug)}" data-replace>${esc(ui("fullProject"))}: <b>${esc(t(rel.title))}</b> →</a>` : ""}</div>
        <div>
          ${tagList ? `<div class="case__tags">${tagList}</div>` : ""}
          ${tl.length ? `<div class="case__tools"><h3>${esc(ui("toolsUsed"))}</h3><div>${tl.map((id) =>
            `<a href="#tool/${esc(id)}" title="${esc(ui("byTool"))}">${toolIc(id)}<span>${esc(toolOf(id).name)}</span></a>`).join("")}</div></div>` : ""}
          ${meta ? `<dl class="case__meta">${meta}</dl>` : ""}
          <div class="case__btns">
            ${p.link ? `<a class="btn" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(ui("visit"))}<span class="ico">${ICONS.arrow}</span></a>` : ""}
            ${(p.links || []).length ? `<div class="case__ext">${p.links.map(linkBtn).join("")}</div>` : ""}
            ${(p.miniLinks || []).length ? `<div class="case__mini">${p.miniLinks.map((l) => `<a class="mini-lk" href="${esc(l.url)}" target="_blank" rel="noopener" title="${esc(l.label)}">${SOCIAL[l.kind] ? SOCIAL[l.kind][1] : ""}<span>${esc(l.label)}</span></a>`).join("")}</div>` : ""}
            ${state.profile.email ? `<a class="btn btn--solid" href="${esc(mailto(ui("askSubject") + ": " + t(p.title)))}"><span class="ico">${ICONS.chat}</span>${esc(ui("ask"))}</a>` : ""}
            ${p.cta && p.cta.url ? `<a class="btn btn--site" href="${esc(p.cta.url)}" target="_blank" rel="noopener">${p.cta.icon ? `<img class="btn__img" src="${esc(p.cta.icon)}" alt="">` : ""}${esc(t(p.cta.btn) || ui("visit"))}<span class="ico">${ICONS.arrow}</span></a>` : ""}
          </div>
        </div>
      </div>
      ${(p.video || imgs.length) ? `<div class="case__media">
        ${p.video ? `<div class="video">${videoEmbed(p.video)}</div>` : ""}
        ${imgs.map((src, i) => `<img src="${esc(src)}" alt="${esc(t(p.title))} ${i + 1}" ${i > 1 ? 'loading="lazy"' : ""}>`).join("")}
      </div>` : ""}
      ${sections}
      <nav class="case__next">
        ${prev ? `<a href="#p/${esc(prev.slug)}" data-replace><small>← ${esc(ui("prev"))}</small><b>${esc(t(prev.title))}</b></a>` : ""}
        ${next ? `<a class="next" href="#p/${esc(next.slug)}" data-replace><small>${esc(ui("next"))} →</small><b>${esc(t(next.title))}</b></a>` : ""}
      </nav>`;
    markTall(); initFlips(); initZoom(); initProto(); initPages();
    showSheet(`${pad(idx + 1)} / ${pad(state.list.length)}`);
  }
  function openStoryPost(slug) {
    const idx = state.stories.findIndex((s) => s.slug === slug);
    if (idx < 0) return closeSheet(true);
    state.openIdx = -1; state.openStory = slug;
    const s = state.stories[idx], prev = state.stories[idx - 1], next = state.stories[idx + 1];
    const imgs = (s.images || []).filter(Boolean);
    $("#case").innerHTML = `
      <div class="case__kicker"><span class="ico">${icon(TAG_ICON[s.tag] || "feather")}</span>${esc(ui("tag_" + (s.tag || "story")))}${s.date ? ` · ${esc(s.date)}` : ""}</div>
      <h2 class="case__title case__title--story">${esc(t(s.title))}</h2>
      <div class="post">
        ${t(s.excerpt) ? `<p class="post__lead">${esc(t(s.excerpt))}</p>` : ""}
        ${t(s.body) ? `<div class="post__body">${esc(t(s.body))}</div>` : ""}
        ${s.link ? `<p><a class="btn" href="${esc(s.link)}" target="_blank" rel="noopener">${esc(ui("openLink"))}<span class="ico">${ICONS.arrow}</span></a></p>` : ""}
      </div>
      <div class="case__media">
        ${s.video ? `<div class="video">${videoEmbed(s.video)}</div>` : ""}
        ${(s.cover && !imgs.length ? [s.cover] : imgs).map((src, i) => `<img src="${esc(src)}" alt="" ${i > 1 ? 'loading="lazy"' : ""}>`).join("")}
      </div>
      <nav class="case__next">
        ${prev ? `<a href="#s/${esc(prev.slug)}" data-replace><small>← ${esc(ui("prev"))}</small><b>${esc(t(prev.title))}</b></a>` : ""}
        ${next ? `<a class="next" href="#s/${esc(next.slug)}" data-replace><small>${esc(ui("next"))} →</small><b>${esc(t(next.title))}</b></a>` : ""}
      </nav>`;
    markTall();
    showSheet(`${pad(idx + 1)} / ${pad(state.stories.length)}`);
  }
  function closeSheet(replace) {
    const wasStory = !!state.openStory;
    $("#sheet").hidden = true; $("#case").innerHTML = ""; document.body.style.overflow = ""; state.openIdx = -1; state.openStory = "";
    const h = wasStory ? "#stories" : state.tool ? "#tool/" + state.tool : "#" + state.tab + (state.tab === "work" && state.cat !== "all" ? "/" + state.cat + (state.sub ? "/" + state.sub : "") : "");
    if (replace || /^#[ps]\//.test(location.hash)) history.replaceState(null, "", h);
    if (wasStory && state.tab !== "stories") route();
  }

  /* ==========================================================
     GIỚI THIỆU NHANH 30 GIÂY — tự tạo từ dữ liệu sẵn có
     ========================================================== */
  const story = { i: 0, slides: [], holdT: 0, held: false };
  function buildStory() {
    const p = state.profile, s = [];
    s.push({ dur: 6, bg: p.portrait || p.avatar || "", html: `
      <h3>${esc(ui("hello"))}</h3><h2>${esc(name())}</h2>
      <p class="story__role">${esc(t(p.role))}</p>
      ${(t(p.bioShort) || t(p.bio)) ? `<p>${esc(t(p.bioShort) || t(p.bio))}</p>` : ""}
      ${p.available && t(p.status) ? `<p><span class="status">${esc(t(p.status))}</span></p>` : ""}` });
    const jr = (p.education || []).slice(0, 2).map((x) => `<li>${ICONS.school}<div><b>${esc(t(x.school))}</b><small>${esc(join([t(x.degree), t(x.period)]))}</small></div></li>`)
      .concat((p.experience || []).slice(0, 2).map((x) => `<li>${ICONS.work}<div><b>${esc(t(x.company))}</b><small>${esc(join([t(x.position), t(x.period)]))}</small></div></li>`))
      .concat((p.activities || []).slice(0, 2).map((x) => `<li>${ICONS.spark}<div><b>${esc(t(x.title))}</b><small>${esc(t(x.period))}</small></div></li>`));
    if (jr.length) s.push({ dur: 7, html: `<h3>${esc(ui("journey"))}</h3><ul class="s-list">${jr.join("")}</ul>` });
    const tools = toolIds(p.tools).concat(toolIds(p.toolsAux)).slice(0, 10), langs = p.languages || [];
    if (tools.length || langs.length) s.push({ dur: 7, html: `<h3>${esc(ui("toolsSkills"))}</h3>
      ${tools.length ? `<div class="s-tools">${tools.map((id) => `<span>${toolIc(id, "tic--md")}<em>${esc(toolOf(id).name)}</em></span>`).join("")}</div>` : ""}
      ${langs.length ? `<h3 class="s-sub">${esc(ui("languages"))}</h3><ul class="s-langs">${langs.map((l) => `<li><div><b>${esc(t(l.name))}</b><small>${esc(t(l.level))}</small></div>${langBar(l.score)}</li>`).join("")}</ul>` : ""}` });
    const nums = [[state.projects.length, ui("projects")], [state.awards.length, ui("awards")]];
    if (langs.length) nums.push([langs.length, ui("langsCount")]);
    s.push({ dur: 7, html: `<h3>${esc(ui("achievements"))}</h3>
      <div class="s-nums">${nums.map(([n, l]) => `<div><b>${esc(n)}</b><small>${esc(l)}</small></div>`).join("")}</div>
      ${state.awards.length ? `<ul class="s-list">${state.awards.slice(0, 3).map((a) => `<li>${ICONS.award}<div><b>${esc(t(a.title))}</b><small>${esc(join([t(a.organizer), a.year]))}</small></div></li>`).join("")}</ul>` : ""}` });
    const feat = state.projects.slice().sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0)).slice(0, 4);
    if (feat.length) s.push({ dur: 7, html: `<h3>${esc(ui("featuredWork"))}</h3>
      <div class="s-grid">${feat.map((x) => `<a href="#p/${esc(x.slug)}" data-close-story><img src="${esc(x.cover || allImages(x)[0])}" alt=""><span>${esc(t(x.title))}</span></a>`).join("")}</div>
      <div class="s-btns"><a class="btn btn--ghost" href="#work" data-close-story>${esc(ui("seeAll"))}<span class="ico">${ICONS.arrowR}</span></a></div>` });
    s.push({ dur: 8, html: `<h3>${esc(ui("letsTalk"))}</h3><h2>${esc(ui("ctaTitle"))}</h2><p>${esc(ui("ctaText"))}</p>
      <div class="s-btns">
        ${p.email ? `<button type="button" class="btn btn--light" data-brief><span class="ico">${ICONS.brief}</span>${esc(ui("briefBtn"))}</button>` : ""}
        ${p.cv ? `<a class="btn btn--ghost" href="${esc(p.cv)}" target="_blank" rel="noopener"><span class="ico">${ICONS.download}</span>${esc(ui("cvBtn"))}</a>` : ""}
        <a class="btn btn--ghost" href="#contact" data-close-story><span class="ico">${ICONS.chat}</span>${esc(ui("tabContact"))}</a>
      </div>` });
    return s;
  }
  function openStory() {
    story.slides = buildStory(); story.i = 0;
    $("#story").hidden = false; document.body.style.overflow = "hidden";
    showSlide(0);
  }
  function showSlide(i) {
    if (i < 0) i = 0;
    if (i >= story.slides.length) return closeStory();
    story.i = i;
    const p = state.profile, sl = story.slides[i];
    $("#story").classList.remove("paused");
    $("#storyCard").innerHTML = `
      <div class="story__bars">${story.slides.map((_, k) => `<i class="${k < i ? "done" : k === i ? "run" : ""}" style="--dur:${sl.dur}s"><b></b></i>`).join("")}</div>
      <div class="story__top"><img src="${esc(p.avatar || "")}" alt=""><b>${esc(name())}</b>
        <button data-close-story aria-label="${esc(ui("close"))}">${ICONS.close}</button></div>
      ${sl.bg ? `<div class="story__bg"><img src="${esc(sl.bg)}" alt=""></div>` : ""}<div class="story__slide${sl.bg ? " story__slide--hero" : ""}">${sl.html}</div>
      <div class="story__tap story__tap--l" data-tap="-1"></div><div class="story__tap story__tap--r" data-tap="1"></div>`;
    $(".story__bars i.run b").addEventListener("animationend", () => showSlide(story.i + 1));
    $(".story__arrow--prev").style.visibility = i === 0 ? "hidden" : "visible";
  }
  function closeStory() { $("#story").hidden = true; $("#storyCard").innerHTML = ""; if ($("#sheet").hidden) document.body.style.overflow = ""; }
  // Nhấn giữ để tạm dừng
  $("#storyCard").addEventListener("pointerdown", () => { story.held = false; story.holdT = setTimeout(() => { story.held = true; $("#story").classList.add("paused"); }, 220); });
  ["pointerup", "pointercancel", "pointerleave"].forEach((ev) => $("#storyCard").addEventListener(ev, () => { clearTimeout(story.holdT); $("#story").classList.remove("paused"); }));

  /* ---------- QR portfolio ---------- */
  function openQR() {
    const p = state.profile; if (!p.qr) return;
    $("#qrBig").src = p.qr;
    const a = $("#qrOpen"); if (p.qr_link) { a.href = p.qr_link; a.hidden = false; } else a.hidden = true;
    $("#qrmodal").hidden = false; document.body.style.overflow = "hidden";
  }
  function closeQR() { $("#qrmodal").hidden = true; if ($("#sheet").hidden) document.body.style.overflow = ""; }

  /* ---------- Xem ảnh lớn (khoảnh khắc) ---------- */
  const lb = { i: -1 };
  function openLB(i) {
    const n = state.moments.length; if (!n) return;
    lb.i = (i + n) % n; const m = state.moments[lb.i];
    $("#lbImg").src = m.image; $("#lbImg").alt = t(m.caption);
    $("#lbCap").innerHTML = `${esc(t(m.caption))}${m.date ? ` <small>${esc(m.date)}</small>` : ""}<span class="lightbox__n">${lb.i + 1} / ${n}</span>`;
    $("#lightbox").hidden = false; document.body.style.overflow = "hidden";
  }
  function closeLB() { $("#lightbox").hidden = true; lb.i = -1; if ($("#sheet").hidden) document.body.style.overflow = ""; }

  /* ---------- Gửi brief (liên hệ): form → mở email đã điền sẵn ---------- */
  function openBrief() {
    let m = document.getElementById("brief");
    const f = (id, label, input) => `<label class="brief__f"><span>${esc(label)} <i>*</i></span>${input}</label>`;
    if (m) m.remove();
    m = document.createElement("div"); m.id = "brief"; m.className = "brief"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true");
    m.innerHTML = `<div class="brief__bg" data-close></div><form class="brief__card" novalidate>
      <div class="brief__hd"><p class="brief__t"><span class="ico">${ICONS.brief}</span>${esc(ui("briefTitle"))}</p><button type="button" class="brief__x" data-close aria-label="close">${ICONS.close}</button></div>
      ${f("n", ui("briefName"), `<input name="n" autocomplete="name" required>`)}
      ${f("e", ui("briefEmail"), `<input name="e" type="email" autocomplete="email" placeholder="example@email.com" required>`)}
      ${f("p", ui("briefPhone"), `<input name="p" autocomplete="tel" required>`)}
      ${f("t", ui("briefType"), `<select name="t" required>${ui("briefTypes").map((x) => `<option>${esc(x)}</option>`).join("")}</select>`)}
      ${f("m", ui("briefMsg"), `<textarea name="m" rows="6" placeholder="${esc(ui("briefPh"))}" required></textarea>`)}
      <p class="brief__err" hidden>${esc(ui("briefReq"))}</p>
      <button type="submit" class="brief__send">${esc(ui("briefSend"))}</button>
      <p class="brief__note">${esc(ui("briefNote"))}</p></form>`;
    document.body.appendChild(m); document.body.style.overflow = "hidden";
    const close = () => { m.remove(); if ($("#sheet").hidden) document.body.style.overflow = ""; };
    m.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) close(); });
    m.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
    const form = m.querySelector("form");
    form.addEventListener("submit", (e) => { e.preventDefault();
      const v = Object.fromEntries(new FormData(form)); const ok = v.n.trim() && /\S+@\S+\.\S+/.test(v.e) && v.p.trim() && v.m.trim();
      m.querySelector(".brief__err").hidden = !!ok; if (!ok) return;
      const body = `${ui("briefName")}: ${v.n}\n${ui("briefEmail")}: ${v.e}\n${ui("briefPhone")}: ${v.p}\n${ui("briefType")}: ${v.t}\n\n${v.m}`;
      location.href = `mailto:${state.profile.email}?subject=${encodeURIComponent(`[${ui("briefTitle")}] ${v.t} – ${v.n}`)}&body=${encodeURIComponent(body)}`;
    });
    setTimeout(() => form.querySelector("input").focus(), 50);
  }
  document.addEventListener("click", (e) => { const b = e.target.closest("[data-brief]"); if (b) { e.preventDefault(); openBrief(); } });

  /* ---------- Điều hướng bằng #hash (để chia sẻ link từng mục) ---------- */
  const TABS = ["about", "work", "awards"]; // "stories" (社群與故事) tạm ẩn – thêm lại vào đây để khôi phục
  function route(e) {
    if (e && !$("#story").hidden) closeStory();
    const h = decodeURIComponent(location.hash.slice(1));
    if (h.startsWith("p/")) { openCase(h.slice(2)); return; }
    if (h.startsWith("s/")) { openStoryPost(h.slice(2)); return; }
    if (!$("#sheet").hidden) { $("#sheet").hidden = true; document.body.style.overflow = ""; state.openIdx = -1; state.openStory = ""; }
    const [tab, sub] = h.split("/");
    const prevTab = state.tab, prevTool = state.tool;
    if (tab === "contact" || tab === "languages") {
      const sel = tab === "contact" ? "#reach" : "#langbox";
      if (isSingle() || isMobile()) { history.replaceState(null, "", "#about"); route(); setTimeout(() => focusEl(sel), 60); }
      else { focusEl(sel); history.replaceState(null, "", "#" + prevTab); }
      return;
    }
    if (tab === "tool") { state.tab = "work"; state.tool = sub || ""; state.cat = "all"; }
    else {
      state.tab = TABS.includes(tab) ? tab : (isMobile() ? "about" : "work"); state.tool = "";
      if (state.tab === "work") { state.cat = sub && state.categories.some((c) => c.id === sub) ? sub : "all"; state.sub = state.cat !== "all" ? (h.split("/")[2] || "") : ""; }
    }
    $$("#nav .nav__tabs a").forEach((a) => a.classList.toggle("active", a.dataset.tab === state.tab));
    showPanels();
    renderFilters(); renderWorks();
    if (state.tool !== prevTool) { $("#kit").innerHTML = kitHTML(state.profile); if (state.tab === "about") renderAbout(); }
    // Điện thoại: 1 trang cuộn liền → nhảy tới đúng mục
    if (isMobile()) { if (e) scrollToSection(state.tab); stickSide(); return; }
    // Khi đổi tab / lọc theo công cụ, đưa người xem về đầu nội dung
    if (e && (state.tab !== prevTab || state.tool !== prevTool)) {
      const top = isMobile() ? $(".main").getBoundingClientRect().top + scrollY : 0;
      if (scrollY > top || isMobile()) scrollTo({ top, behavior: "smooth" });
    }
    stickSide();
  }

  /* ---------- Điện thoại: 4 mục xếp liền, thanh mục dính trên cùng ---------- */
  function showPanels() {
    const mobile = isMobile();
    TABS.forEach((k) => ($("#panel-" + k).hidden = mobile ? false : k !== state.tab));
  }
  let spyLock = 0;
  function scrollToSection(tab) {
    const el = $("#panel-" + tab); if (!el) return;
    const top = el.getBoundingClientRect().top + scrollY - $("#nav").offsetHeight + 1;
    spyLock = Date.now() + 700; setActiveTab(tab);
    scrollTo({ top: Math.max(0, tab === "about" ? 0 : top), behavior: "smooth" });
  }
  function setActiveTab(tab) {
    $$("#nav .nav__tabs a").forEach((a) => {
      const on = a.dataset.tab === tab; a.classList.toggle("active", on);
      if (on && isMobile()) { const bar = a.parentNode; bar.scrollTo({ left: a.offsetLeft - (bar.clientWidth - a.offsetWidth) / 2, behavior: "smooth" }); }
    });
  }
  // Cuộn tới đâu, thanh mục sáng tới đó
  window.addEventListener("scroll", () => {
    if (!isMobile() || Date.now() < spyLock || !$("#sheet").hidden) return;
    const y = $("#nav").offsetHeight + 24; let cur = TABS[0];
    TABS.forEach((k) => { const el = $("#panel-" + k); if (el && el.getBoundingClientRect().top <= y) cur = k; });
    if (cur !== state.tab) { state.tab = cur; setActiveTab(cur); history.replaceState(null, "", "#" + cur); }
  }, { passive: true });

  // Cuộn tới một khối (liên hệ / ngôn ngữ) và nháy sáng để người xem thấy ngay
  function focusEl(sel) {
    const r = $(sel); if (!r) return;
    r.scrollIntoView({ behavior: "smooth", block: "center" });
    r.classList.remove("flash"); void r.offsetWidth; r.classList.add("flash");
  }

  /* ---------- Bố cục: 2 cột (mặc định) hoặc 1 cột ----------
     1 cột: toàn bộ thông tin cột trái chuyển vào đầu mục "Giới thiệu". */
  const mqMobile = matchMedia("(max-width: 900px)");
  const isSingle = () => state.layout === "single" && !mqMobile.matches;
  function placeAll() {
    const single = isSingle(), mobile = mqMobile.matches;
    document.body.classList.toggle("single", single);
    document.body.classList.toggle("mobile", mobile);
    // Bố cục 1 cột: gom Liên hệ + Ngôn ngữ thành cột phải của khối hồ sơ
    let col2 = $("#sideCol2");
    if (!col2) { col2 = document.createElement("div"); col2.id = "sideCol2"; col2.className = "side__col2"; }
    if (single) { $("#sideInner").appendChild(col2); col2.append($("#reach"), $("#langbox")); }
    else { $("#facts").before($("#reach")); $(".side__aside").prepend($("#langbox")); col2.remove(); }
    if (single || mobile) {
      $("#aboutHero").appendChild($("#sideInner"));
      $("#navBrand").appendChild($("#logo"));
      $(".nav__right").appendChild($("#layoutBtn"));
    } else {
      $(".side").appendChild($("#sideInner"));
      $(".pcard__cover").appendChild($("#logo"));
      $("#sideBrand").appendChild($("#layoutBtn"));
    }
    // Ngôn ngữ: điện thoại → cạnh logo; máy tính → góc trên bên phải
    $(".nav__right").prepend($("#lang"));
    showPanels();
    const b = $("#layoutBtn");
    b.setAttribute("aria-pressed", single);
    b.innerHTML = `<span class="ico">${single ? ICONS.layout1 : ICONS.layout}</span>`;
    $("#sideInner").style.top = "";
    requestAnimationFrame(fitText);
    stickSide();
  }
  /* ---------- Chế độ sáng / tối ---------- */
  function getTheme() { return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark"; }
  function paintThemeBtn() {
    const b = $("#themeBtn"); if (!b) return;
    b.innerHTML = getTheme() === "dark" ? ICONS.sun : ICONS.moon;
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = getTheme() === "dark" ? "#0a0a0a" : "#f3f3f1";
  }
  function toggleTheme() {
    const next = getTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next); store("theme", next);
    paintThemeBtn(); toast(ui(next === "light" ? "toLight" : "toDark"));
  }
  paintThemeBtn();

  function toggleLayout() {
    state.layout = state.layout === "single" ? "split" : "single"; store("layout", state.layout);
    placeAll(); toast(ui(state.layout === "single" ? "toSingle" : "toSplit"));
  }
  placeAll();
  (mqMobile.addEventListener ? mqMobile.addEventListener("change", placeAll) : mqMobile.addListener(placeAll));
  window.addEventListener("resize", () => { fitText(); stickSide(); });

  function applyLang() {
    document.documentElement.lang = HTML_LANG[state.lang];
    $("#langBtn").innerHTML = `${ICONS.globe}<span>${LANG_SHORT[state.lang]}</span><span class="chev">${ICONS.down}</span>`;
    $$("#langMenu button").forEach((b) => b.setAttribute("aria-checked", b.dataset.lang === state.lang));
    $$("[data-i18n]").forEach((el) => (el.textContent = ui(el.dataset.i18n)));
    $$("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", ui(el.dataset.i18nAria)); el.title = ui(el.dataset.i18nAria); });
    $$("[data-icon]").forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
    renderProfile(); renderFilters(); renderWorks(); renderAbout(); renderAwards(); renderStories(); renderLangs(); renderContact();
    if (state.openIdx >= 0) openCase(state.list[state.openIdx].slug);
    else if (state.openStory) openStoryPost(state.openStory);
    if (!$("#story").hidden) { story.slides = buildStory(); showSlide(story.i); }
    stickSide();
  }
  function setLang(l) {
    state.lang = LANGS.includes(l) ? l : "zh"; store("lang2", state.lang);
    try { const u = new URL(location.href); u.searchParams.set("lang", state.lang); history.replaceState(null, "", u); } catch (e) {}
    applyLang();
  }
  function toggleLangMenu(open) {
    const m = $("#langMenu"); const o = open === undefined ? m.hidden : open;
    m.hidden = !o; $("#langBtn").setAttribute("aria-expanded", o);
  }

  /* ---------- Sự kiện ---------- */
  document.addEventListener("click", (e) => {
    const T = (s) => e.target.closest(s);
    if (T("#langBtn")) return toggleLangMenu();
    if (!T("#lang")) toggleLangMenu(false);
    const lb = T("#langMenu button"); if (lb) { toggleLangMenu(false); return setLang(lb.dataset.lang); }
    const cp = T("[data-copy]"); if (cp) { e.preventDefault(); return copy(cp.dataset.copy, ui("copiedEmail")); }
    if (T("#layoutBtn")) return toggleLayout();
    if (T("#themeBtn")) return toggleTheme();
    const qb = T("[data-qr]"); if (qb) return qb.dataset.qr === "open" ? openQR() : closeQR();
    if (e.target.id === "qrmodal") return closeQR();
    const mo = T("[data-moment]"); if (mo) return openLB(+mo.dataset.moment);
    const lbb = T("[data-lb]"); if (lbb) return lbb.dataset.lb === "close" ? closeLB() : openLB(lb.i + +lbb.dataset.lb);
    if (e.target.id === "lightbox" || e.target.classList.contains("lightbox__fig")) return closeLB();
    if (T("[data-open-story]")) return openStory();
    if (T("[data-close-story]")) return closeStory();
    const tap = T("[data-tap]"); if (tap) { if (!story.held) showSlide(story.i + +tap.dataset.tap); return; }
    const sa = T("[data-story]"); if (sa) return showSlide(story.i + +sa.dataset.story);
    if (e.target.id === "story") return closeStory();
    const rp = T("a[data-replace]"); if (rp) { e.preventDefault(); location.replace(rp.getAttribute("href")); return; }
    if (T("#sheetClose")) return closeSheet();
    if (T("#sheetShare")) return share(shareUrl(location.hash.slice(1)), document.title);
    if (T("#shareBtn")) return share(shareUrl(""), name());
    // Bấm công cụ trong trang chi tiết: đóng trang chi tiết rồi lọc
    const tl = T("#case a[href^='#tool/']"); if (tl) { e.preventDefault(); $("#sheet").hidden = true; document.body.style.overflow = ""; state.openIdx = -1; location.hash = tl.getAttribute("href"); }
  });
  document.addEventListener("keydown", (e) => {
    if ($("#lb") && $("#lb").classList.contains("open")) return;
    if (!$("#qrmodal").hidden) { if (e.key === "Escape") closeQR(); return; }
    if (!$("#lightbox").hidden) {
      if (e.key === "Escape") closeLB();
      if (e.key === "ArrowLeft") openLB(lb.i - 1);
      if (e.key === "ArrowRight") openLB(lb.i + 1);
      return;
    }
    if (!$("#story").hidden) {
      if (e.key === "Escape") closeStory();
      if (e.key === "ArrowLeft") showSlide(story.i - 1);
      if (e.key === "ArrowRight") showSlide(story.i + 1);
      return;
    }
    if (e.key === "Escape" && !$("#langMenu").hidden) return toggleLangMenu(false);
    if ($("#sheet").hidden) return;
    if (e.key === "Escape") closeSheet();
    const go = (d) => {
      if (state.openStory) { const i = state.stories.findIndex((s) => s.slug === state.openStory), n = state.stories[i + d]; if (n) location.replace("#s/" + n.slug); return; }
      const n = state.list[state.openIdx + d]; if (n) location.replace("#p/" + n.slug);
    };
    if (e.key === "ArrowLeft") go(-1);
    if (e.key === "ArrowRight") go(1);
  });
  window.addEventListener("hashchange", route);

  /* ---------- Tải nội dung ---------- */
  const load = (f, fallback) => fetch("content/" + f, { cache: "no-cache" }).then((r) => { if (!r.ok) throw new Error(f); return r.json(); }).catch((e) => { if (fallback !== undefined) return fallback; throw e; });
  Promise.all([load("profile.json"), load("projects.json", []), load("awards.json", []), load("categories.json", []), load("stories.json", []), load("moments.json", [])])
    .then(([profile, projects, awards, categories, stories, moments]) => {
      initLogo(); initLogoAnim();
      // AVT2: thẻ hồ sơ – ảnh đóng khung, tên & nút giới thiệu nằm dưới ảnh. Bỏ class "pcard--v2" trong index.html để quay về AVT1.
      (() => { const pc = document.getElementById("pcard"); if (!pc || !pc.classList.contains("pcard--v2")) return;
        const st = pc.querySelector(".side__top"), cv = pc.querySelector(".pcard__cover"); if (st && cv && st.parentNode === cv) cv.after(st); })();
      state.moments = (moments || []).filter((m) => m && m.image);
      state.profile = profile || {};
      state.projects = (projects || []).filter((p) => p && (p.cover || (p.images || []).length || p.video))
        .map((p, i) => Object.assign({}, p, { slug: p.slug || "item-" + (i + 1) }));
      state.awards = awards || [];
      state.categories = categories || [];
      state.stories = (stories || []).filter((s) => s && t(s.title)).map((s, i) => Object.assign({}, s, { slug: s.slug || "story-" + (i + 1) }));
      state.layout = "split"; // đã bỏ chế độ 1 cột
      const q = new URLSearchParams(location.search).get("lang");
      const nav = (navigator.language || "").toLowerCase();
      // Ngôn ngữ: ?lang= > lựa chọn đã lưu > ngôn ngữ cài đặt trên máy (vi → VI, zh → 繁中, en → EN) > 繁中
      const devLang = (() => { try { for (const l of (navigator.languages || [navigator.language || ""])) { const c = String(l).toLowerCase();
        if (c.startsWith("vi")) return "vi"; if (c.startsWith("zh")) return "zh"; if (c.startsWith("en")) return "en"; } } catch (e) {} return ""; })();
      state.lang = LANGS.includes(q) ? q : LANGS.includes(store("lang2")) ? store("lang2") : (devLang || "zh");
      applyLang(); placeAll(); route();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { fitText(); stickSide(); });
      // Ảnh tải xong có thể làm cột trái cao hơn
      window.addEventListener("load", stickSide);
    })
    .catch((err) => { console.error(err); $("#works").innerHTML = `<div class="empty">${esc(UI.vi.loadError)}</div>`; });
})();
