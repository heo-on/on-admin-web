// 상담 문의 폼 (국·영·중·일 공용)
(function () {
  var form = document.getElementById('inquiry');
  if (!form) return;
  var button = document.getElementById('submit-btn');
  var label = button.innerHTML;
  var sending = { ko: '보내는 중입니다', en: 'Sending', 'zh-CN': '正在发送', ja: '送信中です' }[document.documentElement.lang] || 'Sending';
  var subject = form.elements['_subject'];
  var tag = subject.value.split(']')[0] + ']';
  function clean(id) { return document.getElementById(id).value.replace(/\s+/g, ' ').trim().slice(0, 60); }

  // 필수 항목이 모두 채워졌을 때만 실행됨
  form.addEventListener('submit', function () {
    // 메일 제목 예: [웹문의·국문] 의료분야·각종 인허가 | 홍길동 | 의료기기 수입업 문의
    subject.value = tag + ' ' + [clean('category'), clean('name'), clean('title_user')].join(' | ');
    button.disabled = true;
    button.textContent = sending;
    button.classList.add('opacity-70', 'cursor-wait');
    if (typeof trackContactClick === 'function') trackContactClick('Email Form Submit');
  });
  // 뒤로 가기로 돌아왔을 때 버튼을 다시 사용할 수 있게 함
  window.addEventListener('pageshow', function () {
    button.disabled = false;
    button.innerHTML = label;
    button.classList.remove('opacity-70', 'cursor-wait');
  });
})();
