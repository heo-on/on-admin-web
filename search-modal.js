// 행정사사무소 온:ON 전역 통합 검색 데이터 및 모달 UI
(function () {
    // 1. 통합 검색 대상 인덱스 (새 칼럼·FAQ 추가 시 이 배열에 항목 추가)
    const SITE_SEARCH_INDEX = [
        // 실무 칼럼 · 업무 사례
        {
            type: '실무 칼럼',
            category: '외국인 투자·비자',
            title: '[외투법인] 외국인투자법인 설립부터 D-8 비자까지 5단계 총정리',
            summary: '1억 원 이상 사전 신고 후 송금, 법인등기, 사업자등록 및 환전, 납입 후 30일 이내 외투기업 등록, D-8 기업투자 비자 신청 로드맵.',
            keywords: '외국인투자법인 외투법인설립 D-8비자 기업투자비자 외투신고 송금 외화매입증명서 외국인투자기업등록 FDI 1억원',
            url: '/cases/case-01.html'
        },

        // 자주 묻는 질문 (FAQ)
        {
            type: 'FAQ',
            category: '외국인 투자·비자',
            title: 'Q. 외국인투자법인 설립 시 투자금 1억 원을 먼저 송금하고 나중에 신고해도 되나요?',
            summary: '반드시 외국환은행 또는 KOTRA에 외국인투자신고를 먼저 완료하고 신고필증을 발급받은 뒤에 투자자 본인 명의 해외 계좌에서 송금해야 합니다.',
            keywords: '외투법인 1억원 송금 사전신고 외국인투자신고필증 KOTRA',
            url: '/faq.html'
        },
        {
            type: 'FAQ',
            category: '외국인 투자·비자',
            title: 'Q. 외국인투자기업 등록은 언제까지 마쳐야 D-8 비자를 신청할 수 있나요?',
            summary: '자본금 납입(환전 및 법인계좌 이체) 완료일로부터 30일 이내에 외투기업 등록을 신청해 등록증명서를 발급받아야 D-8 비자 접수가 가능합니다.',
            keywords: '외국인투자기업 등록 30일 기한 D-8 비자 등록증명서',
            url: '/faq.html'
        },
        {
            type: 'FAQ',
            category: '외국인 투자·비자',
            title: 'Q. 공유오피스(비상주 사무실) 주소로도 외투법인 설립과 D-8 비자 발급이 가능한가요?',
            summary: '비상주 가상 오피스는 세무서 현장확인 및 출입국 실사에서 불허될 가능성이 높으므로 독립된 실제 사무 공간 임대차계약이 필요합니다.',
            keywords: '공유오피스 비상주 사무실 D-8 비자 실사 임대차계약서',
            url: '/faq.html'
        },
        {
            type: 'FAQ',
            category: '의료·인허가',
            title: 'Q. 의료기기 수입업 허가와 품목 인증·허가는 동시에 진행할 수 있나요?',
            summary: '지방식약청으로부터 의료기기 수입업 허가를 먼저 받은 뒤 수입하려는 의료기기 등급(1~4등급)에 따른 품목신고·인증·허가 및 KGMP를 진행합니다.',
            keywords: '의료기기 수입업 허가 품목 인증 KGMP 식약처',
            url: '/faq.html'
        },
        {
            type: 'FAQ',
            category: '의료·인허가',
            title: 'Q. 수입식품 해외제조업소 등록과 수입신고는 어떻게 진행되나요?',
            summary: '통관 전 수출국 해외제조업소 등록을 먼저 완료한 뒤, 국내 영업등록 및 식약처 수입신고·정밀검사를 거쳐 통관됩니다.',
            keywords: '수입식품 해외제조업소 등록 수입신고 HACCP 해썹 통관',
            url: '/faq.html'
        },
        {
            type: 'FAQ',
            category: '의료·인허가',
            title: 'Q. 비영리 사단법인이나 재단법인 설립 시 기본재산(출연금) 기준은 얼마인가요?',
            summary: '주무관청과 목적사업 성격에 따라 상이하며, 사단법인은 회비·운영재원 조달 계획, 재단법인은 목적사업 수행에 필요한 기본재산 출연이 필수입니다.',
            keywords: '비영리 사단법인 재단법인 설립 기본재산 출연금 주무관청',
            url: '/faq.html'
        },
        {
            type: 'FAQ',
            category: '행정처분·군인징계',
            title: 'Q. 군인 징계위원회 출석통지서를 받았습니다. 언제부터 대응해야 하나요?',
            summary: '출석통지서를 받은 즉시(원심 징계위원회 개최 전)부터 사실관계 정리와 의견서 제출, 감경 사유 입증을 준비해야 가장 유리합니다.',
            keywords: '군인 징계 출석통지서 항고 징계위원회 의견서 감경',
            url: '/faq.html'
        },
        {
            type: 'FAQ',
            category: '행정처분·군인징계',
            title: 'Q. 음식점이나 숙박업 영업정지 처분을 받았는데 당장 영업을 멈춰야 하나요?',
            summary: '처분 통지일로부터 90일 이내 행정심판 청구와 동시에 집행정지 신청을 접수해 인용되면 재결 시까지 영업을 계속할 수 있습니다.',
            keywords: '영업정지 행정심판 집행정지 과징금 90일',
            url: '/faq.html'
        },
        {
            type: 'FAQ',
            category: '번역·인증',
            title: 'Q. 행정사의 번역확인증명서와 공증사무소 번역공증은 어떤 차이가 있나요?',
            summary: '외국어번역행정사의 번역확인증명서는 국내 출입국·시구청·등기소 등 행정기관 제출에 사용되며, 해외 제출용은 번역공증 및 아포스티유가 필요합니다.',
            keywords: '번역확인증명서 번역공증 차이 외국어번역행정사 출입국 등기소',
            url: '/faq.html'
        },
        {
            type: 'FAQ',
            category: '번역·인증',
            title: 'Q. 해외에서 발급받은 범죄경력증명서나 학위증명서를 한국 관공서에 제출하려면 어떻게 해야 하나요?',
            summary: '아포스티유 협약국은 아포스티유 확인, 비협약국은 주재국 한국영사관 영사확인을 받은 뒤 한국어 번역문과 번역확인증명서를 첨부합니다.',
            keywords: '해외범죄경력증명서 학위증명서 아포스티유 영사확인 비자 서류',
            url: '/faq.html'
        },

        // 전문 분야 안내 페이지
        {
            type: '전문 분야',
            category: '01. 외국인 투자·비자',
            title: '외국인 투자법인(FDI) 설립 · D-8/E-7 비자 · 영주권/국적 대행',
            summary: '외투신고, 법인등기, 외투기업 등록, 기업투자(D-8) 및 특정활동(E-7) 비자, F-2/F-5 영주권·국적 귀화 원스톱 대행.',
            keywords: '외국인투자법인 D-8 E-7 F-2 F-5 영주권 국적 귀화 출입국',
            url: '/service1.html'
        },
        {
            type: '전문 분야',
            category: '02. 의료·인허가',
            title: '의료기기 수입/제조업 · 수입식품/HACCP · 비영리법인 설립 인허가',
            summary: '식약처 의료기기 품목허가·KGMP, 수입식품 해외제조업소 등록, HACCP 인증, 사단·재단법인 및 장기요양기관 인허가.',
            keywords: '의료기기 HACCP 해썹 수입식품 비영리법인 사단법인 재단법인 인허가',
            url: '/service2.html'
        },
        {
            type: '전문 분야',
            category: '03. 행정처분·군인징계',
            title: '군인 징계 의견서·항고 · 영업정지/과징금 행정심판 구제',
            summary: '육군 인사과장 출신 행정사의 군인 징계위원회 대응·항고·현역복무부적합 소명, 영업정지·면허취소 행정심판 및 집행정지.',
            keywords: '군인징계 항고 현역복무부적합 행정심판 영업정지 과징금 집행정지 보훈',
            url: '/service3.html'
        },
        {
            type: '전문 분야',
            category: '04. 번역·인증',
            title: '공인번역확인증명서 · 외교부 아포스티유 · 영사확인 대행',
            summary: '국가자격 외국어번역행정사 직접 번역 및 번역확인증명서 발급, 해외지사·법인서류·범죄경력증명서 아포스티유 및 영사인증.',
            keywords: '공인번역 번역확인증명서 아포스티유 영사확인 번역공증 외국어번역행정사',
            url: '/service4.html'
        }
    ];

    // 2. 검색 모달 HTML 주입
    function injectModal() {
        if (document.getElementById('global-search-modal')) return;

        const modalHtml = `
        <div id="global-search-modal" class="fixed inset-0 z-[9999] hidden bg-slate-900/60 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4" onclick="if(event.target===this) closeGlobalSearch()">
            <div class="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-fadeIn">
                <div class="p-4 border-b border-slate-200 flex items-center gap-3">
                    <svg class="w-5 h-5 text-[#0020A0] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                    </svg>
                    <input
                        type="text"
                        id="global-search-input"
                        placeholder="검색어를 입력하세요 (예: D-8 비자, 외투법인, 군인징계, 아포스티유, HACCP...)"
                        class="w-full text-sm md:text-base text-slate-900 placeholder-slate-400 outline-none bg-transparent"
                    >
                    <button type="button" onclick="closeGlobalSearch()" class="text-xs font-bold text-slate-500 hover:text-slate-900 bg-slate-100 px-2.5 py-1.5 rounded-lg cursor-pointer">
                        ESC
                    </button>
                </div>

                <div id="global-search-results" class="max-h-[60vh] overflow-y-auto divide-y divide-slate-100"></div>

                <div class="px-4 py-2.5 bg-slate-50 border-t border-slate-200 flex justify-between items-center text-[11px] text-slate-400">
                    <span>행정사사무소 온:ON 통합 검색 (칼럼 · FAQ · 전문분야)</span>
                    <span>단축키: Ctrl + K</span>
                </div>
            </div>
        </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHtml);

        const input = document.getElementById('global-search-input');
        input.addEventListener('input', function () {
            renderGlobalResults(this.value);
        });
    }

    function renderGlobalResults(rawQuery) {
        const container = document.getElementById('global-search-results');
        if (!container) return;

        const query = (rawQuery || '').trim().toLowerCase();
        const matches = query
            ? SITE_SEARCH_INDEX.filter(item => {
                const hay = (item.title + ' ' + item.summary + ' ' + item.keywords + ' ' + item.category).toLowerCase();
                return hay.includes(query);
            })
            : SITE_SEARCH_INDEX.slice(0, 6);

        if (matches.length === 0) {
            container.innerHTML = `
                <div class="p-8 text-center text-sm text-slate-500">
                    일치하는 검색 결과가 없습니다. <a href="/contact.html" class="text-[#0020A0] font-bold underline ml-1">1:1 상담 문의하기</a>
                </div>
            `;
            return;
        }

        container.innerHTML = matches.map(item => {
            const badgeColor =
                item.type === '실무 칼럼' ? 'bg-blue-100 text-[#0020A0]' :
                item.type === 'FAQ' ? 'bg-emerald-100 text-emerald-800' :
                'bg-slate-100 text-slate-700';

            return `
                <a href="${item.url}" class="block p-4 hover:bg-blue-50/60 transition">
                    <div class="flex items-center gap-2 mb-1">
                        <span class="text-[11px] font-bold px-2 py-0.5 rounded ${badgeColor}">${item.type}</span>
                        <span class="text-xs font-semibold text-slate-400">${item.category}</span>
                    </div>
                    <div class="text-sm md:text-base font-bold text-slate-900 mb-1">${item.title}</div>
                    <p class="text-xs text-slate-600 line-clamp-2">${item.summary}</p>
                </a>
            `;
        }).join('');
    }

    window.openGlobalSearch = function () {
        injectModal();
        const modal = document.getElementById('global-search-modal');
        const input = document.getElementById('global-search-input');
        modal.classList.remove('hidden');
        renderGlobalResults(input.value);
        setTimeout(() => input.focus(), 50);
    };

    window.closeGlobalSearch = function () {
        const modal = document.getElementById('global-search-modal');
        if (modal) modal.classList.add('hidden');
    };

    document.addEventListener('keydown', function (e) {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            openGlobalSearch();
        } else if (e.key === 'Escape') {
            closeGlobalSearch();
        }
    });

    document.addEventListener('DOMContentLoaded', injectModal);
})();
