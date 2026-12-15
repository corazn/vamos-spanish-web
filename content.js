/* =====================================================================
   NỘI DUNG WEBSITE — SITE CONTENT
   ---------------------------------------------------------------------
   Edit this file to change any text, link or image on the site.
   You never need to touch index.html / assets/*.css / assets/*.js.

   Rules to keep it working:
   - Keep every text inside quotes: "like this"
   - Keep the commas between items
   - To add an item to a list, copy an existing { ... } block and paste
     it after a comma.
   - Images: put your files in the /images folder and write the path,
     e.g. "images/lop-hoc-1.webp" (.jpg, .png and .webp all work).
     If a file is missing, the site shows
     a grey placeholder with the file name so you know what to add.
   ===================================================================== */

window.SITE = {

  /* ---------- General ---------- */
  meta: {
    title: "VAMOS – Học tiếng Tây Ban Nha online | Nhóm nhỏ, kèm 1-1, luyện thi DELE",
    description: "VAMOS – lớp học tiếng Tây Ban Nha online cho người Việt: lớp nhóm nhỏ, kèm 1-1, 1-2, giao tiếp và luyện thi DELE từ A1 đến B2. Hơn 1000 học viên, 230+ lớp đã khai giảng.",
  },

  // Leave logoImage empty ("") to use the built-in text logo "¡vamos!".
  // Or set it to your own logo file, e.g. "images/logo.svg".
  logoImage: "images/logo-header.svg",       // menu bar (white background)
  logoImageCover: "images/logo-footer.svg",  // top red banner (version with tagline)
  logoImageFooter: "images/logo-footer.svg", // footer (dark background)
  logoTagline: "Này, học tiếng Tây Ban Nha đi",

  /* ---------- Social / contact links ---------- */
  // type must be one of: zalo, facebook, tiktok, threads, instagram, youtube, email, phone
  // "icon" (optional): your own icon file, e.g. "images/zalo.svg" — replaces the built-in icon
  socials: [
    { type: "zalo",     url: "https://zalo.me/0969801834", icon: "images/zalo.svg" },
    { type: "facebook", url: "https://m.me/vamos.taybannha" },
    { type: "tiktok",   url: "https://www.tiktok.com/@vamostaybannha" },
    { type: "threads",  url: "https://www.threads.com/@vamos_daytiengtaybannha" },
  ],

  /* ---------- Menu ---------- */
  // "target" is the id of a section below (home, about, teachers, classes, program, schedule, feedback, workshop)
  nav: [
    { label: "Về VAMOS",          target: "about" },
    { label: "Giáo viên",         target: "teachers" },
    { label: "Lớp học thực tế",   target: "classes" },
    { label: "Chương trình",      target: "program" },
    { label: "Lịch khai giảng",   target: "schedule" },
    { label: "Feedback học viên", target: "feedback" },
    { label: "Workshop",          target: "workshop" },
    { label: "Tự học",            url: "/tu-hoc/" },   // "url" = link to another page
  ],

  // Button on the right of the menu bar. Use "url" for a link, or "target" for a section.
  navCta: { label: "Đăng ký", url: "https://zalo.me/0969801834" },

  /* ---------- Hero (top red banner) ---------- */
  hero: {
    description:
      "Mô hình các lớp học tiếng Tây Ban Nha online nhóm nhỏ, lớp kèm 1-1, kèm 1-2, kèm theo yêu cầu, các lớp giao tiếp, luyện thi DELE lấy chứng chỉ",
    // Buttons. Use "url" for a link (opens in a new tab) or "target" for a section of this page.
    ctaPrimary:   { label: "Đăng ký học",        url: "https://zalo.me/0969801834" },
    ctaSecondary: { label: "Xem lịch khai giảng", target: "schedule" },
    contactPrompt: "Liên hệ để được tư vấn lớp học phù hợp",
    // Photos in the scrolling columns on the right.
    // Leave empty [] to automatically use the "Lớp học" + "Workshop" photos below.
    photos: [],
  },

  /* ---------- Numbers (yellow block) ---------- */
  stats: [
    { number: "+ 230", label: "lớp học đã khai giảng" },
    { number: "+ 1000", label: "học viên đồng hành" },
  ],

  /* ---------- Về Vamos (timeline) ---------- */
  about: {
    title: "Về Vamos",
    timeline: [
      { year: "Năm 2016", text: "Thành lập page với mục tiêu chia sẻ kiến thức và niềm đam mê tiếng Tây Ban Nha" },
      { year: "Năm 2021", text: "Phát triển thành cộng đồng dạy và học tiếng Tây Ban Nha online với hơn 20.000 lượt theo dõi tự nhiên trên facebook" },
      { year: "Năm 2023", text: "Mở rộng thêm Group này học tiếng Tây Ban Nha với hơn 8.000 thành viên tích cực hoạt động" },
      { year: "Năm 2024", text: "Xuất hiện trên nhiều nền tảng khác (Instagram/Tiktok/Threads)" },
      { year: "Năm 2025 - 2026", text: "Vamos đã đồng hành cùng hơn 1000 học viên trong và ngoài nước trên hành trình học tiếng Tây Ban Nha" },
    ],
  },

  /* ---------- Giáo viên ---------- */
  teachers: {
    title: "Giáo viên",
    subtitle: "Toàn bộ giáo viên có chuyên môn, nghiệp vụ sư phạm và kinh nghiệm vững vàng",

    // Teacher profiles — shown as a scrolling row of cards (photo on top, text below).
    // "photo": any shape works, it's cropped to fit, e.g. "images/giao-vien-1.webp".
    // "role": shown as a small badge under the name — leave it "" for no badge.
    // "bio": credentials separated by "|" — each part becomes one bullet point.
    // "focus" (optional): where the face is in the photo, e.g. "75% 50%" (left→right, top→bottom),
    //   so it isn't cropped out.
    profiles: [
      {
        name: "Cô Mẫn Nhi",
        role: "Hiệu trưởng Vamos",
        bio: "Thủ khoa đầu ra ngành ngôn ngữ Tây Ban Nha - Đại học KHXH&NV TP.HCM | Trên 5 năm kinh nghiệm dạy tiếng Tây Ban nha",
        photo: "images/giao-vien-1.webp",
      },
      {
        name: "Cô Đồng Đào",
        role: "",
        bio: "Thư ký thương vụ Đại Sứ Quán Tây Ban Nha | 10 năm giảng dạy tiếng Tây Ban Nha | 10 năm kinh nghiệm làm phiên dịch viên tự do cho các tổ chức, sự kiện và hội nghị đa quốc gia",
        photo: "images/giao-vien-2.webp",
        focus: "50% 0%",
      },
      {
        name: "Cô Ngọc Tú",
        role: "",
        bio: "Đang theo học thạc sĩ Đại học về Đào tạo giáo viên, đào tạo nghề và giảng dạy ngoại ngữ tại trường Đại Học Ceu San Pablo, Tây Ban Nha | Trên 4 năm kinh nghiệm dạy tiếng Tây Ban Nha",
        photo: "images/giao-vien-3.webp",
      },
      {
        name: "Thầy Tấn Bảo",
        role: "",
        bio: "Cử nhân ngôn ngữ Tây Ban Nha - Đại học KHXH&NV TP.HCM | Chứng chỉ tiếng Tây Ban Nha DELE C1 | Hơn 7 năm kinh nghiệm dạy tiếng Tây Ban Nha",
        photo: "images/giao-vien-4.webp",
      },
      {
        name: "Cô Vân Anh",
        role: "",
        bio: "Cử nhân Ngôn ngữ Tây Ban Nha - Đại học Hà Nội (HANU) | Hơn 7 năm kinh nghiệm giảng dạy tiếng Tây Ban Nha và tiếng Anh | MC song ngữ Tây Ban Nha - Anh, phiên biên dịch tự do",
        photo: "images/giao-vien-5.webp",
      },
      {
        name: "Cô Mỹ Hảo",
        role: "",
        bio: "Cử nhân loại giỏi ngành ngôn ngữ Tây Ban Nha, Đại học KHXH&NV TP.HCM | Hơn 7 năm dạy tiếng Anh và tiếng Tây Ban Nha | Làm việc trong lĩnh vực công nghệ thông tin, phân tích và đánh giá dữ liệu",
        photo: "images/giao-vien-6.webp",
      },
      {
        name: "Cô Khánh Linh",
        role: "",
        bio: "Thạc sĩ Thiết kế trải nghiệm số - Đại học BAU, Barcelona (Tây Ban Nha) | Cử nhân loại giỏi ngành Mỹ Thuật - Đại học La Laguna (Tây Ban Nha) | Hơn 7 năm sinh sống, học tập và làm việc thực tế tại Tây Ban Nha",
        photo: "images/giao-vien-8.webp",
        focus: "73% 50%",
      },
      {
        name: "Cô Xuân Thơ",
        role: "",
        bio: "Cử nhân loại giỏi ngành ngôn ngữ Tây Ban Nha - Đại học Hà Nội (HANU) | Học bổng trao đổi sinh Erasmus + tại trường ĐH Sevilla (Tây Ban Nha) | Từng là trợ lý văn hóa và báo chí của Đại Sứ Quán Venezuela",
        photo: "images/giao-vien-9.webp",
        focus: "62% 45%",
      },
      {
        name: "Cô Minh Nguyễn",
        role: "",
        bio: "Cử nhân loại giỏi ngành ngôn ngữ Tây Ban Nha - Đại học Hà Nội (HANU) | Đang theo học thạc sĩ chuyên ngành giảng dạy tiếng Tây Ban Nha tại trường ĐH Universidad Antonio de Nebrija (Tây Ban Nha)",
        photo: "images/giao-vien-7.webp",
      },
      {
        name: "Thầy Ngọc Việt",
        role: "",
        bio: "Cử nhân loại giỏi ngành ngôn ngữ Tây Ban Nha, ĐH Hà Nội (HANU) | Học bổng trao đổi sinh Erasmus+ tại ĐH Granada, Tây Ban Nha | Hơn 2 năm kinh nghiệm làm việc trong môi trường nói tiếng Tây Ban Nha như du lịch, dịch thuật, giảng dạy",
        photo: "images/giao-vien-10.webp",
      },
      {
        name: "Cô Ngọc Du",
        role: "",
        bio: "Cử nhân loại giỏi ngành ngôn ngữ Tây Ban Nha, ĐH Hà Nội (HANU) | 4 năm kinh nghiệm giảng dạy ngoại ngữ, sở hữu nền tảng kiến thức vững chắc về văn hoá Tây Ban Nha - Mỹ Latinh",
        photo: "images/giao-vien-11.webp",
      },
      {
        name: "Cô Hoàng Anh",
        role: "",
        bio: "Cử nhân loại giỏi ngành ngôn ngữ Tây Ban Nha, trường Đại học Hà Nội (HANU) | 4 năm kinh nghiệm dạy ngoại ngữ offline và online | 2 năm kinh nghiệm làm việc trong môi trường sử dụng tiếng Tây Ban Nha: du lịch, dịch thuật, giảng dạy, etc",
        photo: "images/giao-vien-12.webp",
      },
      {
        name: "Cô Minh Châu",
        role: "",
        bio: "Cử nhân ngành Ngôn ngữ Tây Ban Nha – Chuyên ngành Biên – Phiên dịch - Đại học Hà Nội (HANU) | 4 năm kinh nghiệm giảng dạy ngoại ngữ offline và online cho học viên nhiều độ tuổi | Kinh nghiệm làm việc thực tế trong môi trường giao tiếp tiếng Tây Ban Nha như du lịch, xuất nhập khẩu, etc",
        photo: "images/giao-vien-13.webp",
      },
    ],

    // Team strengths — shown as clickable chips above the profiles.
    // icon must be one of: degree, award, teacher, work, language
    items: [
      {
        icon: "degree",
        title: "Bằng cấp",
        text: "Bằng cử nhân, thạc sĩ và thủ khoa đầu ra trường ĐH Hà Nội, ĐH KHXH Nhân Văn Tp.HCM, ĐH Complutense de Madrid, ĐH La Laguna, BAU Tây Ban Nha",
      },
      {
        icon: "award",
        title: "Đào tạo nghiệp vụ",
        text: "Toàn bộ giáo viên đều được đào tạo theo quy trình và tiêu chuẩn phát triển chung của Vamos: năng động, nhiệt huyết, kết hợp nhiều hoạt động trò chơi tại lớp, chú trọng vào tương tác và thực hành ngay tại lớp.",
      },
      {
        icon: "teacher",
        title: "Kinh nghiệm giảng dạy",
        text: "Kinh nghiệm giảng dạy tiếng TBN nhiều cấp độ, nhiều độ tuổi khác nhau, lớp nhóm giao tiếp, lớp trẻ em, lớp luyện thi DELE, SIELE, kèm (1-1; 1-2, theo yêu cầu)",
      },
      {
        icon: "work",
        title: "Kinh nghiệm làm việc",
        text: "Kinh nghiệm phiên dịch tại các hội nghị, hội chợ thương mại cho các nước nói tiếng TBN.",
      },
      {
        icon: "language",
        title: "Sử dụng song ngữ trong lớp",
        text: "Sử dụng song ngữ Tây Ban Nha - Việt trong quá trình giảng dạy, giúp học viên dễ dàng tiếp thu kiến thức và phát triển kỹ năng giao tiếp.",
      },
    ],
  },

  /* ---------- Lớp học (photo grid) ---------- */
  classes: {
    title: "Lớp học",
    initialCount: 9,          // how many photos show before "Load More"
    loadMoreLabel: "Load More",
    photos: [
      "images/lop-hoc-1.webp",
      "images/lop-hoc-2.webp",
      "images/lop-hoc-3.webp",
      "images/lop-hoc-4.webp",
      "images/lop-hoc-5.webp",
      "images/lop-hoc-6.webp",
      "images/lop-hoc-7.webp",
      "images/lop-hoc-8.webp",
      "images/lop-hoc-9.webp",
      "images/lop-hoc-10.webp",
      "images/lop-hoc-11.webp",
      "images/lop-hoc-12.webp",
      "images/lop-hoc-13.webp",
      "images/lop-hoc-14.webp",
      "images/lop-hoc-15.webp",
      "images/lop-hoc-16.webp",
      "images/lop-hoc-17.webp",
    ],
  },

  /* ---------- Chương trình học (program) ---------- */
  // One block per level, shown as tabs. To add a unit, copy a { n, theme, content } line;
  // to add a grammar point, add a line in "grammar". A level whose "code" matches a course
  // in the schedule below (e.g. "Khóa A1.1" ↔ "A1.1") gets a "Xem chương trình" link there.
  program: {
    title: "Chương trình học",
    unitLabel: "Unidad",
    grammarTitle: "Các điểm ngữ pháp",
    linkLabel: "Xem chương trình",
    roadmapTitle: "",            // heading above the level roadmap ("" to hide)
    frequency: "2 buổi / 1 tuần",
    pendingNote: "Nội dung chi tiết đang cập nhật",
    levelLabel: "Trình độ",
    statLabels: { hours: "Thời lượng", months: "Hoàn thành trong", frequency: "Tần suất" },
    // The 4 steps of the roadmap; each level belongs to the step its code starts with ("A1.1" → "A1").
    stages: [
      { name: "A1", levels: "A1.1 - A1.2", color: "#e8a92c" },
      { name: "A2", levels: "A2.1 - A2.2", color: "#d9643a" },
      { name: "B1", levels: "B1.1 - B1.2", color: "#3fa9be" },
      { name: "B2", levels: "B2.1 - B2.2", color: "#2b55a3" },
    ],
    // Each level: hours / months / summary (shown in the roadmap and the tab), then units and grammar.
    // A level with no units yet shows the "pendingNote" instead.
    levels: [
      {
        code: "A1.1",
        hours: "36 giờ", months: "3 tháng",
        summary: "Bảng chữ cái, quy tắc phát âm, số đếm, mua sắm, miêu tả ngoại hình tính cách, làm quen với thì hiện tại đơn.",
        units: [
          { n: 0, theme: "En el aula", content: "Làm quen bảng chữ cái, quy tắc phát âm và trọng âm" },
          { n: 1, theme: "Nosotros y nosotras", content: "Chào hỏi, giới thiệu tên, tuổi, quốc tịch, nghề nghiệp và số điện thoại" },
          { n: 2, theme: "Quiero aprender español", content: "Hoạt động giải trí cuối tuần, số đếm từ 0 đến 100" },
          { n: 3, theme: "¿Dónde está Santiago?", content: "Mô tả thành phố (vị trí, đặc điểm), thời tiết và các mùa trong năm" },
          { n: 4, theme: "¿Cuál prefieres?", content: "Đi mua sắm (quần áo, màu sắc, giá cả)" },
          { n: 5, theme: "Tus amigos son mis amigos", content: "Gia đình, sở thích cá nhân, mô tả ngoại hình và tính cách" },
        ],
        grammar: [
          "Giống của danh từ/tính từ; đại từ nhân xưng chủ ngữ",
          "El presente de indicativo - Thì hiện tại",
          "Động từ SER, TENER, LLAMARSE và QUERER",
          "Cấu trúc diễn đạt sự tồn tại (HAY) và vị trí (ESTAR)",
          "Phân biệt Por / Para / Porque",
          "Mạo từ xác định/không xác định",
          "Đại từ chỉ định (este/esta...)",
          "Lượng từ: muy, mucho, mucha, muchos, muchas, etc",
          "Động từ LLEVAR, TENER QUE",
          "Cấu trúc bày tỏ sở thích (Me gusta/n, me encanta/n)",
        ],
      },
      {
        code: "A1.2",
        hours: "36 giờ", months: "3 tháng",
        summary: "Giờ giấc, thói quen sinh hoạt, mô tả thành phố, nghề nghiệp, gọi món trong nhà hàng. Làm quen với thì quá khứ hoàn thành.",
        units: [
          { n: 6, theme: "Día a día", content: "Giờ giấc và các thói quen sinh hoạt hàng ngày" },
          { n: 7, theme: "¡A comer!", content: "Cách gọi món trong nhà hàng, tên gọi một số thực phẩm phổ biến, cách chế biến món ăn và thói quen ăn uống" },
          { n: 8, theme: "El barrio ideal", content: "Mô tả khu phố, chỉ đường và các địa điểm công cộng trong thành phố" },
          { n: 9, theme: "¿Sabes conducir?", content: "Kinh nghiệm/trải nghiệm cá nhân, kỹ năng và phẩm chất nghề nghiệp" },
        ],
        grammar: [
          "Động từ phản thân (levantarse, ducharse, etc)",
          "Động từ bất quy tắc thì hiện tại (e>ie, o>ue, e>i)",
          "Cấu trúc trình tự thời gian (Primero, después, antes de/después de + Inf, etc)",
          "Trạng từ chỉ tần suất (siempre, a veces, nunca, etc)",
          "Làm quen với đại từ tân ngữ trực tiếp (lo, la, los, las)",
          "Thì quá khứ hoàn thành (Pretérito Perfecto)",
          "Phân biệt động từ Saber / Poder",
        ],
      },
      {
        code: "A2.1",
        hours: "40,5 giờ", months: "3,5 tháng",
        summary: "Học trình bày ý kiến đơn giản, kể lại trải nghiệm cá nhân, mô tả các tình huống quen thuộc với thì quá khứ đơn và hiện tại tiếp diễn.",
        units: [
          { n: 1, theme: "El español y tú", content: "Phản tư về việc học ngoại ngữ (phong cách học, mục tiêu, cách bày tỏ khó khăn và cảm xúc)" },
          { n: 2, theme: "Una vida de película", content: "Viết tiểu sử bản thân, các cột mốc thay đổi cuộc đời và kể về các sự kiện trong quá khứ" },
          { n: 3, theme: "Yo soy así", content: "Các mối quan hệ xã hội: mô tả sự giống nhau giữa người thân, ứng dụng hẹn hò" },
          { n: 4, theme: "Hogar, dulce hogar", content: "Không gian sống: thuê/bán nhà, vật liệu nội thất và trang trí" },
          { n: 5, theme: "¿Cómo va todo?", content: "Giao tiếp xã hội: nhờ vả lịch sự, xin phép, đưa ra lời bào chữa" },
        ],
        grammar: [
          "Các cấu trúc bày tỏ sự khó khăn: Es difícil..., me cuesta..., es complicado..., etc",
          "Các cấu trúc mô tả cảm xúc: sentirse, me da vergüenza/miedo, lo paso bien/mal...",
          "Thì Quá khứ đơn (Pretérito Indefinido) quy tắc và bất quy tắc",
          "La duración: desde, desde hace, durante, al año siguiente, etc",
          "Động từ parecerse",
          "Đại từ sở hữu nhấn mạnh (mío, tuyo, suyo...)",
          "Cấu trúc so sánh hơn, kém, bằng",
          "Thì Hiện tại tiếp diễn (Gerundio) và động từ ở câu điều kiện El Condicional (poder, importar)",
        ],
      },
      {
        code: "A2.2",
        hours: "40,5 giờ", months: "3,5 tháng",
        summary: "Làm quen với thì quá khứ chưa hoàn thành, bày tỏ ý kiến và đánh giá với thể mệnh lệnh, giao tiếp linh hoạt hơn trong các chủ đề quen thuộc.",
        units: [
          { n: 6, theme: "Guía del ocio", content: "Cẩm nang giải trí, dự định tương lai và đánh giá các trải nghiệm văn hóa" },
          { n: 7, theme: "¿Comes de todo?", content: "Các thói quen và sở thích ăn uống, cách viết công thức nấu ăn" },
          { n: 8, theme: "Estamos muy bien", content: "Cơ thể, sức khỏe, bệnh tật và triệu chứng, các lời khuyên chữa trị" },
          { n: 9, theme: "Antes y Ahora", content: "Hồi tưởng quá khứ: ký ức tuổi thơ, sự thay đổi của xã hội" },
          { n: 10, theme: "Momentos especiales", content: "Các sự kiện quan trọng trong lịch sử, các phát minh lớn và truyền thuyết đô thị" },
        ],
        grammar: [
          "Phân biệt và phối hợp các thì quá khứ (Indefinido và Perfecto). Sử dụng Ya / Todavía no",
          "Cấu trúc dự định: Ir a / Pensar / Querer + Inf",
          "Thì Mệnh lệnh khẳng định (Imperativo Afirmativo)",
          "Thì Quá khứ chưa hoàn thành (Pretérito Imperfecto) để mô tả thói quen và bối cảnh cũ",
          "Tổng hợp toàn bộ các thì quá khứ",
        ],
      },
      {
        code: "B1.1",
        hours: "48 giờ", months: "4 tháng",
        summary: "Diễn đạt quan điểm và lập luận rõ ràng, phân tích, so sánh, dự đoán tình huống tương lai, bình luận nội dung truyền thông. Làm quen với thì tương lai đơn và hiện tại giả định.",
        units: [
          { n: 1, theme: "Prohibido prohibir", content: "Biển báo, quy định công cộng, văn hóa ứng xử và thị trường lao động" },
          { n: 2, theme: "Volver a empezar", content: "Sự thay đổi lối sống, nguyên nhân quá khứ và dự đoán tương lai" },
          { n: 3, theme: "Mañana", content: "Ngày mai/Tương lai: các tình huống giả định và dự đoán trong tương lai" },
          { n: 4, theme: "Va y le dice", content: "Viết tóm tắt/bình luận văn bản, phim ảnh, sách báo, quảng cáo" },
          { n: 5, theme: "Busque y Compare", content: "Ngành truyền thông và các chiến dịch quảng cáo" },
          { n: 6, theme: "Basta ya", content: "Viết thư kiến nghị, bày tỏ quan điểm về kinh tế, giáo dục, sức khỏe, an sinh xã hội, khu dân cư,..." },
        ],
        grammar: [
          "Cấu trúc cấm đoán và bắt buộc (Se prohíbe, es obligatorio)",
          "Diễn đạt sự khách quan (Impersonalidad) với SE",
          "Các cụm động từ (Perífrasis): Empezar a, Acabar de, Llevar + gerundio, Seguir + gerundio",
          "El imperativo afirmativo y negativo - Câu mệnh lệnh khẳng định và phủ định",
          "Vị trí của các đại từ phản thân và đại từ bổ ngữ trực tiếp / gián tiếp (OD / OI)",
          "Thì Tương lai đơn và câu điều kiện loại 1 (Si + Presente)",
          "Thì Hiện tại giả định (Presente de Subjuntivo) diễn đạt mong muốn, nhu cầu và cấu trúc với Cuando",
        ],
      },
      {
        code: "B1.2",
        hours: "48 giờ", months: "4 tháng",
        summary: "Kể và phân tích các trải nghiệm thông qua câu tường thuật, đồng thời biết cách so sánh, đánh giá và phản hồi linh hoạt trong các chủ đề về xã hội thông qua thì quá khứ tiền hoàn thành, câu điều kiện đơn và thì tương lai hoàn thành.",
        units: [
          { n: 7, theme: "Mensajes", content: "Truyền thông hiện đại: tin nhắn mạng xã hội, bưu thiếp, gọi điện thoại" },
          { n: 8, theme: "El turista accidental", content: "Du lịch: điểm đến, loại hình du lịch và kể lại các giai thoại có thật hoặc hư cấu" },
          { n: 9, theme: "Tenemos que hablar", content: "Diễn tả cảm xúc, sự đồng tình, phản đối đa dạng tình huống giao tiếp xã hội" },
          { n: 10, theme: "De diseño", content: "Đặc điểm và chức năng của các loại dụng cụ" },
          { n: 11, theme: "Un mundo mejor", content: "Một thế giới tốt đẹp hơn" },
          { n: 12, theme: "Misterios y enigmas", content: "Giả định và dự đoán ở hiện tại, quá khứ và tương lai (sự kiện bí ẩn về tâm lý, khoa học, etc)" },
        ],
        grammar: [
          "Câu tường thuật (Estilo Indirecto) truyền đạt thông tin, câu hỏi và yêu cầu",
          "Thì Quá khứ hoàn thành (Pretérito Pluscuamperfecto)",
          "Sử dụng Giả định (Subjuntivo) để bày tỏ cảm xúc và lợi ích",
          "Mệnh đề quan hệ có giới từ",
          "Phân biệt Indicativo / Subjuntivo",
          "Thì Điều kiện đơn (Condicional Simple) và cách đưa ra giả thuyết bằng thì Tương lai hoàn thành",
        ],
      },
      {
        code: "B2.1",
        hours: "54 giờ", months: "4,5 tháng",
        summary: "Tranh luận các chủ đề về truyền thông, báo chí, mạng xã hội, du lịch bền vững, quản lý xã hội, ứng dụng vào tuyển dụng, tìm việc làm và các mối quan hệ cá nhân.",
        units: [],
        grammar: [],
      },
      {
        code: "B2.2",
        hours: "54 giờ", months: "4,5 tháng",
        summary: "Tường thuật biến cố lịch sử, kể chuyện và giải quyết xung đột. Nhấn mạnh trách nhiệm cộng đồng qua các chủ đề về môi trường, biến đổi khí hậu và cách xây dựng chiến dịch nâng cao nhận thức xã hội và giáo dục.",
        units: [],
        grammar: [],
      },
    ],
  },

  /* ---------- Lịch khai giảng (schedule) ---------- */
  schedule: {
    title: "Lịch khai giảng",
    startLabel: "Khai giảng",
    courses: [
      {
        name: "Khóa A1.1",
        classes: [
          { code: "A1.1 - 142", days: "Thứ 3 - 5",  time: "9h - 10h30",  start: "08/12" },
          { code: "A1.1 - 143", days: "Thứ 2 - 4",  time: "20h - 21h30", start: "07/12" },
          { code: "A1.1 - 144", days: "Thứ 3 - 5",  time: "20h - 21h30", start: "15/12" },
        ],
      },
      {
        name: "Khóa A1.2",
        classes: [
          { code: "A1.2 - 123", days: "Thứ 7 - CN", time: "9h - 10h30",  start: "12/12" },
          { code: "A1.2 - 127", days: "Thứ 3 - 5",  time: "20h - 21h30", start: "17/12" },
          { code: "A1.2 - 128", days: "Thứ 2 - 4",  time: "20h - 21h30", start: "21/12" },
          { code: "A1.2 - 129", days: "Thứ 7 - CN", time: "9h - 10h30",  start: "20/12" },
          { code: "A1.2 - 130", days: "Thứ 3 - 5",  time: "9h - 10h30",  start: "29/12" },
        ],
      },
      {
        name: "Khóa A2.1",
        classes: [
          { code: "A2.1 - 110", days: "Thứ 3 - 5",  time: "20h - 21h30", start: "15/12" },
        ],
      },
      {
        name: "Khóa A2.2",
        classes: [
          { code: "A2.2 - 100", days: "Thứ 2 - 4",  time: "20h - 21h30", start: "14/12" },
        ],
      },
      {
        name: "Khóa B1.1",
        classes: [
          { code: "B1.1 - 090", days: "Thứ 3 - 5",  time: "20h - 21h30", start: "12/01" },
        ],
      },
      {
        name: "Khóa B1.2",
        classes: [
          { code: "B1.2 - 069", days: "Thứ 2 - 4",  time: "20h - 21h30", start: "23/11" },
        ],
      },
      {
        name: "Khóa B2.1",
        classes: [
          { code: "B2.1 - 062", days: "Thứ 7 - CN", time: "15h - 16h30", start: "12/12" },
        ],
      },
    ],
  },

  /* ---------- Feedback học viên (quote cards) ---------- */
  feedback: {
    title: "Feedback học viên",    // use \n for a line break
    subtitle: "Hơn 1000 học viên đã đồng hành cùng Vamos",
    proofLabel: "Xem tin nhắn gốc",
    // One card per student:
    // "quote"   = the student's own words (keep it short)
    // "name"    = first name only — leave "" to show "Học viên Vamos"
    // "class"   = shown under the name, e.g. "A1.1" (leave "" to hide)
    // "image"   = the original chat screenshot, opened by the "Xem tin nhắn gốc" button ("" to hide it)
    items: [
      {
        quote: "Lớp học luôn trong không khí sôi động, không bị chán. Cô dạy với nhịp độ phù hợp, giảng rất dễ hiểu ạ.",
        name: "Ngọc Anh", class: "A1.1",
        image: "images/feedback-7.webp",
      },
      {
        quote: "Thầy siêu hiền và dễ tính, còn rất kiên nhẫn giải thích từng từ cho mọi người học. Em thấy may mắn khi được học thầy ạ.",
        name: "Diễm Quỳnh", class: "B1.2",
        image: "images/feedback-5.webp",
      },
      {
        quote: "Lớp học rất vui, cô dạy bài vừa dễ hiểu vừa rất tận tình tận tâm. Cô còn giúp em giải đáp thắc mắc và sửa lỗi rất nhiều ạ.",
        name: "Trinh", class: "A1.1",
        image: "images/feedback-8.webp",
      },
      {
        quote: "Cô Vân Anh dạy khá kĩ và phù hợp với mình nên mình không có khó khăn gì.",
        name: "Trang", class: "A1.2",
        image: "images/feedback-2.webp",
      },
      {
        quote: "Em thấy ổn lắm ạ, thầy dạy dễ hiểu, cũng vui tính nữa ạ.",
        name: "Bảo Hân", class: "A1.1",
        image: "images/feedback-9.webp",
      },
      {
        quote: "Em thấy rất ổn ạ. Cô dạy kĩ và rất hỗ trợ học viên ạ.",
        name: "Minh Châu", class: "A2.1",
        image: "images/feedback-4.webp",
      },
      {
        quote: "Học với thầy Bảo từ khoá A1 nên em quen với tiến độ giảng dạy của thầy, ngày càng suôn sẻ hơn.",
        name: "Lam", class: "A2.2",
        image: "images/feedback-1.webp",
      },
      {
        quote: "Thầy Bảo dạy ổn lắm, phù hợp với chị.",
        name: "", class: "B1.1",
        image: "images/feedback-6.webp",
      },
      {
        quote: "Mình thấy tiến độ học vừa phải. Cô giáo cho học sinh luyện tập nhiều.",
        name: "Billy", class: "A1.1",
        image: "images/feedback-3.webp",
      },
      {
        quote: "Cô giảng vừa nghe dễ hiểu và em thấy dễ tiếp thu kiến thức từ những bài giảng của cô. Cô Minh rất dễ thương và có trách nhiệm với việc dạy học của mình ạ.",
        name: "Thùy Trang", class: "A1.1",
        image: "images/feedback-10.webp",
      },
      {
        quote: "Cô dạy hay với dễ thương, take care lắm ạ.",
        name: "Quỳnh Trang", class: "A1.1",
        image: "images/feedback-11.webp",
      },
      {
        quote: "Em thích học cô Linh lắm ạ, cô tâm lý mà giảng bài cũng hay quá trời luôn, nên mấy hôm nay em cố gắng thu xếp để có thể theo học tiếp lớp cô.",
        name: "Thanh Hoan", class: "A1.1",
        image: "images/feedback-12.webp",
      },
      {
        quote: "Mình đăng ký lớp A2.2 của cô Hảo tiếp Vamos nhé. Nếu được thì cho mình đặt chỗ lớp của cô tới B2 luôn nha 😂",
        name: "Như Châu", class: "A2.1",
        image: "images/feedback-13.webp",
      },
    ],
  },

  /* ---------- Workshop (photo slider) ---------- */
  workshop: {
    title: "Workshop",
    caption: "Workshop làm bánh Empanadas",
    images: [
      "images/workshop-1.webp",
      "images/workshop-2.webp",
      "images/workshop-3.webp",
      "images/workshop-4.webp",
    ],
  },

  /* ---------- Footer ---------- */
  footer: {
    contactTitle: "Liên hệ",
    contactText: "Cần tư vấn lớp phù hợp? Nhắn VAMOS ngay nhé!",
    copyright: "© 2026 VAMOS. All rights reserved.",
  },
};
