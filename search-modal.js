// =========================================================================
// 행정사사무소 온:ON 다국어 전역 통합 검색 모달 (KO / EN / CN / JP 자동 감지 + cases-data 연동)
// =========================================================================
(function () {
  function detectSiteLang() {
    const path = window.location.pathname || "";
    const htmlLang = (document.documentElement.getAttribute("lang") || "").toLowerCase();
    if (path.startsWith("/en/") || path === "/en" || htmlLang === "en") return "en";
    if (path.startsWith("/cn/") || path === "/cn" || htmlLang.startsWith("zh")) return "cn";
    if (path.startsWith("/jp/") || path === "/jp" || htmlLang === "ja") return "jp";
    return "ko";
  }

  // 한국어 기본 검색 인덱스
  const BASE_SEARCH_INDEX_KO = [
    { category: "전문분야 01", title: "외국인 투자법인 설립 · D-8·E-7 비자 · 영주권·국적", desc: "외투법인 설립 5단계, 기업투자(D-8), 전문인력(E-7), F-2·F-5 영주권, 국적 취득 대행", url: "/service1.html", keywords: "외투법인 비자 D8 E7 F2 F5 영주권 국적 귀화 출입국" },
    { category: "전문분야 02", title: "의료기기 수입·제조업 허가 · 수입/국내 HACCP 인증", desc: "식약처 의료기기 수입·제조업 허가, 품목신고·인증, 수입식품·국내 HACCP 인증 대행", url: "/service2.html", keywords: "의료기기 식약처 해썹 HACCP 수입식품 제조업 비영리법인" },
    { category: "전문분야 03", title: "군인·공무원 징계항고 및 영업정지 행정심판 구제", desc: "육군 인사과장 출신 대표행정사의 군인 징계위원회 의견서, 항고·소청심사, 영업정지 집행정지·행정심판, 국가유공자 등록", url: "/service3.html", keywords: "군인징계 징계항고 소청심사 영업정지 행정심판 집행정지 국가유공자 보훈" },
    { category: "전문분야 04", title: "외국어번역행정사 공인번역 · 공증촉탁 · 아포스티유", desc: "번역확인증명서(Certificate of Translation) 발급, 공증촉탁 대행, 외교부 아포스티유 및 대사관 영사확인", url: "/service4.html", keywords: "공인번역 번역확인증명서 아포스티유 영사확인 공증 가족관계증명서 정관 계약서" },
    { category: "사무소 안내", title: "사무소 소개 및 대표 행정사 허온 약력", desc: "육군 인사과장·생도대 인사장교 출신, 법무부 등록 출입국민원 대행기관, 외국어번역행정사", url: "/about.html", keywords: "허온 허熅 대표행정사 약력 소개 마곡 강서구" },
    { category: "상담 · 위치", title: "1:1 상담 문의 및 오시는 길 (마곡역 6번 출구)", desc: "이메일 온라인 상담, 네이버 톡톡, 카카오 채널, 군인 전용 익명 상담, 서울 강서구 공항대로 168 마곡 747타워 813호", url: "/contact.html", keywords: "상담문의 연락처 전화번호 오시는길 주차 마곡역 747타워" },

    { category: "자주 묻는 질문", title: "Q. 외국인투자법인(외투법인) 설립 최소 자본금 요건은 얼마인가요?", desc: "외국인 1인당 1억 원 이상 투자 및 의결권 있는 주식 10% 이상 취득 필수", url: "/faq.html", keywords: "외투법인 자본금 1억원 최소투자금" },
    { category: "자주 묻는 질문", title: "Q. D-8 기업투자 비자 신청 시 가상오피스(비상주 사무실)도 가능한가요?", desc: "원칙적으로 독립된 실제 사업장 임대차계약서와 사무실 내부 집기·간판 사진이 필수입니다.", url: "/faq.html", keywords: "D8비자 가상오피스 비상주사무실 임대차계약서" },
    { category: "자주 묻는 질문", title: "Q. 일반 번역업체 번역본과 외국어번역행정사 '번역확인증명서'의 차이는?", desc: "행정사법 제20조에 따라 행정기관·대사관·이민국 제출용 공식 번역확인증명서는 국가자격 외국어번역행정사만 발급 가능합니다.", url: "/faq.html", keywords: "번역확인증명서 일반번역 차이 행정사법" },
    { category: "자주 묻는 질문", title: "Q. 군인 징계위원회 출석 통지서를 받았는데 언제부터 준비해야 하나요?", desc: "징계위 개최 전 사전 의견서 제출과 진술 전략 수립이 핵심이므로 통지서 수령 즉시 상담하는 것이 유리합니다.", url: "/faq.html", keywords: "군인징계 의견서 징계위원회 항고" },
    { category: "자주 묻는 질문", title: "Q. 영업정지 처분을 받았는데 당장 가게 문을 닫아야 하나요?", desc: "행정심판 청구와 동시에 '집행정지'를 신청하면 재결이 나올 때까지 영업을 계속 이어갈 수 있습니다.", url: "/faq.html", keywords: "영업정지 집행정지 행정심판 과징금" }
  ];

  // 영어 기본 검색 인덱스
  const BASE_SEARCH_INDEX_EN = [
    { category: "Service 01", title: "FDI & Corporate Setup · D-7 / D-8 / D-9 Corporate Visas", desc: "5-step Foreign Direct Investment declaration, corporation incorporation, FX registration, and D-8 investor visa representation.", url: "/en/service1.html", keywords: "FDI corporate setup incorporation D-8 D-7 D-9 KOTRA investment visa" },
    { category: "Service 02", title: "Visa, Immigration & Nationality · F-1-D, E-7, F-5, Dual Citizenship", desc: "Digital Nomad F-1-D visa, E-7 skilled worker visa, F-5 permanent residency, and Korean nationality restoration at age 65+.", url: "/en/service2.html", keywords: "visa immigration F-1-D digital nomad E-7 F-5 permanent residency dual citizenship" },
    { category: "Service 03", title: "Corporate Permits & Licenses · Factory, HACCP, MFDS Medical Devices & Venture", desc: "Factory registration under 500㎡, imported food & Kimchi HACCP, MFDS medical device licensing, Venture Certification, and KOITA R&D.", url: "/en/service3.html", keywords: "factory registration HACCP medical device MFDS NIDS venture certification KOITA travel agency" },
    { category: "Service 04", title: "Certified Translation & Apostille · IRCC, USCIS, MOFA & Embassy Legalization", desc: "Statutory Certificates of Translation under Article 20, notarial proxy, MOFA/MOJ Hague Apostille, and Embassy consular legalization.", url: "/en/service4.html", keywords: "certified translation apostille notarization IRCC USCIS embassy legalization family relation certificate" },
    { category: "About Us", title: "About Office ON:ON & Managing Attorney Heo On", desc: "Ministry of Justice registered immigration & administrative agency in Magok, Seoul. Former ROK Army Personnel Officer.", url: "/en/about.html", keywords: "about Heo On attorney profile Magok Seoul Gangseo" },
    { category: "Contact & Directions", title: "1:1 Online Inquiry & Office Location (Magok Station Exit 6)", desc: "Online consultation form, KakaoTalk chat, Suite 813, Magok 747 Tower, 168 Gonghang-daero, Gangseo-gu, Seoul.", url: "/en/inquiry.html", keywords: "contact inquiry email phone address directions Magok station" },

    { category: "FAQ", title: "Q. Should I incorporate the Korean company first or wire the KRW 100M capital first?", desc: "File the Foreign Investment Declaration (FDI) at a designated FX bank or KOTRA BEFORE remitting KRW 100M+ from your own overseas account.", url: "/en/faq.html", keywords: "FDI order capital remittance KRW 100 million incorporation" },
    { category: "FAQ", title: "Q. Can I launch a tech startup in Korea without KRW 100 million upfront capital?", desc: "Start with D-10-2 Tech Startup Visa, earn 60+ OASIS points and file IP, then convert to D-8-4 Tech Startup Visa.", url: "/en/faq.html", keywords: "D-8-4 D-10-2 startup visa OASIS points" },
    { category: "FAQ", title: "Q. What are the income requirements for Korea's Digital Nomad Visa (F-1-D)?", desc: "1.5x–2.0x prior-year GNI per capita in the Seoul Capital Area, or relaxed 1.0x–1.5x GNI in non-capital depopulated regions.", url: "/en/faq.html", keywords: "F-1-D digital nomad income GNI" },
    { category: "FAQ", title: "Q. Can overseas Koreans aged 65+ retain foreign citizenship when restoring Korean nationality?", desc: "Yes, by signing the Pledge Not to Exercise Foreign Nationality after obtaining F-4 status and nationality restoration.", url: "/en/faq.html", keywords: "dual citizenship age 65 nationality restoration" },
    { category: "FAQ", title: "Q. Is a Certificate of Translation accepted by IRCC and USCIS without lawyer notarization?", desc: "Yes, statutory Certificates of Translation issued under Article 20 of Korea's Licensed Administrative Agent Act are directly accepted.", url: "/en/faq.html", keywords: "IRCC USCIS certificate of translation notarization" }
  ];

  // 중국어(简体中文) 기본 검색 인덱스
  const BASE_SEARCH_INDEX_CN = [
    { category: "业务领域 01", title: "韩国公司设立与外商投资(FDI) · D-7 / D-8 / D-9 投资签证", desc: "外商直接投资(FDI)事前申报、韩国法人设立登记、外资企业登记证及D-8企业投资签证一站式代理。", url: "/cn/service1.html", keywords: "外商投资 FDI 韩国公司设立 法人登记 D-8 D-7 D-9 KOTRA 1亿韩元" },
    { category: "业务领域 02", title: "签证·出入境·国籍事务 · F-1-D数字游民、E-7、F-5永驻、双重国籍", desc: "F-1-D数字游民签证、E-7专业工作签证、F-5韩国永久居留权及65岁以上海外同胞国籍恢复与双重国籍。", url: "/cn/service2.html", keywords: "签证 出入境 F-1-D 数字游民 E-7 F-5 永驻权 双重国籍 国籍恢复" },
    { category: "业务领域 03", title: "企业许可与营业执照 · 综合旅行社、工厂登记、HACCP与医疗器械许可", desc: "韩国综合旅行社营业执照、500㎡以下小规模工厂登记证、进口食品泡菜HACCP、食药处医疗器械进口许可及KC认证。", url: "/cn/service3.html", keywords: "旅行社营业执照 工厂登记 HACCP 医疗器械 MFDS NIDS 风险企业 KOITA KC认证" },
    { category: "业务领域 04", title: "公认翻译确认与海牙认证 · IRCC、USCIS、韩国外交部/法务部海牙认证及使领馆双认证", desc: "韩国《行政士法》第20条法定《翻译确认证明书》、公证嘱托、韩国海牙认证(Apostille)及驻韩使领馆领事双认证。", url: "/cn/service4.html", keywords: "公认翻译 翻译确认证明书 海牙认证 Apostille 领事双认证 家族关系证明书 除籍誊本" },
    { category: "事务所介绍", title: "事务所介绍与代表行政士许熅资质", desc: "韩国法务部正式登记出入境民愿代办机构，国家公认一般行政士及外语翻译行政士，位于首尔麻谷核心商务区。", url: "/cn/about.html", keywords: "许熅 代表行政士 事务所介绍 麻谷 江西区" },
    { category: "在线咨询 · 交通", title: "1对1在线咨询与事务所交通路线（地铁5号线麻谷站6号出口）", desc: "在线邮件咨询表单、KakaoTalk实时咨询、首尔特别市江西区空港大路168 麻谷747大厦 813室。", url: "/cn/inquiry.html", keywords: "在线咨询 联系电话 地址 交通路线 麻谷站 747大厦" },

    { category: "常见问题", title: "Q. 设立韩国外商投资公司，应该先注册法人还是先向韩国汇入1亿韩元资本金？", desc: "两者都不是第一步——先向指定外汇银行或KOTRA提交外商投资(FDI)事前申报才是法定第一步。", url: "/cn/faq.html", keywords: "FDI顺序 股本金汇款 1亿韩元 法人设立" },
    { category: "常见问题", title: "Q. 没有1亿韩元初始外资，也可以在韩国创办科技公司并申请创业签证吗？", desc: "可先申请D-10-2技术创业准备签证参与OASIS教育并申请专利，累计60分以上转换为D-8-4技术创业签证。", url: "/cn/faq.html", keywords: "D-8-4 D-10-2 技术创业签证 OASIS积分" },
    { category: "常见问题", title: "Q. 韩国数字游民签证 (F-1-D) 的年收入要求是多少？", desc: "首都圈要求人均GNI的1.5倍~2.0倍，非首都圈及人口减少地区放宽至1.0倍~1.5倍GNI。", url: "/cn/faq.html", keywords: "F-1-D 数字游民 收入标准 GNI" },
    { category: "常见问题", title: "Q. 年满65周岁以上的海外同胞恢复韩国国籍时，可以保留双重国籍吗？", desc: "可以。取得F-4居所证并获批国籍恢复后1年内签署《不行使外国国籍誓约书》即可合法保留双重国籍。", url: "/cn/faq.html", keywords: "双重国籍 65岁以上 国籍恢复 不行使外国国籍誓约书" },
    { category: "常见问题", title: "Q. 韩国公认翻译行政士出具的《翻译确认证明书》是否无需公证即可获IRCC与USCIS认可？", desc: "是的，依据韩国《行政士法》第20条签发的法定《翻译确认证明书》可直接获加拿大IRCC及美国USCIS认可。", url: "/cn/faq.html", keywords: "IRCC USCIS 翻译确认证明书 公证" }
  ];

  // 일본어(日本語) 기본 검색 인덱스
  const BASE_SEARCH_INDEX_JP = [
    { category: "業務分野 01", title: "韓国外資法人設立(FDI) · D-7 / D-8 / D-9 企業投資ビザ代行", desc: "外国人直接投資(FDI)事前申告、韓国法人設立登記、外資企業登録証およびD-8投資ビザのワンストップ代理。", url: "/jp/service1.html", keywords: "韓国外資法人設立 FDI 法人登記 D-8 D-7 D-9 KOTRA 1億ウォン" },
    { category: "業務分野 02", title: "ビザ・出入国・韓国国籍回復 · F-1-Dデジタルノマド、E-7、F-5永住権、複数国籍", desc: "F-1-Dデジタルノマドビザ、E-7専門就労ビザ、F-5永住権および満65歳以上同胞の韓国国籍回復・複数国籍手続き。", url: "/jp/service2.html", keywords: "ビザ 出入国 F-1-D デジタルノマド E-7 F-5 永住権 複数国籍 韓国国籍回復" },
    { category: "業務分野 03", title: "企業許認可・営業ライセンス · 総合旅行業、工場登録、HACCP・医療機器輸入業許可", desc: "総合旅行業登録、500㎡未満工場登録証、輸入食品・キムチHACCP、食薬処医療機器輸入業許可およびKC安全認証。", url: "/jp/service3.html", keywords: "総合旅行業 工場登録 HACCP 医療機器 MFDS NIDS ベンチャー確認 KOITA KC認証" },
    { category: "業務分野 04", title: "公認翻訳確認・アポスティーユ・領事認証 · IRCC、USCIS、韓国外交部/法務部アポスティーユ", desc: "韓国行政士法第20条法定『翻訳確認証明書』発行、公証嘱託、韓国アポスティーユおよび駐韓外国大使館領事認証。", url: "/jp/service4.html", keywords: "公認翻訳 翻訳確認証明書 アポスティーユ Apostille 領事認証 家族関係証明書 除籍謄本" },
    { category: "事務所概要", title: "事務所概要および代表行政書士 許 熅 (ホ・オン) 紹介", desc: "大韓民国法務部正式登録の出入国民願代行機関、国家公認一般行政書士・外国語翻訳行政書士。ソウル麻谷駅6番出口徒歩1分。", url: "/jp/about.html", keywords: "許熅 ホ・オン 代表行政書士 事務所概要 麻谷 江西区" },
    { category: "お問い合わせ・アクセス", title: "1対1 オンライン相談およびアクセス案内（ソウル地下鉄5号線麻谷駅6番出口）", desc: "オンライン相談フォーム、KakaoTalkリアルタイム相談、ソウル特別市江西区空港大路168 麻谷747タワー813号。", url: "/jp/inquiry.html", keywords: "お問い合わせ 電話番号 所在地 アクセス 麻谷駅 747タワー" },

    { category: "よくある質問", title: "Q. 韓国外資法人を設立する際、法人登記と1億ウォンの資本金送金はどちらを先に行うべきですか？", desc: "どちらも最初ではありません。まず指定外国為替銀行またはKOTRAへ『外国人投資(FDI)事前申告』を行う必要があります。", url: "/jp/faq.html", keywords: "FDI手順 資本金送金 1億ウォン 法人設立登記" },
    { category: "よくある質問", title: "Q. 1億ウォンの初期外資がなくても韓国でテックスタートアップを起業して創業ビザを取れますか？", desc: "D-10-2技術創業準備ビザでOASIS創業教育履修と特許出願を行い、60点以上獲得してD-8-4技術創業ビザへ転換できます。", url: "/jp/faq.html", keywords: "D-8-4 D-10-2 技術創業ビザ OASIS点数" },
    { category: "よくある質問", title: "Q. 韓国デジタルノマドビザ(F-1-D)の年収要件はいくらですか？", desc: "ソウル首都圏では1人当たりGNIの1.5倍〜2.0倍、非首都圏・人口減少地域では1.0倍〜1.5倍GNIへ緩和されます。", url: "/jp/faq.html", keywords: "F-1-D デジタルノマド 所得基準 GNI" },
    { category: "よくある質問", title: "Q. 満65歳以上の在外同胞が韓国国籍を回復する際、複数国籍（二重国籍）を保持できますか？", desc: "はい、F-4居所証取得後に韓国国籍回復許可を受け、1年以内に『外国国籍不行使誓約書』に署名することで複数国籍を保持できます。", url: "/jp/faq.html", keywords: "複数国籍 65歳以上 韓国国籍回復 外国国籍不行使誓約書" },
    { category: "よくある質問", title: "Q. 韓国の公認翻訳行政書士が発行する『翻訳確認証明書』は公証役場の公証なしでもIRCCやUSCISに受理されますか？", desc: "はい、韓国行政書士法第20条に基づき発行された法定『翻訳確認証明書』はカナダIRCCおよび米国USCISでそのまま正式受理されます。", url: "/jp/faq.html", keywords: "IRCC USCIS 翻訳確認証明書 公証" }
  ];

  function ensureCasesDataLoaded(lang, callback) {
    if (lang === "en") {
      if (window.ON_CASES_DATA_EN) {
        callback();
        return;
      }
      const script = document.createElement("script");
      script.src = "/en/cases-data.js";
      script.onload = callback;
      script.onerror = callback;
      document.head.appendChild(script);
    } else if (lang === "cn") {
      if (window.ON_CASES_DATA_CN) {
        callback();
        return;
      }
      const script = document.createElement("script");
      script.src = "/cn/cases-data.js";
      script.onload = callback;
      script.onerror = callback;
      document.head.appendChild(script);
    } else if (lang === "jp") {
      if (window.ON_CASES_DATA_JP) {
        callback();
        return;
      }
      const script = document.createElement("script");
      script.src = "/jp/cases-data.js";
      script.onload = callback;
      script.onerror = callback;
      document.head.appendChild(script);
    } else {
      if (window.ON_CASES_DATA) {
        callback();
        return;
      }
      const script = document.createElement("script");
      script.src = "/cases-data.js";
      script.onload = callback;
      script.onerror = callback;
      document.head.appendChild(script);
    }
  }

  function getFullSearchIndex(lang) {
    if (lang === "en") {
      const dynamicCasesEn = (window.ON_CASES_DATA_EN || []).map(item => ({
        category: "Practice Guide · Case",
        title: item.title,
        desc: item.summary,
        url: item.url,
        keywords: (item.categoryLabel || "") + " " + (item.keywords || "")
      }));
      return [...dynamicCasesEn, ...BASE_SEARCH_INDEX_EN];
    }

    if (lang === "cn") {
      const dynamicCasesCn = (window.ON_CASES_DATA_CN || []).map(item => ({
        category: "实务指南 · 案例",
        title: item.title,
        desc: item.summary,
        url: item.url,
        keywords: (item.categoryLabel || "") + " " + (item.keywords || "")
      }));
      return [...dynamicCasesCn, ...BASE_SEARCH_INDEX_CN];
    }

    if (lang === "jp") {
      const dynamicCasesJp = (window.ON_CASES_DATA_JP || []).map(item => ({
        category: "実務ガイド・事例",
        title: item.title,
        desc: item.summary,
        url: item.url,
        keywords: (item.categoryLabel || "") + " " + (item.keywords || "")
      }));
      return [...dynamicCasesJp, ...BASE_SEARCH_INDEX_JP];
    }

    const dynamicCasesKo = (window.ON_CASES_DATA || []).map(item => ({
      category: "실무 칼럼 · 사례",
      title: item.title,
      desc: item.summary,
      url: item.url,
      keywords: (item.categoryLabel || "") + " " + (item.keywords || "")
    }));
    return [...dynamicCasesKo, ...BASE_SEARCH_INDEX_KO];
  }

  function injectModal(lang) {
    const existing = document.getElementById("global-search-modal");
    if (existing) existing.remove();

    let placeholder = "검색어를 입력하세요 (예: 외투법인, D-8 비자, 군인징계, 아포스티유, 의료기기...)";
    if (lang === "en") {
      placeholder = "Search guides & services (e.g. FDI, D-8 Visa, F-1-D, Apostille, HACCP, Factory...)";
    } else if (lang === "cn") {
      placeholder = "请输入搜索关键词（例如：外商投资、D-8签证、旅行社、海牙认证、HACCP、工厂登记...）";
    } else if (lang === "jp") {
      placeholder = "検索キーワードを入力（例：外資法人設立、D-8ビザ、アポスティーユ、除籍謄本、HACCP...）";
    }

    const modalHtml = `
      <div id="global-search-modal" class="fixed inset-0 z-[9999] hidden bg-slate-900/60 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4" onclick="if(event.target===this) closeGlobalSearch()">
        <div class="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
          <div class="flex items-center px-4 py-3.5 border-b border-slate-200 gap-3">
            <svg class="w-5 h-5 text-brand flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
            <input id="global-search-input" type="text" placeholder="${placeholder}" class="w-full text-sm sm:text-base text-slate-900 placeholder-slate-400 focus:outline-none" autocomplete="off">
            <button onclick="closeGlobalSearch()" type="button" class="text-xs font-bold text-slate-400 hover:text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md cursor-pointer">ESC</button>
          </div>
          <div id="global-search-results" class="max-h-[60vh] overflow-y-auto divide-y divide-slate-100 p-2"></div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", modalHtml);

    const input = document.getElementById("global-search-input");
    input.addEventListener("input", function () {
      renderSearchResults(this.value.trim(), lang);
    });
  }

  function renderSearchResults(query, lang) {
    const container = document.getElementById("global-search-results");
    if (!container) return;

    const index = getFullSearchIndex(lang);
    const q = query.toLowerCase();

    const matches = !q
      ? index.slice(0, 7)
      : index.filter(item =>
          item.title.toLowerCase().includes(q) ||
          item.desc.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          (item.keywords && item.keywords.toLowerCase().includes(q))
        );

    if (matches.length === 0) {
      if (lang === "en") {
        container.innerHTML = `
          <div class="py-10 text-center text-sm text-slate-500">
            No matching results found.<br>
            <a href="/en/inquiry.html#inquiry-form" class="inline-block mt-3 text-brand font-bold hover:underline">Ask our attorneys directly via 1:1 Online Inquiry &rarr;</a>
          </div>
        `;
      } else if (lang === "cn") {
        container.innerHTML = `
          <div class="py-10 text-center text-sm text-slate-500">
            未找到匹配的搜索结果。<br>
            <a href="/cn/inquiry.html#inquiry-form" class="inline-block mt-3 text-brand font-bold hover:underline">通过 1对1 在线咨询直接向行政士提问 &rarr;</a>
          </div>
        `;
      } else if (lang === "jp") {
        container.innerHTML = `
          <div class="py-10 text-center text-sm text-slate-500">
            一致する検索結果が見つかりませんでした。<br>
            <a href="/jp/inquiry.html#inquiry-form" class="inline-block mt-3 text-brand font-bold hover:underline">1対1 オンライン相談フォームから直接質問する &rarr;</a>
          </div>
        `;
      } else {
        container.innerHTML = `
          <div class="py-10 text-center text-sm text-slate-500">
            일치하는 검색 결과가 없습니다.<br>
            <a href="/contact.html#inquiry-form" class="inline-block mt-3 text-brand font-bold hover:underline">1:1 상담 문의로 직접 질문하기 &rarr;</a>
          </div>
        `;
      }
      return;
    }

    let goLabel = "이동 &rarr;";
    if (lang === "en") goLabel = "Open &rarr;";
    else if (lang === "cn") goLabel = "查看 &rarr;";
    else if (lang === "jp") goLabel = "開く &rarr;";

    container.innerHTML = matches.map(item => `
      <a href="${item.url}" class="block p-3.5 rounded-xl hover:bg-slate-50 transition group">
        <div class="flex items-center justify-between gap-2 mb-1">
          <span class="text-[11px] font-bold text-brand bg-brand-light px-2 py-0.5 rounded">${item.category}</span>
          <span class="text-xs text-slate-400 group-hover:text-brand transition">${goLabel}</span>
        </div>
        <div class="text-sm font-bold text-slate-900 group-hover:text-brand transition mb-0.5">${item.title}</div>
        <div class="text-xs text-slate-500 line-clamp-1">${item.desc}</div>
      </a>
    `).join("");
  }

  window.openGlobalSearch = function () {
    const lang = detectSiteLang();
    injectModal(lang);
    ensureCasesDataLoaded(lang, function () {
      const modal = document.getElementById("global-search-modal");
      const input = document.getElementById("global-search-input");
      modal.classList.remove("hidden");
      input.value = "";
      renderSearchResults("", lang);
      setTimeout(() => input.focus(), 50);
    });
  };

  window.closeGlobalSearch = function () {
    const modal = document.getElementById("global-search-modal");
    if (modal) modal.classList.add("hidden");
  };

  document.addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openGlobalSearch();
    } else if (e.key === "Escape") {
      closeGlobalSearch();
    }
  });
})();
