/* =====================================================================
   TỰ HỌC — loạt bài "Vamos 1 phút" (phân biệt các từ dễ nhầm)
   ---------------------------------------------------------------------
   Mỗi bài là một khối { ... } trong "lessons". Sau khi sửa, chạy
   `npm run build`: mỗi bài thành một trang /tu-hoc/<slug>/ và được
   thêm vào sitemap.xml.

   Cách viết:
   - **chữ** → in đậm (dùng để tô từ đang học trong ví dụ).
   - examples: [câu tiếng Tây Ban Nha, nghĩa tiếng Việt]
   - mistakes: [câu sai, câu đúng, giải thích]
   - quiz:     [câu hỏi có ___, đáp án, giải thích (có thể để "")]
   - updated:  ngày sửa gần nhất (năm-tháng-ngày), dùng cho sitemap.
   - Bài mới: copy một khối, đổi slug (chữ thường, không dấu, nối bằng -),
     thêm ảnh vào images/tu-hoc/.
   ===================================================================== */

window.TU_HOC = {

  hub: {
    slug: "tu-hoc",
    title: "Tự học tiếng Tây Ban Nha: Vamos 1 phút",
    seoTitle: "Tự học tiếng Tây Ban Nha – Phân biệt các từ dễ nhầm | VAMOS",
    description: "Loạt bài Vamos 1 phút giúp người Việt tự học tiếng Tây Ban Nha: phân biệt Ser và Estar, Saber và Conocer, A/En/De… Có ví dụ, lỗi hay gặp và bài tập kèm đáp án.",
    intro: "Mỗi bài chỉ mất khoảng 1 phút để nắm ý chính: hai từ dễ nhầm, khi nào dùng từ nào, ví dụ có dịch nghĩa, những lỗi người Việt hay mắc và vài câu bài tập để tự kiểm tra.",
    updated: "2026-12-15",
  },

  lessons: [

    /* ---------- Ser / Estar ---------- */
    {
      slug: "phan-biet-ser-va-estar",
      title: "Phân biệt Ser và Estar",
      seoTitle: "Phân biệt Ser và Estar trong tiếng Tây Ban Nha (có ví dụ, bài tập) | VAMOS",
      description: "Ser và Estar đều nghĩa là “thì, là, ở”. Ser dùng cho nghề nghiệp, quốc tịch, tính cách, giờ giấc; Estar dùng cho vị trí, cảm xúc, sức khoẻ. Ví dụ, lỗi hay gặp và bài tập.",
      image: "images/tu-hoc/ser-estar.webp",
      imageAlt: "Ser và Estar: Ella es doctora (Cô ấy là bác sĩ), Ella está en el hospital (Cô ấy đang ở bệnh viện)",
      level: "A1",
      updated: "2026-12-15",
      answer: "**Ser** dùng để nói một người, một vật **là gì, vốn như thế nào**: nghề nghiệp, quốc tịch, tính cách, đặc điểm, giờ và ngày. **Estar** dùng để nói **đang ở đâu, đang thế nào**: vị trí, cảm xúc, tình trạng sức khoẻ và những trạng thái tạm thời.",
      words: [
        {
          word: "Ser",
          meaning: "là, thì",
          short: "Đặc điểm nhận dạng, tính cách, nghề nghiệp, quốc tịch, thời gian",
          uses: [
            "Nghề nghiệp: Soy profesora.",
            "Quốc tịch, nguồn gốc (ser de): Soy de Vietnam.",
            "Ngoại hình, tính cách, đặc điểm vốn có",
            "Giờ, ngày, tháng: Son las ocho. Hoy es lunes.",
            "Sự kiện diễn ra ở đâu: La fiesta es en mi casa.",
          ],
          examples: [
            ["Ella **es** doctora.", "Cô ấy là bác sĩ."],
            ["**Soy** de Vietnam.", "Tôi đến từ Việt Nam."],
            ["Mi hermano **es** alto y simpático.", "Anh trai tôi cao và dễ mến."],
            ["**Son** las ocho.", "Bây giờ là 8 giờ."],
            ["Hoy **es** lunes.", "Hôm nay là thứ Hai."],
          ],
        },
        {
          word: "Estar",
          meaning: "ở, đang (trong trạng thái)",
          short: "Vị trí địa lý, cảm xúc nhất thời, tình trạng sức khoẻ",
          uses: [
            "Vị trí của người, vật, nơi chốn",
            "Cảm xúc, tâm trạng lúc này",
            "Tình trạng sức khoẻ",
            "Trạng thái tạm thời của sự vật: La sopa está fría.",
            "Estar + V-ando/-iendo: đang làm gì",
          ],
          examples: [
            ["Ella **está** en el hospital.", "Cô ấy đang ở bệnh viện."],
            ["Hanói **está** en el norte de Vietnam.", "Hà Nội nằm ở miền Bắc Việt Nam."],
            ["**Estoy** cansado.", "Tôi mệt."],
            ["Mi madre **está** enferma.", "Mẹ tôi đang ốm."],
            ["**Estamos** estudiando español.", "Chúng tôi đang học tiếng Tây Ban Nha."],
          ],
        },
      ],
      notes: [
        "Mẹo nhớ: Ser trả lời câu hỏi “là ai, là gì, vốn như thế nào”; Estar trả lời “ở đâu, đang thế nào lúc này”.",
        "Một số tính từ đổi nghĩa theo động từ: **ser listo** (thông minh) / **estar listo** (sẵn sàng); **ser aburrido** (là người nhàm chán) / **estar aburrido** (đang thấy chán); **ser rico** (giàu) / **estar rico** (ngon).",
        "Vị trí của người, vật dùng Estar, nhưng nơi một sự kiện diễn ra lại dùng Ser: El concierto **es** en el estadio.",
      ],
      mistakes: [
        ["Soy en casa.", "**Estoy** en casa.", "Nói đang ở đâu thì dùng Estar."],
        ["Estoy profesora.", "**Soy** profesora.", "Nghề nghiệp dùng Ser."],
        ["La fiesta está en mi casa.", "La fiesta **es** en mi casa.", "Sự kiện diễn ra ở đâu dùng Ser."],
      ],
      quiz: [
        ["Yo ___ estudiante.", "soy", "Nghề nghiệp, vai trò → Ser."],
        ["¿Dónde ___ el baño?", "está", "Hỏi vị trí → Estar."],
        ["Hoy nosotros ___ muy cansados.", "estamos", "Trạng thái lúc này → Estar."],
        ["María ___ de México.", "es", "Nguồn gốc → Ser de."],
        ["___ las tres de la tarde.", "Son", "Giờ → Ser (số nhiều vì “las tres”)."],
      ],
    },

    /* ---------- Saber / Conocer ---------- */
    {
      slug: "phan-biet-saber-va-conocer",
      title: "Phân biệt Saber và Conocer",
      seoTitle: "Phân biệt Saber và Conocer trong tiếng Tây Ban Nha (có ví dụ, bài tập) | VAMOS",
      description: "Saber và Conocer đều nghĩa là “biết”. Saber là biết thông tin, biết cách làm gì; Conocer là biết một người, một nơi, đã trải nghiệm. Ví dụ, lỗi hay gặp và bài tập.",
      image: "images/tu-hoc/saber-conocer.webp",
      imageAlt: "Saber và Conocer: Yo sé cocinar (Tôi biết nấu ăn), Conozco Madrid (Tôi biết / đã từng đến Madrid)",
      level: "A1",
      updated: "2026-12-15",
      answer: "**Saber** là biết **một thông tin, một sự thật** hoặc **biết cách làm gì**. **Conocer** là biết, quen **một người, một nơi**, hoặc đã từng trải nghiệm, quen thuộc với một thứ gì đó.",
      words: [
        {
          word: "Saber",
          meaning: "biết (thông tin, kỹ năng)",
          short: "Biết một thông tin, một sự thật, hoặc biết cách làm gì đó",
          uses: [
            "Saber + động từ nguyên mẫu: biết làm gì",
            "Saber + que / si / dónde / cuándo…",
            "Biết một thông tin, một câu trả lời",
          ],
          examples: [
            ["Yo **sé** cocinar.", "Tôi biết nấu ăn."],
            ["¿**Sabes** nadar?", "Bạn biết bơi không?"],
            ["No **sé** dónde está la estación.", "Tôi không biết nhà ga ở đâu."],
            ["**Sabemos** que mañana hay examen.", "Chúng tôi biết là mai có bài kiểm tra."],
          ],
        },
        {
          word: "Conocer",
          meaning: "biết, quen (người, nơi chốn)",
          short: "Biết một người, một địa danh, hoặc quen biết, trải nghiệm một thứ gì đó",
          uses: [
            "Quen biết một người: conocer a + người",
            "Đã đến, biết một nơi",
            "Quen thuộc với một bài hát, cuốn sách, món ăn…",
          ],
          examples: [
            ["**Conozco** Madrid.", "Tôi biết / đã từng đến Madrid."],
            ["¿**Conoces** a Laura?", "Bạn có quen Laura không?"],
            ["No **conozco** esta canción.", "Tôi chưa nghe bài hát này bao giờ."],
            ["Quiero **conocer** México.", "Tôi muốn đến Mexico một lần."],
          ],
        },
      ],
      notes: [
        "Ngôi yo của cả hai đều bất quy tắc: saber → **yo sé**, conocer → **yo conozco**. Các ngôi còn lại chia đều: sabes, sabe…; conoces, conoce…",
        "Khi tân ngữ là người, Conocer đi kèm giới từ **a**: Conozco **a** tu hermano.",
        "Mẹo nhớ: nếu sau động từ là một động từ khác hoặc que / si / dónde… thì dùng Saber; nếu là người, nơi chốn thì dùng Conocer.",
      ],
      mistakes: [
        ["Conozco nadar.", "**Sé** nadar.", "Biết làm gì dùng Saber + động từ."],
        ["Sé a María.", "**Conozco** a María.", "Quen một người dùng Conocer."],
        ["Yo sabo la respuesta.", "Yo **sé** la respuesta.", "Ngôi yo của Saber là sé."],
      ],
      quiz: [
        ["¿___ (tú) hablar inglés?", "Sabes", "Biết làm gì → Saber."],
        ["No ___ (yo) a tu novio.", "conozco", "Quen một người → Conocer a."],
        ["¿___ (vosotros) Barcelona?", "Conocéis", "Biết một nơi → Conocer."],
        ["Ella no ___ cuándo empieza la clase.", "sabe", "Saber + cuándo."],
        ["Yo ___ tocar la guitarra.", "sé", "Biết làm gì → Saber."],
      ],
    },

    /* ---------- A / En / De ---------- */
    {
      slug: "phan-biet-a-en-de",
      title: "Phân biệt giới từ A, En và De",
      seoTitle: "Phân biệt giới từ A, En, De trong tiếng Tây Ban Nha (có ví dụ, bài tập) | VAMOS",
      description: "A chỉ hướng đi, nơi đến; En chỉ vị trí, nơi ở; De chỉ nguồn gốc, nơi xuất phát. Cách dùng giới từ A, En, De trong tiếng Tây Ban Nha với ví dụ, lỗi hay gặp và bài tập.",
      image: "images/tu-hoc/a-en-de.webp",
      imageAlt: "Giới từ A, En, De: Voy a Madrid, Estoy en España, Vengo de Barcelona",
      level: "A1",
      updated: "2026-12-15",
      answer: "**A** chỉ **hướng chuyển động, nơi đến** (ir a…). **En** chỉ **vị trí, nơi đang ở** (estar en…). **De** chỉ **nguồn gốc, nơi xuất phát** (venir de…, ser de…).",
      words: [
        {
          word: "A",
          meaning: "đến, tới",
          short: "Hướng chuyển động",
          uses: [
            "Nơi đến: ir a, llegar a, viajar a",
            "Giờ: a las ocho",
            "Trước tân ngữ là người: Veo a Juan.",
          ],
          examples: [
            ["Voy **a** Madrid.", "Tôi đi Madrid."],
            ["Llegamos **a** casa a las diez.", "Chúng tôi về đến nhà lúc 10 giờ."],
            ["La clase empieza **a** las ocho.", "Lớp học bắt đầu lúc 8 giờ."],
          ],
        },
        {
          word: "En",
          meaning: "ở, tại, trong; bằng (phương tiện)",
          short: "Ở / tại đâu",
          uses: [
            "Vị trí: estar en, vivir en, trabajar en",
            "Phương tiện: en tren, en coche, en avión",
            "Tháng, năm, mùa: en mayo, en 2026, en verano",
          ],
          examples: [
            ["Estoy **en** España.", "Tôi đang ở Tây Ban Nha."],
            ["Vivo **en** Hanói.", "Tôi sống ở Hà Nội."],
            ["Viajo **en** tren.", "Tôi đi bằng tàu hoả."],
          ],
        },
        {
          word: "De",
          meaning: "từ, của",
          short: "Nguồn gốc / Đến từ",
          uses: [
            "Nguồn gốc, quốc tịch: ser de, venir de",
            "Nơi xuất phát: salir de",
            "Sở hữu: el libro de Ana",
            "Chất liệu: una mesa de madera",
          ],
          examples: [
            ["Vengo **de** Barcelona.", "Tôi đến từ Barcelona."],
            ["Soy **de** Vietnam.", "Tôi là người Việt Nam."],
            ["Es el coche **de** mi padre.", "Đó là xe của bố tôi."],
          ],
        },
      ],
      notes: [
        "Hai cách viết gộp bắt buộc: **a + el = al** (Voy al cine), **de + el = del** (Vengo del trabajo).",
        "Đi bộ là **a pie**, không phải en pie: Voy al trabajo a pie.",
        "Câu hỏi cũng giữ giới từ ở đầu: **¿A** dónde vas? **¿De** dónde eres? **¿En** qué piso vives?",
      ],
      mistakes: [
        ["Voy en Madrid.", "Voy **a** Madrid.", "Đi đến đâu dùng A."],
        ["Estoy a casa.", "Estoy **en** casa.", "Đang ở đâu dùng En."],
        ["Llegué en Madrid ayer.", "Llegué **a** Madrid ayer.", "Llegar đi với A."],
        ["Vengo de el trabajo.", "Vengo **del** trabajo.", "de + el phải viết gộp thành del."],
      ],
      quiz: [
        ["Mañana vamos ___ la playa.", "a", "Đi đến đâu → A."],
        ["Mis padres viven ___ Da Nang.", "en", "Sống ở đâu → En."],
        ["¿___ dónde eres?", "De", "Hỏi nguồn gốc → De."],
        ["Siempre voy al trabajo ___ moto.", "en", "Phương tiện → En."],
        ["Salgo ___ casa a las siete.", "de", "Rời khỏi đâu → De."],
      ],
    },

    /* ---------- Decir / Hablar ---------- */
    {
      slug: "phan-biet-decir-va-hablar",
      title: "Phân biệt Decir và Hablar",
      seoTitle: "Phân biệt Decir và Hablar trong tiếng Tây Ban Nha (có ví dụ, bài tập) | VAMOS",
      description: "Decir và Hablar đều nghĩa là “nói”. Decir là nói ra một nội dung (nói điều gì, nói rằng…); Hablar là trò chuyện hoặc nói một ngôn ngữ. Ví dụ, lỗi hay gặp và bài tập.",
      image: "images/tu-hoc/decir-hablar.webp",
      imageAlt: "Decir và Hablar: Él me dijo la verdad (Anh ấy nói với tôi sự thật), Yo hablo español (Tôi nói tiếng Tây Ban Nha)",
      level: "A1",
      updated: "2026-12-15",
      answer: "**Decir** là nói ra **một nội dung cụ thể**: nói điều gì, nói rằng… **Hablar** là **hành động nói, trò chuyện**, hoặc **nói một ngôn ngữ**.",
      words: [
        {
          word: "Decir",
          meaning: "nói (điều gì)",
          short: "Truyền đạt nội dung cụ thể hoặc một thông tin nào đó",
          uses: [
            "Decir + nội dung: decir la verdad, decir algo, decir hola",
            "Decir que + câu: nói rằng…",
            "Decir algo a alguien: nói với ai điều gì",
          ],
          examples: [
            ["Él me **dijo** la verdad.", "Anh ấy đã nói với tôi sự thật."],
            ["Ana **dice** que está cansada.", "Ana nói là cô ấy mệt."],
            ["¿Cómo se **dice** “cảm ơn” en español?", "“Cảm ơn” trong tiếng Tây Ban Nha nói thế nào?"],
          ],
        },
        {
          word: "Hablar",
          meaning: "nói, trò chuyện",
          short: "Hành động phát âm, giao tiếp hoặc sử dụng một ngôn ngữ",
          uses: [
            "Nói một ngôn ngữ: hablar español",
            "Trò chuyện với ai: hablar con alguien",
            "Nói về chủ đề gì: hablar de / sobre",
          ],
          examples: [
            ["Yo **hablo** español.", "Tôi nói tiếng Tây Ban Nha."],
            ["**Hablamos** por teléfono cada día.", "Ngày nào chúng tôi cũng nói chuyện điện thoại."],
            ["Quiero **hablar** con el profesor.", "Tôi muốn nói chuyện với thầy giáo."],
            ["¿De qué **habláis**?", "Các bạn đang nói chuyện gì thế?"],
          ],
        },
      ],
      notes: [
        "Decir là động từ bất quy tắc: **digo**, dices, dice, decimos, decís, dicen. Quá khứ: **dije**, dijiste, **dijo**…",
        "Mẹo nhớ: nếu ngay sau động từ là nội dung (que…, la verdad, algo) thì dùng Decir; nếu là một ngôn ngữ, người cùng nói (con…) hoặc chủ đề (de…) thì dùng Hablar.",
      ],
      mistakes: [
        ["Él habló que no viene.", "Él **dijo** que no viene.", "“Nói rằng” dùng Decir que."],
        ["Digo español.", "**Hablo** español.", "Nói một ngôn ngữ dùng Hablar."],
        ["Quiero decir con tu madre.", "Quiero **hablar** con tu madre.", "Nói chuyện với ai dùng Hablar con."],
      ],
      quiz: [
        ["Mi profesora ___ (hablar) cuatro idiomas.", "habla", "Nói ngôn ngữ → Hablar."],
        ["¿Qué ___ (decir, tú)? No te oigo.", "dices", "Hỏi nội dung → Decir."],
        ["Yo siempre ___ (decir) la verdad.", "digo", "Ngôi yo của Decir là digo."],
        ["Ayer ___ (hablar, nosotros) de las vacaciones.", "hablamos", "Nói về chủ đề → Hablar de."],
        ["Ella me ___ (decir, quá khứ) que estaba enferma.", "dijo", "Decir que, chia quá khứ ngôi ella."],
      ],
    },

    /* ---------- Ver / Mirar ---------- */
    {
      slug: "phan-biet-ver-va-mirar",
      title: "Phân biệt Ver và Mirar",
      seoTitle: "Phân biệt Ver và Mirar trong tiếng Tây Ban Nha (có ví dụ, bài tập) | VAMOS",
      description: "Ver là nhìn thấy và xem phim, xem TV; Mirar là chủ động nhìn vào một điểm để quan sát. Cách phân biệt Ver và Mirar với ví dụ, lỗi hay gặp và bài tập.",
      image: "images/tu-hoc/ver-mirar.webp",
      imageAlt: "Ver và Mirar: Veo una película (Tôi xem một bộ phim), ¡Mira esto! (Nhìn cái này đi!)",
      level: "A1",
      updated: "2026-12-15",
      answer: "**Ver** là **nhìn thấy** (mắt tự tiếp nhận) và cũng dùng để **xem phim, xem TV**. **Mirar** là **chủ động hướng mắt nhìn** vào một điểm, thường để quan sát kỹ hoặc để ai đó chú ý.",
      words: [
        {
          word: "Ver",
          meaning: "thấy, xem",
          short: "Nhìn thấy một cái gì đó lướt qua tầm mắt, hoặc xem một chương trình có nội dung diễn tiến",
          uses: [
            "Nhìn thấy, không cần cố ý",
            "Xem phim, TV, trận đấu: ver una película, ver la tele",
            "Gặp ai đó: Nos vemos mañana.",
          ],
          examples: [
            ["**Veo** una película.", "Tôi xem một bộ phim."],
            ["Desde aquí **vemos** el mar.", "Từ đây chúng tôi nhìn thấy biển."],
            ["¿**Viste** el partido ayer?", "Hôm qua bạn có xem trận đấu không?"],
            ["¡Nos **vemos**!", "Hẹn gặp lại!"],
          ],
        },
        {
          word: "Mirar",
          meaning: "nhìn, ngắm",
          short: "Hướng ánh nhìn vào một điểm cố định, thường để quan sát kỹ hoặc theo lệnh",
          uses: [
            "Hướng mắt nhìn vào ai, cái gì",
            "Quan sát kỹ: mirar un mapa, mirar las estrellas",
            "¡Mira! để gọi sự chú ý",
          ],
          examples: [
            ["¡**Mira** esto!", "Nhìn cái này đi!"],
            ["**Mira** a la cámara.", "Nhìn vào máy ảnh nào."],
            ["Me gusta **mirar** las estrellas.", "Tôi thích ngắm sao."],
            ["¿Por qué me **miras**?", "Sao bạn nhìn tôi?"],
          ],
        },
      ],
      notes: [
        "Ver bất quy tắc ở ngôi yo: **veo**. Quá khứ: **vi**, viste, vio…",
        "Mirar + người cần giới từ a: Miro **a** mi hijo.",
        "Ở một số nước Mỹ Latinh (như Argentina) người ta cũng nói mirar la tele, mirar una película. Ở Tây Ban Nha, ver la tele, ver una película tự nhiên hơn.",
      ],
      mistakes: [
        ["No miro nada sin gafas.", "No **veo** nada sin gafas.", "Khả năng nhìn thấy dùng Ver."],
        ["¡Ve esto!", "¡**Mira** esto!", "Gọi ai đó chú ý nhìn dùng Mirar."],
      ],
      quiz: [
        ["Esta noche vamos a ___ una serie.", "ver", "Xem phim, series → Ver."],
        ["¡___ (tú) qué bonito!", "Mira", "Gọi sự chú ý → Mirar."],
        ["Sin gafas no ___ (yo) bien.", "veo", "Khả năng nhìn thấy → Ver."],
        ["El niño ___ por la ventana.", "mira", "Chủ động nhìn ra ngoài → Mirar."],
        ["¿___ (tú) a Pedro ayer?", "Viste", "Gặp ai, quá khứ → Ver."],
      ],
    },

    /* ---------- Oír / Escuchar ---------- */
    {
      slug: "phan-biet-oir-va-escuchar",
      title: "Phân biệt Oír và Escuchar",
      seoTitle: "Phân biệt Oír và Escuchar trong tiếng Tây Ban Nha (có ví dụ, bài tập) | VAMOS",
      description: "Oír là nghe thấy (không cần cố ý); Escuchar là chủ động lắng nghe để hiểu. Cách phân biệt Oír và Escuchar với ví dụ, cách chia động từ, lỗi hay gặp và bài tập.",
      image: "images/tu-hoc/oir-escuchar.webp",
      imageAlt: "Oír và Escuchar: No oigo nada (Tôi chẳng nghe thấy gì cả), Escucho música (Tôi đang nghe nhạc)",
      level: "A1",
      updated: "2026-12-15",
      answer: "**Oír** là **nghe thấy**: âm thanh tự lọt vào tai, không cần cố ý. **Escuchar** là **lắng nghe**: chủ động chú ý để nghe và hiểu nội dung.",
      words: [
        {
          word: "Oír",
          meaning: "nghe thấy",
          short: "Khả năng sinh lý, nghe một cách ngẫu nhiên",
          uses: [
            "Khả năng nghe (thính giác)",
            "Nghe thấy tình cờ, không chủ ý",
            "Hỏi người kia có nghe rõ không: ¿Me oyes?",
          ],
          examples: [
            ["No **oigo** nada.", "Tôi chẳng nghe thấy gì cả."],
            ["¿**Oyes** ese ruido?", "Bạn có nghe thấy tiếng động đó không?"],
            ["Mi abuelo no **oye** bien.", "Ông tôi nghe không rõ."],
          ],
        },
        {
          word: "Escuchar",
          meaning: "lắng nghe",
          short: "Chủ động chú ý, lắng nghe để hiểu nội dung",
          uses: [
            "Chủ động nghe: nhạc, podcast, radio",
            "Chú ý nghe ai nói",
            "Nghe theo lời khuyên",
          ],
          examples: [
            ["**Escucho** música.", "Tôi đang nghe nhạc."],
            ["**Escuchad** con atención, por favor.", "Các bạn chú ý lắng nghe nhé."],
            ["Nunca **escuchas** mis consejos.", "Bạn chẳng bao giờ nghe lời khuyên của tôi."],
          ],
        },
      ],
      notes: [
        "Oír bất quy tắc: **oigo**, oyes, oye, oímos, oís, oyen. Quá khứ: **oí**, oíste, **oyó**…",
        "Ở nhiều nước Mỹ Latinh, người ta cũng dùng escuchar với nghĩa “nghe thấy”: ¿Me escuchas? Khi mới học, dùng theo quy tắc ở trên là an toàn nhất.",
      ],
      mistakes: [
        ["Oigo música todos los días.", "**Escucho** música todos los días.", "Nghe nhạc là chủ động nghe → Escuchar."],
        ["Yo oyo.", "Yo **oigo**.", "Ngôi yo của Oír là oigo."],
      ],
      quiz: [
        ["Habla más alto, no te ___ (oír, yo).", "oigo", "Không nghe thấy → Oír."],
        ["Por las mañanas ___ (escuchar, yo) un pódcast.", "escucho", "Chủ động nghe → Escuchar."],
        ["¿___ (oír, tú) la lluvia?", "Oyes", "Âm thanh tự lọt vào tai → Oír."],
        ["Los alumnos ___ al profesor.", "escuchan", "Chú ý nghe ai nói → Escuchar."],
        ["Anoche ___ (oír, nosotros) un ruido extraño.", "oímos", "Nghe thấy tình cờ → Oír."],
      ],
    },

    /* ---------- Jugar / Tocar ---------- */
    {
      slug: "phan-biet-jugar-va-tocar",
      title: "Phân biệt Jugar và Tocar",
      seoTitle: "Phân biệt Jugar và Tocar trong tiếng Tây Ban Nha (có ví dụ, bài tập) | VAMOS",
      description: "Jugar và Tocar đều có thể dịch là “chơi”. Jugar là chơi trò chơi, thể thao; Tocar là chơi nhạc cụ, chạm, gõ. Ví dụ, cách chia động từ, lỗi hay gặp và bài tập.",
      image: "images/tu-hoc/jugar-tocar.webp",
      imageAlt: "Jugar và Tocar: Juego al fútbol (Tôi chơi bóng đá), Toco el piano (Tôi chơi piano)",
      level: "A1",
      updated: "2026-12-15",
      answer: "**Jugar** là chơi **một trò chơi, một môn thể thao**. **Tocar** là chơi **một nhạc cụ**, và còn có nghĩa là **chạm vào, gõ, bấm**.",
      words: [
        {
          word: "Jugar",
          meaning: "chơi (trò chơi, thể thao)",
          short: "Chơi một trò chơi, một môn thể thao, trò chơi điện tử, trò chơi giải trí nói chung",
          uses: [
            "Jugar a + môn thể thao: jugar al fútbol, al tenis",
            "Trò chơi điện tử, cờ, bài: jugar a los videojuegos, al ajedrez",
            "Trẻ con chơi đùa",
          ],
          examples: [
            ["**Juego** al fútbol.", "Tôi chơi bóng đá."],
            ["¿**Juegas** al ajedrez?", "Bạn có chơi cờ vua không?"],
            ["Los niños **juegan** en el parque.", "Bọn trẻ chơi trong công viên."],
          ],
        },
        {
          word: "Tocar",
          meaning: "chơi (nhạc cụ); chạm, gõ",
          short: "Chơi một nhạc cụ hoặc hành động chạm, gõ, rung",
          uses: [
            "Chơi nhạc cụ: tocar el piano, la guitarra",
            "Chạm vào: No toques el cuadro.",
            "Gõ, bấm: tocar la puerta, tocar el timbre",
            "Đến lượt ai: Te toca a ti.",
          ],
          examples: [
            ["**Toco** el piano.", "Tôi chơi piano."],
            ["Mi hermana **toca** muy bien la guitarra.", "Chị tôi chơi guitar rất hay."],
            ["No **toques** eso.", "Đừng chạm vào cái đó."],
            ["¿A quién le **toca**?", "Đến lượt ai thế?"],
          ],
        },
      ],
      notes: [
        "Jugar đổi gốc u → ue: **juego**, juegas, juega, jugamos, jugáis, juegan.",
        "Ở Tây Ban Nha nói jugar **al** fútbol (có a + mạo từ); ở nhiều nước Mỹ Latinh nói gọn jugar fútbol. Cả hai đều đúng.",
      ],
      mistakes: [
        ["Juego el piano.", "**Toco** el piano.", "Chơi nhạc cụ dùng Tocar."],
        ["Toco al tenis.", "**Juego** al tenis.", "Chơi thể thao dùng Jugar."],
        ["Yo jugo.", "Yo **juego**.", "Jugar đổi gốc u → ue."],
      ],
      quiz: [
        ["Mis amigos ___ (jugar) al baloncesto los sábados.", "juegan", "Chơi thể thao → Jugar (u → ue)."],
        ["¿___ (tú) algún instrumento?", "Tocas", "Chơi nhạc cụ → Tocar."],
        ["Yo ___ a los videojuegos por la noche.", "juego", "Trò chơi điện tử → Jugar."],
        ["Alguien ___ la puerta.", "toca", "Gõ cửa → Tocar."],
        ["Ahora te ___ a ti.", "toca", "Đến lượt ai → Tocar."],
      ],
    },
  ],
};
