// 상담 문의 접수 → Cloudflare Email Sending 으로 사무소 메일함에 전달
// 필요한 설정: Pages > Settings > Variables and Secrets 의 비밀값 EMAIL_API_TOKEN (Email Sending: Edit)
const ACCOUNT = '5c80ce8d1aac785d5df14d282e3e9b71';
const FROM = { address: 'inquiry@form.on-admin.com', name: '온:ON 웹문의' };
const TO = 'on@on-admin.com'; // 이 주소로 받아야 Gmail이 on@on-admin.com으로 답장함
const LANG = { ko: '국문', en: '영어', 'zh-CN': '중국어', ja: '일본어' };
const FIELDS = [
  ['name', '이름·회사명', 100, true],
  ['nationality', '국적', 80, true],
  ['phone', '연락처', 80, true],
  ['email', '이메일', 200, true],
  ['category', '상담분야', 60, true],
  ['title', '문의제목', 200, true],
  ['message', '문의내용', 10000, true],
];

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const oneLine = (s, n) => s.replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n);

export async function onRequestPost({ request, env }) {
  if (request.headers.get('Origin') !== new URL(request.url).origin) return json({ ok: false, error: 'origin' }, 403);
  if (!env.EMAIL_API_TOKEN) return json({ ok: false, error: 'not_configured' }, 503);

  let input;
  try { input = await request.json(); } catch { return json({ ok: false, error: 'invalid' }, 400); }
  if (input.website) return json({ ok: true }); // 자동 입력 프로그램은 조용히 무시

  const v = {};
  for (const [key, , max, required] of FIELDS) {
    v[key] = String(input[key] ?? '').trim();
    if ((required && !v[key]) || v[key].length > max) return json({ ok: false, error: key }, 400);
  }
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(v.email)) return json({ ok: false, error: 'email' }, 400);

  const lang = LANG[input.lang] || '기타';
  const at = new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul', dateStyle: 'medium', timeStyle: 'short' });
  const rows = [['접수경로', `홈페이지 ${lang} 페이지`], ['접수시각', at], ...FIELDS.map(([k, label]) => [label, v[k]])];
  const subject = `[웹문의·${lang}] ${oneLine(v.category, 40)} | ${oneLine(v.name, 40)} | ${oneLine(v.title, 80)}`;
  const text = rows.map(([a, b]) => `${a}: ${b}`).join('\n') + '\n\n이 메일에 답장하면 문의하신 분께 바로 전달됩니다.';
  const html = `<div style="font-family:'Malgun Gothic',sans-serif;font-size:15px;line-height:1.6;color:#0f172a;max-width:640px"><h2 style="font-size:18px;margin:0 0 12px">홈페이지 상담 문의</h2><table style="width:100%;border-collapse:collapse">${rows
    .map(([a, b]) => `<tr><th style="width:110px;text-align:left;vertical-align:top;padding:10px;border:1px solid #e2e8f0;background:#eef2ff">${a}</th><td style="padding:10px;border:1px solid #e2e8f0;white-space:pre-wrap">${esc(b)}</td></tr>`)
    .join('')}</table><p style="color:#475569;margin-top:16px">이 메일에 답장하면 문의하신 분께 바로 전달됩니다.</p></div>`;

  try {
    const res = await fetch(`https://api.cloudflare.com/client/v4/accounts/${ACCOUNT}/email/sending/send`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.EMAIL_API_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: FROM, to: TO, reply_to: v.email, subject, text, html }),
      signal: AbortSignal.timeout(12000),
    });
    const data = await res.json().catch(() => ({}));
    const r = data.result || {};
    // 200이어도 반송될 수 있어 실제 전달·대기 여부까지 확인
    if (res.ok && data.success && ((r.delivered || []).length || (r.queued || []).length)) return json({ ok: true });
    console.error('email send failed', res.status, JSON.stringify(data.errors || r));
  } catch (e) {
    console.error('email send error', e.name);
  }
  return json({ ok: false, error: 'send' }, 502);
}
