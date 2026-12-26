// 모든 페이지 공용: 공유(링크 복사) 버튼
window.copyPageLink = function (btn) {
  var url = location.href.split('#')[0];
  var msg = { ko: '링크를 복사했습니다', en: 'Link copied', 'zh-CN': '链接已复制', ja: 'リンクをコピーしました' }[document.documentElement.lang] || 'Link copied';
  function done() {
    var old = document.getElementById('share-toast');
    if (old) old.remove();
    var box = document.createElement('div');
    box.id = 'share-toast';
    box.setAttribute('role', 'status');
    box.textContent = msg;
    box.style.cssText = 'position:fixed;left:50%;bottom:32px;transform:translateX(-50%);background:#0f172a;color:#fff;padding:12px 20px;border-radius:8px;font-size:14px;font-weight:600;z-index:100';
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 2000);
  }
  function fallback() {
    var t = document.createElement('textarea');
    t.value = url;
    t.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(t);
    t.select();
    document.execCommand('copy');
    t.remove();
    done();
  }
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(done, fallback);
  else fallback();
};

// 머리글 높이에 맞춰 보조 메뉴 위치 조정
(function () {
  var h = document.querySelector('header');
  if (!h) return;
  function set() { document.documentElement.style.setProperty('--header-h', h.offsetHeight + 'px'); }
  set();
  if (window.ResizeObserver) new ResizeObserver(set).observe(h);
  else window.addEventListener('resize', set);
})();
