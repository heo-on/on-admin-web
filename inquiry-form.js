// 상담 문의 폼 (국·영·중·일 공용)
// 1) 사이트 자체 접수(/api/inquiry)로 보내고, 2) 실패하면 예비 경로(FormSubmit)로 자동 전환
(function () {
  var form = document.getElementById('inquiry');
  if (!form) return;
  var lang = document.documentElement.lang;
  var button = document.getElementById('submit-btn');
  var label = button.innerHTML;
  var TEXT = {
    ko: ['보내는 중입니다', '보내는 중입니다. 최대 1분 걸릴 수 있으니 창을 닫지 마세요'],
    en: ['Sending', 'Sending. This may take up to a minute, please keep this page open'],
    'zh-CN': ['正在发送', '正在发送，最多可能需要1分钟，请勿关闭页面'],
    ja: ['送信中です', '送信中です。最大1分ほどかかる場合があります。画面を閉じずにお待ちください']
  }[lang] || ['Sending', 'Sending'];
  var subject = form.elements['_subject'];
  var tag = subject.value.split(']')[0] + ']';
  function val(id) { return document.getElementById(id).value.trim(); }
  function clean(id) { return val(id).replace(/\s+/g, ' ').slice(0, 60); }
  function backup() {
    button.textContent = TEXT[1];
    form.submit();
  }

  // 필수 항목이 모두 채워졌을 때만 실행됨
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (button.disabled) return;
    subject.value = tag + ' ' + [clean('category'), clean('name'), clean('title_user')].join(' | ');
    button.disabled = true;
    button.textContent = TEXT[0];
    button.classList.add('opacity-70', 'cursor-wait');
    if (typeof trackContactClick === 'function') trackContactClick('Email Form Submit');

    var stop = new AbortController();
    var timer = setTimeout(function () { stop.abort(); }, 15000);
    fetch('/api/inquiry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: stop.signal,
      body: JSON.stringify({
        lang: lang, name: val('name'), nationality: val('nationality'), phone: val('phone'), email: val('email'),
        category: val('category'), title: val('title_user'), message: val('message'), website: form.elements['_honey'].value
      })
    }).then(function (r) { return r.json(); }).then(function (d) {
      clearTimeout(timer);
      if (d.ok) location.href = new URL(form.elements['_next'].value).pathname;
      else backup();
    }).catch(function () { clearTimeout(timer); backup(); });
  });
  // 뒤로 가기로 돌아왔을 때 버튼을 다시 사용할 수 있게 함
  window.addEventListener('pageshow', function () {
    button.disabled = false;
    button.innerHTML = label;
    button.classList.remove('opacity-70', 'cursor-wait');
  });
})();
