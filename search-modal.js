// =========================================================================
// 행정사사무소 온:ON 전역 통합 검색 모달 (cases-data.js 자동 연동 + FAQ/페이지 통합)
// =========================================================================
(function () {
  // 1. 기본 고정 페이지 및 FAQ 검색 인덱스
  const BASE_SEARCH_INDEX = [
    // 전문 분야 & 주요 페이지
    { category: "전문분야 01", title: "외국인 투자법인 설립 · D-8·E-7 비자 · 영주권·국적", desc: "외투법인 설립 5단계, 기업투자(D-8), 전문인력(E-7), F-2·F-5 영주권, 국적 취득 대행", url: "/service1.html", keywords: "외투법인 비자 D8 E7 F2 F5 영주권 국적 귀화 출입국" },
    { category: "전문분야 02", title: "의료기기 수입·제조업 허가 · 수입/국내 HACCP 인증", desc: "식약처 의료기기 수입·제조업 허가, 품목신고·인증, 수입식품·국내 HACCP 인증 대행", url: "/service2.html", keywords: "의료기기 식약처 해썹 HACCP 수입식품 제조업 비영리법인" },
    { category: "전문분야 03", title: "군인·공무원 징계항고 및 영업정지 행정심판 구제", desc: "육군 인사과장 출신 대표행정사의 군인 징계위원회 의견서, 항고·소청심사, 영업정지 집행정지·행정심판, 국가유공자 등록", url: "/service3.html", keywords: "군인징계 징계항고 소청심사 영업정지 행정심판 집행정지 국가유공자 보훈" },
    { category: "전문분야 04", title: "외국어번역행정사 공인번역 · 공증촉탁 · 아포스티유", desc: "번역확인증명서(Certificate of Translation) 발급, 공증촉탁 대행, 외교부 아포스티유 및 대사관 영사확인", url: "/service4.html", keywords: "공인번역 번역확인증명서 아포스티유 영사확인 공증 가족관계증명서 정관 계약서" },
    { category: "사무소 안내", title: "사무소 소개 및 대표 행정사 허온 약력", desc: "육군 인사과장·생도대 인사장교 출신, 법무부 등록 출입국민원 대행기관, 외국어번역행정사", url: "/about.html", keywords: "허온 대표행정사 약력 소개 마곡 강서구" },
    { category: "상담 · 위치", title: "1:1 상담 문의 및 오시는 길 (마곡역 6번 출구)", desc: "이메일 온라인 상담, 네이버 톡톡, 카카오 채널, 군인 전용 익명 상담, 서울 강서구 공항대로 168 마곡 747타워 813호", url: "/contact.html", keywords: "상담문의 연락처 전화번호 오시는길 주차 마곡역 747타워" },

    // 자주 묻는 질문 (FAQ)
    { category: "자주 묻는 질문", title: "Q. 외국인투자법인(외투법인) 설립 최소 자본금 요건은 얼마인가요?", desc: "외국인 1인당 1억 원 이상 투자 및 의결권 있는 주식 10% 이상 취득 필수", url: "/faq.html", keywords: "외투법인 자본금 1억원 최소투자금" },
    { category: "자주 묻는 질문", title: "Q. D-8 기업투자 비자 신청 시 가상오피스(비상주 사무실)도 가능한가요?", desc: "원칙적으로 독립된 실제 사업장 임대차계약서와 사무실 내부 집기·간판 사진이 필수입니다.", url: "/faq.html", keywords: "D8비자 가상오피스 비상주사무실 임대차계약서" },
    { category: "자주 묻는 질문", title: "Q. 일반 번역업체 번역본과 외국어번역행정사 '번역확인증명서'의 차이는?", desc: "행정사법 제20조에 따라 행정기관·대사관·이민국 제출용 공식 번역확인증명서는 국가자격 외국어번역행정사만 발급 가능합니다.", url: "/faq.html", keywords: "번역확인증명서 일반번역 차이 행정사법" },
    { category: "자주 묻는 질문", title: "Q. 군인 징계위원회 출석 통지서를 받았는데 언제부터 준비해야 하나요?", desc: "징계위 개최 전 사전 의견서 제출과 진술 전략 수립이 핵심이므로 통지서 수령 즉시 상담하는 것이 유리합니다.", url: "/faq.html", keywords: "군인징계 의견서 징계위원회 항고" },
    { category: "자주 묻는 질문", title: "Q. 영업정지 처분을 받았는데 당장 가게 문을 닫아야 하나요?", desc: "행정심판 청구와 동시에 '집행정지'를 신청하면 재결이 나올 때까지 영업을 계속 이어갈 수 있습니다.", url: "/faq.html", keywords: "영업정지 집행정지 행정심판 과징금" }
  ];

  // 2. cases-data.js가 아직 로드되지 않았으면 동적으로 자동 로드
  function ensureCasesDataLoaded(callback) {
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

  function getFullSearchIndex() {
    const dynamicCases = (window.ON_CASES_DATA || []).map(item => ({
      category: "실무 칼럼 · 사례",
      title: item.title,
      desc: item.summary,
      url: item.url,
      keywords: (item.categoryLabel || "") + " " + (item.keywords || "")
    }));
    return [...dynamicCases, ...BASE_SEARCH_INDEX];
  }

  // 3. 검색 모달 UI 생성 및 삽입
  function injectModal() {
    if (document.getElementById("global-search-modal")) return;

    const modalHtml = `
      <div id="global-search-modal" class="fixed inset-0 z-[9999] hidden bg-slate-900/60 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4" onclick="if(event.target===this) closeGlobalSearch()">
        <div class="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
          <div class="flex items-center px-4 py-3.5 border-b border-slate-200 gap-3">
            <svg class="w-5 h-5 text-brand flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
            </svg>
            <input id="global-search-input" type="text" placeholder="검색어를 입력하세요 (예: 외투법인, D-8 비자, 군인징계, 아포스티유, 의료기기...)" class="w-full text-sm sm:text-base text-slate-900 placeholder-slate-400 focus:outline-none" autocomplete="off">
            <button onclick="closeGlobalSearch()" type="button" class="text-xs font-bold text-slate-400 hover:text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md cursor-pointer">ESC</button>
          </div>
          <div id="global-search-results" class="max-h-[60vh] overflow-y-auto divide-y divide-slate-100 p-2"></div>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", modalHtml);

    const input = document.getElementById("global-search-input");
    input.addEventListener("input", function () {
      renderSearchResults(this.value.trim());
    });
  }

  function renderSearchResults(query) {
    const container = document.getElementById("global-search-results");
    if (!container) return;

    const index = getFullSearchIndex();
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
      container.innerHTML = `
        <div class="py-10 text-center text-sm text-slate-500">
          일치하는 검색 결과가 없습니다.<br>
          <a href="/contact.html#inquiry-form" class="inline-block mt-3 text-brand font-bold hover:underline">1:1 상담 문의로 직접 질문하기 &rarr;</a>
        </div>
      `;
      return;
    }

    container.innerHTML = matches.map(item => `
      <a href="${item.url}" class="block p-3.5 rounded-xl hover:bg-slate-50 transition group">
        <div class="flex items-center justify-between gap-2 mb-1">
          <span class="text-[11px] font-bold text-brand bg-brand-light px-2 py-0.5 rounded">${item.category}</span>
          <span class="text-xs text-slate-400 group-hover:text-brand transition">이동 &rarr;</span>
        </div>
        <div class="text-sm font-bold text-slate-900 group-hover:text-brand transition mb-0.5">${item.title}</div>
        <div class="text-xs text-slate-500 line-clamp-1">${item.desc}</div>
      </a>
    `).join("");
  }

  window.openGlobalSearch = function () {
    injectModal();
    ensureCasesDataLoaded(function () {
      const modal = document.getElementById("global-search-modal");
      const input = document.getElementById("global-search-input");
      modal.classList.remove("hidden");
      input.value = "";
      renderSearchResults("");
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
