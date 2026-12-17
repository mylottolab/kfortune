/* 한국전통운세 — 화면 */
(function () {
  'use strict';
  var KF = window.KF;
  var LANGS = [['ko', '한국어', 1], ['en', 'English', 1], ['ja', '日本語', 1], ['zh-Hans', '简体中文', 1], ['zh-Hant', '繁體中文', 1], ['es', 'Español', 1],
    ['vi', 'Tiếng Việt', 1], ['th', 'ไทย', 1], ['id', 'Bahasa Indonesia', 1], ['de', 'Deutsch', 1], ['fr', 'Français', 1], ['ar', 'العربية', 1], ['ru', 'Русский', 1], ['pt', 'Português', 1], ['it', 'Italiano', 1], ['hi', 'हिन्दी', 1]];
  // 태어난 곳: [id, 한국어, English, IANA 시간대, 경도]
  // 시각은 그날 그곳에서 실제로 쓰던 시계(서머타임 · 옛 표준시 포함)로 계산 — 브라우저의 세계 시간대 자료(Intl)
  // 한국은 어느 도시나 같은 시간대라 「대한민국」 하나(서울 경도 기준)
  var PLACES = [
    ['kr', '대한민국 (서울 기준)', 'South Korea (Seoul)', 'Asia/Seoul', 126.98], ['pyongyang', '평양', 'Pyongyang', 'Asia/Pyongyang', 125.75],
    ['tokyo', '도쿄', 'Tokyo', 'Asia/Tokyo', 139.69], ['osaka', '오사카', 'Osaka', 'Asia/Tokyo', 135.5], ['fukuoka', '후쿠오카', 'Fukuoka', 'Asia/Tokyo', 130.4],
    ['beijing', '베이징', 'Beijing', 'Asia/Shanghai', 116.4], ['shanghai', '상하이', 'Shanghai', 'Asia/Shanghai', 121.47], ['yanji', '옌지(연변)', 'Yanji', 'Asia/Shanghai', 129.5],
    ['hongkong', '홍콩', 'Hong Kong', 'Asia/Hong_Kong', 114.17], ['taipei', '타이베이', 'Taipei', 'Asia/Taipei', 121.56], ['ulaanbaatar', '울란바토르', 'Ulaanbaatar', 'Asia/Ulaanbaatar', 106.9],
    ['singapore', '싱가포르', 'Singapore', 'Asia/Singapore', 103.82], ['kualalumpur', '쿠알라룸푸르', 'Kuala Lumpur', 'Asia/Kuala_Lumpur', 101.69],
    ['hanoi', '하노이', 'Hanoi', 'Asia/Bangkok', 105.85], ['hcmc', '호찌민', 'Ho Chi Minh City', 'Asia/Ho_Chi_Minh', 106.63], ['bangkok', '방콕', 'Bangkok', 'Asia/Bangkok', 100.5],
    ['jakarta', '자카르타', 'Jakarta', 'Asia/Jakarta', 106.85], ['manila', '마닐라', 'Manila', 'Asia/Manila', 120.98],
    ['delhi', '델리', 'Delhi', 'Asia/Kolkata', 77.21], ['mumbai', '뭄바이', 'Mumbai', 'Asia/Kolkata', 72.88],
    ['almaty', '알마티', 'Almaty', 'Asia/Almaty', 76.95], ['tashkent', '타슈켄트', 'Tashkent', 'Asia/Tashkent', 69.24],
    ['dubai', '두바이', 'Dubai', 'Asia/Dubai', 55.27], ['riyadh', '리야드', 'Riyadh', 'Asia/Riyadh', 46.72], ['istanbul', '이스탄불', 'Istanbul', 'Europe/Istanbul', 28.98],
    ['cairo', '카이로', 'Cairo', 'Africa/Cairo', 31.24], ['nairobi', '나이로비', 'Nairobi', 'Africa/Nairobi', 36.82], ['lagos', '라고스', 'Lagos', 'Africa/Lagos', 3.38], ['johannesburg', '요하네스버그', 'Johannesburg', 'Africa/Johannesburg', 28.05],
    ['moscow', '모스크바', 'Moscow', 'Europe/Moscow', 37.62], ['stpetersburg', '상트페테르부르크', 'Saint Petersburg', 'Europe/Moscow', 30.32], ['vladivostok', '블라디보스토크', 'Vladivostok', 'Asia/Vladivostok', 131.89],
    ['kyiv', '키이우', 'Kyiv', 'Europe/Kiev', 30.52], ['warsaw', '바르샤바', 'Warsaw', 'Europe/Warsaw', 21.01], ['berlin', '베를린', 'Berlin', 'Europe/Berlin', 13.4],
    ['paris', '파리', 'Paris', 'Europe/Paris', 2.35], ['london', '런던', 'London', 'Europe/London', -0.12], ['madrid', '마드리드', 'Madrid', 'Europe/Madrid', -3.7], ['rome', '로마', 'Rome', 'Europe/Rome', 12.5],
    ['newyork', '뉴욕', 'New York', 'America/New_York', -74.0], ['toronto', '토론토', 'Toronto', 'America/Toronto', -79.38], ['chicago', '시카고', 'Chicago', 'America/Chicago', -87.63],
    ['denver', '덴버', 'Denver', 'America/Denver', -104.99], ['la', '로스앤젤레스', 'Los Angeles', 'America/Los_Angeles', -118.24], ['seattle', '시애틀', 'Seattle', 'America/Los_Angeles', -122.33],
    ['vancouver', '밴쿠버', 'Vancouver', 'America/Vancouver', -123.12], ['honolulu', '호놀룰루', 'Honolulu', 'Pacific/Honolulu', -157.86],
    ['mexico', '멕시코시티', 'Mexico City', 'America/Mexico_City', -99.13], ['bogota', '보고타', 'Bogotá', 'America/Bogota', -74.07], ['lima', '리마', 'Lima', 'America/Lima', -77.04],
    ['santiago', '산티아고', 'Santiago', 'America/Santiago', -70.67], ['buenosaires', '부에노스아이레스', 'Buenos Aires', 'America/Argentina/Buenos_Aires', -58.38], ['saopaulo', '상파울루', 'São Paulo', 'America/Sao_Paulo', -46.63],
    ['sydney', '시드니', 'Sydney', 'Australia/Sydney', 151.2], ['melbourne', '멜버른', 'Melbourne', 'Australia/Melbourne', 144.96], ['brisbane', '브리즈번', 'Brisbane', 'Australia/Brisbane', 153.03],
    ['perth', '퍼스', 'Perth', 'Australia/Perth', 115.86], ['auckland', '오클랜드', 'Auckland', 'Pacific/Auckland', 174.76]];
  // 예전에 저장한 번호(옛 목록 순서) → 새 id. 국내 13개 도시는 모두 「대한민국」
  var OLD_PLACE = ['kr', 'kr', 'kr', 'kr', 'kr', 'kr', 'kr', 'kr', 'kr', 'kr', 'kr', 'kr', 'kr', 'pyongyang', 'tokyo', 'osaka', 'beijing', 'shanghai', 'hongkong', 'taipei', 'singapore', 'hanoi', 'hcmc', 'bangkok', 'jakarta', 'manila', 'sydney', 'dubai', 'london', 'paris', 'berlin', 'madrid', 'newyork', 'la', 'mexico', 'saopaulo'];
  // 예전에 국내 다른 도시로 입력해 둔 분은 그 도시 경도를 그대로 써서, 이미 본 사주가 바뀌지 않게 합니다(화면에는 「대한민국」)
  var OLD_KR_LON = [126.98, 129.08, 128.6, 126.7, 126.85, 127.38, 129.31, 127.03, 127.73, 128.9, 127.15, 127.49, 126.53];
  function placeOf(p) { if (p.place && typeof p.place === 'object') return ['geo', p.place.n, p.place.n, p.place.z, p.place.x];
    var id = typeof p.place === 'number' ? OLD_PLACE[p.place] : p.place, r = PLACES[0];
    for (var i = 0; i < PLACES.length; i++) if (PLACES[i][0] === id) { r = PLACES[i]; break; }
    if (typeof p.place === 'number' && p.place > 0 && p.place < 13) r = r.slice(0, 4).concat([OLD_KR_LON[p.place]]);
    return r; }
  // 그 시각 그곳의 UTC 차이(분) — 서머타임 · 옛 표준시(예: 서울 1954~61년 +8:30) 포함
  function tzOffset(zone, ms) {
    try { var f = new Intl.DateTimeFormat('en-US', { timeZone: zone, timeZoneName: 'longOffset' }).formatToParts(new Date(ms)).filter(function (x) { return x.type === 'timeZoneName'; })[0].value;
      var m = /GMT([+-])(\d{1,2})(?::?(\d{2}))?/.exec(f); if (!m) return 0; return (m[1] === '-' ? -1 : 1) * (+m[2] * 60 + +(m[3] || 0));
    } catch (e) { return null; }
  }
  function wallTz(zone, y, m, d, hh, mm) {   // 그 나라 시계로 y-m-d hh:mm 일 때의 UTC 차이
    var wall = Date.UTC(y, m - 1, d, hh, mm), o1 = tzOffset(zone, wall); if (o1 == null) return null;
    var o2 = tzOffset(zone, wall - o1 * 60000); return o2 == null ? o1 : o2;
  }
  var EL = ['wood', 'fire', 'earth', 'metal', 'water'];

  /* ── 저장 ── */
  function ls(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  var READY = LANGS.filter(function (l) { return l[2]; }).map(function (l) { return l[0]; });
  var S = { lang: ls('kf_lang') || pickLang(), profiles: ls('kf_profiles') || [], active: ls('kf_active'), ent: ls('kf_ent') || {} };
  if (READY.indexOf(S.lang) < 0) S.lang = 'en';
  var DOSA = window.KF_MODE === 'dosa';   // 도사님께 물어봐 (askdosa.com) — 같은 엔진 · 상담만 보이는 집
  var PRO = /[?&]pro=1/.test(location.search) && /^(localhost|127\.0\.0\.1)$/.test(location.hostname);   // 시험용(내 컴퓨터에서만)
  if (PRO) S.ent = { sub: '2099-12-31' };
  S.theme = ls('kf_theme') || 'auto';
  function save() { ls('kf_lang', S.lang); ls('kf_profiles', S.profiles); ls('kf_active', S.active); }
  function pickLang() { var n = (navigator.language || 'ko').toLowerCase(); if (n.indexOf('ko') === 0) return 'ko'; if (n.indexOf('ja') === 0) return 'ja';
    if (n.indexOf('zh') === 0) return /tw|hk|hant|mo/.test(n) ? 'zh-Hant' : 'zh-Hans'; var two = n.slice(0, 2); if (['es', 'de', 'fr', 'id', 'th', 'vi', 'ar', 'ru', 'pt', 'it', 'hi'].indexOf(two) >= 0) return two; if (two === 'in') return 'id'; return 'en'; }
  function TX() { return (window.KF_TXT && (window.KF_TXT[S.lang] || window.KF_TXT.ko)) || {}; }
  function U(k, vars) { var t = TX().ui || {}, v = t[k]; if (v == null) v = (TX().extra || {})[k]; if (v == null) v = ((window.KF_TXT.ko || {}).ui || {})[k]; if (v == null) v = ((window.KF_TXT.ko || {}).extra || {})[k]; if (v == null) return k; return fill(v, vars); }
  function D() { return TX().daily || window.KF_TXT.ko.daily; }
  function fill(s, vars) { if (typeof s !== 'string' || !vars) return s; return s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; }); }
  function cap(t) { t = String(t || ''); return t.charAt(0).toUpperCase() + t.slice(1); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function prof() { return S.profiles.filter(function (p) { return p.id === S.active; })[0] || S.profiles[0]; }
  // 스토어 앱 안에서는 복권(로또) 링크를 보이지 않음 — 연령 제한 활동 홍보로 볼 수 있어서
  var IN_APP = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) || !!window.KFNative;
  // 🔒 2026-12-16 새 유료 메뉴(종합판단운세 · AI 역술가 상담)는 웹에서만. 앱 안에서는 스토어 상품 등록 + 새 앱 승인 뒤
  //   index.html 의 window.KF_APP_NEWPAY = true 로 켭니다. (애플 3.1.1: 앱 안 디지털 상품은 인앱 결제로만)
  var NEWPAY = !IN_APP || window.KF_APP_NEWPAY === true;
  function isSub() { return S.ent.sub && S.ent.sub >= todayStr(); }
  // 산 것은 "누구의 사주인지"(생년월일시 요약)로 기억합니다 — 다른 기기에서 같은 사람을 다시 입력해도 열림
  function bkey(p) { var z = function (n) { return ('0' + n).slice(-2); };
    return (p.cal === 'lunar' ? 'l' + (p.leap ? 1 : 0) : 's0') + ':' + p.y + z(p.m) + z(p.d) + ':' + (p.hh == null ? 'xx' : z(p.hh) + z(p.mm || 0)) + ':' + (p.gender || 'X'); }
  function hasSaju(p) { var a = S.ent.saju || []; return subOn(p) || a.indexOf(bkey(p)) >= 0 || a.indexOf(p.id) >= 0; }
  function hasToj(p, y) { var a = (S.ent.toj || {})[y] || []; return (y === tojYear() && subOn(p)) || a.indexOf(bkey(p)) >= 0 || a.indexOf(p.id) >= 0; }
  // 1년 이용권은 등록한 사람(본인 포함 4명)에게만 — 한 번 등록하면 바꾸지 않음
  function people() { return S.ent.people || []; }
  function peopleMax() { return S.ent.peopleMax || 4; }
  /* 상세 띠별 · 방향 · 별자리 · 타로 = 19,900원 이용권(4명) 또는 나중에 신설할 9,900원 「플러스」(1년) — 플러스는 pay.js 가 S.ent.plus 에 만료일을 넣으면 켜짐 */
  function plusOn(p) { if (subOn(p)) return true; var x = (S.ent || {}).plus; return !!x && +new Date(x) > Date.now(); }
  function subOn(p) { return !!isSub() && !!p && (PRO || people().indexOf(bkey(p)) >= 0); }
  // 잠긴 곳의 버튼: 이용권이 있고 자리가 남았으면 「이 사람 등록」, 다 찼으면 안내 + 따로 사기
  function payBtn(p, label, cls) {
    cls = cls || 'btn';
    if (isSub() && p && !subOn(p)) {
      var left = peopleMax() - people().length;
      if (left > 0) return '<button class="' + cls + '" data-claim="' + esc(bkey(p)) + '">' + esc(U('subClaim', { name: p.name, n: left })) + '</button><div class="small" style="text-align:center">' + esc(U('subClaimNote', { n: peopleMax() })) + '</div>';
      return '<div class="small" style="text-align:center">' + esc(U('subFull', { n: peopleMax() })) + '</div><a class="' + cls + '" href="#pay">' + esc(label) + '</a>';
    }
    return '<a class="' + cls + '" href="#pay">' + esc(label) + '</a>';
  }
  function todayYMD() { var n = new Date(); return { y: n.getFullYear(), m: n.getMonth() + 1, d: n.getDate(), wd: (n.getDay() + 6) % 7 }; }
  function todayStr() { var t = todayYMD(); return t.y + '-' + ('0' + t.m).slice(-2) + '-' + ('0' + t.d).slice(-2); }

  var CACHE = {};
  function chartOf(p) {
    var k = JSON.stringify(p); if (CACHE[k]) return CACHE[k];
    var pl = placeOf(p), sd = { y: p.y, m: p.m, d: p.d };
    if (p.cal === 'lunar') { try { sd = KF.lunarToSolar(p.y, p.m, p.d, p.leap); } catch (e) {} }
    var tz = wallTz(pl[3], sd.y, sd.m, sd.d, p.hh == null ? 12 : p.hh, p.hh == null ? 0 : (p.mm || 0));
    // Intl 이 없는 아주 옛 브라우저: 예전 방식(한국 표준시 + 한국 서머타임 표)
    var c = tz == null ? KF.chart({ y: p.y, m: p.m, d: p.d, hh: p.hh, mm: p.mm, cal: p.cal, leap: p.leap, gender: p.gender, tz: pl[0] === 'kr' ? 540 : (tzOffset(pl[3], Date.UTC(2026, 0, 1)) || 540), lon: pl[4], dst: pl[0] === 'kr' ? 'kr' : false })
      : KF.chart({ y: p.y, m: p.m, d: p.d, hh: p.hh, mm: p.mm, cal: p.cal, leap: p.leap, gender: p.gender, tz: tz, lon: pl[4], dst: false });
    return (CACHE[k] = c);
  }
  function band(v) { return v >= 80 ? 0 : v >= 65 ? 1 : 2; }

  /* ── 그림 (SVG) ── */
  function ring(v) {
    var c = 2 * Math.PI * 40, a = c * v / 100;
    return '<svg width="96" height="96" viewBox="0 0 96 96" role="img" aria-label="' + esc(U('total')) + ' ' + v + '"><circle cx="48" cy="48" r="40" fill="none" stroke="#3A5A86" stroke-width="9"/>' +
      '<circle cx="48" cy="48" r="40" fill="none" stroke="#E7C27A" stroke-width="9" stroke-linecap="round" stroke-dasharray="' + a.toFixed(1) + ' ' + c.toFixed(1) + '" transform="rotate(-90 48 48)"/>' +
      '<text x="48" y="54" text-anchor="middle" font-family="Noto Serif KR,serif" font-weight="900" font-size="28" fill="#F4EEE3">' + v + '</text>' +
      '<text x="48" y="70" text-anchor="middle" font-size="10" fill="#C9D3E3">' + esc(U('total')) + '</text></svg>';
  }
  function radar(sc) {
    var keys = ['money', 'work', 'people', 'love', 'health'], cx = 150, cy = 150, R = 100, an = D().areaName;
    var pt = function (i, r) { var a = (-90 + 72 * i) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    var poly = function (r) { return keys.map(function (k, i) { return pt(i, r).map(function (v) { return v.toFixed(1); }).join(','); }).join(' '); };
    var s = '<svg width="340" height="270" viewBox="-20 0 340 270" style="max-width:100%;height:auto" role="img" aria-label="' + keys.map(function (k) { return an[k] + ' ' + sc[k]; }).join(', ') + '">';
    s += '<polygon points="' + poly(100) + '" fill="none" stroke="#D8CBB6"/><polygon points="' + poly(50) + '" fill="none" stroke="#E5DACA"/>';
    keys.forEach(function (k, i) { var p = pt(i, 100); s += '<line x1="150" y1="150" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) + '" stroke="#E5DACA"/>'; });
    s += '<polygon points="' + keys.map(function (k, i) { return pt(i, sc[k]).map(function (v) { return v.toFixed(1); }).join(','); }).join(' ') + '" fill="#23406A" fill-opacity=".18" stroke="#23406A" stroke-width="2"/>';
    var top = keys.reduce(function (a, k) { return sc[k] > sc[a] ? k : a; }, keys[0]);
    keys.forEach(function (k, i) { var p = pt(i, 122); s += '<text x="' + p[0].toFixed(1) + '" y="' + (p[1] + 4).toFixed(1) + '" text-anchor="middle" font-size="13"' + (k === top ? ' font-weight="700" fill="#A9322A"' : ' fill="#221C16"') + '>' + esc(an[k]) + ' ' + sc[k] + '</text>'; });
    return s + '</svg>';
  }
  function lineChart(vals, labels, sub, hiIdx) {
    var W = 350, x0 = 40, dx = (W - 62) / (vals.length - 1), y = function (v) { return 180 - (v - 50) * 3.4; };
    var s = '<svg width="350" height="230" viewBox="0 0 350 230" role="img" aria-label="' + labels.map(function (l, i) { return l + ' ' + vals[i]; }).join(', ') + '">';
    [60, 70, 80, 90].forEach(function (g) { s += '<line x1="24" y1="' + y(g) + '" x2="338" y2="' + y(g) + '" stroke="#EDE4D6"/><text x="18" y="' + (y(g) + 4) + '" text-anchor="end" font-size="10.5" fill="#6E6458">' + g + '</text>'; });
    s += '<polyline points="' + vals.map(function (v, i) { return (x0 + i * dx).toFixed(1) + ',' + y(v).toFixed(1); }).join(' ') + '" fill="none" stroke="#23406A" stroke-width="2.5" stroke-linejoin="round"/>';
    vals.forEach(function (v, i) { var X = x0 + i * dx, on = i === hiIdx;
      s += '<circle cx="' + X.toFixed(1) + '" cy="' + y(v).toFixed(1) + '" r="' + (on ? 6 : 4) + '" fill="' + (on ? '#A9322A' : '#23406A') + '"/>';
      if (on) s += '<text x="' + X.toFixed(1) + '" y="' + (y(v) - 12).toFixed(1) + '" text-anchor="middle" font-size="12" font-weight="700" fill="#A9322A">' + v + '</text>';
      s += '<text x="' + X.toFixed(1) + '" y="204" text-anchor="middle" font-size="12"' + (on ? ' font-weight="700" fill="#A9322A"' : ' fill="#221C16"') + '>' + esc(labels[i]) + '</text>';
      if (sub) s += '<text x="' + X.toFixed(1) + '" y="222" text-anchor="middle" font-size="10.5" fill="#6E6458" font-family="Noto Serif KR,serif">' + esc(sub[i]) + '</text>'; });
    return s + '</svg>';
  }
  function bars(vals, labels, sub, hiIdx, loIdx, nowIdx) {
    var n = vals.length, W = 350, bw = Math.min(34, (W - 20) / n - 8), gap = (W - 20 - bw * n) / (n - 1), h = function (v) { return Math.max(8, (v - 40) * 2.2); };
    var s = '<svg width="350" height="200" viewBox="0 0 350 200" role="img" aria-label="' + labels.map(function (l, i) { return l + ' ' + vals[i]; }).join(', ') + '"><line x1="8" y1="150" x2="342" y2="150" stroke="#D8CBB6"/>';
    vals.forEach(function (v, i) { var x = 10 + i * (bw + gap), col = i === nowIdx ? '#A9322A' : i === hiIdx ? '#23406A' : i === loIdx ? '#C47A70' : '#CDBFA9';
      s += '<rect x="' + x.toFixed(1) + '" y="' + (150 - h(v)).toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + h(v).toFixed(1) + '" rx="4" fill="' + col + '"/>';
      if (i === hiIdx || i === nowIdx || i === loIdx) s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (150 - h(v) - 6).toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="700" fill="' + col + '">' + (i === nowIdx ? esc(U('now')) : v) + '</text>';
      s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="168" text-anchor="middle" font-size="12" font-family="Noto Serif KR,serif" fill="#221C16">' + esc(labels[i]) + '</text>';
      if (sub) s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="186" text-anchor="middle" font-size="10.5" fill="#6E6458">' + esc(sub[i]) + '</text>'; });
    return s + '</svg>';
  }
  function donut(cnt) {
    var tot = cnt.reduce(function (a, b) { return a + b; }, 0), C = 2 * Math.PI * 52, off = 0, cols = ['#2F6B3F', '#A9322A', '#B8862F', '#8A8D91', '#23406A'];
    var s = '<svg width="140" height="140" viewBox="0 0 140 140" role="img" aria-label="' + cnt.map(function (v, i) { return D().elName[i] + ' ' + v; }).join(', ') + '"><circle cx="70" cy="70" r="52" fill="none" stroke="#EDE4D6" stroke-width="20"/>';
    cnt.forEach(function (v, i) { if (!v) return; var len = C * v / tot; s += '<circle cx="70" cy="70" r="52" fill="none" stroke="' + cols[i] + '" stroke-width="20" stroke-dasharray="' + len.toFixed(1) + ' ' + (C - len).toFixed(1) + '" stroke-dashoffset="' + (-off).toFixed(1) + '" transform="rotate(-90 70 70)"/>'; off += len; });
    return s + '<text x="70" y="66" text-anchor="middle" font-family="Noto Serif KR,serif" font-weight="900" font-size="20" fill="#221C16">五行</text><text x="70" y="86" text-anchor="middle" font-size="11" fill="#6E6458">' + tot + '</text></svg>';
  }

  /* ── 글 엮기 ── */
  function dailyText(p, c, r) {
    var d = D(), me = d.me[c.dayMaster], ten = r.tenS, b = band(r.scores.total), nm = { name: esc(p.name) };
    var p1 = fill(d.p1, { name: esc(p.name), meName: me.name, meImg: me.img, meLine: fill(me.line, nm), day: d.day[r.pillar.s], ten: d.tenImg[ten] });
    var p2 = fill(d.story[ten][b], nm);
    var p3 = fill(d.branch[r.chung ? 'chung' : r.hap ? 'hap' : r.dohwa ? 'dohwa' : 'plain'], nm);
    var h = KF.hash(r.date.y + '' + r.date.m + r.date.d);
    return { head: d.head[ten][b], paras: [p1, p2, p3], doo: d.doo[ten][h % 3], dont: d.dont[ten][(h >> 3) % 3] };
  }
  function areaText(r) {
    var d = D(); return ['money', 'work', 'people', 'love', 'health'].map(function (a) {
      var v = r.scores[a], ten = a === 'work' || a === 'love' || a === 'people' ? r.tenS : r.tenS;
      return { a: a, v: v, t: d.area[a][ten] + ' ' + d.areaBand[a][band(v)] };
    });
  }

  /* ── 화면 ── */
  var app = document.getElementById('app');
  function tab(on) {
    if (DOSA) { if (on === 'home' && /^#consult/.test(location.hash || '')) on = 'consult'; var dt = [['home', '門', 'tabHome'], ['consult', '相', 'tabPick'], ['mine', '券', 'tabMine'], ['me', '我', 'tabMe']];
      return '<div class="tab"><nav aria-label="menu" class="n4">' + dt.map(function (x) { return '<a href="#' + x[0] + '" class="' + (on === x[0] ? 'on' : '') + '"><i>' + x[1] + '</i>' + esc(x[2] === 'tabMe' ? U('tabMe') : DT()[x[2]]) + '</a>'; }).join('') + '</nav></div>'; }
    var t = [['home', '今', 'tabToday'], ['saju', '命', 'tabSaju'], ['tojeong', '卦', 'tabTojeong'], ['menu', '全', 'tabMenu'], ['me', '我', 'tabMe']];
    return '<div class="tab"><nav aria-label="menu">' + t.map(function (x) { return '<a href="#' + x[0] + '" class="' + (on === x[0] ? 'on' : '') + '"><i>' + x[1] + '</i>' + esc(U(x[2])) + '</a>'; }).join('') + '</nav></div>';
  }
  function bar(title, sub, back) {
    return '<div class="bar"><a class="back" href="#' + (back || 'home') + '" aria-label="back"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></a><div class="bt"><div class="t">' + esc(title) + '</div>' + (sub ? '<div class="s">' + sub + '</div>' : '') + '</div>' + acts(true) + '</div>';
  }
  /* 어느 화면에서든: 밤/낮 · 언어 · 구매 */
  var GLOBE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>';
  function themeIcon() {
    var t = S.theme || 'auto', o = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">';
    if (t === 'dark') return o + '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>';
    if (t === 'light') return o + '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
    return o + '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" stroke="none"/></svg>';
  }
  function acts(compact) {
    var h = (location.hash || '').slice(1).split('?')[0];
    var pp = S.profiles.length ? prof() : null;
    return '<div class="acts">' + (pp ? (compact ? '<button class="ib" data-whosheet="1" aria-haspopup="dialog" aria-label="' + esc(X('whoBtn')) + '" title="' + esc(X('whoBtn')) + '">' + '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3 19c.6-3.3 3-5 6-5s5.4 1.7 6 5"/><circle cx="17" cy="9" r="2.6"/><path d="M16.5 14.2c2.4.2 4 1.7 4.5 4.3"/></svg>' + '</button>' : '<button class="pill" data-whosheet="1" aria-haspopup="dialog" style="display:flex;align-items:center;gap:6px">' + '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="8" r="3.2"/><path d="M3 19c.6-3.3 3-5 6-5s5.4 1.7 6 5"/><circle cx="17" cy="9" r="2.6"/><path d="M16.5 14.2c2.4.2 4 1.7 4.5 4.3"/></svg>' + esc(X('whoBtn')) + '</button>') : '') + '<button class="ib" data-theme-toggle="1" aria-label="' + esc(U('themeL')) + '" title="' + esc(U('themeL') + ' · ' + U('themeN')[['auto', 'light', 'dark'].indexOf(S.theme || 'auto')]) + '">' + themeIcon() + '</button>' +
      '<button class="ib" data-langsheet="1" aria-haspopup="dialog" aria-label="' + esc(U('langTitle')) + '" title="' + esc(U('lang')) + '">' + GLOBE + '</button>' +
      (DOSA || h === 'pay' || h === 'paid' ? '' : '<a class="buy" href="#pay">' + esc(U('shopAll')) + '</a>') + '</div>';   // 이용권 구매 — 어느 화면에서나 (2026-12-15)
  }
  function applyTheme() {
    var t = S.theme || 'auto', r = document.documentElement;
    if (t === 'auto') r.removeAttribute('data-theme'); else r.setAttribute('data-theme', t);
    var dark = t === 'dark' || (t === 'auto' && window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches);
    var m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', dark ? '#14110E' : '#F4EEE3');
  }
  function dateLine(t) { return esc(U('dateFmt', { y: t.y, m: t.m, d: t.d, wd: U('wdFull')[t.wd] })); }
  function elOf(i, stem) { return EL[stem ? KF.STEM_EL[i] : KF.BR_EL[i]]; }
  function miniChars(c) {
    var o = '', P = c.pillars;
    ['hour', 'day', 'month', 'year'].forEach(function (k) { var p = P[k];
      o += '<div style="display:flex;flex-direction:column;gap:3px">' + (p ? '<span class="ch ' + elOf(p.s, 1) + '" style="width:30px;height:30px;display:flex;align-items:center;justify-content:center;font:700 17px var(--serif);border-radius:6px">' + KF.STEMS[p.s] + '</span><span class="ch ' + elOf(p.b) + '" style="width:30px;height:30px;display:flex;align-items:center;justify-content:center;font:700 17px var(--serif);border-radius:6px">' + KF.BRANCHES[p.b] + '</span>' : '<span class="ch none" style="width:30px;height:64px;display:flex;align-items:center;justify-content:center;border-radius:6px">?</span>') + '</div>'; });
    return '<div class="mini">' + o + '</div>';
  }

  /* 웹에서만: 앱 받기 (앱 안에서는 보이지 않음) */
  var STORES = [['Google Play', 'https://play.google.com/store/apps/details?id=com.weaveapp.kfortune']];
  function storeRow() {
    if (IN_APP || !STORES.length) return '';
    return '<div class="card" style="display:flex;flex-wrap:wrap;align-items:center;gap:10px"><b style="font-size:14px;flex:1;min-width:140px">📱 ' + esc(U('getApp')) + '</b>' +
      STORES.map(function (x) { return '<a class="buy" href="' + x[1] + '" target="_blank" rel="noopener">' + esc(x[0]) + '</a>'; }).join('') + '</div>';
  }
  function vHome() {
    var p = prof(); if (!p) return vStart();
    var c = chartOf(p), t = todayYMD(), r = KF.daily(c, t.y, t.m, t.d), tx = dailyText(p, c, r), d = D();
    var ty = tojYear();
    var g5 = ['money', 'work', 'people', 'love', 'health'].map(function (k) { return '<div><small>' + esc(d.areaName[k]) + '</small><b>' + r.scores[k] + '</b></div>'; }).join('');
    return '<div class="top"><div class="brand"><div class="seal">運</div><b>' + esc(U('app')) + '</b></div>' + acts(false) + '</div>' +
      '<div class="wrap"><div style="padding-top:8px"><div class="small">' + dateLine(t) + ' · <span class="serif" style="color:var(--ink)">' + r.pillar.txt + '</span>' + esc(U('dayOf')) + '</div>' +
      '<h1>' + esc(U('hello', { name: p.name })) + '<br>' + esc(tx.head) + '</h1></div>' + quickRow() +
      '<section class="dark" style="display:flex;flex-direction:column;gap:14px"><div class="row" style="gap:16px">' + ring(r.scores.total) +
      '<div style="flex:1"><div class="mut" style="font-size:12px">' + esc(U('oneLine')) + '</div><div class="lead" style="font-size:16px">' + esc(cap(d.tenImg[r.tenS])) + '</div></div></div>' +
      '<div class="grid5">' + g5 + '</div><a class="btn gold" href="#today">' + esc(U('todayMore')) + '</a></section>' +
      '<section class="card" style="display:flex;flex-direction:column;gap:8px"><div class="row" style="justify-content:space-between;align-items:baseline"><h2 style="font-size:16px">' + esc(A6().ui.allTitle) + '</h2><span class="small">' + esc(A6().ui.allMore) + '</span></div>' + a6grid(r, t, null) + '</section>' +
      '<section class="card row" style="padding:12px 14px"><div style="min-width:64px"><div class="small">' + esc(U('mySaju')) + '</div><b style="font-size:13px">' + esc(U('dm')) + ' ' + KF.STEMS[c.dayMaster] + ' ' + d.elName[c.dayMasterEl] + '</b></div><div style="flex:1;display:flex;justify-content:flex-end">' + miniChars(c) + '</div></section>' +
      gHead(U('gBasic')) +
      '<section class="tiles">' +
      tile('#saju', '四柱', U('mSaju'), U('mSajuS')) + tile('#tojeong', '土亭', U('mToj', { y: ty }), U('mTojS', { gz: KF.pillar(ty - 4).ko })) +
      tile('#week', '七日', U('mWeek'), '', 1) + tile('#year', '歲運', U('mYear'), U('mYearS'), 1) +
      tile('#gung', '宮合', U('mGung'), U('mGungS2')) + tile('#about', '文', U('mAbout'), U('mAboutS'), 2) +
      '</section>' +
      gHead(U('gPaid')) +
      (NEWPAY ? '<a class="card row csc hl" href="#consult" style="gap:14px;color:var(--ink);border:2px solid var(--gold)"><span class="csav big" aria-hidden="true">相</span><span style="flex:1;min-width:0"><b style="font-size:15.5px">' + esc(CSX().title) + '</b>' + newB('consult') + ' <span class="csbadge">' + esc(CSX().aiBadge) + '</span><br><span class="small">' + esc(CSX().homeSub) + '</span></span></a>' +
      '<div class="two" style="grid-template-columns:1fr">' + xcard('#judge', '判', JG().title, JG().sub, 'judge') + '</div>' : '') +
      gHead(U('gLife')) +
      '<div class="two">' + xcard('#dir', '方', DI().title, DI().sub, 'dir') + xcard('#move', '移', X('tMove'), X('tMoveS')) + '</div>' +
      '<div class="two">' + xcard('#ddi', '支', DD().title, DD().sub, 'ddi') + xcard('#dream', '夢', DR().title, DR().sub, 'dream') + '</div>' +
      '<div class="two">' + xcard('#pick', '擇', PK().title, PK().sub, 'pick') + xcard('#name', '名', NM().title, NM().sub, 'name') + '</div>' +
      (lottoOn() ? '<div class="two" style="grid-template-columns:1fr">' + xcard('#lotto', '福', X('tLotto'), X('tLottoS')) + '</div>' : '') +
      '<a class="card row" href="#ask" style="gap:14px;color:var(--ink);border:2px solid var(--red)"><span class="serif" style="font-weight:900;font-size:30px;color:var(--red)">問</span><span style="flex:1"><b style="font-size:15px">' + esc(U('mAsk')) + '</b><br><span class="small">' + esc(U('mAskS')) + '</span></span><span style="color:var(--red);font-weight:700">›</span></a>' +
      gHead(U('gWest')) +
      '<div class="two">' + xcard('#star', '星', ST().title, ST().sub, 'star') + xcard('#tarot', '牌', TR().title, TR().sub, 'tarot') + '</div>' +
      storeRow() + '<p class="note">' + esc(d.note) + '</p></div>' + tab('home');
  }

  /* ── 메뉴 묶음 · 바로가기 · 전체 메뉴 ── */
  var NEW_UNTIL = window.KF_NEW_UNTIL || '2027-01-15';   // 이 날까지 새 메뉴에 「새로」 표시 (올린 날 + 30일로 맞춤)
  var NEW_SET = { area: 1, dir: 1, ddi: 1, dream: 1, pick: 1, name: 1, star: 1, tarot: 1, judge: 1, consult: 1 };
  function isNew(k) { return !!NEW_SET[k] && todayStr() <= NEW_UNTIL; }
  function newB(k) { return isNew(k) ? ' <span class="newb">' + esc(U('newB')) + '</span>' : ''; }
  function menuGroups() {
    var ty = tojYear();
    return [
      { t: U('gBasic'), m: [['today', '#today', '今', U('todayTitle'), U('todayMore')], ['area', a6href('love', 'day'), '分', A6().title, A6().ui.allMore], ['saju', '#saju', '四柱', U('mSaju'), U('mSajuS')],
        ['tojeong', '#tojeong', '土亭', U('mToj', { y: ty }), U('mTojS', { gz: KF.pillar(ty - 4).ko })], ['week', '#week', '七日', U('mWeek'), ''], ['year', '#year', '歲運', U('mYear'), U('mYearS')],
        ['gung', '#gung', '宮合', U('mGung'), U('mGungS2')], ['about', '#about', '文', U('mAbout'), U('mAboutS')]] },
      { t: U('gPaid'), m: (NEWPAY ? [['consult', '#consult', '相', CSX().title, CSX().cardSub || ''], ['judge', '#judge', '判', JG().title, JG().sub]] : []).concat([['pay', '#pay', '券', U('shopAll'), U('payMore')]]) },
      { t: U('gLife'), m: [['dir', '#dir', '方', DI().title, DI().sub], ['move', '#move', '移', X('tMove'), X('tMoveS')], ['ddi', '#ddi', '支', DD().title, DD().sub], ['dream', '#dream', '夢', DR().title, DR().sub],
        ['pick', '#pick', '擇', PK().title, PK().sub], ['name', '#name', '名', NM().title, NM().sub], ['ask', '#ask', '問', U('mAsk'), '']].concat(lottoOn() ? [['lotto', '#lotto', '福', X('tLotto'), X('tLottoS')]] : []) },
      { t: U('gWest'), m: [['star', '#star', '星', ST().title, ST().sub], ['tarot', '#tarot', '牌', TR().title, TR().sub]] }
    ];
  }
  function quickRow() {
    var q = [['today', '#today', '今', U('tabToday')], ['saju', '#saju', '命', U('tabSaju')], ['tojeong', '#tojeong', '卦', U('tabTojeong')], ['gung', '#gung', '宮', U('mGung')],
      ['consult', '#consult', '相', U('qCs')], ['judge', '#judge', '判', U('qJg')], ['tarot', '#tarot', '牌', U('qTarot')], ['dream', '#dream', '夢', DR().title]];
    if (!NEWPAY) q = q.filter(function (x) { return x[0] !== 'consult' && x[0] !== 'judge'; }).concat([['star', '#star', '星', ST().title], ['name', '#name', '名', NM().title]]);
    return '<nav class="quick" aria-label="' + esc(U('quickL')) + '">' + q.map(function (x) {
      return '<a href="' + x[1] + '"><span class="qi' + (x[0] === 'consult' || x[0] === 'judge' ? ' pd' : '') + '">' + x[2] + (isNew(x[0]) ? '<i class="qdot" aria-hidden="true"></i>' : '') + '</span><span class="ql">' + esc(x[3]) + '</span></a>';
    }).join('') + '</nav>';
  }
  function gHead(t) { return '<h2 class="ghead">' + esc(t) + '</h2>'; }
  function vMenu() {
    var p = prof(); if (!p) return vStart();
    return bar(U('menuAll'), esc(p.name)) + '<div class="wrap" style="padding-top:8px">' + menuGroups().map(function (g) {
      return '<section class="list">' + gHead(g.t) + g.m.map(function (x) {
        return '<a class="item row mrow" href="' + x[1] + '"><span class="serif mh">' + x[2] + '</span><span style="flex:1;min-width:0"><b>' + esc(x[3]) + '</b>' + newB(x[0]) + (x[4] ? '<small>' + esc(x[4]) + '</small>' : '') + '</span><span aria-hidden="true" class="mut">›</span></a>';
      }).join('') + '</section>';
    }).join('') + '</div>' + tab('menu');
  }
  function xcard(h, han, b, s, k) { return '<a class="card row" href="' + h + '" style="gap:10px;color:var(--ink);padding:12px"><span class="serif" style="font-weight:900;font-size:26px;color:var(--wood)">' + han + '</span><span style="flex:1;min-width:0"><b style="font-size:14px">' + esc(b) + '</b><br><span class="small">' + esc(s) + '</span></span></a>'; }
  function tile(h, han, b, s, col) { return '<a class="tile" href="' + h + '"><span class="h"' + (col === 1 ? ' style="color:var(--indigoT)"' : col === 2 ? ' style="color:var(--mute)"' : '') + '>' + han + '</span><b>' + esc(b) + '</b><small>' + esc(s) + '</small></a>'; }
  function tojYear() { var t = todayYMD(); return t.m >= 11 ? t.y + 1 : t.y; }   // 11월부터 새해 것

  function vToday() {
    var p = prof(), c = chartOf(p), t = todayYMD(), r = KF.daily(c, t.y, t.m, t.d), tx = dailyText(p, c, r), d = D(), L = r.lucky; var TD = dirsOf(p, c, t.y, t.m, t.d);
    var bestSlot = r.slots.reduce(function (a, s, i) { return s.score > r.slots[a].score ? i : a; }, 0);
    var slots = r.slots.map(function (s, i) { return '<div class="' + (i === bestSlot ? 'best' : '') + '"><span class="mut"' + (i === bestSlot ? ' style="color:var(--red);font-weight:700"' : '') + '>' + esc(d.slotName[i]) + (i === bestSlot ? ' · ' + esc(U('bestSlot')) : '') + '</span><b>' + esc(d.slot[s.ten]) + '</b><span class="mut">' + s.score + '</span></div>'; }).join('');
    var colorHex = { green: '#2F6B3F', teal: '#2C7A78', red: '#A9322A', purple: '#6B3F7A', yellow: '#D8B23A', beige: '#D9C6A3', white: '#FFFFFF', silver: '#B9BCC0', navy: '#1E2E4A', black: '#16130F' }[L.color];
    var areas = areaText(r).map(function (x) { return '<p style="margin:0 0 10px;font-size:14.5px;line-height:1.75"><b>' + esc(d.areaName[x.a]) + ' ' + x.v + '</b> · ' + esc(x.t) + '</p>'; }).join('');
    var locked = !subOn(p);
    return bar(U('todayTitle'), dateLine(t) + ' · <span class="serif">' + r.pillar.txt + '</span> · ' + esc(p.name)) +
      '<div class="wrap" style="padding-top:8px"><section class="card" style="display:flex;flex-direction:column;align-items:center"><div><span class="serif" style="font-weight:900;font-size:46px;color:var(--red)">' + r.scores.total + '</span> <span class="mut">/ 100 ' + esc(U('total')) + '</span></div><div class="svgwrap">' + radar(r.scores) + '</div></section>' +
      '<section class="dark"><div class="mut" style="font-size:12px">' + esc(U('oneLine')) + '</div><div class="lead">' + esc(tx.head) + '</div></section>' +
      '<article class="story"><h2 style="margin-bottom:10px">' + esc(U('storyTitle')) + '</h2>' + tx.paras.map(function (x) { return '<p>' + x + '</p>'; }).join('') + '</article>' +
      '<section><h2 style="margin-bottom:8px;font-size:16px">' + esc(U('timeTitle')) + '</h2><div class="three">' + slots + '</div></section>' +
      '<section class="card" style="display:flex;flex-direction:column;gap:12px"><h2 style="font-size:17px">' + esc(U('lucky')) + '</h2><div class="three" style="text-align:center">' +
      '<div style="align-items:center;border:0;background:none"><span style="width:40px;height:40px;border-radius:20px;background:' + colorHex + ';border:1px solid var(--line2)"></span><span class="mut">' + esc(U('color')) + '</span><b>' + esc(d.colorName[L.color]) + '</b></div>' +
      '<div style="align-items:center;border:0;background:none"><span class="serif" style="font-weight:900;font-size:26px;color:var(--indigoT);height:40px;display:flex;align-items:center">' + L.nums.join(' · ') + '</span><span class="mut">' + esc(U('number')) + '</span><b>' + esc(d.elName[L.el]) + '</b></div>' +
      '<div style="align-items:center;border:0;background:none"><span class="serif" style="font-weight:900;font-size:26px;color:var(--indigoT);height:40px;display:flex;align-items:center">' + (TD.main ? { N: '北', NE: '東北', E: '東', SE: '東南', S: '南', SW: '西南', W: '西', NW: '西北' }[TD.main.d] : { E: '東', S: '南', C: '中', W: '西', N: '北' }[L.dir]) + '</span><span class="mut">' + esc(U('direction')) + '</span><b>' + esc(TD.main ? DI().names[TD.main.d] : d.dirName[L.dir]) + '</b></div></div>' +
      '<div style="font-size:14px;line-height:1.7"><b style="color:var(--wood)">' + esc(U('doIt')) + '</b> · ' + esc(tx.doo) + '<br><b style="color:var(--red)">' + esc(U('avoid')) + '</b> · ' + esc(tx.dont) + '</div>' +
      (IN_APP ? '' : '<a href="https://mylottolab.github.io/my-lotto-lab/main_page.html" target="_blank" rel="noopener" style="font-size:13px">' + esc(U('lotto')) + '</a>') + '</section>' +
      dirCard(p, c, t) +
      '<section class="card' + (locked ? ' lock' : '') + '"><h2 style="font-size:17px;margin-bottom:10px">' + esc(U('areasTitle')) + '</h2><div class="' + (locked ? 'blur' : '') + '" ' + (locked ? 'aria-hidden="true"' : '') + '>' + areas + '</div>' +
      (locked ? '<div class="over">' + esc(U('areasLock')) + payBtn(p, U('subscribeAll')) + '</div><div style="height:60px"></div>' : '') + '</section>' +
      '<section class="card" style="display:flex;flex-direction:column;gap:8px"><div class="row" style="justify-content:space-between;align-items:baseline"><h2 style="font-size:16px">' + esc(A6().ui.allTitle) + '</h2><span class="small">' + esc(A6().ui.allMore) + '</span></div>' + a6grid(r, t, null) + '</section>' +
      '<p class="note">' + esc(d.note) + '</p></div>' + tab('home');
  }

  function vWeek() {
    var p = prof(), c = chartOf(p), t = todayYMD(), w = KF.weekly(c, t.y, t.m, t.d), d = D();
    var vals = w.map(function (x) { return x.scores.total; }), hi = vals.indexOf(Math.max.apply(null, vals)), lo = vals.indexOf(Math.min.apply(null, vals));
    var story = Math.max.apply(null, vals) - Math.min.apply(null, vals) < 8 ? d.week.flat :
      fill(d.week.best, { wd: d.wd[hi], head: d.head[w[hi].tenS][band(vals[hi])] }) + ' ' + fill(d.week.worst, { wd: d.wd[lo], head: d.head[w[lo].tenS][band(vals[lo])] });
    var a = w[0].date, z = w[6].date, locked = !subOn(p);
    var items = w.map(function (x, i) { var free = i < 5 || !locked, cls = i === hi ? 'item hl' : i === lo ? 'item low' : 'item';
      return free ? '<div class="' + cls + '"><div class="row" style="align-items:flex-start"><b style="min-width:52px' + (i === hi ? ';color:var(--red)' : '') + '">' + esc(d.wd[i]) + ' ' + vals[i] + '</b><span>' + esc(d.head[x.tenS][band(vals[i])]) + '</span></div></div>' : ''; }).join('');
    return bar(U('weekTitle'), a.m + '.' + a.d + ' ~ ' + z.m + '.' + z.d + ' · ' + esc(p.name)) +
      '<div class="wrap" style="padding-top:8px"><section class="dark"><div class="mut" style="font-size:12px">' + esc(U('weekStory')) + '</div><p style="margin:8px 0 0;font-size:14.5px;line-height:1.8">' + esc(story) + '</p></section>' +
      '<section class="card svgwrap" style="padding:14px 6px 6px">' + lineChart(vals, d.wd, w.map(function (x) { return x.pillar.txt; }), hi) + '</section>' +
      '<section class="list">' + items + (locked ? payBtn(p, U('weekMore'), 'btn line') : '') + '</section>' +
      '<section class="card" style="display:flex;flex-direction:column;gap:8px"><div class="row" style="justify-content:space-between;align-items:baseline"><h2 style="font-size:16px">' + esc(A6().title + ' · ' + A6().tabs.week) + '</h2><span class="small">' + esc(A6().ui.allMore) + '</span></div>' + a6grid({ scores: A6K.reduce(function (o, k) { o[k] = Math.round(w.reduce(function (a, x) { return a + x.scores[k]; }, 0) / 7); return o; }, {}) }, t, null, 'week') + '</section></div>' + tab('home');
  }

  function vSaju() {
    var p = prof(), c = chartOf(p), d = D(), sj = TX().saju || (window.KF_TXT.ko || {}).saju, P = c.pillars, H = U('pillarsH');
    var cells = '', keys = ['hour', 'day', 'month', 'year'];
    keys.forEach(function (k, i) { cells += '<div class="small" style="' + (k === 'day' ? 'color:var(--red);font-weight:700' : '') + '">' + esc(H[i]) + '</div>'; });
    keys.forEach(function (k) { var x = P[k]; cells += x ? '<div class="ch ' + elOf(x.s, 1) + (k === 'day' ? ' me' : '') + '"><div class="g">' + KF.STEMS[x.s] + '</div><small>' + U('stemRead')[x.s] + ' · ' + d.elName[KF.STEM_EL[x.s]] + (k === 'day' ? '' : ' · ' + U('ten')[KF.tenGod(c.dayMaster, x.s)]) + '</small></div>' : '<div class="ch none"><div class="g">?</div><small>—</small></div>'; });
    keys.forEach(function (k) { var x = P[k]; cells += x ? '<div class="ch ' + elOf(x.b) + '"><div class="g">' + KF.BRANCHES[x.b] + '</div><small>' + U('branchRead')[x.b] + ' · ' + d.elName[KF.BR_EL[x.b]] + ' · ' + U('ten')[KF.tenGod(c.dayMaster, KF.HIDDEN[x.b][KF.HIDDEN[x.b].length - 1])] + '</small></div>' : '<div class="ch none"><div class="g">?</div><small>—</small></div>'; });
    var legend = c.elements.map(function (v, i) { var col = ['var(--wood)', 'var(--fire)', 'var(--earth)', 'var(--metal)', 'var(--water)'][i]; return '<div style="display:flex;justify-content:space-between"><span><span style="color:' + col + '">■</span> ' + esc(d.elName[i]) + '</span><b>' + v + (v ? '' : ' · ' + esc(U('none'))) + '</b></div>'; }).join('');
    var now = new Date().getFullYear() - c.solar.y, du = c.daeun.list, ni = -1;
    du.forEach(function (x, i) { if (now >= x.age) ni = i; });
    var paras = sajuStory(p, c, sj), locked = !hasSaju(p);
    return bar(U('sajuTitle'), esc(p.name) + ' · ' + c.solar.y + '.' + c.solar.m + '.' + c.solar.d + (p.hh != null ? ' ' + p.hh + ':' + ('0' + (p.mm || 0)).slice(-2) : '')) +
      '<div class="wrap" style="padding-top:8px"><section class="card"><div class="chars">' + cells + '</div></section>' +
      '<section class="card row" style="gap:14px">' + donut(c.elements) + '<div style="flex:1;display:flex;flex-direction:column;gap:6px;font-size:13.5px">' + legend + '</div></section>' +
      '<article class="story"><h2 style="margin-bottom:10px">' + esc(paras.title) + '</h2>' + paras.free.map(function (x) { return '<p>' + x + '</p>'; }).join('') + '</article>' +
      '<section class="card svgwrap" style="flex-direction:column;padding:14px 6px 10px"><h2 style="font-size:16px;margin:0 8px 6px">' + esc(U('daeunTitle')) + '</h2>' +
      bars(du.slice(0, 8).map(function (x) { return x.score; }), du.slice(0, 8).map(function (x) { return x.pillar.txt; }), du.slice(0, 8).map(function (x) { return U('age', { n: x.age }); }), -1, -1, ni) + '</section>' +
      (locked ? '<section class="card" style="display:flex;flex-direction:column;gap:10px"><h2 style="font-size:17px">' + esc(U('deeper')) + '</h2>' + paras.lockedTitles.map(function (x) { return '<div class="item">' + esc(x) + '</div>'; }).join('') +
        payBtn(p, U('openSaju')) + '<div class="small" style="text-align:center">' + esc(U('openSajuS')) + '</div></section>'
        : '<article class="story">' + paras.paid.map(function (x) { return x.h ? '<h2 style="margin:6px 0 10px;font-size:17px">' + esc(x.h) + '</h2>' : '<p>' + x + '</p>'; }).join('') + '</article>') +
      '</div>' + tab('saju');
  }
  function sajuStory(p, c, sj) {
    var d = D(), me = d.me[c.dayMaster], nm = { name: esc(p.name) };
    if (!sj) return { title: me.name, free: [fill(d.p1.split(/(?<=[.。])\s/)[0], { name: esc(p.name), meName: me.name, meImg: me.img })], paid: [], lockedTitles: [] };
    return window.KF_SAJU_COMPOSE ? window.KF_SAJU_COMPOSE(p, c, sj, d, fill, esc) : { title: me.name, free: [], paid: [], lockedTitles: [] };
  }

  function vYear() {
    var p = prof(), c = chartOf(p), y = new Date().getFullYear(), r = KF.yearly(c, y), d = D(), sj = TX().saju || (window.KF_TXT.ko || {}).saju;
    var txt = sj && sj.year ? sj.year[r.tenS] : d.story[r.tenS][band(r.scores.total)];
    return bar(U('mYear') + ' · ' + y, '<span class="serif">' + r.pillar.txt + '</span> · ' + esc(p.name)) +
      '<div class="wrap" style="padding-top:8px"><section class="card" style="display:flex;flex-direction:column;align-items:center"><div><span class="serif" style="font-weight:900;font-size:46px;color:var(--red)">' + r.scores.total + '</span></div><div class="svgwrap">' + radar(r.scores) + '</div></section>' +
      '<article class="story"><p>' + fill(Array.isArray(txt) ? txt.join('</p><p>') : txt, { name: esc(p.name) }) + '</p></article>' +
      '<section class="card" style="display:flex;flex-direction:column;gap:8px"><div class="row" style="justify-content:space-between;align-items:baseline"><h2 style="font-size:16px">' + esc(A6().title + ' · ' + y) + '</h2><span class="small">' + esc(A6().ui.allMore) + '</span></div>' + a6grid(r, { y: y, m: 6, d: 15 }, null, 'year') + '</section></div>' + tab('saju');
  }

  function vTojeong(lastYear) {
    var T0 = tojYear(), qy = Number((/(?:^|&)y=(\d{4})/.exec(R.q || '') || [])[1]);
    var y = lastYear === true ? T0 - 1 : (qy >= T0 && qy <= T0 + TOJ_AHEAD ? qy : T0);
    var p = prof(), c = chartOf(p), bl = KF.solarToLunar(c.solar.y, c.solar.m, c.solar.d);
    var g = KF.tojeong(bl, y), tj = (TX().toj || (window.KF_TXT.ko || {}).toj || {})[g.code], mn = U('monthNames');
    var isLast = lastYear === true, locked = !isLast && !hasToj(p, y);
    var ms = tj && tj.m ? tj.m.map(function (x) { return x.s; }) : monthScores(c, y);
    var hi = ms.indexOf(Math.max.apply(null, ms)), lo = ms.indexOf(Math.min.apply(null, ms));
    // 토정비결의 달은 음력 — 달마다 양력 날짜를 붙이고, 지금 달에 표시(설 전 양력 1월은 아직 지난해 동짓달 · 섣달)
    var tl = todayYMD(), lt = null; try { lt = KF.solarToLunar(tl.y, tl.m, tl.d); } catch (e) {}
    var md = function (o) { return X('md', { m: o.m, d: o.d }); }, starts = [];
    try { for (var k = 1; k <= 12; k++) starts.push(KF.lunarToSolar(y, k, 1, false)); starts.push(KF.lunarToSolar(y + 1, 1, 1, false)); } catch (e) { starts = []; }
    var endOf = function (i) { var a = starts[i + 1], dt = new Date(Date.UTC(a.y, a.m - 1, a.d) - 864e5); return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() }; };
    var ymd = function (o) { return X('ymd', { y: o.y, m: o.m, d: o.d }); };
    var nowI = lt && lt.y === y ? lt.m - 1 : -1;
    var seolNote = (!isLast && lt && lt.y === y - 1 && y === T0) ? '<a class="card" href="#tojeong-last" style="display:block;border:2px solid var(--gold);color:var(--ink);font-size:14px;line-height:1.7">' +
      esc(X('tojBefore', { y: y, py: y - 1, mon: mn[lt.m - 1], seol: starts.length ? md(starts[0]) : '' })) + ' <b style="color:var(--wood)">' + esc(X('tojBeforeGo', { py: y - 1, mon: mn[lt.m - 1] })) + ' →</b></a>' : '';
    var months = mn.map(function (n, i) { var free = i < 3 || !locked; if (!free) return '';
      return '<div class="item' + (i === nowI ? ' tnow' : '') + '"' + (i === nowI ? ' id="tnow"' : '') + '><div style="display:flex;justify-content:space-between;gap:8px;align-items:baseline"><span><b class="serif">' + esc(n) + '</b>' + (i === nowI ? ' <span class="tnowb">' + esc(X('tojNow')) + '</span>' : '') +
        '</span><span class="mut" style="font-size:13px">' + ms[i] + '</span></div>' + (starts.length ? '<div class="small trange">' + esc(X('tojRange', { a: ymd(starts[i]), b: ymd(endOf(i)) })) + '</div>' : '') + (tj && tj.m ? '<div style="margin-top:4px;font-size:14px;line-height:1.7">' + esc(tj.m[i].t) + '</div>' : '') + '</div>'; }).join('');
    var digit = function (v, l) { return '<span style="width:42px;height:54px;border:1px solid #6E6458;border-radius:8px;display:flex;flex-direction:column;align-items:center;justify-content:center;font:900 24px var(--serif)">' + v + '<small style="font:400 9px var(--sans);color:#B9AE9E">' + esc(l) + '</small></span>'; };
    return bar(U('tojTitle', { y: y, gz: g.yearPillar.ko }), esc(p.name) + ' · ' + esc(U('tojSub'))) +
      '<div class="wrap" style="padding-top:8px">' + (isLast ? '' : yearPicker(T0, y)) + seolNote + '<section class="ink" style="display:flex;flex-direction:column;align-items:center;gap:10px"><div style="display:flex;gap:8px">' + digit(g.upper, U('up')) + digit(g.middle, U('mid')) + digit(g.lower, U('low')) + '</div>' +
      '<div style="font-size:12px;color:#B9AE9E">' + esc(U('gwae', { code: (g.upper - 1) * 18 + (g.middle - 1) * 3 + g.lower, raw: g.code })) + '</div>' +
      (tj ? '<div class="serif" style="font-weight:900;font-size:28px;letter-spacing:5px;line-height:1.5;color:var(--gold)">' + esc(tj.h[0]) + '<br>' + esc(tj.h[1]) + '</div><div style="font-size:14px;line-height:1.6;color:#E6DED1">' + esc(tj.hk) + '</div>' : '<div style="color:#B9AE9E">' + esc(U('soonOpen')) + '</div>') + '</section>' +
      (tj ? '<article class="story"><h2 style="margin-bottom:10px">' + esc(U('tojYear')) + '</h2>' + tj.y.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') + '</article>' : '') +
      '<section class="card svgwrap" style="flex-direction:column;padding:14px 6px 10px"><h2 style="font-size:16px;margin:0 8px 6px">' + esc(U('tojMonths')) + '</h2>' + bars(ms, U('monthShort'), null, hi, lo, -1) + '</section>' +
      '<section class="list"><div class="small" style="padding:0 4px">' + esc(X('tojLunar')) + '</div>' + months + (locked ? (y === T0 ? payBtn(p, U('tojMore')) : '<button class="btn" data-buytoj="' + y + '">' + esc(U('tojBuyY', { y: y })) + '</button><div class="small" style="text-align:center">' + esc(U('tojFutureNote')) + '</div>') : '') +
      (isLast ? '' : '<a class="item" href="#tojeong-last" style="display:flex;justify-content:space-between;align-items:center;color:var(--ink)"><span><b>' + esc(U('tojLast', { y: T0 - 1 })) + '</b></span><b style="color:var(--wood)">' + esc(U('free')) + '</b></a>') + '</section>' +
      '<section class="item" style="background:var(--soft);font-size:12.5px;line-height:1.7">' + esc(U('tojAbout')) + '</section></div>' + tab('tojeong');
  }
  var TOJ_AHEAD = 9;   // 올해 + 앞으로 9년까지 볼 수 있음(앞날의 해는 그해 것을 따로 결제)
  function yearPicker(T0, y) {
    var o = '';
    for (var k = 0; k <= TOJ_AHEAD; k++) { var yy = T0 + k; o += '<a class="yr' + (yy === y ? ' on' : '') + '" href="#tojeong' + (k ? '?y=' + yy : '') + '"' + (yy === y ? ' aria-current="true"' : '') + '>' + yy + '</a>'; }
    return '<div class="small" style="margin-bottom:-6px">' + esc(U('tojPick')) + '</div><nav class="yrs" aria-label="' + esc(U('tojPick')) + '">' + o + '</nav>';
  }
  function monthScores(c, y) { // 음력 달마다 월건 간지로 점수
    var tp = KF.pillar(y - 4), out = [];
    for (var i = 0; i < 12; i++) { var st = ((tp.s % 5) * 2 + 2 + i) % 10, br = (i + 2) % 12, idx = 0; for (var k = 0; k < 60; k++) if (k % 10 === st && k % 12 === br) idx = k; out.push(KF.periodScore(c, KF.pillar(idx))); }
    return out;
  }


  /* ── 궁합 ── */
  var G = { type: 'love', other: null };
  function G_() { return TX().gung || window.KF_TXT.ko.gung; }
  function vGung() {
    var p = prof(), g = G_(), others = S.profiles.filter(function (x) { return x.id !== p.id; });
    if (!G.other || !others.some(function (x) { return x.id === G.other; })) G.other = others.length ? others[others.length - 1].id : null;
    var types = '<div class="seg" role="group" style="flex-wrap:wrap">' + g.types.map(function (t) { return '<button type="button" data-gt="' + t[0] + '" class="' + (G.type === t[0] ? 'on' : '') + '">' + esc(t[1]) + '</button>'; }).join('') + '</div>';
    var pickO = others.length ? '<div class="two">' + others.map(function (x) { return '<button class="choice' + (G.other === x.id ? ' on' : '') + '" data-go="' + x.id + '">' + esc(x.name) + '</button>'; }).join('') + '</div>' : '';
    var head = bar(g.title, esc(p.name)) + '<div class="wrap" style="padding-top:8px"><section class="card" style="display:flex;flex-direction:column;gap:10px"><b>' + esc(g.pick) + '</b>' + types + pickO + '<a class="btn ghost" href="#start?gung">' + esc(g.addOther) + '</a></section>';
    if (!G.other) return head + '</div>' + tab('home');
    var o = S.profiles.filter(function (x) { return x.id === G.other; })[0], A = chartOf(p), B = chartOf(o), r = KF.gunghap(A, B), d = D();
    var sc = r.scores, keys = ['heart', 'life', 'money', 'future'];
    var hbars = keys.map(function (k) { return '<div class="row" style="gap:10px;font-size:13.5px"><span style="min-width:40px">' + esc(g.area[k]) + '</span><span style="flex:1;height:12px;background:var(--soft);border-radius:6px;overflow:hidden"><span style="display:block;height:100%;width:' + sc[k] + '%;background:' + (sc[k] >= 80 ? 'var(--red)' : 'var(--indigo)') + '"></span></span><b style="min-width:26px;text-align:right">' + sc[k] + '</b></div>'; }).join('');
    var ea = A.dayMasterEl, eb = B.dayMasterEl, gen = '';
    if (r.rel === 1) gen = g.gen[eb]; else if (r.rel === 4) gen = g.gen[ea]; else if (r.rel === 2) gen = g.ctl[eb]; else if (r.rel === 3) gen = g.ctl[ea];
    var nm = { a: esc(p.name), b: esc(o.name), ia: d.me[A.dayMaster].img, ib: d.me[B.dayMaster].img, gen: gen };
    var paras = [fill(g.rel[r.rel], nm)];
    if (r.stemHap) paras.push(g.stemHap);
    paras.push(g.dayRel[r.dayRel] + (g.yearRel[r.yearRel] ? ' ' + g.yearRel[r.yearRel] : ''));
    for (var e = 0; e < 5; e++) { if (!A.elements[e] && B.elements[e]) { paras.push(fill(g.comp[0], { a: esc(p.name), b: esc(o.name), e: d.elName[e] })); break; } }
    for (var e2 = 0; e2 < 5; e2++) { if (!A.elements[e2] && !B.elements[e2]) { paras.push(fill(g.comp[1], { e: d.elName[e2], eh: g.eHint[e2] })); break; } }
    paras.push(g.money[band(sc.money)]); paras.push(g.end[G.type][band(sc.total)]);
    var locked = !subOn(p);
    return head + '<section class="card" style="display:flex;flex-direction:column;gap:12px;align-items:stretch"><div class="row" style="justify-content:space-around;text-align:center">' +
      '<div><b>' + esc(p.name) + '</b><div style="margin-top:6px">' + miniChars(A) + '</div></div><div class="serif" style="font-weight:900;font-size:44px;color:var(--red)">' + sc.total + '</div><div><b>' + esc(o.name) + '</b><div style="margin-top:6px">' + miniChars(B) + '</div></div></div>' + hbars + '</section>' +
      '<article class="story' + (locked ? ' lock' : '') + '"><p>' + paras[0] + '</p>' + (locked ? '<div class="blur" aria-hidden="true">' + paras.slice(1, 3).map(function (x) { return '<p>' + x + '</p>'; }).join('') + '</div><div class="over">' + esc(U('gungLock')) + payBtn(p, U('subscribeAll')) + '</div><div style="height:40px"></div>'
        : paras.slice(1).map(function (x) { return '<p>' + x + '</p>'; }).join('')) + '</article><p class="note">' + esc(g.note) + '</p></div>' + tab('home');
  }

  /* ── 물어보세요 ── */
  var Q = { kind: null, who: null, date: '', shown: false };
  function A_() { return TX().ask || window.KF_TXT.ko.ask; }
  function vAsk() {
    var a = A_(), p = prof();
    if (!Q.kind) {
      return bar(a.title) + '<div class="wrap" style="padding-top:8px"><p class="small" style="margin:0;font-size:13px">' + esc(a.lead) + '</p>' +
        a.groups.map(function (gr) { return '<section class="card" style="display:flex;flex-direction:column;gap:8px"><b style="color:var(--red)">' + esc(gr[1]) + '</b>' +
          gr[2].map(function (q) { return '<button class="item" data-q="' + q[0] + '" style="text-align:left;color:var(--ink);font:500 15px var(--sans)">' + esc(q[1]) + '</button>'; }).join('') + '</section>'; }).join('') +
        '<p class="note">' + esc(a.note) + '</p></div>' + tab('home');
    }
    var qtext = ''; a.groups.forEach(function (gr) { gr[2].forEach(function (q) { if (q[0] === Q.kind) qtext = q[1]; }); });
    if (!Q.who || !S.profiles.some(function (x) { return x.id === Q.who; })) Q.who = p.id;
    var whoBtns = '<div class="two">' + S.profiles.map(function (x) { return '<button class="choice' + (Q.who === x.id ? ' on' : '') + '" data-qw="' + x.id + '">' + esc(x.name) + '</button>'; }).join('') + '</div>';
    var form = '<section class="card" style="display:flex;flex-direction:column;gap:10px"><h2 style="font-size:18px">' + esc(qtext) + '</h2><b style="font-size:13px">' + esc(a.who) + '</b>' + whoBtns +
      (Q.kind === 'exam' ? '<label class="f">' + esc(a.examDate) + '<input class="in" type="date" id="qd" value="' + esc(Q.date) + '"></label>' : '') +
      '<button class="btn" data-qgo="1">' + esc(a.ask) + '</button></section>';
    var out = '';
    if (Q.shown) {
      var who = S.profiles.filter(function (x) { return x.id === Q.who; })[0], c = chartOf(who), d = D();
      var opt = {}; if (Q.kind === 'exam' && /^\d{4}-\d{2}-\d{2}$/.test(Q.date)) { var t = Q.date.split('-').map(Number); opt.date = { y: t[0], m: t[1], d: t[2] }; }
      var r = KF.ask(Q.kind, c, opt), H = Q.kind === 'health', V = H ? a.health : a;
      var verdictTxt = H ? a.health.verdict[r.verdict] : a.verdict[r.verdict], mark = H ? a.health.mark[r.verdict] : a.mark[r.verdict];
      var body = [];
      if (H) { body.push(a.health.lead); body.push(fill(a.health.low, r.best)); body.push((TX().saju || window.KF_TXT.ko.saju).health[r.why[0]]); body.push(a.health.note); }
      else { body.push(a.ans[Q.kind][r.verdict]); body.push(fill(a.why, { who: esc(who.name), ten: d.tenImg[r.why[0]] }) + ' ' + (a.why2[r.why[1]] || ''));
        body.push(r.best.day ? fill(a.bestDay, r.best.day) : fill(a.best, r.best)); }
      var locked = !subOn(who);
      out = '<section class="dark" style="text-align:center;display:flex;flex-direction:column;gap:6px;align-items:center"><div class="serif" style="font-size:56px;font-weight:900;line-height:1;color:var(--gold)">' + mark + '</div><div class="lead" style="margin:0">' + esc(verdictTxt) + '</div><div class="mut" style="font-size:12px">' + esc(who.name) + ' · ' + r.score + '</div></section>' +
        '<article class="story' + (locked ? ' lock' : '') + '"><p>' + body[0] + '</p>' + (locked ? '<div class="blur" aria-hidden="true"><p>' + body.slice(1).join('</p><p>') + '</p></div><div class="over">' + esc(U('askLock')) + payBtn(who, U('subscribeAll')) + '</div><div style="height:30px"></div>' : '<p>' + body.slice(1).join('</p><p>') + '</p>') + '</article>' +
        '<button class="btn ghost" data-qreset="1">' + esc(a.again) + '</button>';
    }
    return bar(a.title, '', 'ask') + '<div class="wrap" style="padding-top:8px">' + form + out + '</div>' + tab('home');
  }
  function vPay() {
    var y = tojYear();
    return '<div class="bar" style="justify-content:space-between"><div class="t" style="padding-left:8px">' + esc(U('payTitle')) + '</div><a class="back" href="#home" aria-label="close"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></a></div>' +
      '<div class="wrap" style="padding-top:8px"><section class="dark" style="display:flex;flex-direction:column;gap:12px;position:relative"><span style="position:absolute;top:-10px;right:16px;background:var(--gold);color:#221C16;font-size:12px;font-weight:700;border-radius:12px;padding:4px 10px">' + esc(U('payBest')) + '</span>' +
      '<div class="serif" style="font-weight:700;font-size:22px">' + esc(U('payYear')) + '</div><div><span class="serif" style="font-weight:900;font-size:28px" data-price="sub">—</span> <span class="mut" style="font-size:13px">' + esc(U('payPer')) + '</span></div>' +
      '<ul style="margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px;font-size:14px">' + U('payF').map(function (f) { return '<li style="display:flex;gap:8px"><span style="color:var(--gold)">◆</span>' + esc(f) + '</li>'; }).join('') + '</ul>' +
      '<button class="btn gold" data-buy="sub">' + esc(U('payStart')) + '</button></section>' +
      '<div class="small" style="text-align:center">' + esc(U('payOne')) + '</div><section class="two">' +
      '<button class="tile" data-buy="saju" style="border-color:var(--line2)"><span class="h">四柱</span><b>' + esc(U('paySaju')) + '</b><small>' + esc(U('paySajuS')) + '</small><b data-price="saju">—</b></button>' +
      '<button class="tile" data-buy="toj" style="border-color:var(--line2)"><span class="h">土亭</span><b>' + esc(U('payToj', { y: y })) + '</b><small>' + esc(U('payTojS')) + '</small><b data-price="toj">—</b></button></section>' +
      payMore() +
      '<section class="item" style="font-size:12.5px;line-height:1.7">' + esc(IN_APP ? '' : U('payNote')) + '</section>' +
      '<div style="display:flex;justify-content:center;gap:18px;font-size:12.5px"><a href="#restore">' + esc(U('restore')) + '</a><a href="terms.html">' + esc(U('terms')) + '</a><a href="privacy.html">' + esc(U('privacyL')) + '</a></div>' +
      '<p class="note">' + esc(U('autoRenew')) + '</p></div>';
  }

  // 이용권 화면 아래: 날짜 · 사안 · 역술가 등을 골라야 하는 유료 운세 — 그 화면으로 바로 (2026-12-15)
  function payMore() {
    var from = function (k) { return esc(U('payFrom')).replace('{p}', '<span data-price="' + k + '">—</span>'); };
    var row = function (href, h, t, sub, k) { return '<a class="item row" href="' + href + '" style="gap:12px;align-items:center;color:var(--ink)"><span class="serif" style="font-weight:900;font-size:24px;color:var(--red);min-width:34px;text-align:center">' + h + '</span><span style="flex:1;min-width:0"><b style="font-size:15px">' + esc(t) + '</b><br><span class="small">' + esc(sub) + '</span></span><b style="font-size:13px;white-space:nowrap">' + from(k) + ' ›</b></a>'; };
    return '<h2 style="font-size:16px;margin:6px 4px 0">' + esc(U('payMore')) + '</h2><section class="list">' +
      (NEWPAY ? row('#consult', '相', CSX().title, CSX().homeSub, 'ctt1') + row('#judge', '判', JG().title, JG().sub, 'jdg') : '') +
      (IN_APP ? '' : row('#move', '移', X('tMove'), X('tMoveS'), 'move')) +
      (IN_APP || !lottoOn() ? '' : row('#lotto', '福', X('tLotto'), X('tLottoS'), 'lot50')) + '</section>';
  }

  function vAbout() {
    var langs = LANGS.map(function (l) { return l[2] ? '<button class="choice' + (S.lang === l[0] ? ' on' : '') + '" data-lang="' + l[0] + '" lang="' + l[0] + '">' + esc(l[1]) + '</button>' : '<div class="choice" style="border-style:dashed;display:flex;align-items:center;justify-content:center" lang="' + l[0] + '">' + esc(l[1]) + ' · ' + esc(U('soon')) + '</div>'; }).join('');
    var five = ['木', '火', '土', '金', '水'].map(function (h, i) { return '<span style="color:' + ['var(--wood)', 'var(--fire)', 'var(--earth)', 'var(--metal)', 'var(--water)'][i] + '">' + h + '</span>'; }).join('<span class="mut" style="font-size:14px">→</span>');
    return bar(U('aboutTitle')) + '<div class="wrap" style="padding-top:8px"><section class="card" style="display:flex;flex-direction:column;gap:10px"><h2>四柱八字</h2><p style="margin:0;font-size:14.5px;line-height:1.8">' + esc(U('aboutBody')) + '</p>' +
      '<div class="three" style="text-align:center"><div style="background:var(--soft);border:0"><b class="serif" style="font-size:22px">天干</b><span class="mut">' + esc(U('stemsL')) + '</span></div><div style="background:var(--soft);border:0"><b class="serif" style="font-size:22px">地支</b><span class="mut">' + esc(U('branchesL')) + '</span></div><div style="background:var(--soft);border:0"><b class="serif" style="font-size:22px">五行</b><span class="mut">' + esc(U('fiveL')) + '</span></div></div>' +
      '<div class="serif" style="display:flex;justify-content:space-between;align-items:center;font-weight:900;font-size:20px;padding:4px 6px">' + five + '</div><div class="small" style="text-align:center">' + esc(U('cycle')) + '</div></section>' +
      '<section class="card" style="display:flex;flex-direction:column;gap:10px"><h2 style="font-size:17px">' + esc(U('langTitle')) + '</h2><div class="two">' + langs + '</div><div class="small">' + esc(U('hanjaNote')) + '</div></section><p class="small" style="text-align:center;opacity:.7">World city data: simplemaps.com (CC BY 4.0) · city-timezones (MIT)</p></div>' + tab('home');
  }

  function vMe() {
    var list = S.profiles.map(function (p) { var c = chartOf(p);
      return '<div class="item' + (p.id === (prof() || {}).id ? ' hl' : '') + '"><div class="row" style="justify-content:space-between"><div><b>' + esc(p.name) + '</b><div class="small">' + c.solar.y + '.' + c.solar.m + '.' + c.solar.d + ' · ' + c.pillars.day.txt + '</div></div>' + miniChars(c) + '</div>' +
        '<div class="row" style="margin-top:8px;gap:8px">' + (subOn(p) ? '<span class="chip" style="background:var(--gold);color:#221C16">' + esc(U('subBadge')) + '</span>' : '') + (p.id === (prof() || {}).id ? '<span class="chip">' + esc(U('current')) + '</span>' : '<button class="pill" data-use="' + p.id + '">' + esc(U('use')) + '</button>') + '<button class="pill" data-del="' + p.id + '">' + esc(U('del')) + '</button></div></div>'; }).join('');
    return bar(U('meTitle')) + '<div class="wrap" style="padding-top:8px">' + (isSub() ? '<div class="item" style="font-size:13.5px;line-height:1.6">' + esc(U('subSeats', { k: people().length, n: peopleMax(), d: S.ent.sub })) + '</div>' : '') + '<section class="list">' + list + '</section><a class="btn ghost" href="#start">' + esc(U('add')) + '</a><button class="btn ghost" data-langsheet="1">🌐 ' + esc(U('langTitle')) + ' · ' + esc(U('lang')) + '</button></div>' + tab('me');
  }

  var F = { cal: 'solar', leap: false, gender: 'F', unknown: false };
  // 언어 바꾸기 — 어느 화면에서든 (외국 친구와 함께 볼 때)
  function langPill() { return '<button class="pill" data-langsheet="1" aria-haspopup="dialog" style="display:flex;align-items:center;gap:6px"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>' + esc(U('lang')) + '</button>'; }
  function langSheet() {
    var old = document.getElementById('lsheet'); if (old) old.remove();
    var d = document.createElement('div'); d.className = 'sheet'; d.id = 'lsheet'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.innerHTML = '<div style="display:flex;flex-direction:column;gap:12px"><b class="serif" style="font-size:18px">' + esc(U('langTitle')) + ' · Language</b><div class="two">' +
      LANGS.map(function (l) { return l[2] ? '<button class="choice' + (S.lang === l[0] ? ' on' : '') + '" data-pick="' + l[0] + '" lang="' + l[0] + '" style="min-height:52px;font-size:16px">' + esc(l[1]) + '</button>'
        : '<div class="choice" style="border-style:dashed;display:flex;align-items:center;justify-content:center;opacity:.6" lang="' + l[0] + '">' + esc(l[1]) + ' · ' + esc(U('soon')) + '</div>'; }).join('') +
      '</div><button class="btn ghost" data-close="1">' + esc(U('close')) + '</button></div>';
    document.body.appendChild(d);
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-pick]');
      if (b) { d.remove(); if (b.dataset.pick !== S.lang) setLang(b.dataset.pick); return; }
      if (ev.target === d || ev.target.closest('[data-close]')) d.remove();
    });
  }

  /* ── 다른 사람 보기 · 다시 보기 코드 ── */
  // 코드 = 생년월일시 · 성별 · 태어난 곳을 숫자 하나로 묶어 32진수 11글자(이름은 넣지 않음)
  var B32 = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
  function placeCode(p) {
    var pl = p.place;
    if (pl == null) return [0, 0];
    if (typeof pl === 'number') return [3, pl];
    if (typeof pl === 'string') { for (var i = 0; i < PLACES.length; i++) if (PLACES[i][0] === pl) return [0, i]; return [0, 0]; }
    if (pl.k === 'k' && pl.i != null) return [1, pl.i];
    if (pl.k === 'w' && pl.i != null) return [2, pl.i];
    for (var j = 0; j < KR_CITIES.length; j++) if (Math.abs(KR_CITIES[j][2] - pl.x) < 1e-6 && pl.n.indexOf(KR_CITIES[j][0]) === 0) return [1, j];
    return null;
  }
  function whoCode(p) {
    var pc = placeCode(p); if (!pc || p.y < 1900 || p.y > 2155) return '';
    var t = p.hh == null ? 24 : p.hh, v = p.y - 1900;
    v = v * 13 + p.m; v = v * 32 + p.d; v = v * 25 + t; v = v * 60 + (p.hh == null ? 0 : (p.mm || 0));
    v = v * 2 + (p.cal === 'lunar' ? 1 : 0); v = v * 2 + (p.leap ? 1 : 0); v = v * 2 + (p.gender === 'M' ? 1 : 0); v = v * 4 + pc[0]; v = v * 16384 + pc[1];
    v = v * 32 + (v % 31);
    var o = ''; for (var k = 0; k < 11; k++) { o = B32[v % 32] + o; v = Math.floor(v / 32); }
    return 'KF-' + o.slice(0, 4) + '-' + o.slice(4, 8) + '-' + o.slice(8);
  }
  function whoDecode(str) {
    var t = String(str || '').toUpperCase().replace(/^KF/, '').replace(/[^0-9A-Z]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
    if (t.length !== 11) return null;
    var v = 0; for (var k = 0; k < 11; k++) { var n = B32.indexOf(t[k]); if (n < 0) return null; v = v * 32 + n; }
    var ck = v % 32; v = Math.floor(v / 32); if (v % 31 !== ck) return null;
    var take = function (n) { var r = v % n; v = Math.floor(v / n); return r; };
    var idx = take(16384), kind = take(4), g = take(2), leap = take(2), cal = take(2), mm = take(60), hh = take(25), d = take(32), m = take(13), y = v + 1900;
    if (!m || !d || m > 12) return null;
    return { y: y, m: m, d: d, hh: hh === 24 ? null : hh, mm: hh === 24 ? null : mm, cal: cal ? 'lunar' : 'solar', leap: !!leap, gender: g ? 'M' : 'F', kind: kind, idx: idx };
  }
  function placeFrom(o) {   // 코드의 곳 → 프로필 place (세계 도시는 자료를 받은 뒤)
    if (o.kind === 3) return Promise.resolve(o.idx);
    if (o.kind === 0) return Promise.resolve((PLACES[o.idx] || PLACES[0])[0]);
    if (o.kind === 1) { var c = KR_CITIES[o.idx]; if (!c) return Promise.resolve('kr'); return Promise.resolve({ n: c[0] + (c[1] ? ' (' + c[1] + ')' : '') + ', ' + (S.lang === 'ko' ? '대한민국' : 'South Korea'), z: 'Asia/Seoul', x: c[2], k: 'k', i: o.idx }); }
    return (loadWorld() || Promise.resolve()).then(function () { var w = WORLD && WORLD[o.idx]; if (!w) return 'kr'; var prov = w[1] === 1;
      return { n: prov ? w[0] + ', ' + w[3] : w[0] + (w[2] && w[2] !== w[0] && w[3] !== 'South Korea' ? ', ' + w[2] : '') + ', ' + w[3], z: w[4], x: w[5], k: 'w', i: o.idx }; });
  }
  function whoSheet() {
    var old = document.getElementById('lsheet'); if (old) old.remove();
    var p = prof(), code = p ? whoCode(p) : '';
    var d = document.createElement('div'); d.className = 'sheet'; d.id = 'lsheet'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    var list = S.profiles.map(function (x) { var on = p && x.id === p.id;
      return '<button class="choice' + (on ? ' on' : '') + '" data-whopick="' + x.id + '" style="text-align:left;display:flex;justify-content:space-between;gap:8px;min-height:48px"><b>' + esc(x.name) + '</b><span class="small">' + x.y + '.' + x.m + '.' + x.d + (on ? ' · ' + esc(U('current')) : '') + '</span></button>'; }).join('');
    d.innerHTML = '<div style="display:flex;flex-direction:column;gap:12px;max-height:80vh;overflow:auto">' +
      '<b class="serif" style="font-size:18px">' + esc(X('whoTitle')) + '</b>' +
      '<div style="display:flex;flex-direction:column;gap:8px">' + list + '</div>' +
      '<a class="btn" href="#start" data-close="1">' + esc(X('whoNew')) + '</a>' +
      (code ? '<div class="item" style="display:flex;flex-direction:column;gap:6px"><span class="small"><b>' + esc(X('whoCodeT', { name: p.name })) + '</b></span>' +
        '<div class="row" style="gap:8px;justify-content:space-between"><b class="serif" id="wcode" style="font-size:19px;letter-spacing:.06em;user-select:all">' + code + '</b><button class="pill" data-whocopy="1">' + esc(X('whoCopy')) + '</button></div>' +
        '<span class="small" style="line-height:1.6">' + esc(X('whoCodeNote')) + '</span>' +
        '<button class="pill" data-whoforget="1" style="align-self:flex-start">' + esc(X('whoForget', { name: p.name })) + '</button><div id="wforget" hidden class="small" style="line-height:1.6"><span>' + esc(X('whoForgetQ', { name: p.name })) + '</span> <button class="pill" data-whoforgetok="1" style="background:var(--red);color:#fff;border-color:var(--red)">' + esc(X('whoForgetOk')) + '</button></div></div>' : '') +
      '<div class="item" style="display:flex;flex-direction:column;gap:8px"><b style="font-size:14px">' + esc(X('whoLoad')) + '</b>' +
        '<input class="in" id="wcin" placeholder="KF-XXXX-XXXX-XXX" autocomplete="off" spellcheck="false" style="text-transform:uppercase;letter-spacing:.05em">' +
        '<input class="in" id="wcnm" placeholder="' + esc(U('name')) + '" autocomplete="off">' +
        '<button class="btn ghost" data-whoload="1">' + esc(X('whoLoadGo')) + '</button><span class="small" id="wcerr" hidden style="color:var(--red)">' + esc(X('whoBad')) + '</span></div>' +
      '<button class="btn ghost" data-close="1">' + esc(U('close')) + '</button></div>';
    document.body.appendChild(d);
    d.addEventListener('click', function (ev) {
      var t = ev.target.closest('[data-whopick],[data-whocopy],[data-whoforget],[data-whoforgetok],[data-whoload]');
      if (t && t.dataset.whopick) { S.active = t.dataset.whopick; save(); d.remove(); render(); return; }
      if (t && t.dataset.whocopy) { var c = document.getElementById('wcode').textContent; (navigator.clipboard ? navigator.clipboard.writeText(c) : Promise.reject()).then(function () { t.textContent = '✓'; }, function () { var r = document.createRange(); r.selectNodeContents(document.getElementById('wcode')); var sl = getSelection(); sl.removeAllRanges(); sl.addRange(r); }); return; }
      if (t && t.dataset.whoforget) { document.getElementById('wforget').hidden = false; return; }
      if (t && t.dataset.whoforgetok) { var gone = p.id; S.profiles = S.profiles.filter(function (x) { return x.id !== gone; }); S.active = (S.profiles[0] || {}).id || null; save(); d.remove(); location.hash = S.profiles.length ? '#home' : '#start'; render(); return; }
      if (t && t.dataset.whoload) {
        var o = whoDecode(document.getElementById('wcin').value), er = document.getElementById('wcerr');
        if (!o) { er.hidden = false; return; } er.hidden = true;
        var nm = document.getElementById('wcnm').value.trim() || X('whoNoName');
        placeFrom(o).then(function (pl) {
          var np = { id: 'p' + Date.now().toString(36), name: nm.slice(0, 20), y: o.y, m: o.m, d: o.d, hh: o.hh, mm: o.mm, cal: o.cal, leap: o.leap, gender: o.gender, place: pl };
          var same = S.profiles.filter(function (x) { return bkey(x) === bkey(np); })[0];
          if (same) S.active = same.id; else { S.profiles.push(np); S.active = np.id; }
          save(); d.remove(); location.hash = '#home'; render();
        });
        return;
      }
      if (ev.target === d || ev.target.closest('[data-close]')) d.remove();
    });
  }
  window.addEventListener('hashchange', function () { var o = document.getElementById('lsheet'); if (o) o.remove(); });
  function vWelcome() {
    var langs = LANGS.filter(function (l) { return l[2]; }).map(function (l) { return '<button class="wl' + (S.lang === l[0] ? ' on' : '') + '" data-lang="' + l[0] + '" lang="' + l[0] + '">' + esc(l[1]) + '</button>'; }).join('');
    /* 2026-12-08 처음 화면 위쪽 오른쪽에도 [🌐 언어] — 처음 온 분이 아래까지 내리지 않아도 바로 바꾸게 */
    var wl = '<div style="display:flex;justify-content:flex-end;margin:-20px 0 -6px"><button data-langsheet="1" aria-haspopup="dialog" style="display:flex;align-items:center;gap:6px;height:36px;padding:0 13px;border-radius:999px;border:1px solid rgba(244,238,227,.3);background:rgba(244,238,227,.08);color:#F4EEE3;font:700 13.5px var(--sans);cursor:pointer">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/></svg>' + esc(U('lang')) + '</button></div>';
    return '<div class="welcome"><div class="wtop">' + wl + '<img src="icons/icon.svg?v=2" width="112" height="112" alt="" style="border-radius:26px">' +
      '<div class="wname">' + esc(U('app')) + '</div><h1>' + esc(U('wTitle')).replace(/\n/g, '<br>') + '</h1><p>' + esc(U('wLead')) + '</p>' +
      '<ul>' + U('wF').map(function (f) { return '<li><span>◆</span>' + esc(f) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="wbot"><div class="wlh">' + esc(U('wLang')) + '</div><div class="wls">' + langs + '</div>' +
      '<a class="btn gold" href="#start" data-seen="1">' + esc(U('wStart')) + '</a></div></div>';
  }
  /* ── 태어난 곳 찾기: 도시나 주(도) 이름 → 시간대 · 경도 ── */
  // 국내 시 · 군 (지금 이름) — 시청 · 군청 경도. 입력한 곳의 해 시각을 그대로 씀
  var KR_CITIES = ('서울특별시:126.98,부산광역시:129.08,대구광역시:128.60,인천광역시:126.71,광주광역시:126.85,대전광역시:127.38,울산광역시:129.31,세종특별자치시:127.29,' +
    '수원시 경기:127.03,성남시 경기:127.13,고양시 경기:126.83,용인시 경기:127.18,부천시 경기:126.77,안산시 경기:126.83,안양시 경기:126.95,남양주시 경기:127.22,화성시 경기:126.83,평택시 경기:127.11,의정부시 경기:127.05,시흥시 경기:126.80,파주시 경기:126.78,김포시 경기:126.72,광명시 경기:126.86,광주시 경기:127.26,군포시 경기:126.94,하남시 경기:127.21,오산시 경기:127.08,이천시 경기:127.44,안성시 경기:127.28,의왕시 경기:126.97,양주시 경기:127.05,구리시 경기:127.13,포천시 경기:127.20,동두천시 경기:127.06,과천시 경기:126.99,여주시 경기:127.64,양평군 경기:127.49,가평군 경기:127.51,연천군 경기:127.07,' +
    '춘천시 강원:127.73,원주시 강원:127.92,강릉시 강원:128.88,동해시 강원:129.11,태백시 강원:128.99,속초시 강원:128.59,삼척시 강원:129.17,홍천군 강원:127.89,횡성군 강원:127.98,영월군 강원:128.46,평창군 강원:128.39,정선군 강원:128.66,철원군 강원:127.31,화천군 강원:127.71,양구군 강원:127.99,인제군 강원:128.17,고성군 강원:128.47,양양군 강원:128.62,' +
    '청주시 충북:127.49,충주시 충북:127.93,제천시 충북:128.19,보은군 충북:127.73,옥천군 충북:127.57,영동군 충북:127.78,증평군 충북:127.58,진천군 충북:127.44,괴산군 충북:127.79,음성군 충북:127.69,단양군 충북:128.37,' +
    '천안시 충남:127.11,공주시 충남:127.12,보령시 충남:126.61,아산시 충남:127.00,서산시 충남:126.45,논산시 충남:127.10,계룡시 충남:127.25,당진시 충남:126.65,금산군 충남:127.49,부여군 충남:126.91,서천군 충남:126.69,청양군 충남:126.80,홍성군 충남:126.66,예산군 충남:126.85,태안군 충남:126.30,' +
    '전주시 전북:127.15,군산시 전북:126.74,익산시 전북:126.96,정읍시 전북:126.86,남원시 전북:127.39,김제시 전북:126.88,완주군 전북:127.16,진안군 전북:127.43,무주군 전북:127.66,장수군 전북:127.52,임실군 전북:127.28,순창군 전북:127.14,고창군 전북:126.70,부안군 전북:126.73,' +
    '목포시 전남:126.39,여수시 전남:127.66,순천시 전남:127.49,나주시 전남:126.71,광양시 전남:127.70,담양군 전남:126.99,곡성군 전남:127.29,구례군 전남:127.46,고흥군 전남:127.28,보성군 전남:127.08,화순군 전남:126.99,장흥군 전남:126.91,강진군 전남:126.77,해남군 전남:126.60,영암군 전남:126.70,무안군 전남:126.48,함평군 전남:126.52,영광군 전남:126.51,장성군 전남:126.78,완도군 전남:126.76,진도군 전남:126.26,신안군 전남:126.35,' +
    '포항시 경북:129.34,경주시 경북:129.22,김천시 경북:128.11,안동시 경북:128.73,구미시 경북:128.34,영주시 경북:128.62,영천시 경북:128.94,상주시 경북:128.16,문경시 경북:128.19,경산시 경북:128.74,의성군 경북:128.70,청송군 경북:129.06,영양군 경북:129.11,영덕군 경북:129.37,청도군 경북:128.73,고령군 경북:128.26,성주군 경북:128.28,칠곡군 경북:128.40,예천군 경북:128.45,봉화군 경북:128.73,울진군 경북:129.40,울릉군 경북:130.91,군위군 대구:128.57,달성군 대구:128.45,기장군 부산:129.22,울주군 울산:129.24,강화군 인천:126.49,옹진군 인천:126.64,' +
    '창원시 경남:128.68,진주시 경남:128.11,통영시 경남:128.43,사천시 경남:128.06,김해시 경남:128.89,밀양시 경남:128.75,거제시 경남:128.62,양산시 경남:129.04,의령군 경남:128.26,함안군 경남:128.41,창녕군 경남:128.49,고성군 경남:128.32,남해군 경남:127.89,하동군 경남:127.75,산청군 경남:127.87,함양군 경남:127.73,거창군 경남:127.91,합천군 경남:128.17,' +
    '제주시 제주:126.53,서귀포시 제주:126.56,' +
    '경기도:127.01,강원특별자치도:127.73,충청북도:127.49,충청남도:126.67,전북특별자치도:127.15,전라북도:127.15,전라남도:126.46,경상북도:128.73,경상남도:128.68,제주특별자치도:126.53').split(',').map(function (t) { var a = t.split(':'), nm = a[0].split(' '); return [nm[0], nm[1] || '', +a[1]]; });
  var WORLD = null, WORLD_LOADING = null, PLSUG = [];
  function utcTxt(z) { var o = tzOffset(z, Date.UTC(2026, 0, 15)); return o == null ? '' : 'UTC' + (o >= 0 ? '+' : '−') + Math.floor(Math.abs(o) / 60) + (Math.abs(o) % 60 ? ':' + ('0' + Math.abs(o) % 60).slice(-2) : ''); }
  function plLabel(x) { return (S.lang === 'ko' ? x[1] : x[2]) + ' (' + utcTxt(x[3]) + ')'; }
  function loadWorld() { if (WORLD || WORLD_LOADING) return WORLD_LOADING; WORLD_LOADING = fetch('data/world_places.json?v=' + (window.KF_VER || '')).then(function (r) { return r.json(); }).then(function (d) { WORLD = d; }).catch(function () { WORLD_LOADING = null; }); return WORLD_LOADING; }
  function fold(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC'); }
  function plFind(q) {
    q = fold(q.trim()); if (!q) return [];
    var out = [], seen = {};
    var krName = S.lang === 'ko' ? '대한민국' : 'South Korea';
    KR_CITIES.forEach(function (c, ci) { var base = c[0].replace(/(특별시|광역시|특별자치시|특별자치도|시|군|도)$/, '');
      if (c[0].indexOf(q) === 0 || (base.length >= 1 && q.indexOf(base) === 0 && q.length <= c[0].length)) { var n = c[0] + (c[1] ? ' (' + c[1] + ')' : '');
        out.push({ k: 0, v: { n: n + ', ' + krName, z: 'Asia/Seoul', x: c[2], k: 'k', i: ci }, label: n + ' · ' + krName }); } });
    if (/^(대한민국|한국|korea|south korea)/.test(q)) out.push({ k: 0, v: 'kr', label: plLabel(PLACES[0]) });
    PLACES.forEach(function (x) { if (x[0] !== 'kr' && (fold(x[1]).indexOf(q) >= 0 || fold(x[2]).indexOf(q) >= 0)) { out.push({ k: 0, v: x[0], label: plLabel(x) }); seen[fold(x[2])] = 1; } });
    if (WORLD) {
      var a = [];
      for (var i = 0; i < WORLD.length; i++) { var w = WORLD[i], prov = w[1] === 1, n = fold(w[0]), al = w[1] && w[1] !== 1 ? fold(w[1]) : '';
        var hit = n.indexOf(q) === 0 ? 3 : al.indexOf(q) === 0 ? 3 : (q.length >= 3 && n.indexOf(q) > 0) ? 1 : (!prov && q.length >= 3 && fold(w[2]).indexOf(q) === 0) ? 1 : 0;
        if (hit) a.push([hit + (n === q ? 2 : 0) + (prov ? 0.5 : 0), w, i]); }
      a.sort(function (x, y) { return y[0] - x[0] || y[1][6] - x[1][6]; });
      a.slice(0, 10).forEach(function (r) { var w = r[1], prov = w[1] === 1, kr = w[3] === 'South Korea'; if (kr && prov) return; var name = prov ? w[0] + ', ' + w[3] : w[0] + (!kr && w[2] && w[2] !== w[0] ? ', ' + w[2] : '') + ', ' + w[3];
        if (seen[fold(w[0])] && !prov) return;
        out.push({ k: 1, v: { n: name, z: w[4], x: w[5], k: 'w', i: r[2] }, label: name + (prov ? ' · ' + X('plProv') : '') + ' (' + utcTxt(w[4]) + ')' }); });
    }
    return out.slice(0, 8);
  }
  // 적어 낸 곳 → 실제 곳 찾기. 못 찾으면 다시 묻고, 두 번 못 찾으면 큰 도시 목록에서 가장 가까운 곳을 고르게 함
  var ABBR = { al: 'alabama', ak: 'alaska', az: 'arizona', ar: 'arkansas', ca: 'california', co: 'colorado', ct: 'connecticut', de: 'delaware', fl: 'florida', ga: 'georgia', hi: 'hawaii', id: 'idaho', il: 'illinois', in: 'indiana', ia: 'iowa', ks: 'kansas', ky: 'kentucky', la: 'louisiana', me: 'maine', md: 'maryland', ma: 'massachusetts', mi: 'michigan', mn: 'minnesota', ms: 'mississippi', mo: 'missouri', mt: 'montana', ne: 'nebraska', nv: 'nevada', nh: 'new hampshire', nj: 'new jersey', nm: 'new mexico', ny: 'new york', nc: 'north carolina', nd: 'north dakota', oh: 'ohio', ok: 'oklahoma', or: 'oregon', pa: 'pennsylvania', ri: 'rhode island', sc: 'south carolina', sd: 'south dakota', tn: 'tennessee', tx: 'texas', ut: 'utah', vt: 'vermont', va: 'virginia', wa: 'washington', wv: 'west virginia', wi: 'wisconsin', wy: 'wyoming', dc: 'district of columbia',
    on: 'ontario', qc: 'quebec', bc: 'british columbia', ab: 'alberta', mb: 'manitoba', sk: 'saskatchewan', ns: 'nova scotia', nb: 'new brunswick', nsw: 'new south wales', vic: 'victoria', qld: 'queensland', wa_au: 'western australia', usa: 'united states', us: 'united states', uk: 'united kingdom' };
  var PLST = { tries: 0, text: null };
  function worldName(w) { var prov = w[1] === 1; return prov ? w[0] + ', ' + w[3] : w[0] + (w[2] && w[2] !== w[0] && w[3] !== 'South Korea' ? ', ' + w[2] : '') + ', ' + w[3]; }
  function plResolve(text) {
    var t = String(text || '').trim(); if (!t) return { st: 'none' };
    if (/[가-힣]/.test(t)) {   // 한국어: 국내 시군 · 큰 도시 이름
      var tk = t.split(/[,\s()]+/).filter(Boolean), f = plFind(tk[0]); if (!f.length) f = plFind(t);
      if (f.length > 1 && tk.length > 1) { var ff = f.filter(function (r) { return tk.slice(1).every(function (k) { return r.label.indexOf(k.replace(/(도|특별자치도)$/, '').slice(0, 2)) >= 0; }); }); if (ff.length) f = ff; }
      if (!f.length) return { st: 'none' };
      if (f.length > 1 && f[0].label.split(' ·')[0] !== f[1].label.split(' ·')[0] && !(f[0].v === 'kr')) return { st: 'many', list: f.slice(0, 5) };
      return { st: 'ok', v: f[0].v, label: f[0].label };
    }
    var parts = t.split(',').map(function (x) { return fold(x.trim()); }).filter(Boolean); if (!parts.length) return { st: 'none' };
    var city = parts[0], rest = parts.slice(1).map(function (r) { return ABBR[r] || r; });
    var okRest = function (w) { return rest.every(function (r) { var pv = fold(w[2]), co = fold(w[3]); return pv.indexOf(r) === 0 || co.indexOf(r) === 0 || pv.replace(/-do$/, '').indexOf(r) === 0 || (r === 'united states' && co.indexOf('united states') === 0); }); };
    var big = PLACES.filter(function (x) { return fold(x[2]) === city; });
    if (big.length && !rest.length) return { st: 'ok', v: big[0][0], label: plLabel(big[0]) };
    if (!WORLD) return { st: 'wait' };
    var c = [];
    for (var i = 0; i < WORLD.length; i++) { var w = WORLD[i]; if (w[1] === 1) continue; if ((fold(w[0]) === city || (w[1] && fold(w[1]) === city)) && okRest(w)) c.push(i); }
    if (!c.length) {   // 도시가 없으면 주 · 도 이름으로
      for (var j = 0; j < WORLD.length; j++) { var v = WORLD[j]; if (v[1] === 1 && fold(v[0]) === (ABBR[city] || city) && (!rest.length || rest.every(function (r) { return fold(v[3]).indexOf(r) === 0 || (r === 'united states' && fold(v[3]).indexOf('united states') === 0); }))) c.push(j); }
    }
    if (!c.length && rest.length) {   // 작은 도시라 목록에 없으면 적어 준 주 · 도로
      for (var k = 0; k < WORLD.length; k++) { var u = WORLD[k]; if (u[1] === 1 && fold(u[0]) === rest[0] && (rest.length < 2 || fold(u[3]).indexOf(rest[1]) === 0 || (rest[1] === 'united states' && fold(u[3]).indexOf('united states') === 0))) c.push(k); }
    }
    if (!c.length) return { st: 'none' };
    c.sort(function (a, b) { return WORLD[b][6] - WORLD[a][6]; });
    var mk = function (i) { var w = WORLD[i], prov = w[1] === 1, nm = worldName(w); return { v: { n: nm, z: w[4], x: w[5], k: 'w', i: i }, label: nm + (prov ? ' · ' + X('plProv') : '') + ' (' + utcTxt(w[4]) + ')' }; };
    var a = WORLD[c[0]], same = c.every(function (i) { return WORLD[i][4] === a[4] && Math.abs(WORLD[i][5] - a[5]) < 1; });
    if (c.length === 1 || same) { var r = mk(c[0]); return { st: 'ok', v: r.v, label: r.label }; }
    return { st: 'many', list: c.slice(0, 5).map(mk) };
  }
  function plShow(res) {   // 입력칸 밑 안내
    var msg = document.getElementById('plmsg'), many = document.getElementById('plmany'), lst = document.getElementById('pllist'), hv = document.getElementById('plv'); if (!msg) return;
    many.innerHTML = ''; many.hidden = true;
    if (res.st === 'ok') { hv.value = JSON.stringify(res.v); PLST.text = document.getElementById('pl').value; msg.className = 'small plok'; msg.textContent = '✓ ' + X('plOk', { place: res.label }); msg.hidden = false; lst.hidden = true; return; }
    hv.value = ''; PLST.text = null;
    if (res.st === 'many') { msg.className = 'small'; msg.textContent = X('plMany'); msg.hidden = false; PLSUG = res.list;
      many.innerHTML = res.list.map(function (r, i) { return '<button type="button" class="pill" data-plpick="' + i + '">' + esc(r.label) + '</button>'; }).join(''); many.hidden = false; return; }
    if (res.st === 'none') { PLST.tries++; msg.className = 'small plbad'; msg.textContent = X(PLST.tries >= 2 ? 'plNoneList' : 'plNone'); msg.hidden = false; if (PLST.tries >= 2) lst.hidden = false; }
  }
  function plCheck() {
    var el = document.getElementById('pl'); if (!el) return Promise.resolve(null);
    if (PLST.text != null && PLST.text === el.value) { try { return Promise.resolve(JSON.parse(document.getElementById('plv').value)); } catch (e) {} }
    var res = plResolve(el.value);
    if (res.st === 'wait') return (loadWorld() || Promise.resolve()).then(function () { return WORLD ? plCheck() : null; });
    plShow(res); return Promise.resolve(res.st === 'ok' ? res.v : null);
  }
  function plPick(i) { var r = PLSUG[i]; if (!r) return; var el = document.getElementById('pl'); el.value = r.label.replace(/ \(UTC[^)]*\)$/, ''); plShow({ st: 'ok', v: r.v, label: r.label }); }
  function plChosen() { var hv = document.getElementById('plv'); if (PLST.text == null || PLST.text !== document.getElementById('pl').value) return null; try { return JSON.parse(hv.value); } catch (e) { return null; } }
  document.addEventListener('focusin', function (e) { if (e.target && e.target.id === 'pl') loadWorld(); });
  document.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'pl') plCheck();
    if (e.target && e.target.id === 'pllist' && e.target.value) { var x = PLACES.filter(function (p) { return p[0] === e.target.value; })[0]; if (x) { document.getElementById('pl').value = S.lang === 'ko' ? x[1] : x[2]; plShow({ st: 'ok', v: x[0], label: plLabel(x) }); } }
  });
  document.addEventListener('input', function (e) { if (e.target && e.target.id === 'pl') { var m = document.getElementById('plmsg'); if (m && PLST.text !== e.target.value) m.hidden = true; } });
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-plpick]'); if (b) { e.preventDefault(); plPick(+b.dataset.plpick); } });

  function vStart() {
    return '<div class="wrap" style="padding-top:calc(24px + env(safe-area-inset-top,0px));gap:16px">' + (S.profiles.length || DOSA ? '<a class="back" href="#home" aria-label="back" style="margin-left:-12px"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></a>' : '<div class="row" style="justify-content:space-between"><div class="brand"><div class="seal">運</div><b>' + esc(U('app')) + '</b></div>' + langPill() + '</div>') +
      '<div><div style="font-size:12px;color:var(--red);font-weight:700;letter-spacing:1px">' + esc(DOSA ? DT().startK : U('startKicker')) + '</div><h1>' + esc(DOSA ? DT().startT : U('startTitle')) + '</h1><p class="small" style="font-size:13px;margin:6px 0 4px">' + esc(DOSA ? DT().startL : U('startLead')) + '</p><p style="margin:0;font-size:12.5px;line-height:1.6;color:var(--red);font-weight:700">' + esc(DOSA ? '' : U('startTag')) + '</p></div>' +
      '<form id="f" style="display:flex;flex-direction:column;gap:14px" novalidate>' +
      '<label class="f">' + esc(U('name')) + '<input class="in" id="nm" maxlength="20" placeholder="' + esc(U('namePh')) + '" required></label>' +
      '<div style="display:flex;flex-direction:column;gap:6px"><div class="row" style="justify-content:space-between"><label for="bd" style="font-size:13px;font-weight:700">' + esc(U('birth')) + '</label><div class="seg" role="group">' +
      '<button type="button" data-cal="solar" class="' + (F.cal === 'solar' ? 'on' : '') + '">' + esc(U('solar')) + '</button><button type="button" data-cal="lunar" class="' + (F.cal === 'lunar' && !F.leap ? 'on' : '') + '">' + esc(U('lunar')) + '</button><button type="button" data-cal="leap" class="' + (F.leap ? 'on' : '') + '">' + esc(U('leap')) + '</button></div></div>' +
      '<input class="in" id="bd" type="date" min="1900-01-01" max="2050-12-31" required></div>' +
      '<div style="display:flex;flex-direction:column;gap:6px"><label for="bt" style="font-size:13px;font-weight:700">' + esc(U('time')) + '</label><div class="row" style="gap:8px"><input class="in" id="bt" type="time" style="flex:1;min-width:0"><label style="display:flex;align-items:center;gap:6px;font-size:13px;color:var(--mute);white-space:nowrap"><input type="checkbox" id="tu" style="width:20px;height:20px">' + esc(U('timeUnknown')) + '</label></div><div class="small">' + esc(U('timeHint')) + '</div></div>' +
      '<div style="display:flex;flex-direction:column;gap:6px"><div style="font-size:13px;font-weight:700">' + esc(U('gender')) + '</div><div class="two"><button type="button" class="choice' + (F.gender === 'F' ? ' on' : '') + '" data-g="F">' + esc(U('female')) + '</button><button type="button" class="choice' + (F.gender === 'M' ? ' on' : '') + '" data-g="M">' + esc(U('male')) + '</button></div></div>' +
      '<div style="display:flex;flex-direction:column;gap:6px"><label for="pl" style="font-size:13px;font-weight:700">' + esc(U('place')) + '</label>' +
      '<span class="small" style="line-height:1.6">' + esc(X('placeAsk')) + '</span>' +
      '<input class="in" id="pl" autocomplete="off" spellcheck="false" placeholder="' + esc(X('placePh')) + '" value="' + esc(S.lang === 'ko' ? '대한민국' : '') + '"><input type="hidden" id="plv" value="">' +
      '<div id="plmsg" class="small" hidden></div><div id="plmany" class="plmany" hidden></div>' +
      '<select class="in" id="pllist" hidden><option value="">' + esc(X('plListPick')) + '</option>' + PLACES.map(function (x) { return '<option value="' + x[0] + '">' + esc(plLabel(x)) + '</option>'; }).join('') + '</select></div>' +
      '<div class="small" id="err" style="color:var(--red)" hidden>' + esc(U('errDate')) + '</div>' +
      '<button class="btn" type="submit">' + esc(DOSA ? DT().startBtn : U('build')) + '</button><p class="note" style="padding:0">' + esc(U('privacy')) + '</p></form></div>';
  }
  function submitStart(e) {
    e.preventDefault();
    var plv = plChosen();
    if (plv == null) { var btn = e.target.querySelector('[type=submit]'); if (btn) btn.disabled = true; plCheck().then(function (v) { if (btn) btn.disabled = false; if (v != null) submitStart(e); else { var pe = document.getElementById('pl'); if (pe) pe.focus(); } }); return; }
    var nm = document.getElementById('nm').value.trim(), bd = document.getElementById('bd').value, bt = document.getElementById('bt').value, tu = document.getElementById('tu').checked;
    var err = document.getElementById('err'); err.textContent = U('errDate');
    // 2026-12-17 아이폰에서 막힘 → 날짜 · 시간을 너그럽게 읽고, 그래도 안 되면 무엇이 문제인지 작게 보여 줍니다
    var md = /(\d{4})\D+(\d{1,2})\D+(\d{1,2})/.exec(bd || '');
    if (!nm) { err.textContent = U('errDate') + ' (' + U('name') + ')'; err.hidden = false; return; }
    if (!md) { err.textContent = U('errDate') + (bd ? ' [' + bd + ']' : ''); err.hidden = false; return; }
    var a = [+md[1], +md[2], +md[3]], hh = null, mm = null;
    if (!tu && bt) { var b = /(\d{1,2})\D+(\d{2})/.exec(bt); if (b) { hh = +b[1]; mm = +b[2]; } }
    var p = { id: 'p' + Date.now().toString(36), name: nm, y: a[0], m: a[1], d: a[2], hh: hh, mm: mm, cal: F.cal === 'solar' ? 'solar' : 'lunar', leap: F.leap, gender: F.gender, place: plv };
    try { chartOf(p); } catch (x) { err.textContent = U('errDate') + ' {' + String(x && x.message || x).slice(0, 80) + '}'; err.hidden = false; return; }
    S.profiles.push(p); if (R.q === 'gung' && S.active) { G.other = p.id; save(); location.hash = '#gung'; return; } S.active = p.id; save();
    var back = DOSA && ls('kf_dback'); if (back) { ls('kf_dback', ''); location.hash = back; return; } location.hash = '#home';
  }

  /* ── 행운의 번호 · 이사 방향 · 삼재 ── */
  var LOTTO_IN_APP = false;   // 애플 승인 뒤 true — 앱에서도 10줄 무료(묶음 구매는 웹만)
  function X(k, vars) { var a = [TX().extra, (window.KF_TXT.en || {}).extra, (window.KF_TXT.ko || {}).extra]; for (var i = 0; i < 3; i++) if (a[i] && a[i][k] != null) return fill(a[i][k], vars); return k; }
  function qv(k) { var m = new RegExp('(?:^|&)' + k + '=([^&]*)').exec(R.q || ''); return m ? decodeURIComponent(m[1]) : null; }
  function paidAny() { var e = S.ent || {}; if (PRO || isSub() || (e.saju || []).length || (e.lot || []).length) return true;
    var has = function (o) { return Object.keys(o || {}).some(function (k) { return (o[k] || []).length; }); }; return has(e.toj) || has(e.move); }
  function hasMove(p, Y) { var a = (S.ent.move || {})[Y] || []; return subOn(p) || a.indexOf(bkey(p)) >= 0; }
  function lottoOn() { return !IN_APP || LOTTO_IN_APP; }
  var LDEF = { ko: 0, ja: 6, de: 3, fr: 3, es: 3 };
  function balls(s) { var b = function (n, k) { return '<span class="ball' + (k ? ' bn' : '') + '" data-e="' + KF_LOTTO.elOf(n) + '">' + n + '</span>'; };
    return '<span class="balls">' + s.main.map(function (n) { return b(n); }).join('') + (s.bonus ? '<i>+</i>' + s.bonus.map(function (n) { return b(n, 1); }).join('') : '') + '</span>'; }
  function lrows(arr) { return '<div class="lrows">' + arr.map(function (s, i) { return '<div class="lrow"><span class="ln">' + (i + 1) + '</span>' + balls(s) + '</div>'; }).join('') + '</div>'; }
  function vLotto() {
    var p = prof(); if (!p) return vStart(); if (!lottoOn()) return vHome();
    var c = chartOf(p), L = S.lang, d = D(), t = todayYMD(), q = qv('g'), saved = ls('kf_lg');
    var gi = q != null ? +q : saved != null ? +saved : LDEF[L] != null ? LDEF[L] : 1; if (!(gi >= 0 && gi < KF_LOTTO.GAMES.length)) gi = 0; ls('kf_lg', gi);
    var g = KF_LOTTO.GAMES[gi], gname = g.flag + ' ' + KF_LOTTO.name(gi, L), le = KF_LOTTO.luckEls(c), paid = paidAny();
    var DG = { 0: '3·8', 1: '2·7', 2: '5·0', 3: '4·9', 4: '1·6' };
    var chips = KF_LOTTO.GAMES.map(function (x, i) { return '<a class="yr' + (i === gi ? ' on' : '') + '" href="#lotto?g=' + i + '">' + x.flag + ' ' + esc(KF_LOTTO.name(i, L)) + '</a>'; }).join('');
    var packs = (S.ent.lot || []).filter(function (x) { return x.bkey === bkey(p) && x.g === gi; }), oid = qv('o');
    var open = packs.filter(function (x) { return x.oid === oid; })[0];
    var head = function (n) { return '<div class="phead"><b class="serif">' + esc(X('lotPrintH', { name: p.name, game: gname })) + '</b><span class="small">' + X('lotPrintS', { date: dateLine(t) }) + (n ? ' · ' + n : '') + '</span></div>'; };
    var why = '<p class="small" style="line-height:1.7;margin:0">' + esc(X('lotWhy', { name: p.name, e1: d.elName[le[0]], e2: d.elName[le[1]], d: DG[le[0]] + ' · ' + DG[le[1]] })) + '</p>';
    var main;
    if (open) {
      var n = +open.p.slice(3), arr = KF_LOTTO.sets(c, gi, n, open.oid);
      main = '<section class="card p1 lotsheet' + (n > 50 ? ' n100' : ' n50') + '">' + head(X('lotPack', { n: n })) + lrows(arr) + '<p class="pnote">' + esc(X('lotNote')) + '</p></section>' +
        '<a class="btn ghost noprint" href="#lotto?g=' + gi + '">' + esc(X('lotClose')) + '</a>';
    } else {
      main = '<section class="card p1 lotsheet n10">' + head() + '<h2 style="font-size:16px;margin:6px 0">' + esc(X('lotToday', { n: paid ? 10 : 1 })) + '</h2>' + why +
        lrows(KF_LOTTO.sets(c, gi, paid ? 10 : 1, bkey(p) + '|' + todayStr())) + '<p class="pnote">' + esc(X('lotNote')) + '</p></section>' +
        (paid ? '' : '<section class="card" style="display:flex;flex-direction:column;gap:10px;border:2px solid var(--gold)"><b>' + esc(X('lotFreeLock')) + '</b><span class="small">' + esc(X('lotFreeLockS')) + '</span>' + payBtn(p, U('subscribeAll')) + '</section>');
    }
    var mine = packs.length ? '<section class="list"><h2 style="font-size:16px">' + esc(X('lotMine')) + '</h2>' + packs.map(function (x) {
      var on = open && x.oid === open.oid;
      return '<a class="item" href="#lotto?g=' + gi + (on ? '' : '&o=' + encodeURIComponent(x.oid)) + '" style="display:flex;justify-content:space-between;color:var(--ink)"><span><b>' + esc(X('lotPack', { n: x.p.slice(3) })) + '</b> <span class="small">' + esc(String(x.at || '').slice(0, 10)) + '</span></span><b style="color:var(--red)">' + esc(X(on ? 'lotClose' : 'lotOpen')) + '</b></a>'; }).join('') + '</section>' : '';
    var shop = IN_APP ? '' : '<section class="card noprint" style="display:flex;flex-direction:column;gap:10px"><b>' + esc(X('lotMore')) + '</b>' +
      ['lot50', 'lot100'].map(function (k) { return '<button class="item row" data-buylot="' + k + '" style="justify-content:space-between;text-align:left;width:100%;font:inherit;color:var(--ink)"><span><b>' + esc(X('lotPack', { n: k.slice(3) })) + '</b><br><span class="small">' + esc(X('lotPackS', { n: k.slice(3) })) + '</span></span><b class="serif" data-price="' + k + '" style="color:var(--red)">—</b></button>'; }).join('') + '</section>';
    return bar(X('tLotto'), esc(gname) + ' · ' + esc(p.name)) + '<div class="wrap" style="padding-top:8px"><div class="small noprint" style="margin-bottom:-6px">' + esc(X('lotGame')) + '</div><nav class="yrs wrapc noprint">' + chips + '</nav>' + main + mine + shop + '</div>' + tab('home');
  }

  // 나침반: 북이 위, 8방향 — 좋음(초록) · 보통 · 피함(붉음)
  function compass(M, show, dn, xs) {
    var cx = 150, cy = 150, R1 = 138, R0 = 54, o = '<svg viewBox="0 0 300 300" width="100%" style="max-width:300px" role="img" aria-label="compass">';
    var pt = function (r, a) { a = (a - 90) * Math.PI / 180; return (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1); };
    KF_MOVE.DIRS.forEach(function (dd, i) {
      var a = i * 45, j = M.dirs[dd], lv = show(dd);
      var fillc = lv === 0 ? 'var(--wood-bg)' : lv === 2 ? 'var(--fire-bg)' : 'var(--card)', ink = lv === 0 ? 'var(--wood)' : lv === 2 ? 'var(--red)' : 'var(--mute)';
      o += '<path d="M' + pt(R0, a - 22.5) + ' L' + pt(R1, a - 22.5) + ' A' + R1 + ' ' + R1 + ' 0 0 1 ' + pt(R1, a + 22.5) + ' L' + pt(R0, a + 22.5) + ' A' + R0 + ' ' + R0 + ' 0 0 0 ' + pt(R0, a - 22.5) + 'Z" style="fill:' + fillc + ';stroke:var(--line2)" stroke-width="1"/>';
      var p1 = pt(112, a).split(' '), p2 = pt(80, a).split(' ');
      o += '<text x="' + p1[0] + '" y="' + p1[1] + '" text-anchor="middle" dominant-baseline="middle" style="fill:' + ink + ';font:700 ' + (dn[dd].length > 6 ? 10.5 : 14) + 'px var(--sans)">' + esc(dn[dd]) + '</text>';
      o += '<text x="' + p2[0] + '" y="' + p2[1] + '" text-anchor="middle" dominant-baseline="middle" style="fill:var(--ink);font:900 15px var(--serif)">' + esc(xs[j.star].slice(0, 2)) + '</text>';
    });
    o += '<circle cx="150" cy="150" r="' + (R0 - 4) + '" style="fill:var(--inkbg)"/><text x="150" y="150" text-anchor="middle" dominant-baseline="middle" style="fill:var(--gold);font:900 18px var(--serif)">' + esc(xs[M.center].slice(0, 2)) + '</text>';
    return o + '</svg>';
  }
  function moveCtx(p) {
    var c = chartOf(p), by = c.solar.y; if (c.utc < KF.jieOf(by)[1]) by -= 1;
    return { c: c, me: KF_MOVE.star(by) };
  }
  function samjaeCard(c, Y) {
    var b = c.pillars.year.b, k = KF_MOVE.samjae(b, Y), an = (TX().ddi || {}).animals || X('animals'), y0 = k >= 0 ? Y - k : Y;
    if (k < 0) { while (KF_MOVE.samjae(b, y0) !== 0) y0++; }
    var sy = [y0, y0 + 1, y0 + 2], sb = sy.map(function (yy) { return KF.BRANCHES[((yy - 4) % 12 + 12) % 12]; }), s0 = ((y0 - 4) % 12 + 12) % 12;
    var grp = [6, 10, 14].map(function (i) { return KF.BRANCHES[(s0 + i) % 12]; }).join('');   // 申子辰 · 亥卯未 · 寅午戌 · 巳酉丑
    return '<section class="card" style="display:flex;flex-direction:column;gap:8px' + (k >= 0 ? ';border:2px solid var(--red)' : '') + '"><div class="row" style="justify-content:space-between"><h2 style="font-size:16px">' + esc(X('tSamjae')) + ' · ' + Y + '</h2><b class="serif" style="color:' + (k >= 0 ? 'var(--red)' : 'var(--wood)') + '">' + esc(k >= 0 ? X('samjaeIn')[k] : X('samjaeNo')) + '</b></div>' +
      '<p class="small" style="margin:0;line-height:1.7">' + esc(X('samjaeWhy', { br: an[b], grp: grp, a: sy[0] + '(' + sb[0] + ')', b: sy[1] + '(' + sb[1] + ')', c: sy[2] + '(' + sb[2] + ')' })) + '</p>' +
      (k >= 0 ? '<p style="margin:0;font-size:14px;line-height:1.7">' + esc(X('samjaeTip')[k]) + '</p>' : '<p class="small" style="margin:0">' + esc(X('samjaeNext', { y: y0 })) + '</p>') + '</section>';
  }
  function vMove() {
    var p = prof(); if (!p) return vStart();
    var t = todayYMD(), Y0 = KF_MOVE.ipchunYear(t.y, t.m, t.d), Y = +qv('y') === Y0 + 1 ? Y0 + 1 : Y0;
    var mc = moveCtx(p), c = mc.c, me = mc.me, M = KF_MOVE.year(Y, me), open = hasMove(p, Y), xs = X('stars'), dn = X('dirs'), W = X('why'), an = X('animals'), lvT = X('lv');
    var COMMON = ['ohwang', 'amgeom', 'pa', 'daejang', 'samsal'];
    var vars = function (j) { return { me: xs[me], st: xs[j.star], br: KF.BRANCHES[M.yb] + '·' + an[M.yb] }; };
    var picker = '<nav class="yrs noprint">' + [Y0, Y0 + 1].map(function (yy) { return '<a class="yr' + (yy === Y ? ' on' : '') + '" href="#move' + (yy === Y0 ? '' : '?y=' + yy) + '">' + yy + '</a>'; }).join('') + '</nav>';
    var common = KF_MOVE.DIRS.filter(function (dd) { return M.dirs[dd].bad.some(function (b) { return COMMON.indexOf(b) >= 0; }); }).map(function (dd) {
      return '<div class="mvrow"><b class="mvd bad">' + esc(dn[dd]) + '</b><div>' + M.dirs[dd].bad.filter(function (b) { return COMMON.indexOf(b) >= 0; }).map(function (b) { return '<div>' + esc(fill(W[b], vars(M.dirs[dd]))) + '</div>'; }).join('') + mvPlace(p, dd, false) + '</div></div>'; }).join('');
    var head = '<div class="phead"><b class="serif">' + esc(X('mvPrintH', { name: p.name, y: Y })) + '</b><span class="small">' + dateLine(t) + ' · KoreanFortune</span></div>';
    var top = '<div class="mvtop"><div class="svgwrap mvc">' + compass(M, function (dd) { return open ? M.dirs[dd].level : (M.dirs[dd].bad.some(function (b) { return COMMON.indexOf(b) >= 0; }) ? 2 : 1); }, dn, xs) + '</div>' +
      '<div class="mvme"><b>' + esc(X('mvMe', { name: p.name, star: xs[me] })) + '</b><p class="small" style="margin:4px 0 0;line-height:1.6">' + esc(X('mvMeWhy')) + '</p><p class="small" style="margin:4px 0 0">' + esc(X('mvYearS', { y: Y })) + '</p></div></div>';
    var body;
    if (!open) {
      body = mvBase(p) + '<section class="card"><h2 style="font-size:16px">' + esc(X('mvCommon')) + '</h2><p class="small" style="margin:2px 0 8px">' + esc(X('mvCommonS')) + '</p>' + common + '</section>';
    } else {
      var order = KF_MOVE.DIRS.slice().sort(function (a, b) { var A = M.dirs[a], B = M.dirs[b]; return A.level - B.level || (B.good.indexOf('saenggi') >= 0) - (A.good.indexOf('saenggi') >= 0); });
      var rows = order.map(function (dd) { var j = M.dirs[dd], v = vars(j), rs = j.bad.map(function (b) { return W[b]; });
        if (!j.bad.length) rs = rs.concat(j.good.length ? j.good.map(function (g) { return W[g]; }) : [W.clash]);
        var eff = j.level === 0 ? '<div class="eff">→ ' + esc(X('starEff')[j.star]) + '</div>' : '';
        return '<div class="mvrow"><b class="mvd ' + ['good', 'mid', 'bad'][j.level] + '">' + esc(dn[dd]) + '<small>' + esc(lvT[j.level]) + '</small></b><div>' + rs.map(function (r) { return '<div>' + esc(fill(r, v)) + '</div>'; }).join('') + eff + mvPlace(p, dd, true) + '</div></div>'; }).join('');
      var best = order.filter(function (dd) { return M.dirs[dd].level === 0; });
      var ms = KF_MOVE.months(Y, me), mrow = ms.map(function (m) {
        var ok = KF_MOVE.DIRS.filter(function (dd) { var j = m.dirs[dd]; return j.good.length && !j.bad.length && !M.dirs[dd].bad.length; });
        // 절기 달: 寅月은 입춘부터 — 달 이름 밑에 서기 날짜
        var rg = '', rs = '';
        try { var J0 = m.idx < 11 ? KF.jieOf(Y)[m.idx + 1] : KF.jieOf(Y + 1)[0], J1 = m.idx < 10 ? KF.jieOf(Y)[m.idx + 2] : KF.jieOf(Y + 1)[m.idx === 10 ? 0 : 1];
          var kd = function (ms0) { var t = new Date(ms0 + 9 * 36e5); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() }; }, a = kd(J0), b = kd(J1 - 864e5);
          rg = X('tojRange', { a: X('ymd', a), b: X('ymd', b) }); rs = X('md', a) + '~' + X('md', b); } catch (e) {}
        return '<div class="mm"><b>' + KF.BRANCHES[(m.idx + 2) % 12] + '月</b><span>' + (ok.length ? ok.map(function (dd) { return esc(dn[dd]) + (M.dirs[dd].level === 0 ? '★' : ''); }).join(' · ') : '—') + '</span>' +
          (rg ? '<small class="mmr-l">' + esc(rg) + '</small><small class="mmr-s">' + esc(rs) + '</small>' : '') + '</div>'; }).join('');
      // 앞으로 90일: 손 없는 날 + 띠·일주와 부딪지 않음 + 그날 기운
      var days = [], base = Date.UTC(t.y, t.m - 1, t.d);
      for (var i = 1; i <= 90; i++) {
        var dt = new Date(base + i * 864e5), y = dt.getUTCFullYear(), m = dt.getUTCMonth() + 1, dd = dt.getUTCDate(), l;
        try { l = KF.solarToLunar(y, m, dd); } catch (e) { continue; }
        if ([9, 10, 19, 20, 29, 30].indexOf(l.d) < 0) continue;
        var r = KF.daily(c, y, m, dd), pb = r.pillar.b, md = function (a, n) { return ((a % n) + n) % n; };
        if (md(pb - c.pillars.year.b, 12) === 6 || md(pb - c.pillars.day.b, 12) === 6) continue;
        days.push({ y: y, m: m, d: dd, wd: (dt.getUTCDay() + 6) % 7, l: l, s: r.scores.total, mb: KF.monthPillarAt(y, m, dd).b });
      }
      days = days.sort(function (a, b) { return b.s - a.s; }).slice(0, 8).sort(function (a, b) { return (a.y * 400 + a.m * 31 + a.d) - (b.y * 400 + b.m * 31 + b.d); });
      var drow = days.map(function (x) {
        var yy = KF_MOVE.ipchunYear(x.y, x.m, x.d), YM = KF_MOVE.year(yy, me), mo = KF_MOVE.months(yy, me)[((x.mb - 2) % 12 + 12) % 12];
        var ok = KF_MOVE.DIRS.filter(function (k) { var j = mo.dirs[k]; return j.good.length && !j.bad.length && !YM.dirs[k].bad.length; }).map(function (k) { return dn[k]; });
        return '<div class="dd"><b>' + dateLine({ y: x.y, m: x.m, d: x.d, wd: x.wd }) + '</b><span class="small">' + esc(X('mvLunar', { m: x.l.m, d: x.l.d })) + ' · ' + esc(X('mvSon')) + ' · ' + esc(X('mvScore', { s: x.s })) + '</span><span class="small">' + esc(X('mvDayDirs', { d: ok.length ? ok.join(' · ') : '—' })) + '</span></div>'; }).join('');
      body = mvBase(p) + '<section class="card mvbest"><h2 style="font-size:16px">' + esc(X('mvBest')) + ' · <span style="color:var(--wood)">' + (best.length ? best.map(function (dd) { return esc(dn[dd]); }).join(' · ') : '—') + '</span></h2>' + (best.length ? '' : '<p class="small">' + esc(X('mvNone')) + '</p>') + '</section>' +
        '<section class="card"><h2 style="font-size:16px;margin-bottom:6px">' + esc(X('mvPersonal')) + '</h2>' + rows + '</section>' +
        '<section class="card"><h2 style="font-size:16px">' + esc(X('mvMonths')) + '</h2><p class="small" style="margin:2px 0 8px">' + esc(X('mvMonthsS')) + '</p><div class="mms">' + mrow + '</div></section>' +
        '<section class="card"><h2 style="font-size:16px">' + esc(X('mvDays')) + '</h2><p class="small" style="margin:2px 0 8px">' + esc(X('mvDaysS', { name: p.name })) + '</p><div class="dds">' + drow + '</div></section>';
    }
    var lock = open ? '' : '<section class="card noprint" style="display:flex;flex-direction:column;gap:10px;border:2px solid var(--gold)"><b>' + esc(X('mvLock')) + '</b><span class="small">' + esc(X('mvLockS')) + '</span>' +
      payBtn(p, U('subscribeAll')) + (IN_APP ? '' : '<button class="btn line" data-buymove="' + Y + '">' + esc(X('mvBuy', { y: Y })) + ' · <span data-price="move">—</span></button>') + '</section>';
    return bar(X('mvYear', { y: Y }), esc(p.name)) + '<div class="wrap" style="padding-top:8px">' + picker +
      '<div class="p1 mvsheet">' + head + top + body + '<p class="pnote">' + esc(X('mvNote')) + '</p></div>' + lock + '<div class="noprint">' + samjaeCard(c, Y0) + '</div></div>' + tab('home');
  }


  /* ── 분야별 운세: 연애 · 사업 · 시험 · 건강 · 재물 · 가족 ──
     하루 점수 + 한 줄은 무료 · 하루 자세히 · 이번 주 · 올해는 이용권 */
  var A6K = ['love', 'business', 'exam', 'health', 'money', 'family'];
  function A6() { return TX().area6 || (window.KF_TXT.ko || {}).area6; }
  function a6t(a, k, vars) { var t = (A6().ui || {})[k]; if (t == null) t = ((window.KF_TXT.ko.area6 || {}).ui || {})[k]; return fill(t == null ? k : t, vars); }
  function a6q() {
    var q = R.q || '', g = function (k) { var m = new RegExp('(?:^|&)' + k + '=([^&]*)').exec(q); return m ? decodeURIComponent(m[1]) : ''; };
    var k = g('k'), per = g('p'), d = g('d'), t = todayYMD(), dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d), dt = dm ? { y: +dm[1], m: +dm[2], d: +dm[3] } : { y: t.y, m: t.m, d: t.d };
    if (dm) { var cd = new Date(Date.UTC(dt.y, dt.m - 1, dt.d)); if (isNaN(cd) || cd.getUTCDate() !== dt.d || dt.y < 1900 || dt.y > 2100) dt = { y: t.y, m: t.m, d: t.d }; }
    return { k: A6K.indexOf(k) >= 0 ? k : 'love', p: ['day', 'week', 'year'].indexOf(per) >= 0 ? per : 'day', d: dt };
  }
  function ymdStr(o) { return o.y + '-' + ('0' + o.m).slice(-2) + '-' + ('0' + o.d).slice(-2); }
  function addDay(o, n) { var x = new Date(Date.UTC(o.y, o.m - 1, o.d) + n * 864e5); return { y: x.getUTCFullYear(), m: x.getUTCMonth() + 1, d: x.getUTCDate() }; }
  function a6href(k, per, d) { return '#area?k=' + k + '&p=' + per + (d && ymdStr(d) !== todayStr() ? '&d=' + ymdStr(d) : ''); }
  function a6rel(r) { return r.chung ? 'chung' : r.hap ? 'hap' : r.dohwa ? 'dohwa' : 'plain'; }
  function a6lock(p, a, kind) {
    var A = A6(), nm = A.names[a], items = (A.ui.lockItems || []).map(function (x) { return '<div class="item">🔒 ' + esc(fill(x, { area: nm })) + '</div>'; }).join('');
    return '<section class="card" style="display:flex;flex-direction:column;gap:10px;border:2px solid var(--gold)"><b style="font-size:14.5px;line-height:1.6">' + esc(a6t(a, kind, { area: nm })) + '</b>' + items + payBtn(p, U('subscribeAll')) + '</section>';
  }
  function a6grid(r, d, cur, per) {   // 여섯 분야 한눈에
    var A = A6();
    return '<div class="a6g">' + A6K.map(function (k) { var v = r.scores[k];
      return '<a href="' + a6href(k, per || 'day', d) + '" class="' + (k === cur ? 'on' : '') + '"' + (k === cur ? ' aria-current="true"' : '') + '><i>' + A.han[k] + '</i><small>' + esc(A.names[k]) + '</small><b>' + v + '</b></a>'; }).join('') + '</div>';
  }
  function vArea() {
    var p = prof(), c = chartOf(p), q = a6q(), a = q.k, A = A6(), nm = A.names[a], locked = !subOn(p), t = todayYMD();
    var tabs = '<div class="seg" role="tablist" style="margin-top:2px">' + ['day', 'week', 'year'].map(function (x) { return '<a role="tab" href="' + a6href(a, x, q.d) + '" class="' + (x === q.p ? 'on' : '') + '"' + (x === q.p ? ' aria-selected="true"' : '') + '>' + esc(A.tabs[x]) + '</a>'; }).join('') + '</div>';
    var tomorrow = addDay(t, 1), isT = ymdStr(q.d) === todayStr(), isTm = ymdStr(q.d) === ymdStr(tomorrow);
    var dayName = isT ? a6t(a, 'today') : isTm ? a6t(a, 'tomorrow') : '';
    var dnav = '<div class="a6d"><a href="' + a6href(a, q.p, addDay(q.d, q.p === 'week' ? -7 : -1)) + '" aria-label="' + esc(a6t(a, 'prev')) + '">◀</a>' +
      '<label><span class="small">' + esc(a6t(a, 'pickDay')) + '</span><input type="date" id="a6d" value="' + ymdStr(q.d) + '" min="1950-01-01" max="2100-12-31"></label>' +
      '<a href="' + a6href(a, q.p, addDay(q.d, q.p === 'week' ? 7 : 1)) + '" aria-label="' + esc(a6t(a, 'next')) + '">▶</a></div>' +
      '<div class="yrs wrapc"><a class="yr' + (isT ? ' on' : '') + '" href="' + a6href(a, q.p, t) + '">' + esc(a6t(a, 'today')) + '</a><a class="yr' + (isTm ? ' on' : '') + '" href="' + a6href(a, q.p, tomorrow) + '">' + esc(a6t(a, 'tomorrow')) + '</a></div>';
    var r = KF.daily(c, q.d.y, q.d.m, q.d.d), body = '', sub = '';
    var wdOf = function (o) { return (new Date(Date.UTC(o.y, o.m - 1, o.d)).getUTCDay() + 6) % 7; };
    if (q.p === 'day') {
      var v = r.scores[a], tx = A.ten[a][r.tenS], dl = U('dateFmt', { y: q.d.y, m: q.d.m, d: q.d.d, wd: U('wdFull')[wdOf(q.d)] });
      sub = esc(dl) + ' · <span class="serif">' + r.pillar.txt + '</span> · ' + esc(p.name);
      body = dnav + '<section class="dark" style="display:flex;gap:16px;align-items:center"><div class="a6s"><span class="serif">' + A.han[a] + '</span><b>' + v + '</b><small>' + esc(nm) + '</small></div>' +
        '<div style="flex:1;min-width:0"><div class="mut" style="font-size:12px">' + esc((dayName ? dayName + ' · ' : '') + a6t(a, 'freeLine')) + '</div><div class="lead" style="font-size:17px">' + esc(tx.h) + '</div></div></section>' +
        (isT ? '' : '<p class="small" style="margin:-4px 2px 0">※ ' + esc(a6t(a, 'dayNote', { d: dl })) + '</p>') +
        (locked ? a6lock(p, a, 'lockDay') :
          '<article class="story"><h2 style="margin-bottom:10px">' + esc(nm + ' · ' + a6t(a, 'detail')) + '</h2><p>' + esc(tx.b) + '</p><p><b>' + esc(A.band[a][band(v)]) + '</b></p></article>' +
          '<section class="card" style="display:flex;flex-direction:column;gap:10px"><div style="font-size:14.5px;line-height:1.75"><b style="color:var(--indigoT)">' + esc(a6t(a, 'why')) + '</b> · ' + esc(A.rel[a6rel(r)][a]) + '</div>' +
          '<div style="font-size:14.5px;line-height:1.75"><b style="color:var(--wood)">' + esc(a6t(a, 'tip')) + '</b> · ' + esc(tx.t) + '</div></section>') +
        '<section class="card" style="display:flex;flex-direction:column;gap:8px"><h2 style="font-size:16px">' + esc(a6t(a, 'other')) + '</h2>' + a6grid(r, q.d, a) + '</section>';
    } else if (q.p === 'week') {
      var w = KF.weekly(c, q.d.y, q.d.m, q.d.d), s0 = w[0].date, s6 = w[6].date, d = D();
      sub = s0.m + '.' + s0.d + ' ~ ' + s6.m + '.' + s6.d + ' · ' + esc(p.name);
      var wnav = '<div class="a6d"><a href="' + a6href(a, 'week', addDay(q.d, -7)) + '" aria-label="' + esc(a6t(a, 'prev')) + '">◀</a><label><span class="small">' + esc(A.tabs.week) + '</span><b>' + s0.m + '.' + s0.d + ' ~ ' + s6.m + '.' + s6.d + '</b></label><a href="' + a6href(a, 'week', addDay(q.d, 7)) + '" aria-label="' + esc(a6t(a, 'next')) + '">▶</a></div>';
      if (locked) body = wnav + a6lock(p, a, 'lockWeek');
      else {
        var vals = w.map(function (x) { return x.scores[a]; }), hi = vals.indexOf(Math.max.apply(null, vals)), lo = vals.indexOf(Math.min.apply(null, vals));
        var line = Math.max.apply(null, vals) - Math.min.apply(null, vals) < 8 ? a6t(a, 'weekFlat', { area: nm }) : a6t(a, 'weekLine', { area: nm, best: (A.ui.wd || U('wdFull'))[hi], worst: (A.ui.wd || U('wdFull'))[lo] });
        var ti = ymdStr(t), items = w.map(function (x, i) { var cls = i === hi ? 'item hl' : i === lo ? 'item low' : 'item', isNow = ymdStr(x.date) === ti;
          return '<a class="' + cls + '" href="' + a6href(a, 'day', x.date) + '" style="color:var(--ink);display:block"><div class="row" style="align-items:flex-start"><b style="min-width:64px' + (i === hi ? ';color:var(--red)' : '') + '">' + esc(d.wd[i]) + ' ' + vals[i] + (isNow ? ' ·' : '') + '</b><span>' + esc(A.ten[a][x.tenS].h) + '</span></div></a>'; }).join('');
        body = wnav + '<section class="dark"><div class="mut" style="font-size:12px">' + esc(nm + ' · ' + A.tabs.week) + '</div><p style="margin:8px 0 0;font-size:14.5px;line-height:1.8">' + esc(line) + '</p></section>' +
          '<section class="card svgwrap" style="padding:14px 6px 6px">' + lineChart(vals, d.wd, w.map(function (x) { return x.date.m + '.' + x.date.d; }), hi) + '</section><section class="list">' + items + '</section>';
      }
    } else {
      var Y = q.d.y, yr = KF.yearly(c, Y);
      sub = Y + ' · <span class="serif">' + yr.pillar.txt + '</span> · ' + esc(p.name);
      var ynav = '<div class="a6d"><a href="' + a6href(a, 'year', { y: Y - 1, m: 6, d: 15 }) + '" aria-label="' + esc(a6t(a, 'prev')) + '">◀</a><label><span class="small">' + esc(A.tabs.year) + '</span><b>' + Y + '</b></label><a href="' + a6href(a, 'year', { y: Y + 1, m: 6, d: 15 }) + '" aria-label="' + esc(a6t(a, 'next')) + '">▶</a></div>';
      if (locked) body = ynav + a6lock(p, a, 'lockYear');
      else {
        var ms = []; for (var m = 1; m <= 12; m++) ms.push(KF.areaScores(c, KF.monthPillarAt(Y, m, 15), 'm' + Y + m + c.pillars.day.txt).scores[a]);
        var mh = ms.indexOf(Math.max.apply(null, ms)), ml = ms.indexOf(Math.min.apply(null, ms)), nowM = Y === t.y ? t.m - 1 : -1;
        var yv = yr.scores[a], ytx = (A.year || {})[a] ? A.year[a][yr.tenS] : A.ten[a][yr.tenS], yb = (A.yband || A.band)[a][band(yv)];
        body = ynav + '<section class="dark" style="display:flex;gap:16px;align-items:center"><div class="a6s"><span class="serif">' + A.han[a] + '</span><b>' + yv + '</b><small>' + Y + '</small></div><div style="flex:1;min-width:0"><div class="mut" style="font-size:12px">' + esc(a6t(a, 'yearLine', { y: Y, gz: yr.pillar.ko, area: nm })) + '</div><div class="lead" style="font-size:17px">' + esc(ytx.h) + '</div></div></section>' +
          '<article class="story"><p><b>' + esc(yb) + '</b></p><p>' + esc(ytx.b) + '</p><p class="small">' + esc((A.yearIntro || {})[a] || '') + '</p></article>' +
          '<section class="card svgwrap" style="flex-direction:column;padding:14px 6px 10px"><h2 style="font-size:16px;margin:0 8px 6px">' + esc(a6t(a, 'monthsTitle')) + '</h2>' +
          bars(ms, ms.map(function (x, i) { return String(i + 1); }), null, mh, ml, nowM) + '</section>' +
          '<section class="two"><div class="item hl"><b style="color:var(--red)">' + esc(a6t(a, 'bestMonth')) + '</b><br>' + esc(a6t(a, 'month', { m: mh + 1 })) + ' · ' + ms[mh] + '</div><div class="item low"><b>' + esc(a6t(a, 'careMonth')) + '</b><br>' + esc(a6t(a, 'month', { m: ml + 1 })) + ' · ' + ms[ml] + '</div></section>' +
          '';
      }
    }
    var chips = '<nav class="yrs" aria-label="' + esc(A.title) + '">' + A6K.map(function (k) { return '<a class="yr' + (k === a ? ' on' : '') + '" href="' + a6href(k, q.p, q.d) + '"' + (k === a ? ' aria-current="true"' : '') + '>' + esc(A.names[k]) + '</a>'; }).join('') + '</nav>';
    return bar(nm, sub) + '<div class="wrap" style="padding-top:8px">' + chips + tabs + body + '<p class="note">' + esc(D().note) + '</p></div>' + tab('home');
  }
  document.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'a6d' && /^\d{4}-\d{2}-\d{2}$/.test(e.target.value)) { var q = a6q(), v = e.target.value.split('-'); location.hash = a6href(q.k, q.p === 'year' ? 'day' : q.p, { y: +v[0], m: +v[1], d: +v[2] }).slice(1); }
  });


  /* ── 띠별 운세 ── 오늘 열두 띠 점수 + 한 줄은 무료 · 띠별 자세히 · 올해는 이용권 */
  function DD() { return TX().ddi || (window.KF_TXT.ko || {}).ddi; }
  function ddT(k, vars) { var t = (DD().ui || {})[k]; if (t == null) t = ((window.KF_TXT.ko.ddi || {}).ui || {})[k]; return fill(t == null ? k : t, vars); }
  var HAE = { 0: 7, 7: 0, 1: 6, 6: 1, 2: 5, 5: 2, 3: 4, 4: 3, 8: 11, 11: 8, 9: 10, 10: 9 };
  function ddRel(a, b) { if (a === b) return 'same'; var r = KF.branchRel(a, b); if (r !== 'plain') return r; return HAE[a] === b ? 'hae' : 'plain'; }
  var DD_BASE = { same: 72, hap: 88, samhap: 84, chung: 60, hae: 66, plain: 76 };
  function ddDay(b, o) { var dp = KF.dayPillar(o.y, o.m, o.d), rel = ddRel(b, dp.b), h = KF.hash('dd' + o.y + o.m + o.d + b);
    return { rel: rel, pillar: dp, v: Math.max(45, Math.min(97, DD_BASE[rel] + (h % 9) - 4)), txt: DD().day[rel][(h >>> 4) % 3] }; }
  function ddYear(b, Y) { var yp = KF.pillar(Y - 4), rel = ddRel(b, yp.b), h = KF.hash('dy' + Y + b);
    return { rel: rel, pillar: yp, v: Math.max(45, Math.min(97, DD_BASE[rel] + (h % 5) - 2)), txt: DD().year[rel] }; }
  function DD2() { return TX().ddi2 || (window.KF_TXT.ko || {}).ddi2; }
  function dd2T(k, v) { var t = (DD2().ui || {})[k]; if (t == null) t = window.KF_TXT.ko.ddi2.ui[k]; return fill(t, v); }
  function weekDays(t) { var base = Date.UTC(t.y, t.m - 1, t.d), wd = (new Date(base).getUTCDay() + 6) % 7, out = [];
    for (var i = 0; i < 7; i++) { var dt = new Date(base + (i - wd) * 864e5); out.push({ y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate(), wd: i }); } return out; }
  function ddWeek(b, t) { var ds = weekDays(t).map(function (o) { var r = ddDay(b, o); return { o: o, v: r.v, rel: r.rel }; }), sum = 0;
    ds.forEach(function (x) { sum += x.v; }); var v = Math.round(sum / 7), band = v >= 79 ? 'hi' : v >= 72 ? 'mid' : 'lo';
    var best = ds.slice().sort(function (a, c) { return c.v - a.v; })[0], care = ds.slice().sort(function (a, c) { return a.v - c.v; })[0];
    return { v: v, days: ds, best: best, care: care.v < 70 ? care : null, txt: DD2().week[band] }; }
  function ddMonth(b, t) { var mp = KF.monthPillarAt(t.y, t.m, 15), rel = ddRel(b, mp.b), h = KF.hash('dm' + t.y + t.m + b), n = new Date(Date.UTC(t.y, t.m, 0)).getUTCDate(), ds = [];
    for (var d = 1; d <= n; d++) { var r = ddDay(b, { y: t.y, m: t.m, d: d }); ds.push({ d: d, v: r.v, rel: r.rel }); }
    var good = ds.filter(function (x) { return x.rel === 'hap' || x.rel === 'samhap'; }).sort(function (a, c) { return c.v - a.v; }).slice(0, 4).sort(function (a, c) { return a.d - c.d; });
    var care = ds.filter(function (x) { return x.rel === 'chung'; }).slice(0, 3);
    return { rel: rel, pillar: mp, v: Math.max(45, Math.min(97, DD_BASE[rel] + (h % 7) - 3)), txt: DD2().month[rel], good: good, care: care }; }
  function vDdi() {
    var p = prof(), c = p ? chartOf(p) : null, A = DD(), an = A.animals, t = todayYMD(), mine = c ? c.pillars.year.b : null;
    var bq = qv('b'), b = bq != null && /^\d+$/.test(bq) && +bq < 12 ? +bq : mine, per = ['week', 'month', 'year'].indexOf(qv('p')) >= 0 ? qv('p') : 'day';
    var Y = KF_MOVE.ipchunYear(t.y, t.m, t.d), locked = !plusOn(p), dl = U('dateFmt', { y: t.y, m: t.m, d: t.d, wd: U('wdFull')[t.wd] });
    var href = function (bb, pp) { return '#ddi?b=' + bb + (pp !== 'day' ? '&p=' + pp : ''); };
    var scoreOf = function (i) { return per === 'year' ? ddYear(i, Y) : per === 'week' ? ddWeek(i, t) : per === 'month' ? ddMonth(i, t) : ddDay(i, t); };
    var grid = '<div class="a6g ddg">' + an.map(function (nm, i) { var r = scoreOf(i);
      return '<a href="' + href(i, per) + '" class="' + (i === b ? 'on' : '') + '"><i>' + KF.BRANCHES[i] + '</i><small>' + esc(nm) + (i === mine ? ' ★' : '') + '</small><b>' + r.v + '</b></a>'; }).join('') + '</div>';
    var tabs = '<div class="seg" role="tablist">' + ['day', 'week', 'month', 'year'].map(function (x) { return '<a role="tab" href="' + href(b, x) + '" class="' + (x === per ? 'on' : '') + '">' + esc(x === 'day' ? U('tabToday') : x === 'week' ? dd2T('tabWeek') : x === 'month' ? dd2T('tabMonth') : A6().tabs.year) + '</a>'; }).join('') + '</div>';
    var head = '', body = '';
    if (per === 'day') {
      var r = ddDay(b, t);
      head = '<section class="dark" style="display:flex;gap:16px;align-items:center"><div class="a6s"><span class="serif">' + KF.BRANCHES[b] + '</span><b>' + r.v + '</b><small>' + esc(an[b]) + '</small></div><div style="flex:1;min-width:0"><div class="mut" style="font-size:12px">' + esc(U('tabToday') + ' · ' + a6t('', 'freeLine')) + '</div><div class="lead" style="font-size:17px">' + esc(r.txt.h) + '</div></div></section>';
      body = locked ? '' : '<article class="story"><p>' + esc(r.txt.b) + '</p><p class="small">' + esc(ddT('dayWhy', { gz: r.pillar.txt, a: an[b], br: KF.BRANCHES[b], rel: ddT('relName')[r.rel] })) + '</p></article>' +
        '<section class="card"><div style="font-size:14.5px;line-height:1.75"><b style="color:var(--wood)">' + esc(ddT('tip')) + '</b> · ' + esc(r.txt.t) + '</div></section>';
    } else if (per === 'week') {
      var rw = ddWeek(b, t), wdn = function (o) { return X('md', { m: o.m, d: o.d }) + ' ' + U('wdFull')[o.wd]; };
      head = '<section class="dark" style="display:flex;gap:16px;align-items:center"><div class="a6s"><span class="serif">' + KF.BRANCHES[b] + '</span><b>' + rw.v + '</b><small>' + esc(an[b]) + '</small></div><div style="flex:1;min-width:0"><div class="mut" style="font-size:12px">' + esc(dd2T('tabWeek') + ' · ' + a6t('', 'freeLine')) + '</div><div class="lead" style="font-size:17px">' + esc(rw.txt.h) + '</div></div></section>';
      body = locked ? '' : '<section class="card"><div class="small" style="margin-bottom:8px">' + esc(dd2T('weekWhy', { a: an[b], v: rw.v })) + '</div><div class="wkbar">' + rw.days.map(function (x) { return '<div class="' + (x === rw.best ? 'b' : x === rw.care ? 'c' : '') + '"><i style="height:' + Math.max(8, (x.v - 40) * 1.6) + 'px"></i><b>' + x.v + '</b><small>' + esc(/^(ko|ja|zh)/.test(S.lang) ? U('wdFull')[x.o.wd].slice(0, 1) : U('wdFull')[x.o.wd].slice(0, 2)) + '</small></div>'; }).join('') + '</div>' +
        '<div style="margin-top:10px;font-size:14px;line-height:1.8"><div><b style="color:var(--wood)">' + esc(dd2T('best')) + '</b> · ' + esc(wdn(rw.best.o)) + '</div><div><b style="color:var(--red)">' + esc(dd2T('care')) + '</b> · ' + esc(rw.care ? wdn(rw.care.o) : dd2T('none')) + '</div></div></section>' +
        '<article class="story"><p>' + esc(rw.txt.b) + '</p></article><section class="card"><div style="font-size:14.5px;line-height:1.75"><b style="color:var(--wood)">' + esc(ddT('tip')) + '</b> · ' + esc(rw.txt.t) + '</div></section>';
    } else if (per === 'month') {
      var rm = ddMonth(b, t), md = function (x) { return X('md', { m: t.m, d: x.d }); };
      head = '<section class="dark" style="display:flex;gap:16px;align-items:center"><div class="a6s"><span class="serif">' + KF.BRANCHES[b] + '</span><b>' + rm.v + '</b><small>' + esc(dd2T('mon', { m: t.m })) + '</small></div><div style="flex:1;min-width:0"><div class="mut" style="font-size:12px">' + esc(dd2T('monthWhy', { y: t.y, m: t.m, gz: rm.pillar.txt, mb: an[rm.pillar.b], a: an[b], br: KF.BRANCHES[b], rel: ddT('relName')[rm.rel] })) + '</div><div class="lead" style="font-size:17px">' + esc(rm.txt.h) + '</div></div></section>';
      body = locked ? '' : '<article class="story"><p>' + esc(rm.txt.b) + '</p></article><section class="card" style="display:flex;flex-direction:column;gap:6px;font-size:14px;line-height:1.75"><div><b style="color:var(--wood)">' + esc(dd2T('goodDays')) + '</b> · ' + esc(rm.good.length ? rm.good.map(md).join(', ') : dd2T('none')) + '</div><div><b style="color:var(--red)">' + esc(dd2T('careDays')) + '</b> · ' + esc(rm.care.length ? rm.care.map(md).join(', ') : dd2T('none')) + '</div>' +
        '<div><b style="color:var(--wood)">' + esc(ddT('tip')) + '</b> · ' + esc(rm.txt.t) + '</div></section>';
    } else {
      var ry = ddYear(b, Y);
      head = '<section class="dark" style="display:flex;gap:16px;align-items:center"><div class="a6s"><span class="serif">' + KF.BRANCHES[b] + '</span><b>' + ry.v + '</b><small>' + Y + '</small></div><div style="flex:1;min-width:0"><div class="mut" style="font-size:12px">' + esc(ddT('yearWhy', { y: Y, gz: ry.pillar.txt, yb: an[ry.pillar.b], a: an[b], br: KF.BRANCHES[b], rel: ddT('relName')[ry.rel] })) + '</div>' + (locked ? '' : '<div class="lead" style="font-size:17px">' + esc(ry.txt.h) + '</div>') + '</div></section>';
      body = locked ? '' : '<article class="story"><p>' + esc(ry.txt.b) + '</p></article><section class="card"><div style="font-size:14.5px;line-height:1.75"><b style="color:var(--wood)">' + esc(ddT('tip')) + '</b> · ' + esc(ry.txt.t) + '</div></section>' + samjaeCard({ pillars: { year: { b: b } } }, Y);
    }
    var good = [], care = [];
    for (var i = 0; i < 12; i++) { var rr = ddRel(b, i); if (rr === 'hap' || rr === 'samhap') good.push(an[i]); if (rr === 'chung' || rr === 'hae') care.push(an[i]); }
    var el = KF.BR_EL[b], d = D(), col = ['green', 'red', 'yellow', 'white', 'navy'][el], dir = ['N', 'N', 'E', 'E', 'E', 'S', 'S', 'S', 'W', 'W', 'W', 'N'][b], nums = [[3, 8], [2, 7], [5, 10], [4, 9], [1, 6]][el];
    var years = []; for (var yy = Y - 60; yy <= Y; yy++) if (((yy - 4) % 12 + 12) % 12 === b) years.push(yy);
    var info = locked ? '' : '<section class="card" style="display:flex;flex-direction:column;gap:8px;font-size:14px;line-height:1.7"><div><b style="color:var(--wood)">' + esc(ddT('good')) + '</b> · ' + esc(good.join(', ')) + '</div><div><b style="color:var(--red)">' + esc(ddT('care')) + '</b> · ' + esc(care.join(', ')) + '</div>' +
      '<div><b>' + esc(ddT('lucky', { a: an[b] })) + '</b> · ' + esc(ddT('color')) + ' ' + esc(d.colorName[col]) + ' · ' + esc(ddT('dir')) + ' ' + esc(d.dirName[dir]) + ' · ' + esc(ddT('num')) + ' ' + nums.join(', ') + '</div></section>';
    var lock = locked ? '<section class="card" style="display:flex;flex-direction:column;gap:10px;border:2px solid var(--gold)"><b style="font-size:14.5px;line-height:1.6">' + esc(per === 'week' ? dd2T('lockWeek', { a: an[b] }) : per === 'month' ? dd2T('lockMonth', { a: an[b], m: t.m }) : ddT(per === 'year' ? 'lockYear' : 'lockDay', { a: an[b], y: Y })) + '</b>' + ddT('lockItems').map(function (x) { return '<div class="item">🔒 ' + esc(fill(x, { a: an[b], y: Y })) + '</div>'; }).join('') + payBtn(p, U('subscribeAll')) + '</section>' : '';
    var nat = '<section class="card" style="display:flex;flex-direction:column;gap:6px"><h2 style="font-size:16px">' + esc(ddT('nature', { a: an[b] })) + '</h2><p style="margin:0;font-size:14.5px;line-height:1.8">' + esc(A.nature[b]) + '</p><p class="small" style="margin:0">' + esc(ddT('yearsNote', { a: an[b], list: years.join(', ') })) + '</p></section>';
    return bar(A.title + ' · ' + an[b], (per === 'day' ? esc(dl) : per === 'week' ? esc(dd2T('tabWeek')) : per === 'month' ? esc(t.y + ' · ' + dd2T('tabMonth')) : Y) + (b === mine ? ' · ' + esc(ddT('mine')) : '')) + '<div class="wrap" style="padding-top:8px">' + tabs + head + body + info + lock +
      '<section class="card" style="display:flex;flex-direction:column;gap:8px"><div class="row" style="justify-content:space-between;align-items:baseline"><h2 style="font-size:16px">' + esc(per === 'day' ? ddT('todayAll') : per === 'week' ? dd2T('weekAll') : per === 'month' ? dd2T('monthAll', { m: t.m }) : ddT('yearAll', { y: Y })) + '</h2><span class="small">' + esc(ddT('tapMore')) + '</span></div>' + grid + '</section>' +
      nat + '<p class="small" style="margin:0 2px">' + esc(ddT('mineNote')) + '</p><p class="note">' + esc(d.note) + '</p></div>' + tab('home');
  }


  /* ── 꿈해몽 ── 한 줄 뜻은 무료 · 자세한 풀이는 이용권 */
  function DR() { return TX().dream || (window.KF_TXT.ko || {}).dream; }
  function vDream() {
    var p = prof(), A = DR(), u = A.ui, locked = !subOn(p), cat = qv('c') || 'all', q = qv('q') || '';
    var cats = '<nav class="yrs" aria-label="' + esc(A.title) + '">' + ['all'].concat(Object.keys(A.cats)).map(function (k) { return '<a class="yr' + (k === cat ? ' on' : '') + '" href="#dream' + (k === 'all' ? '' : '?c=' + k) + '">' + esc(k === 'all' ? u.all : A.cats[k]) + '</a>'; }).join('') + '</nav>';
    var col = ['var(--wood)', 'var(--earth)', 'var(--red)'];
    var items = A.items.filter(function (x) { return cat === 'all' || x.c === cat; }).map(function (x) {
      return '<details class="item drm" data-k="' + esc((x.n + ' ' + x.k).toLowerCase()) + '"><summary style="cursor:pointer;list-style:none"><div class="row" style="align-items:flex-start;gap:10px"><b style="min-width:0;flex:1">' + esc(x.n) + '</b><span class="small" style="color:' + col[x.s] + ';font-weight:700;white-space:nowrap">' + esc(u.sign[x.s]) + '</span></div><div style="margin-top:4px">' + esc(x.h) + '</div></summary>' +
        (locked ? '<p class="small" style="margin:8px 0 0">🔒 ' + esc(u.lock) + '</p>' : '<p style="margin:8px 0 0;font-size:14.5px;line-height:1.8">' + esc(x.b) + '</p>') + '</details>'; }).join('');
    return bar(A.title, esc(A.sub)) + '<div class="wrap" style="padding-top:8px"><input id="drq" type="search" value="' + esc(q) + '" placeholder="' + esc(u.search) + '" style="height:46px;border-radius:12px;border:1px solid var(--line2);background:var(--card);color:var(--ink);font:500 15px var(--sans);padding:0 14px">' + cats +
      '<section class="list" id="drl">' + items + '</section><p class="small" id="drnone" hidden>' + esc(u.none) + '</p>' +
      (locked ? '<section class="card" style="display:flex;flex-direction:column;gap:10px;border:2px solid var(--gold)"><b style="font-size:14.5px">' + esc(u.lock) + '</b>' + payBtn(p, U('subscribeAll')) + '</section>' : '') +
      '<p class="note">' + esc(u.note) + '</p></div>' + tab('home');
  }
  function drFilter() { var el = document.getElementById('drq'); if (!el) return; var q = el.value.trim().toLowerCase(), n = 0;
    document.querySelectorAll('#drl .drm').forEach(function (d) { var on = !q || d.dataset.k.indexOf(q) >= 0 || q.split(/\s+/).some(function (w) { return w && d.dataset.k.indexOf(w) >= 0; }); d.hidden = !on; if (on) n++; });
    var no = document.getElementById('drnone'); if (no) no.hidden = n > 0; }
  document.addEventListener('input', function (e) { if (e.target && e.target.id === 'drq') drFilter(); });


  /* ── 좋은 날 고르기(택일) ── 가장 좋은 3일은 무료 · 10일과 까닭 · 피할 날은 이용권 */
  function PK() { return TX().pick || (window.KF_TXT.ko || {}).pick; }
  var PK_W = { move: { total: .6, family: .2, health: .2 }, wedding: { love: .4, family: .3, total: .3 }, open: { business: .5, money: .3, total: .2 },
    contract: { money: .4, business: .4, total: .2 }, travel: { health: .5, total: .5 }, date: { love: .7, total: .3 }, exam: { exam: .7, total: .3 } };
  var PK_AREA = { move: 'family', wedding: 'love', open: 'business', contract: 'money', travel: 'health', date: 'love', exam: 'exam' };
  function pkDays(c, k, from) {
    var out = [], w = PK_W[k], db = c.pillars.day.b, yb = c.pillars.year.b;
    for (var i = 0; i < 60; i++) {
      var o = addDay(from, i), r = KF.daily(c, o.y, o.m, o.d), b = r.pillar.b, why = [], v = 0, lu = null;
      Object.keys(w).forEach(function (a) { v += r.scores[a] * w[a]; });
      var rel = KF.branchRel(db, b);
      if (rel === 'hap') { v += 4; why.push('hap'); } else if (rel === 'samhap') { v += 3; why.push('samhap'); }
      if (((b - db) % 12 + 12) % 12 === 6) { v -= 10; why.push('chung'); }
      if (((b - yb) % 12 + 12) % 12 === 6) { v -= 6; why.push('ychung'); }
      try { lu = KF.solarToLunar(o.y, o.m, o.d); } catch (e) {}
      if (k === 'move' && lu) { var son = [9, 10, 19, 20, 29, 30].indexOf(lu.d) >= 0; v += son ? 6 : -4; if (son) why.push('son'); }
      if (r.scores[PK_AREA[k]] >= 85) why.push('area');
      var wd = (new Date(Date.UTC(o.y, o.m - 1, o.d)).getUTCDay() + 6) % 7; if (wd >= 5) why.push('weekend');
      out.push({ o: o, wd: wd, v: Math.max(40, Math.min(99, Math.round(v))), why: why, lu: lu, gz: r.pillar.txt });
    }
    return out;
  }
  function vPick() {
    var p = prof(), c = chartOf(p), A = PK(), u = A.ui, k = PK_W[qv('k')] ? qv('k') : 'move', t = todayYMD(), locked = !subOn(p);
    var fm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(qv('d') || ''), from = fm ? { y: +fm[1], m: +fm[2], d: +fm[3] } : { y: t.y, m: t.m, d: t.d };
    if (ymdStr(from) < todayStr()) from = { y: t.y, m: t.m, d: t.d };
    var days = pkDays(c, k, from), best = days.slice().sort(function (a, b) { return b.v - a.v; }), worst = days.filter(function (x) { return x.why.indexOf('chung') >= 0 || x.why.indexOf('ychung') >= 0; }).sort(function (a, b) { return a.v - b.v; });
    var chips = '<nav class="yrs wrapc" aria-label="' + esc(u.what) + '">' + Object.keys(A.purposes).map(function (x) { return '<a class="yr' + (x === k ? ' on' : '') + '" href="#pick?k=' + x + (fm ? '&d=' + ymdStr(from) : '') + '">' + esc(A.purposes[x][0]) + '</a>'; }).join('') + '</nav>';
    var an = A6().names, line = function (x, full) {
      var dl = U('dateFmt', { y: x.o.y, m: x.o.m, d: x.o.d, wd: U('wdFull')[x.wd] });
      return '<div class="item"><div class="row" style="justify-content:space-between;align-items:baseline"><b>' + esc(dl) + '</b><b style="color:var(--red)">' + x.v + '</b></div>' +
        '<div class="small">' + '<span class="serif">' + x.gz + '</span>' + (x.lu ? ' · ' + esc(fill(u.lunar, { m: x.lu.m, d: x.lu.d })) : '') + '</div>' +
        (full && x.why.length ? '<div style="font-size:13.5px;margin-top:4px">' + x.why.map(function (w) { return esc(w === 'area' ? fill(u.why.area, { area: an[PK_AREA[k]] }) : u.why[w]); }).join(' · ') + '</div>' : '') + '</div>'; };
    var top = best.slice(0, locked ? 3 : 10).map(function (x) { return line(x, !locked); }).join('');
    return bar(A.title, esc(A.purposes[k][0]) + ' · ' + esc(p.name)) + '<div class="wrap" style="padding-top:8px"><div class="small">' + esc(u.what) + '</div>' + chips +
      '<div class="a6d"><label><span class="small">' + esc(u.from) + '</span><input type="date" id="pkd" value="' + ymdStr(from) + '" min="' + todayStr() + '"></label></div>' +
      '<section class="dark"><div class="mut" style="font-size:12px">' + esc(A.purposes[k][0]) + '</div><div class="lead" style="font-size:16px">' + esc(A.purposes[k][1]) + '</div><p class="mut" style="margin:6px 0 0;font-size:12.5px">' + esc(fill(u.span, { d: U('dateFmt', { y: from.y, m: from.m, d: from.d, wd: U('wdFull')[(new Date(Date.UTC(from.y, from.m - 1, from.d)).getUTCDay() + 6) % 7] }) })) + '</p></section>' +
      '<section class="list"><h2 style="font-size:16px">' + esc(u.best) + '</h2>' + top + '</section>' +
      (locked ? '<section class="card" style="display:flex;flex-direction:column;gap:10px;border:2px solid var(--gold)"><b style="font-size:14.5px;line-height:1.6">' + esc(u.lock) + '</b>' + payBtn(p, U('subscribeAll')) + '</section>'
        : (worst.length ? '<section class="list"><h2 style="font-size:16px">' + esc(u.avoid) + '</h2>' + worst.slice(0, 5).map(function (x) { return line(x, true); }).join('') + '</section>' : '')) +
      '<p class="note">' + esc(u.note) + '</p></div>' + tab('home');
  }
  document.addEventListener('change', function (e) { if (e.target && e.target.id === 'pkd' && /^\d{4}-\d{2}-\d{2}$/.test(e.target.value)) location.hash = 'pick?k=' + (qv('k') || 'move') + '&d=' + e.target.value; });


  /* ── 이름 풀이 ── 소리 오행(초성) · 점수와 한 줄은 무료 · 흐름 · 궁합 · 보완은 이용권 */
  function NM() { return TX().name || (window.KF_TXT.ko || {}).name; }
  var CHO_EL = [0, 0, 1, 1, 1, 1, 4, 4, 4, 3, 3, 2, 3, 3, 3, 0, 1, 4, 2];
  var CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', EL_CONS = ['ㄱ ㅋ', 'ㄴ ㄷ ㄹ ㅌ', 'ㅇ ㅎ', 'ㅅ ㅈ ㅊ', 'ㅁ ㅂ ㅍ'];
  function nmParse(t) { var out = []; for (var i = 0; i < t.length; i++) { var cd = t.charCodeAt(i) - 0xAC00; if (cd >= 0 && cd < 11172) { var ci = Math.floor(cd / 588); var vi = Math.floor((cd % 588) / 28); out.push({ ch: t[i], cho: CHO[ci], el: CHO_EL[ci], yy: [0, 1, 2, 3, 8, 9, 10, 11, 12].indexOf(vi) >= 0 ? 0 : vi >= 18 ? 2 : 1 }); } } return out; }
  function vName() {
    var p = prof(), c = chartOf(p), A = NM(), u = A.ui, d = D(), locked = !subOn(p), q = (qv('n') || '').trim();
    var isH = function (x) { return /^[가-힣\s]+$/.test(x); }, raw = q || p.name || '', nm = isH(raw) ? raw : '', sy = nmParse(nm);
    var guess = !nm && raw && window.KF_HANGUL ? KF_HANGUL.toHangul(raw) : '';
    var form = '<form id="nmf" class="card" style="display:flex;flex-direction:column;gap:8px"><label class="small" for="nmi">' + esc(u.label) + '</label><div class="row"><input id="nmi" value="' + esc(nm) + '" placeholder="' + esc(u.ph) + '" lang="ko" style="flex:1;min-width:0;height:46px;border-radius:12px;border:1px solid var(--line2);background:var(--card);color:var(--ink);font:500 16px var(--sans);padding:0 12px"><button class="btn" style="width:auto;min-height:46px">' + esc(u.go) + '</button></div><p class="small" style="margin:0">' + esc(u.other) + '</p></form>';
    if (!sy.length) {
      var conf = guess ? '<form id="nmf" class="card" style="display:flex;flex-direction:column;gap:8px;border:2px solid var(--gold)"><b style="font-size:15px">' + esc(fill(u.readAs, { raw: raw })) + '</b><p class="small" style="margin:0">' + esc(u.readAsS) + '</p>' +
        '<div class="row"><input id="nmi" value="' + esc(guess) + '" lang="ko" style="flex:1;min-width:0;height:50px;border-radius:12px;border:1px solid var(--line2);background:var(--card);color:var(--ink);font:700 20px var(--serif);padding:0 12px"><button class="btn" style="width:auto;min-height:50px">' + esc(u.confirm) + '</button></div></form>' : '';
      return bar(A.title, esc(p.name)) + '<div class="wrap" style="padding-top:8px">' + conf + (guess ? '' : form + '<p class="small">' + esc(raw ? u.cantRead : u.onlyHangul) + '</p>') + '<p class="note">' + esc(u.note) + '</p></div>' + tab('home');
    }
    var v = 70, flows = [], cnt = [0, 0, 0, 0, 0];
    sy.forEach(function (x) { cnt[x.el]++; });
    for (var i = 1; i < sy.length; i++) { var a = sy[i - 1].el, b = sy[i].el, r = ((b - a) % 5 + 5) % 5, k = r === 0 ? 'same' : r === 1 ? 'gen' : r === 4 ? 'back' : r === 2 ? 'ctrl' : 'ctrlB';
      v += { same: 2, gen: 8, back: 6, ctrl: -8, ctrlB: -8 }[k]; flows.push(fill(A.flowTxt[k], { a: sy[i - 1].ch + '(' + d.elName[a] + ')', b: sy[i].ch + '(' + d.elName[b] + ')' })); }
    var ny = sy.filter(function (x) { return x.yy === 0; }).length, ni = sy.filter(function (x) { return x.yy === 1; }).length, yk = ny && ni ? 'mix' : ny ? 'yang' : ni ? 'yin' : 'neutral';
    if (sy.length > 1) v += { mix: 4, yang: -2, yin: -2, neutral: 0 }[yk];
    var yyTxt = fill(A.yyTxt[yk], { yang: sy.filter(function (x) { return x.yy === 0; }).map(function (x) { return x.ch; }).join(' '), yin: sy.filter(function (x) { return x.yy === 1; }).map(function (x) { return x.ch; }).join(' ') });
    var els = [0, 1, 2, 3, 4].filter(function (e) { return cnt[e]; }), favE = els.filter(function (e) { return c.fav[e] > 0.3; }), missE = els.filter(function (e) { return c.missing.indexOf(e) >= 0; }), heavyE = els.filter(function (e) { return c.fav[e] < -0.3 && c.elements[e] >= 3; });
    els.forEach(function (e) { v += Math.round(c.fav[e] * 4); }); v += missE.length * 3;
    v = Math.max(45, Math.min(97, v)); var bd = v >= 80 ? 0 : v >= 65 ? 1 : 2, en = function (arr) { return arr.map(function (e) { return d.elName[e]; }).join(', '); };
    var goodE = [0, 1, 2, 3, 4].filter(function (e) { return c.fav[e] > 0.3; }).sort(function (a, b) { return c.fav[b] - c.fav[a]; }).slice(0, 2);
    var fit = []; if (favE.length) fit.push(fill(A.fitTxt.fav, { name: esc(p.name), els: en(favE) })); if (missE.length) fit.push(fill(A.fitTxt.miss, { els: en(missE) }));
    if (heavyE.length) fit.push(fill(A.fitTxt.heavy, { els: en(heavyE), good: en(goodE) })); if (!fit.length) fit.push(A.fitTxt.plain);
    var cols = ['var(--wood)', 'var(--fire)', 'var(--earth)', 'var(--metal)', 'var(--water)'], bgs = ['wood', 'fire', 'earth', 'metal', 'water'];
    var chips = '<div class="row" style="justify-content:center;gap:10px;flex-wrap:wrap">' + sy.map(function (x) { return '<div class="ch ' + bgs[x.el] + '" style="width:64px;padding:8px 0;border-radius:12px;text-align:center"><div class="serif" style="font:900 26px var(--serif)">' + esc(x.ch) + '</div><small>' + x.cho + ' · ' + esc(d.elName[x.el]) + '</small><small>' + esc(A.yy[x.yy]) + '</small></div>'; }).join('') + '</div>';
    return bar(A.title, esc(nm) + ' · ' + esc(p.name)) + '<div class="wrap" style="padding-top:8px">' + form +
      '<section class="card" style="display:flex;flex-direction:column;gap:12px;align-items:center"><h2 style="font-size:16px;align-self:flex-start">' + esc(u.sounds) + '</h2>' + chips +
      '<div><span class="serif" style="font-weight:900;font-size:40px;color:var(--red)">' + v + '</span> <span class="mut">' + esc(u.score) + '</span></div><div class="lead" style="font-size:16px;text-align:center">' + esc(A.band[bd]) + '</div></section>' +
      (locked ? '<section class="card" style="display:flex;flex-direction:column;gap:10px;border:2px solid var(--gold)"><b style="font-size:14.5px;line-height:1.6">' + esc(u.lock) + '</b>' + payBtn(p, U('subscribeAll')) + '</section>' :
        (flows.length ? '<article class="story"><h2 style="margin-bottom:10px;font-size:17px">' + esc(u.flow) + '</h2>' + flows.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') + '</article>' : '') +
        '<article class="story"><h2 style="margin-bottom:10px;font-size:17px">' + esc(u.vowels) + '</h2><p>' + esc(yyTxt) + '</p></article>' +
        '<article class="story"><h2 style="margin-bottom:10px;font-size:17px">' + esc(u.fit) + '</h2>' + fit.map(function (x) { return '<p>' + x + '</p>'; }).join('') + '</article>' +
        (goodE.length ? '<section class="card"><b style="color:var(--wood)">' + esc(u.suggest) + '</b><p style="margin:6px 0 0;font-size:14.5px;line-height:1.75">' + esc(fill(u.suggestTxt, { els: en(goodE), cons: goodE.map(function (e) { return EL_CONS[e]; }).join(' / ') })) + '</p></section>' : '')) +
      '<p class="note">' + esc(u.note) + '</p></div>' + tab('home');
  }
  document.addEventListener('submit', function (e) { if (e.target && e.target.id === 'nmf') { e.preventDefault(); var v = (document.getElementById('nmi') || {}).value || ''; location.hash = 'name?n=' + encodeURIComponent(v.trim()); } });

  /* ── 오늘의 방향 + 내 동네 지명 ── */
  function DI() { return TX().dir || (window.KF_TXT.ko || {}).dir; }
  var DS = { busy: false, list: null, msg: '', edit: false, want: {} };
  function dirsOf(p, c, y, m, d) {
    var r = KF.daily(c, y, m, d), l = null; try { l = KF.solarToLunar(y, m, d); } catch (e) {}
    var o = KF_GEO.day(r.pillar.s, r.pillar.b, l ? l.d : 0), md = { E: 'E', S: 'S', W: 'W', N: 'N' }[r.lucky.dir];
    var badD = o.bad.map(function (x) { return x.d; });
    if (md) o.good.push({ k: 'mine', d: md, clash: badD.indexOf(md) >= 0 });
    var grp = function (arr) { var out = []; arr.forEach(function (x) { var g = out.filter(function (y) { return y.d === x.d; })[0]; if (g) g.ks.push(x.k); else out.push({ d: x.d, ks: [x.k], clash: !!x.clash }); }); return out; };
    o.good = grp(o.good); o.bad = grp(o.bad);
    o.main = o.good.filter(function (g) { return !g.clash; })[0] || null;
    o.pillar = r.pillar; o.lunar = l; return o;
  }
  function geoNames(p) {   // 지명 자료: 있으면 바로, 없으면 불러온 뒤 다시 그림
    var b = p && p.base; if (!b || !window.KF_GEO) return null;
    var a = KF_GEO.cached(b, S.lang); if (a) return a;
    var k = b.la + ',' + b.lo + S.lang; if (!DS.want[k]) { DS.want[k] = 1; KF_GEO.around(b, S.lang).then(function () { render(); }).catch(function () {}); }
    return null;
  }
  function brief(a, dd) { if (!a) return ''; var j = a[dd], x = (j.mid[0] || j.near[0] || j.far[0]); return x ? fill(DI().toward, { p: x.name }) : ''; }
  function bands(a, dd) {
    var u = DI(), j = a[dd]; if (!j) return '';
    if (j.empty) return '<div class="small">' + esc(u.nothing) + '</div>';
    var row = function (lab, arr) { return arr.length ? '<div class="dirb"><span>' + esc(lab) + '</span><b>' + arr.map(function (x) { return esc(x.name); }).join(' · ') + '</b></div>' : ''; };
    return row(u.near, j.near) + row(u.mid, j.mid) + row(u.far, j.far) + (!j.mid.length && !j.far.length ? '<div class="small">' + esc(u.sea) + '</div>' : '');
  }
  function baseBox(p, compact) {
    var u = DI(), b = p.base;
    if (b && !DS.edit) return '<div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap"><span class="small">📍 ' + esc(fill(u.base, { n: b.n })) + '</span><button type="button" class="pill" data-dirchg="1">' + esc(u.change) + '</button></div>';
    if (compact && !DS.edit) return '<a class="small" href="#dir" style="display:block">📍 ' + esc(u.noBase) + '</a>';
    var lst = DS.list && DS.list.length ? '<div class="small">' + esc(u.pickOne) + '</div><div class="row" style="flex-wrap:wrap;gap:6px">' + DS.list.map(function (x, i) { return '<button type="button" class="pill" data-dirpick="' + i + '">' + esc(x.n) + '</button>'; }).join('') + '</div>' : '';
    return '<form id="dirf" style="display:flex;flex-direction:column;gap:8px"><b style="font-size:15px">' + esc(u.setT) + '</b><p class="small" style="margin:0">' + esc(u.setS) + '</p>' +
      '<div class="row" style="gap:6px"><input id="diri" autocomplete="off" placeholder="' + esc(u.setPh) + '" style="flex:1;min-width:0;height:46px;border-radius:12px;border:1px solid var(--line2);background:var(--card);color:var(--ink);font:16px var(--sans);padding:0 12px"><button class="btn" style="width:auto;min-height:46px;padding:0 16px"' + (DS.busy ? ' disabled' : '') + '>' + esc(DS.busy ? u.searching : u.find) + '</button></div>' +
      (DS.msg ? '<div class="small plbad">' + esc(DS.msg) + '</div>' : '') + lst + '<div class="small">🔒 ' + esc(u.priv) + '</div></form>';
  }
  function dirCard(p, c, t) {   // 오늘 화면 · 간단히
    var u = DI(), o = dirsOf(p, c, t.y, t.m, t.d), a = geoNames(p), n = u.names;
    var g = o.main ? '<div class="dirl good"><b>' + esc(n[o.main.d]) + '</b><span>' + o.main.ks.map(function (k) { return esc(fill(u.why[k], { name: p.name })); }).join('<br>') + (a ? ' · <em>' + esc(brief(a, o.main.d)) + '</em>' : '') + '</span></div>' : '';
    var bd = o.bad.map(function (x) { return '<div class="dirl bad"><b>' + esc(n[x.d]) + '</b><span>' + x.ks.map(function (k) { return esc(u.why[k]); }).join('<br>') + (a ? ' · <em>' + esc(brief(a, x.d)) + '</em>' : '') + '</span></div>'; }).join('');
    return '<section class="card" style="display:flex;flex-direction:column;gap:8px"><div class="row" style="justify-content:space-between;align-items:baseline"><h2 style="font-size:17px">' + esc(u.title) + '</h2><a class="small" href="#dir">' + esc(u.more) + ' ›</a></div>' +
      '<div class="small" style="color:var(--wood);font-weight:700">' + esc(u.good) + '</div>' + g + '<div class="small" style="color:var(--red);font-weight:700">' + esc(u.bad) + '</div>' + bd +
      (o.sonFree ? '<div class="small">✓ ' + esc(u.sonFree) + '</div>' : '') + (p.base ? '' : baseBox(p, true)) + '</section>';
  }
  function vDir() {
    var p = prof(), c = chartOf(p), t = todayYMD(), u = DI(), n = u.names, o = dirsOf(p, c, t.y, t.m, t.d), a = geoNames(p), locked = !plusOn(p);
    var item = function (x, cls, full) {
      var w = x.ks.map(function (k) { return esc(fill(u.why[k], { name: p.name })); }).join('<br>') + (x.clash ? ' <span class="small">(' + esc(u.clash) + ')</span>' : '');
      var pl = a && !x.clash ? (full ? '<div class="dirbs">' + bands(a, x.d) + '</div>' : '<div class="small"><em>' + esc(brief(a, x.d)) + '</em></div>') : '';
      return '<div class="dirl ' + cls + (x.clash ? ' off' : '') + '"><b>' + esc(n[x.d]) + '</b><span>' + w + pl + '</span></div>';
    };
    var goods = locked ? (o.main ? [o.main] : []) : o.good, body;
    body = '<section class="card" style="display:flex;flex-direction:column;gap:10px"><h2 style="font-size:16px;color:var(--wood)">' + esc(u.good) + '</h2>' + goods.map(function (x) { return item(x, 'good', !locked); }).join('') + '</section>' +
      '<section class="card" style="display:flex;flex-direction:column;gap:10px"><h2 style="font-size:16px;color:var(--red)">' + esc(u.bad) + '</h2>' + o.bad.map(function (x) { return item(x, 'bad', !locked); }).join('') +
      (o.sonFree ? '<div class="small">✓ ' + esc(u.sonFree) + '</div>' : '') + '</section>';
    if (locked) body += '<section class="card" style="display:flex;flex-direction:column;gap:10px;border:2px solid var(--gold)"><b style="font-size:14.5px;line-height:1.6">' + esc(u.lock) + '</b>' + payBtn(p, U('subscribeAll')) + '</section>';
    else {
      var base = Date.UTC(t.y, t.m - 1, t.d), rows = '';
      for (var i = 0; i < 7; i++) { var dt = new Date(base + i * 864e5), y = dt.getUTCFullYear(), m = dt.getUTCMonth() + 1, dd = dt.getUTCDate(), w = dirsOf(p, c, y, m, dd);
        rows += '<tr><td>' + (i ? esc(X('md', { m: m, d: dd })) + ' ' + esc(/^(ko|ja|zh)/.test(S.lang) ? U('wdFull')[(dt.getUTCDay() + 6) % 7].slice(0, 1) : U('wdFull')[(dt.getUTCDay() + 6) % 7]) : '<b>' + esc(u.today) + '</b>') + '</td><td style="color:var(--wood)">' + (w.main ? esc(n[w.main.d]) : '—') + '</td><td style="color:var(--red)">' + w.bad.map(function (x) { return esc(n[x.d]); }).join(' · ') + (w.sonFree ? ' <span class="small">★</span>' : '') + '</td></tr>'; }
      body += '<section class="card"><h2 style="font-size:16px;margin-bottom:8px">' + esc(u.week) + '</h2><table class="dirt"><thead><tr><th></th><th>' + esc(u.good) + '</th><th>' + esc(u.bad) + '</th></tr></thead><tbody>' + rows + '</tbody></table><div class="small" style="margin-top:6px">★ ' + esc(u.sonStar) + '</div></section>';
    }
    return bar(u.title, dateLine(t) + ' · <span class="serif">' + o.pillar.txt + '</span> · ' + esc(p.name)) + '<div class="wrap" style="padding-top:8px">' +
      '<section class="card">' + baseBox(p) + '</section>' + body +
      '<p class="note">' + esc(u.note) + '<br>' + esc(u.credit) + '</p></div>' + tab('home');
  }
  function mvBase(p) { return '<section class="card" style="padding:10px 14px">' + (p.base ? '<div class="row" style="justify-content:space-between;gap:8px"><span class="small">📍 ' + esc(fill(DI().mvPlace, { n: p.base.n })) + '</span><a class="small" href="#dir">' + esc(DI().change) + '</a></div>' : '<a class="small" href="#dir">📍 ' + esc(DI().mvNoBase) + '</a>') + '</section>'; }
  function mvPlace(p, dd, full) {   // 이사 방위 화면 · 방향마다 지명
    var a = geoNames(p); if (!a) return '';
    return full ? '<div class="dirbs" style="margin-top:4px">' + bands(a, dd) + '</div>' : '<div class="small"><em>' + esc(brief(a, dd)) + '</em></div>';
  }
  document.addEventListener('submit', function (e) {
    if (!e.target || e.target.id !== 'dirf') return; e.preventDefault();
    var q = ((document.getElementById('diri') || {}).value || '').trim(); if (!q || DS.busy) return;
    DS.busy = true; DS.msg = ''; DS.list = null; DS.q = q; render();
    KF_GEO.search(q, S.lang).then(function (r) { DS.busy = false; DS.list = r; DS.msg = r.length ? '' : DI().none; render(); var el = document.getElementById('diri'); if (el) el.value = q; })
      .catch(function () { DS.busy = false; DS.msg = DI().err; render(); var el = document.getElementById('diri'); if (el) el.value = q; });
  });
  app.addEventListener('click', function (e) {
    var t = e.target.closest('[data-dirpick],[data-dirchg]'); if (!t) return;
    if (t.dataset.dirchg) { DS.edit = true; DS.list = null; DS.msg = ''; return render(); }
    var x = DS.list && DS.list[+t.dataset.dirpick]; if (!x) return;
    var p = prof(); p.base = { n: x.n, la: x.la, lo: x.lo, kr: x.kr ? 1 : 0, cc: x.cc || (x.kr ? 'KR' : '') };
    DS.edit = false; DS.list = null; save(); render();
  });

  /* ── 별자리운세의 한국적 해석 ── 황도 12궁 = 12차(천상열차분야지도) · 4원소 → 오행 */
  function ST() { return TX().star || (window.KF_TXT.ko || {}).star; }
  function stT(k, v) { var t = (ST().ui || {})[k]; if (t == null) t = window.KF_TXT.ko.star.ui[k]; return typeof t === 'string' ? fill(t, v) : t; }
  var SG_START = [[3, 21], [4, 20], [5, 21], [6, 22], [7, 23], [8, 23], [9, 23], [10, 23], [11, 22], [12, 22], [1, 20], [2, 19]];
  var SG_GLYPH = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
  var SG_BR = [10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, 11];      // 12차의 지지(강루=戌 … 추자=亥)
  var SG_EL5 = [1, 2, 0, 4];                                // 불=화 · 흙=토 · 바람=목 · 물=수
  var ST_BASE = { same: 78, get: 86, give: 74, hit: 64, win: 80 };
  function signOf(m, d) { var k = m * 100 + d; for (var i = 0; i < 12; i++) { var a = SG_START[i][0] * 100 + SG_START[i][1], b = SG_START[(i + 1) % 12][0] * 100 + SG_START[(i + 1) % 12][1]; if (a < b ? (k >= a && k < b) : (k >= a || k < b)) return i; } return 0; }
  function sgEl(i) { return SG_EL5[i % 4]; }
  function rel5(se, ge) { if (se === ge) return 'same'; if ((ge + 1) % 5 === se) return 'get'; if ((se + 1) % 5 === ge) return 'give'; if ((ge + 2) % 5 === se) return 'hit'; return 'win'; }
  function stDay(i, o) { var dp = KF.dayPillar(o.y, o.m, o.d), ge = Math.floor(dp.s / 2), rel = rel5(sgEl(i), ge), br = ddRel(SG_BR[i], dp.b), h = KF.hash('sg' + o.y + o.m + o.d + i);
    var v = ST_BASE[rel] + (br === 'hap' || br === 'samhap' ? 4 : br === 'chung' ? -6 : br === 'hae' ? -3 : 0) + (h % 7) - 3;
    return { rel: rel, pillar: dp, ge: ge, v: Math.max(45, Math.min(97, v)), txt: ST().day[rel][(h >>> 4) % 3] }; }
  function stWeek(i, t) { var ds = weekDays(t).map(function (o) { var r = stDay(i, o); return { o: o, v: r.v }; }), sum = 0; ds.forEach(function (x) { sum += x.v; });
    var v = Math.round(sum / 7), best = ds.slice().sort(function (a, c) { return c.v - a.v; })[0], care = ds.slice().sort(function (a, c) { return a.v - c.v; })[0];
    return { v: v, days: ds, best: best, care: care.v < 70 ? care : null, txt: ST().week[v >= 79 ? 'hi' : v >= 72 ? 'mid' : 'lo'] }; }
  function stPer(i, pl, key) { var ge = Math.floor(pl.s / 2), rel = rel5(sgEl(i), ge), br = ddRel(SG_BR[i], pl.b), h = KF.hash(key + i);
    return { rel: rel, pillar: pl, ge: ge, v: Math.max(45, Math.min(97, ST_BASE[rel] + (br === 'hap' || br === 'samhap' ? 3 : br === 'chung' ? -5 : 0) + (h % 5) - 2)) }; }
  function stMonth(i, t) { var r = stPer(i, KF.monthPillarAt(t.y, t.m, 15), 'sm' + t.y + t.m); r.txt = ST().month[r.rel]; return r; }
  function stYear(i, Y) { var r = stPer(i, KF.pillar(Y - 4), 'sy' + Y); r.txt = ST().year[r.rel]; return r; }
  function vStar() {
    var p = prof(), c = p ? chartOf(p) : null, A = ST(), sn = A.signs, t = todayYMD(), mine = c ? signOf(c.solar.m, c.solar.d) : null;
    var iq = qv('s'), i = iq != null && /^\d+$/.test(iq) && +iq < 12 ? +iq : (mine == null ? 0 : mine), per = ['week', 'month', 'year'].indexOf(qv('p')) >= 0 ? qv('p') : 'day';
    var Y = KF_MOVE.ipchunYear(t.y, t.m, t.d), locked = !plusOn(p), E5 = D().elements || ['木', '火', '土', '金', '水'];
    var elName = function (e) { return ['木', '火', '土', '金', '水'][e]; };
    var href = function (ii, pp) { return '#star?s=' + ii + (pp !== 'day' ? '&p=' + pp : ''); };
    var scoreOf = function (k) { return per === 'week' ? stWeek(k, t) : per === 'month' ? stMonth(k, t) : per === 'year' ? stYear(k, Y) : stDay(k, t); };
    var cur = scoreOf(i), u = A.ui;
    var tabs = '<div class="seg" role="tablist">' + ['day', 'week', 'month', 'year'].map(function (x) { return '<a role="tab" href="' + href(i, x) + '" class="' + (x === per ? 'on' : '') + '">' + esc(stT({ day: 'tabToday', week: 'tabWeek', month: 'tabMonth', year: 'tabYear' }[x])) + '</a>'; }).join('') + '</div>';
    var glyph = function (k) { return SG_GLYPH[k] + '︎'; };
    var head = '<section class="dark" style="display:flex;gap:16px;align-items:center"><div class="a6s"><span class="serif sgg">' + glyph(i) + '</span><b>' + cur.v + '</b><small>' + esc(sn[i]) + '</small></div><div style="flex:1;min-width:0"><div class="mut" style="font-size:12px">' + esc(stT({ day: 'tabToday', week: 'tabWeek', month: 'tabMonth', year: 'tabYear' }[per]) + ' · ' + a6t('', 'freeLine')) + '</div><div class="lead" style="font-size:17px">' + esc(cur.txt.h) + '</div></div></section>';
    var body = '';
    if (!locked) {
      var why = per === 'week' ? stT('weekWhy', { a: sn[i], v: cur.v }) : stT(per === 'month' ? 'whyMonth' : per === 'year' ? 'whyYear' : 'why', { y: Y, m: t.m, g: KF.STEMS[cur.pillar.s], ge: elName(cur.ge), a: sn[i], se: elName(sgEl(i)), rel: stT('relName')[cur.rel] });
      var wk = '';
      if (per === 'week') { var wdn = function (o) { return X('md', { m: o.m, d: o.d }) + ' ' + U('wdFull')[o.wd]; };
        wk = '<section class="card"><div class="wkbar">' + cur.days.map(function (x) { return '<div class="' + (x === cur.best ? 'b' : x === cur.care ? 'c' : '') + '"><i style="height:' + Math.max(8, (x.v - 40) * 1.6) + 'px"></i><b>' + x.v + '</b><small>' + esc(/^(ko|ja|zh)/.test(S.lang) ? U('wdFull')[x.o.wd].slice(0, 1) : U('wdFull')[x.o.wd].slice(0, 2)) + '</small></div>'; }).join('') + '</div>' +
          '<div style="margin-top:10px;font-size:14px;line-height:1.8"><div><b style="color:var(--wood)">' + esc(stT('best')) + '</b> · ' + esc(wdn(cur.best.o)) + '</div><div><b style="color:var(--red)">' + esc(stT('care')) + '</b> · ' + esc(cur.care ? wdn(cur.care.o) : stT('none')) + '</div></div></section>'; }
      var good = [], care = [];
      for (var k = 0; k < 12; k++) { if (k === i) continue; if (k % 4 === i % 4 || KF.branchRel(SG_BR[i], SG_BR[k]) === 'hap') good.push(sn[k]); if (KF.branchRel(SG_BR[i], SG_BR[k]) === 'chung') care.push(sn[k]); }
      var e = sgEl(i), d = D(), col = ['green', 'red', 'yellow', 'white', 'navy'][e], dir = ['E', 'S', 'C', 'W', 'N'][e], nums = [[3, 8], [2, 7], [5, 10], [4, 9], [1, 6]][e];
      body = wk + '<article class="story"><p>' + esc(cur.txt.b) + '</p><p class="small">' + esc(why) + '</p></article>' +
        '<section class="card"><div style="font-size:14.5px;line-height:1.75"><b style="color:var(--wood)">' + esc(stT('tip')) + '</b> · ' + esc(cur.txt.t) + '</div></section>' +
        '<section class="card" style="display:flex;flex-direction:column;gap:8px;font-size:14px;line-height:1.7"><div><b style="color:var(--wood)">' + esc(stT('good')) + '</b> · ' + esc(good.join(', ')) + '</div><div><b style="color:var(--red)">' + esc(stT('careSign')) + '</b> · ' + esc(care.join(', ')) + '</div>' +
        '<div><b>' + esc(stT('lucky')) + '</b> · ' + esc(stT('color')) + ' ' + esc(d.colorName[col]) + ' · ' + esc(stT('dir')) + ' ' + esc(d.dirName[dir]) + ' · ' + esc(stT('num')) + ' ' + nums.join(', ') + '</div></section>';
    }
    var lock = locked ? '<section class="card" style="display:flex;flex-direction:column;gap:10px;border:2px solid var(--gold)"><b style="font-size:14.5px;line-height:1.6">' + esc(stT('lock', { a: sn[i] })) + '</b>' + payBtn(p, U('subscribeAll')) + '</section>' : '';
    var grid = '<div class="a6g ddg">' + sn.map(function (nm, k) { var r = scoreOf(k); return '<a href="' + href(k, per) + '" class="' + (k === i ? 'on' : '') + '"><i class="sgg">' + glyph(k) + '</i><small>' + esc(nm) + (k === mine ? ' ★' : '') + '</small><b>' + r.v + '</b></a>'; }).join('') + '</div>';
    var allT = per === 'day' ? stT('allToday') : per === 'week' ? stT('allWeek') : per === 'month' ? stT('allMonth', { m: t.m }) : stT('allYear', { y: Y });
    var sd = SG_START[i], ed = SG_START[(i + 1) % 12], endD = new Date(Date.UTC(2001, ed[0] - 1, ed[1] - 1));
    var kor = '<section class="card" style="display:flex;flex-direction:column;gap:6px"><h2 style="font-size:16px">' + esc(sn[i]) + ' · ' + esc(stT('korea')) + '</h2>' +
      '<div class="small">' + esc(X('md', { m: sd[0], d: sd[1] }) + ' ~ ' + X('md', { m: endD.getUTCMonth() + 1, d: endD.getUTCDate() })) + '</div>' +
      '<div style="font-size:14px;line-height:1.7"><b>' + esc(stT('chaLine', { c: A.cha[i], s: A.su[i] })) + '</b><br>' + esc(stT('elLine', { e: A.el[i % 4] })) + '</div>' +
      '<p style="margin:0;font-size:14.5px;line-height:1.8">' + esc(A.nature[i]) + '</p></section>';
    return bar(A.title, esc(sn[i]) + (i === mine ? ' · ' + esc(stT('mine')) : '')) + '<div class="wrap" style="padding-top:8px">' + tabs + head + body + lock +
      '<section class="card" style="display:flex;flex-direction:column;gap:8px"><div class="row" style="justify-content:space-between;align-items:baseline"><h2 style="font-size:16px">' + esc(allT) + '</h2><span class="small">' + esc(stT('tapMore')) + '</span></div>' + grid + '</section>' +
      kor + '<section class="card"><p style="margin:0;font-size:13.5px;line-height:1.8">' + esc(stT('about')) + '</p></section><p class="small" style="margin:0 2px">' + esc(stT('edge')) + '</p><p class="note">' + esc(stT('note')) + '</p></div>' + tab('home');
  }

  /* ── 타로의 한국적 해석 ── 메이저 22장 · 오늘의 한 장(무료 요약) · 세 장 펼치기(이용권) */
  function TR() { return TX().tarot || (window.KF_TXT.ko || {}).tarot; }
  function trU(k, v) { var t = (TR().ui || {})[k]; if (t == null) t = window.KF_TXT.ko.tarot.ui[k]; return typeof t === 'string' ? fill(t, v) : t; }
  var TR_SYM = ['旅', '才', '仙', '生', '王', '師', '緣', '馬', '虎', '燈', '輪', '判', '柿', '變', '藥', '鬼', '雷', '星', '月', '日', '鐘', '極'];
  var TR_ROM = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];
  function trSvg(i, w) {
    w = w || 120; var back = i == null;
    var g = '<defs><linearGradient id="tg' + (back ? 'b' : i) + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26346B"/><stop offset="1" stop-color="#121A3A"/></linearGradient></defs>';
    var frame = '<rect x="2" y="2" width="116" height="196" rx="12" fill="url(#tg' + (back ? 'b' : i) + ')" stroke="#C9A24A" stroke-width="2.5"/><rect x="9" y="9" width="102" height="182" rx="8" fill="none" stroke="#C9A24A" stroke-opacity=".55" stroke-width="1"/>';
    if (back) return '<svg viewBox="0 0 120 200" width="' + w + '" role="img" aria-hidden="true">' + g + frame +
      '<g stroke="#C9A24A" stroke-opacity=".35" stroke-width="1">' + [30, 50, 70, 90, 110, 130, 150, 170].map(function (y) { return '<line x1="14" y1="' + y + '" x2="106" y2="' + y + '"/>'; }).join('') + '</g>' +
      '<circle cx="60" cy="100" r="26" fill="#121A3A" stroke="#C9A24A" stroke-width="2"/><path d="M60 74a26 26 0 0 1 0 52a13 13 0 0 1 0-26a13 13 0 0 0 0-26z" fill="#C9A24A" fill-opacity=".85"/><circle cx="60" cy="87" r="4" fill="#121A3A"/><circle cx="60" cy="113" r="4" fill="#C9A24A"/></svg>';
    return '<svg viewBox="0 0 120 200" width="' + w + '" role="img" aria-label="' + esc(TR().cards[i].k) + '">' + g + frame +
      '<text x="60" y="32" text-anchor="middle" font-family="Georgia,serif" font-size="15" fill="#E8D29A">' + TR_ROM[i] + '</text>' +
      '<circle cx="60" cy="100" r="34" fill="none" stroke="#C9A24A" stroke-opacity=".7" stroke-width="1.5"/><circle cx="60" cy="100" r="28" fill="#F5ECD6" fill-opacity=".08"/>' +
      '<text x="60" y="114" text-anchor="middle" font-family="\'Noto Serif KR\',\'Noto Serif CJK KR\',serif" font-size="40" font-weight="700" fill="#F5ECD6">' + TR_SYM[i] + '</text>' +
      '<g fill="#C9A24A" fill-opacity=".8"><circle cx="60" cy="152" r="2"/><circle cx="48" cy="152" r="1.4"/><circle cx="72" cy="152" r="1.4"/></g></svg>';
  }
  function trStore(v) { try { if (v) localStorage.setItem('kf_tarot_v1', JSON.stringify(v)); else return JSON.parse(localStorage.getItem('kf_tarot_v1') || '{}'); } catch (e) { return {}; } }
  function trChoices(p, t) { var seed = (p ? bkey(p) : 'x') + t.y + t.m + t.d, out = [];
    for (var j = 0; out.length < 3 && j < 40; j++) { var c = KF.hash('tr' + seed + j) % 22; if (out.indexOf(c) < 0) out.push(c); } return out; }
  function vTarot() {
    var p = prof(), A = TR(), t = todayYMD(), locked = !plusOn(p), st = trStore(), key = (p ? bkey(p) : 'x') + '|' + t.y + '-' + t.m + '-' + t.d;
    var pk = st.today && st.today[key], ch = trChoices(p, t), body = '';
    if (pk == null) {
      body = '<section class="card" style="display:flex;flex-direction:column;gap:12px;align-items:center"><h2 style="font-size:17px;align-self:flex-start">' + esc(trU('today')) + '</h2><p class="small" style="margin:0;align-self:flex-start">' + esc(trU('pick')) + '</p>' +
        '<div class="trrow">' + ch.map(function (c, j) { return '<button type="button" class="trc" data-trpick="' + j + '" aria-label="' + (j + 1) + '">' + trSvg(null, 96) + '</button>'; }).join('') + '</div></section>';
    } else {
      var c = A.cards[pk], fm = /^[\s\S]*?[.!?。！？](\s|$)/.exec(c.m), first = fm ? fm[0].trim() : c.m;
      body = '<section class="card" style="display:flex;flex-direction:column;gap:12px"><h2 style="font-size:17px">' + esc(trU('picked')) + '</h2><div class="trface">' + trSvg(pk, 128) +
        '<div style="min-width:0;display:flex;flex-direction:column;gap:6px"><b style="font-size:19px;font-family:var(--serif)">' + esc(c.k) + '</b><span class="small">' + esc(trU('orig')) + ' · ' + esc(c.n) + '</span><div style="font-size:14px"><b style="color:var(--wood)">' + esc(trU('key')) + '</b> · ' + esc(c.key) + '</div></div></div>' +
        '<p style="margin:0;font-size:15px;line-height:1.85">' + esc(locked ? first : c.m) + '</p>' +
        (locked ? '' : '<div style="font-size:14.5px;line-height:1.75"><b style="color:var(--wood)">' + esc(trU('tip')) + '</b> · ' + esc(c.t) + '</div>') +
        '<p class="small" style="margin:0">' + esc(trU('again')) + '</p></section>';
    }
    var sp = '';
    if (locked) sp = '<section class="card" style="display:flex;flex-direction:column;gap:10px;border:2px solid var(--gold)"><b style="font-size:14.5px;line-height:1.6">' + esc(trU('lock')) + '</b>' + payBtn(p, U('subscribeAll')) + '</section>';
    else {
      var S3 = st.spread && st.spread.k === (p ? bkey(p) : 'x') ? st.spread.c : null;
      sp = '<section class="card" style="display:flex;flex-direction:column;gap:12px"><h2 style="font-size:17px">' + esc(trU('spread')) + '</h2><p class="small" style="margin:0">' + esc(trU('spreadSub')) + '</p>';
      if (S3) {
        sp += '<div class="trrow">' + S3.map(function (c, j) { return '<div class="trmini">' + trSvg(c, 88) + '<small>' + esc(trU('pos')[j]) + '</small></div>'; }).join('') + '</div>' +
          S3.map(function (c, j) { var cd = A.cards[c]; return '<div style="display:flex;flex-direction:column;gap:4px"><b style="font-size:15px">' + esc(trU('pos')[j]) + ' · ' + esc(cd.k) + '</b><p style="margin:0;font-size:14.5px;line-height:1.8">' + esc(fill(trU('posLine')[j], { k: cd.k })) + ' ' + esc(cd.m) + '</p></div>'; }).join('') +
          '<div style="font-size:14.5px;line-height:1.8;background:var(--soft);border-radius:12px;padding:12px 14px"><b>' + esc(trU('sum')) + '</b> · ' + esc(trU('sumLine', { a: A.cards[S3[0]].k, b: A.cards[S3[1]].k, c: A.cards[S3[2]].k })) + '</div>';
      }
      sp += '<button type="button" class="btn" data-trdraw="1">' + esc(S3 ? trU('redraw') : trU('draw')) + '</button></section>';
    }
    return bar(A.title, esc(A.sub)) + '<div class="wrap" style="padding-top:8px">' + body + sp +
      '<section class="card"><p style="margin:0;font-size:13.5px;line-height:1.8">' + esc(trU('about')) + '</p></section><p class="note">' + esc(trU('note')) + '</p></div>' + tab('home');
  }
  app.addEventListener('click', function (e) {
    var b = e.target.closest('[data-trpick],[data-trdraw]'); if (!b) return;
    var p = prof(), t = todayYMD(), st = trStore();
    if (b.dataset.trpick != null) { var key = (p ? bkey(p) : 'x') + '|' + t.y + '-' + t.m + '-' + t.d; st.today = {}; st.today[key] = trChoices(p, t)[+b.dataset.trpick]; }
    else { var a = [], r = new Uint32Array(12); try { crypto.getRandomValues(r); } catch (er) { for (var q = 0; q < 12; q++) r[q] = Math.floor(Math.random() * 1e9); }
      for (var j = 0; a.length < 3 && j < 12; j++) { var c = r[j] % 22; if (a.indexOf(c) < 0) a.push(c); } st.spread = { k: p ? bkey(p) : 'x', c: a }; }
    trStore(st); render();
  });

  /* ── 라우터 ── */
  var R = { q: '' };
  function render() {
    var h = (location.hash || '#home').slice(1), hq = h.split('?'); h = hq[0]; R.q = hq[1] || '';
    if (h !== 'ask') { Q.kind = null; Q.shown = false; }
    if (DOSA) { if (!DS_OK[h]) h = 'home'; if (!S.profiles.length && !DS_FREE[h]) h = 'start'; }
    else if (!S.profiles.length && h !== 'about') h = (h === 'start' || ls('kf_seen')) ? 'start' : 'welcome';
    if (!DOSA && !NEWPAY && (h === 'consult' || h === 'judge')) h = 'home';   // 앱 안에서는 아직 (위 NEWPAY 참고)
    var v = DOSA ? { home: vDosaHome, mine: vDosaMine, consult: vConsult, me: vMe, start: vStart, about: vAbout, paid: function () { return window.KF_PAY ? KF_PAY.vPaid(R.q) : vDosaHome(); }, restore: function () { return window.KF_PAY ? KF_PAY.vRestore() : vDosaHome(); } }[h] : { home: vHome, today: vToday, week: vWeek, saju: vSaju, year: vYear, tojeong: function () { return vTojeong(); }, 'tojeong-last': function () { return vTojeong(true); }, welcome: vWelcome, pay: vPay, paid: function () { return window.KF_PAY ? KF_PAY.vPaid(R.q) : vHome(); }, restore: function () { return window.KF_PAY ? KF_PAY.vRestore() : vPay(); }, about: vAbout, gung: vGung, ask: vAsk, me: vMe, start: vStart, lotto: vLotto, move: vMove, area: vArea, ddi: vDdi, dream: vDream, pick: vPick, name: vName, dir: vDir, star: vStar, tarot: vTarot, judge: vJudge, consult: vConsult, menu: vMenu }[h] || vHome;
    document.documentElement.lang = S.lang; document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
    applyTheme();
    try { app.innerHTML = v(); } catch (x) { console.error(x); app.innerHTML = '<div class="wrap" style="padding-top:40px"><p>' + esc(x.message) + '</p><a class="btn" href="#me">' + esc(U('meTitle')) + '</a></div>'; }
    window.scrollTo(0, 0);
    app.classList.toggle('hasp1', !!app.querySelector('.p1'));
    if (h === 'tojeong-last') { var tn = document.getElementById('tnow'); if (tn) setTimeout(function () { tn.scrollIntoView({ block: 'center' }); }, 60); }
    var yon = app.querySelector('.yrs .on'); if (yon && yon.parentNode.scrollTo) yon.parentNode.scrollLeft = yon.offsetLeft - 60;
    var f = document.getElementById('f'); if (f) f.addEventListener('submit', submitStart);
    if (h === 'dream') drFilter();
    if (h === 'consult') { csAfter(); cwAfter(); }
    if (window.KF_PAY && KF_PAY.after) KF_PAY.after(h);
    // 결과 화면: 출력·PDF · 공유
    var RES = { today: 1, week: 1, saju: 1, year: 1, tojeong: 1, 'tojeong-last': 1, gung: !!G.other, ask: Q.shown, lotto: lottoOn(), move: 1, area: 1, ddi: 1, pick: 1, name: 1, dir: 1, star: 1, tarot: 1, judge: 1 };
    var w = RES[h] && app.querySelector('.wrap');
    if (w) { var d = document.createElement('div'); d.className = 'two noprint'; d.innerHTML = '<button class="btn ghost" data-print="1">🖨 ' + esc(U('print')) + '</button><button class="btn ghost" data-share="1">↗ ' + esc(U('share')) + '</button>'; w.appendChild(d); }
  }
  /* 출력 · PDF (2026-12-15 바꿈) — 누르면 고르는 창: 🖨 인쇄하기 / ⬇ PDF로 저장
     · 인쇄: 웹은 인쇄 창, 앱은 기기 인쇄 창(프린터 · 「PDF로 저장」)
     · PDF로 저장: 화면을 밝은 종이 모양으로 그려 PDF 파일을 만든 뒤
         앱 — 안드로이드 10 이상은 「다운로드」에 바로 저장, 아이폰은 「파일에 저장 · 프린트 · 카카오톡」 창
         웹 — 바로 내려받기
       예전 앱(파일 저장 기능 없음)은 기기 인쇄 창으로 넘기며 「PDF로 저장」을 고르라고 알려 줍니다 */
  function natP() { var C = window.Capacitor; return C && C.isNativePlatform && C.isNativePlatform() && C.registerPlugin ? C.registerPlugin('KFBilling') : null; }
  function inApp() { return !!(window.KFNative || natP()); }
  function doPrint() {
    var old = document.getElementById('psheet'); if (old) old.remove();
    var d = document.createElement('div'); d.className = 'sheet'; d.id = 'psheet'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.innerHTML = '<div style="display:flex;flex-direction:column;gap:12px"><b class="serif" style="font-size:18px">' + esc(U('print')) + '</b>' +
      '<button class="choice" data-pp="pdf" style="text-align:left;padding:14px;display:flex;flex-direction:column;gap:4px"><b style="font-size:16px">⬇ ' + esc(U('pdfSave')) + '</b><span class="small">' + esc(U(inApp() ? 'pdfSaveApp' : 'pdfSaveWeb')) + '</span></button>' +
      '<button class="choice" data-pp="print" style="text-align:left;padding:14px;display:flex;flex-direction:column;gap:4px"><b style="font-size:16px">🖨 ' + esc(U('printNow')) + '</b><span class="small">' + esc(U('printNowS')) + '</span></button>' +
      '<button class="btn ghost" data-close="1">' + esc(U('close')) + '</button></div>';
    document.body.appendChild(d);
    d.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-pp]');
      if (b) { d.remove(); if (b.dataset.pp === 'pdf') savePdf(); else runPrint(); return; }
      if (ev.target === d || ev.target.closest('[data-close]')) d.remove();
    });
  }
  function runPrint() {
    var N = window.KFNative;
    if (N && N.print) { N.print(); return; }
    var P = natP();
    if (P) { P.print().catch(function () { toastA(U('appOld')); }); return; }
    window.print();
  }
  // 보이는 화면을 복사해 버튼 · 입력칸 · 잠긴(흐린) 글 · 메뉴를 뺀 것 — PDF와 공유 링크가 함께 씀
  function cleanClone(asText) {
    var c = app.cloneNode(true); c.removeAttribute('id');
    c.querySelectorAll('.tab,.acts,.back,.noprint,.btn,button,.sheet,.blur,.lock .over,input,select,textarea,script,iframe,form,#kftoast,#psheet').forEach(function (el) { el.remove(); });
    c.querySelectorAll('nav').forEach(function (el) { var pv = el.previousElementSibling; if (pv && pv.classList.contains('small') && /margin-bottom:\s*-/.test(pv.getAttribute('style') || '')) pv.remove(); el.remove(); });   // 해 · 쪽 고르기 줄과 그 이름표
    if (asText) c.querySelectorAll('a').forEach(function (a) { var sp = document.createElement('span'); if (a.className) sp.className = a.className; if (a.getAttribute('style')) sp.setAttribute('style', a.getAttribute('style')); while (a.firstChild) sp.appendChild(a.firstChild); a.replaceWith(sp); });
    var f = document.createElement('div'); f.className = 'pfoot'; f.textContent = DOSA ? 'Ask Dosa · 도사님께 물어봐 · askdosa.com' : 'KoreanFortune · 한국전통운세 · koreanfortune.kr'; c.appendChild(f);
    return c;
  }
  function pageTitle() { var bt = app.querySelector('.bar .t'), bs = app.querySelector('.bar .s'); return ((bt ? bt.textContent.trim() : 'KoreanFortune') + (bs ? ' · ' + bs.textContent.trim() : '')).replace(/\s+/g, ' ').slice(0, 100); }
  var JS_LOADED = {};
  function loadJs(src) {
    if (!JS_LOADED[src]) JS_LOADED[src] = new Promise(function (ok, no) { var sc = document.createElement('script'); sc.src = src; sc.onload = ok; sc.onerror = function () { delete JS_LOADED[src]; no(new Error('load')); }; document.head.appendChild(sc); });
    return JS_LOADED[src];
  }
  var PDF_BUSY = false;
  function savePdf() {
    if (PDF_BUSY) return; PDF_BUSY = true; toastA(U('pdfMaking'), 60000);
    var route = ((location.hash || '#home').slice(1).split('?')[0].replace(/[^a-z0-9-]/gi, '') || 'page').slice(0, 24);   // 파일 이름은 영문(모든 기기에서 안전)
    var name = (DOSA ? 'AskDosa-' : 'KoreanFortune-') + route + '-' + ymdStr(todayYMD()).replace(/-/g, '') + '.pdf';
    loadJs('js/vendor/html2canvas.min.js').then(function () { return loadJs('js/vendor/jspdf.umd.min.js'); })
      .then(makePdf)
      .then(function (pdf) {
        PDF_BUSY = false;
        var N = window.KFNative, P = natP();
        if (N && N.saveFile) { N.saveFile(name, pdf.output('datauristring').split(',')[1]); hideToast(); return; }
        if (N && N.print) { toastA(U('pdfViaPrint')); N.print(); return; }   // 예전 아이폰 앱
        if (P) {
          P.saveFile({ name: name, mime: 'application/pdf', data: pdf.output('datauristring').split(',')[1] })
            .then(function (r) { if (r && r.where === 'downloads') toastA(fill(U('pdfSaved'), { f: name })); else hideToast(); },
              function () { toastA(U('pdfViaPrint')); P.print().catch(function () { toastA(U('appOld')); }); });   // 예전 안드로이드 앱
          return;
        }
        var url = URL.createObjectURL(pdf.output('blob')), a = document.createElement('a');
        a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 30000);
        toastA(U('pdfDone'));
      })
      .catch(function () { PDF_BUSY = false; toastA(U('pdfFail')); });
  }
  function makePdf() {
    var box = cleanClone(false); box.className = 'app pdfmode' + (app.classList.contains('hasp1') ? ' hasp1' : '');
    box.setAttribute('aria-hidden', 'true'); document.body.appendChild(box);
    var done = function () { box.remove(); };
    return (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () {
      var W = box.offsetWidth, H = box.scrollHeight, top0 = box.getBoundingClientRect().top;
      var scale = Math.max(1, Math.min(2, Math.sqrt(15e6 / (W * Math.max(H, 1)))));
      // 쪽을 나눌 자리: 카드 · 문단이 끝나는 곳 (글줄 한가운데서 잘리지 않게)
      var cuts = [];
      box.querySelectorAll('.card,.item,section,article,p,h2,h3,li,.row,.story>*,.p1>*').forEach(function (el) { var r = el.getBoundingClientRect(); if (r.height > 0) cuts.push(r.bottom - top0 + 4); });
      cuts.sort(function (x, y) { return x - y; });
      return window.html2canvas(box, { scale: scale, backgroundColor: '#ffffff', logging: false, useCORS: true, windowWidth: W }).then(function (cv) {
        done();
        var J = window.jspdf.jsPDF, pdf = new J({ unit: 'pt', format: 'a4', compress: true });
        var pw = pdf.internal.pageSize.getWidth(), ph = pdf.internal.pageSize.getHeight(), m = 24, iw = pw - 2 * m;
        var k = iw / W, pageCss = (ph - 2 * m) / k, y = 0, first = true;
        while (y < H - 2) {
          var lim = y + pageCss, end = lim;
          if (lim < H) { var best = 0; cuts.forEach(function (c) { if (c > y + pageCss * 0.45 && c <= lim) best = c; }); if (best) end = best; } else end = H;
          var sc = document.createElement('canvas'), sh = Math.round((end - y) * scale);
          sc.width = cv.width; sc.height = Math.max(1, sh);
          var g = sc.getContext('2d'); g.fillStyle = '#ffffff'; g.fillRect(0, 0, sc.width, sc.height);
          g.drawImage(cv, 0, Math.round(y * scale), cv.width, sh, 0, 0, cv.width, sh);
          if (!first) pdf.addPage(); first = false;
          pdf.addImage(sc.toDataURL('image/jpeg', 0.9), 'JPEG', m, m, iw, (end - y) * k);
          y = end;
        }
        return pdf;
      }, function (e) { done(); throw e; });
    });
  }
  /* 공유 (2026-12-15 바꿈) — 보고 있는 화면을 그대로 「보기 전용」 링크로 (koreanfortune.kr/s.html?id=…)
     받는 사람은 위아래로 넘겨 보기만 하고, 사람 등록 · 추가 · 결제 · 메뉴는 없습니다.
     링크를 못 만들면 예전처럼 글 + 홈페이지 주소로 */
  var SHARE_API = window.KF_SHARE_API || 'https://my-lotto-lab-api.onrender.com/api/fortune/share';
  var SITE = window.KF_SITE || 'https://koreanfortune.kr';
  var SHARED = {};
  function shareLead() {
    var lead = app.querySelector('.lead') || app.querySelector('.story p') || app.querySelector('.ink .serif');
    var txt = (lead ? lead.textContent.trim() : '').replace(/\s+/g, ' ');
    return txt.length > 160 ? txt.slice(0, 158) + '…' : txt;
  }
  function shareText(url) {
    var bt = app.querySelector('.bar .t'), txt = shareLead();
    return '[' + (DOSA ? DT().brand : U('shareFrom')) + '] ' + (bt ? bt.textContent.trim() : '') + (txt ? '\n' + txt : '') + '\n' + (url ? U('shareLinkL') + ' ' + url : SITE);
  }
  function sendShare(text) {
    var N = window.KFNative, P = natP();
    if (N && N.share) { N.share(text); return; }
    if (P) { P.share({ text: text }).catch(function () { copyText(text); }); return; }
    if (navigator.share) { navigator.share({ title: 'KoreanFortune', text: text }).catch(function () {}); return; }
    copyText(text);
  }
  function doShare() {
    var c = cleanClone(true), html = c.innerHTML, key = S.lang + '|' + html.length + '|' + html.slice(0, 200) + html.slice(-400);
    if (SHARED[key]) { sendShare(shareText(SHARED[key])); return; }
    toastA(U('shareMaking'), 20000);
    var cls = 'app' + (app.classList.contains('hasp1') ? ' hasp1' : '');
    var ctl = window.AbortController ? new AbortController() : null, tm = setTimeout(function () { if (ctl) ctl.abort(); }, 15000);
    fetch(SHARE_API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctl ? ctl.signal : undefined,
      body: JSON.stringify({ html: html, lang: S.lang, title: pageTitle(), note: U('shareView'), cls: cls, uid: ls('kf_uid') || '' }) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        clearTimeout(tm);
        if (!j || !j.ok || !j.id) throw new Error('share');
        var url = SITE + '/s.html?id=' + encodeURIComponent(j.id);
        SHARED[key] = url; hideToast(); sendShare(shareText(url));
      })
      .catch(function () { clearTimeout(tm); hideToast(); sendShare(shareText('')); });
  }
  function copyText(text) {
    var ok = function () { toastA(U('copied')); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, function () { fallbackCopy(text); ok(); });
    else { fallbackCopy(text); ok(); }
  }
  function fallbackCopy(text) { var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); }
  function hideToast() { var el = document.getElementById('kftoast'); if (el) { clearTimeout(el._t); el.hidden = true; } }
  function toastA(msg, ms) {
    var el = document.getElementById('kftoast');
    if (!el) { el = document.createElement('div'); el.id = 'kftoast'; el.setAttribute('role', 'status'); el.style.cssText = 'position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);max-width:420px;width:calc(100% - 32px);background:#221C16;color:#F4EEE3;border-radius:14px;padding:12px 14px;font-size:13.5px;line-height:1.6;z-index:30;box-shadow:0 6px 24px rgba(0,0,0,.25)'; document.body.appendChild(el); }
    el.textContent = msg; el.hidden = false; clearTimeout(el._t); el._t = setTimeout(function () { el.hidden = true; }, ms || 4200);
  }
  /* ── 종합판단운세 ── 날짜 · 사안을 정하면 가진 운세를 모두 모아 점수 · 가부 · 난이도 (기본형 · 상세형, 한 번 사면 같은 사람 · 날짜 · 사안은 계속 열림) */
  function JG() { return TX().judge || (window.KF_TXT.en || {}).judge || window.KF_TXT.ko.judge; }
  var JG_T = ['move', 'contract', 'open', 'exam', 'wedding', 'date', 'travel', 'invest', 'health'];
  var JG_AW = { move: PK_W.move, contract: PK_W.contract, open: PK_W.open, exam: PK_W.exam, wedding: PK_W.wedding, date: PK_W.date, travel: PK_W.travel, invest: { money: .6, total: .4 }, health: { health: .7, total: .3 } };
  var JG_MAIN = { move: 'family', contract: 'money', open: 'business', exam: 'exam', wedding: 'love', date: 'love', travel: 'health', invest: 'money', health: 'health' };
  var JG_DIR = { move: 1, travel: 1, open: 1 }, JG_PART = { wedding: 1, date: 1, contract: 1, open: 1, invest: 1 };
  var TR_V = [72, 82, 66, 84, 78, 74, 80, 82, 78, 64, 80, 70, 58, 56, 72, 52, 50, 84, 58, 90, 74, 86];   // 타로 22장 · 그 카드가 주는 기운(점수)
  var JG_ANIM = {};   // 이번에 연 화면에서 "작업 중" 연출을 이미 보였는지
  function dnum(o) { return o.y * 10000 + o.m * 100 + o.d; }
  function dobj(n) { return { y: Math.floor(n / 10000), m: Math.floor(n / 100) % 100, d: n % 100 }; }
  function jgOwn(p, n, tp) { if (PRO) return 2; var k = bkey(p), best = 0; ((S.ent || {}).jdg || []).forEach(function (x) { if (x.bkey === k && +x.d === n && x.t === tp) best = Math.max(best, x.x ? 2 : 1); }); return best; }
  function jgDate(o) { return fill(JG().dateFmt, { y: o.y, m: o.m, d: o.d }) + ' (' + U('wdFull')[(new Date(Date.UTC(o.y, o.m - 1, o.d)).getUTCDay() + 6) % 7] + ')'; }
  function jgCalc(p, c, o, tp, q) {
    var r = KF.daily(c, o.y, o.m, o.d), w = JG_AW[tp], area = 0;
    Object.keys(w).forEach(function (a) { area += r.scores[a] * w[a]; }); area = Math.round(area);
    var db = c.pillars.day.b, yb = c.pillars.year.b, b = r.pillar.b, why = [], pk = 70, rel = KF.branchRel(db, b);
    if (rel === 'hap') { pk += 12; why.push('hap'); } else if (rel === 'samhap') { pk += 9; why.push('samhap'); }
    if (((b - db) % 12 + 12) % 12 === 6) { pk -= 18; why.push('chung'); }
    if (((b - yb) % 12 + 12) % 12 === 6) { pk -= 10; why.push('ychung'); }
    var lu = null; try { lu = KF.solarToLunar(o.y, o.m, o.d); } catch (e) {}
    var son = !!lu && [9, 10, 19, 20, 29, 30].indexOf(lu.d) >= 0;
    if (tp === 'move') { pk += son ? 10 : -6; if (son) why.push('son'); }
    pk = Math.max(40, Math.min(98, pk + (KF.hash('jp' + dnum(o) + tp) % 7) - 3));
    var dd = ddDay(yb, o), si = signOf(c.solar.m, c.solar.d), st = stDay(si, o), card = KF.hash('jg' + bkey(p) + dnum(o) + tp) % 22;
    var comps = [{ k: 'area', v: area, w: .24, tx: A6().ten[JG_MAIN[tp]][r.tenS] }, { k: 'pick', v: pk, w: .2, why: why }, { k: 'day', v: r.scores.total, w: .14 },
      { k: 'ddi', v: dd.v, w: .1, tx: dd.txt, b: yb }, { k: 'star', v: st.v, w: .08, tx: st.txt, si: si }, { k: 'tarot', v: TR_V[card], w: .07, card: card }];
    try { var bl = KF.solarToLunar(c.solar.y, c.solar.m, c.solar.d), g = KF.tojeong(bl, lu.y), tt = (TX().toj || window.KF_TXT.ko.toj || {})[g.code];
      if (tt && tt.m) comps.push({ k: 'toj', v: tt.m[lu.m - 1].s, w: .1, t: tt.m[lu.m - 1].t, m: lu.m }); } catch (e) {}
    if (JG_DIR[tp]) { var dir = dirsOf(p, c, o.y, o.m, o.d), dv = tp === 'move' ? (son ? 88 : 58) : 72 + (dir.main ? 6 : 0) - (dir.bad.length > 1 ? 4 : 0); comps.push({ k: 'dir', v: dv, w: .07, dir: dir, son: son }); }
    if (q) comps.push({ k: 'gung', v: KF.gunghap(c, chartOf(q)).scores.total, w: .12, n: q.name });
    var sw = 0, sv = 0; comps.forEach(function (x) { sw += x.w; sv += x.v * x.w; });
    var tot = Math.round(sv / sw), chung = why.indexOf('chung') >= 0;
    if (chung) tot = Math.min(tot, 74);
    var mn = comps.reduce(function (a, x) { return x.v < a.v ? x : a; }, comps[0]), mx = comps.reduce(function (a, x) { return x.v > a.v ? x : a; }, comps[0]);
    return { o: o, r: r, tot: tot, vd: tot >= 76 ? 0 : tot >= 62 ? 1 : 2, df: (tot >= 78 && mn.v >= 64 && !chung) ? 0 : (tot < 64 || mn.v < 52 || chung) ? 2 : 1, comps: comps, best: mx, worst: mn, chung: chung, why: why };
  }
  function jgAlts(p, c, o, tp, q, base, n) {   // 앞 열흘 ~ 뒤 한 달 안에서 더 좋은 날
    var t = todayYMD(), s = addDay(o, -10), end = dnum(addDay(o, 30)), out = [];
    if (dnum(s) < dnum(t)) s = { y: t.y, m: t.m, d: t.d };
    for (var i = 0; i < 45; i++) { var x = addDay(s, i); if (dnum(x) > end) break; if (dnum(x) === dnum(o)) continue; out.push(jgCalc(p, c, x, tp, q)); }
    return out.filter(function (x) { return x.tot > base; }).sort(function (a, b) { return b.tot - a.tot || dnum(a.o) - dnum(b.o); }).slice(0, n);
  }
  function jgName(x, tp) {
    var J = JG(), cp = J.comp;
    if (x.k === 'area') return fill(cp.area, { t: A6().names[JG_MAIN[tp]] });
    if (x.k === 'ddi') return fill(cp.ddi, { a: DD().animals[x.b] });
    if (x.k === 'star') return fill(cp.star, { a: ST().signs[x.si] });
    if (x.k === 'toj') return fill(cp.toj, { m: U('monthNames')[x.m - 1] });
    if (x.k === 'gung') return fill(cp.gung, { n: x.n });
    return cp[x.k];
  }
  function jgLine(p, c, res, x, full) {   // 운세 하나 · 한 줄(기본형) 또는 풀이(상세형)
    var J = JG(), h = '', b = '';
    if (x.k === 'area') { h = x.tx.h; b = x.tx.b; }
    else if (x.k === 'pick') { h = (x.why.length ? x.why : ['plain']).map(function (k) { return J.pickWhy[k]; }).join(' '); }
    else if (x.k === 'day') { var dt = dailyText(p, c, res.r); h = dt.head; b = dt.paras.join(' ').replace(/<[^>]+>/g, ''); }
    else if (x.k === 'ddi' || x.k === 'star') { h = x.tx.h; b = x.tx.b; }
    else if (x.k === 'tarot') { var cd = TR().cards[x.card]; h = cd.k + ' · ' + cd.n; b = cd.m; }
    else if (x.k === 'toj') { h = x.t; }
    else if (x.k === 'dir') { var DN = DI().names, d = x.dir; h = (d.main ? fill(J.dirGood, { d: DN[d.main.d] }) : '') + (d.bad.length ? ' · ' + fill(J.dirBad, { d: d.bad.map(function (y) { return DN[y.d]; }).join(', ') }) : '') + (x.son != null ? ' · ' + (x.son ? J.dirSon : J.dirNoSon) : ''); }
    else if (x.k === 'gung') { h = (GT() && GT().total) ? GT().total[band(x.v)] || '' : ''; }
    var col = x.v >= 78 ? 'var(--wood)' : x.v >= 64 ? 'var(--ink)' : 'var(--red)';
    return '<div class="item" style="display:flex;flex-direction:column;gap:4px"><div class="row" style="justify-content:space-between;gap:8px;align-items:baseline"><b>' + esc(jgName(x, res.tp)) + '</b><b class="serif" style="font-size:18px;color:' + col + '">' + x.v + '</b></div>' +
      '<div class="jgbar"><i style="width:' + Math.max(4, Math.min(100, x.v)) + '%"></i></div>' + (h ? '<div style="font-size:14px;line-height:1.7">' + esc(h) + '</div>' : '') + (full && b ? '<div class="small" style="line-height:1.75">' + esc(b) + '</div>' : '') + '</div>';
  }
  function GT() { var g = TX().gung || (window.KF_TXT.ko || {}).gung; return g && g.band ? { total: g.band } : null; }
  function jgMemo(k, v) { var m = ls('kf_jmemo') || {}; if (v === undefined) return m[k] || ''; if (v) m[k] = String(v).slice(0, 120); else delete m[k]; ls('kf_jmemo', m); }
  function vJudge() {
    var J = JG(), p = prof(), t = todayYMD();
    if (!p) return bar(J.title, '') + '<div class="wrap" style="padding-top:8px"><section class="card"><p>' + esc(J.needPerson) + '</p><a class="btn" href="#start">' + esc(U('start')) + '</a></section></div>' + tab('home');
    var c = chartOf(p), dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(qv('d') || ''), o = dm ? { y: +dm[1], m: +dm[2], d: +dm[3] } : { y: t.y, m: t.m, d: t.d };
    var tp = JG_T.indexOf(qv('t')) >= 0 ? qv('t') : 'move', wid = qv('w'), q = wid ? S.profiles.filter(function (x) { return x.id === wid && x.id !== p.id; })[0] || null : null;
    var n = dnum(o), own = jgOwn(p, n, tp), key = bkey(p) + '|' + n + '|' + tp, href = '#judge?d=' + ymdStr(o) + '&t=' + tp + (q ? '&w=' + q.id : '');
    var sub = jgDate(o) + ' · ' + esc(J.topics[tp]) + ' · ' + esc(p.name);
    if (own && qv('r') === '1') {
      var seen = ls('kf_jseen') || {};
      if (!seen[key] && !JG_ANIM[key]) {   // 처음 여는 결과 · "작업 중" 단계를 보인 뒤 발표
        JG_ANIM[key] = 1;
        setTimeout(function step(i) { i = i || 0; var el = document.getElementById('jgw'); if (!el) return;
          var li = el.querySelectorAll('li'); if (i > 0 && li[i - 1]) li[i - 1].className = 'done'; if (li[i]) li[i].className = 'on';
          if (i < li.length) setTimeout(function () { step(i + 1); }, 1100); else { var s2 = ls('kf_jseen') || {}; s2[key] = 1; ls('kf_jseen', s2); render(); } }, 60);
        return bar(J.title, sub) + '<div class="wrap" style="padding-top:24px"><section class="card jgwork" id="jgw"><div class="serif jgspin" aria-hidden="true">判</div><b style="font-size:17px">' + esc(J.working) + '</b>' +
          '<ol>' + J.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></section></div>' + tab('home');
      }
      var res = jgCalc(p, c, o, tp, q); res.tp = tp; var full = own >= 2, vcol = ['#F2D27A', '#F2D27A', '#F0907E'][res.vd];
      var head = '<section class="dark" style="display:flex;gap:16px;align-items:center"><div class="a6s"><span class="serif" style="color:' + vcol + ';font-size:30px;font-weight:900">' + J.mark[res.vd] + '</span><b>' + res.tot + '</b><small>' + esc(J.score) + '</small></div>' +
        '<div style="flex:1;min-width:0"><div class="mut" style="font-size:12px">' + esc(J.resultT + ' · ' + J.kind[full ? 'jdgx' : 'jdg']) + '</div><div class="lead" style="font-size:18px">' + esc(J.verdict[res.vd]) + '</div>' +
        '<div style="margin-top:6px;font-size:13px;opacity:.9">' + esc(J.diffL) + ' · <b>' + esc(J.diff[res.df]) + '</b></div></div></section>';
      var why = '<section class="card" style="display:flex;flex-direction:column;gap:8px"><div style="font-size:14.5px;line-height:1.7">✓ ' + esc(fill(J.best, { a: jgName(res.best, tp) })) + ' (' + res.best.v + ')</div><div style="font-size:14.5px;line-height:1.7">! ' + esc(fill(J.worst, { a: jgName(res.worst, tp) })) + ' (' + res.worst.v + ')</div>' +
        (jgMemo(key) ? '<div class="small">' + esc(J.memoL) + ' · ' + esc(jgMemo(key)) + '</div>' : '') + '</section>';
      var alts = jgAlts(p, c, o, tp, q, res.tot, full ? 3 : 1);
      var altS = '<section class="card" style="display:flex;flex-direction:column;gap:8px"><h2 style="font-size:16px">' + esc(J.altT) + '</h2>' + (alts.length ? alts.map(function (a) { return '<div class="item row" style="justify-content:space-between"><span>' + esc(jgDate(a.o)) + '</span><b>' + J.mark[a.vd] + ' ' + a.tot + '</b></div>'; }).join('') : '<div class="small">' + esc(J.altNone) + '</div>') + '</section>';
      var comps = '<section class="list"><h2 style="font-size:16px;margin:0 4px">' + esc(J.compT) + '</h2>' + res.comps.map(function (x) { return jgLine(p, c, res, x, full); }).join('') + (full && ymdStr(o) !== todayStr() ? '<div class="small" style="padding:0 4px">※ ' + esc(J.dayNote) + '</div>' : '') + '</section>';
      var extra = '';
      if (full) {
        var sl = res.r.slots, bi = sl.reduce(function (a, s, i) { return s.score > sl[a].score ? i : a; }, 0), dn = D().slotName;
        var dos = [], donts = [];
        res.comps.forEach(function (x) { if (x.tx && x.tx.t && dos.indexOf(x.tx.t) < 0 && dos.length < 4) dos.push(x.tx.t); });
        var cd = TR().cards[res.comps.filter(function (x) { return x.k === 'tarot'; })[0].card]; if (cd.t && dos.length < 5) dos.push(cd.t);
        if (res.chung || res.why.indexOf('ychung') >= 0) donts.push(J.chungTip);
        res.comps.forEach(function (x) { if (x.v < 64) donts.push(fill(J.lowTip, { a: jgName(x, tp) })); });
        var tj = res.comps.filter(function (x) { return x.k === 'toj'; })[0]; if (tj && tj.v < 66) donts.push(tj.t);
        var dr = res.comps.filter(function (x) { return x.k === 'dir'; })[0]; if (dr && dr.dir.bad.length) donts.push(fill(J.dirBad, { d: dr.dir.bad.map(function (y) { return DI().names[y.d]; }).join(', ') }));
        extra = '<section class="card" style="display:flex;flex-direction:column;gap:6px"><h2 style="font-size:16px">' + esc(J.timeT) + '</h2><div class="three">' + sl.map(function (s, i) { return '<div class="' + (i === bi ? 'best' : '') + '"><span class="mut">' + esc(dn[i]) + '</span><b>' + s.score + '</b></div>'; }).join('') + '</div><div class="small">' + esc(fill(J.timeBest, { s: dn[bi] })) + '</div></section>' +
          '<section class="two"><div class="item hl"><b style="color:var(--wood)">' + esc(J.doT) + '</b>' + dos.map(function (s) { return '<div style="font-size:14px;line-height:1.7;margin-top:4px">· ' + esc(s) + '</div>'; }).join('') + '</div>' +
          '<div class="item low"><b style="color:var(--red)">' + esc(J.dontT) + '</b>' + (donts.length ? donts : [J.noWatch]).map(function (s) { return '<div style="font-size:14px;line-height:1.7;margin-top:4px">· ' + esc(s) + '</div>'; }).join('') + '</div></section>';
      } else extra = '<section class="card" style="display:flex;flex-direction:column;gap:10px;border:2px solid var(--gold)"><b style="font-size:14.5px;line-height:1.6">' + esc(J.lockT) + '</b><button class="btn" data-jgbuy="jdgx">' + '<span>' + esc(J.upgrade) + ' · <span data-price="jdgx">—</span></span></button></section>';
      return bar(J.title, sub) + '<div class="wrap" style="padding-top:8px">' + head + why + (full ? '' : altS) + comps + (full ? altS : '') + extra +
        (tp === 'health' ? '<p class="small">' + esc(J.healthNote) + '</p>' : '') + '<p class="note">' + esc(J.note) + '</p></div>' + tab('home');
    }
    // 입력 화면
    var opts = JG_T.map(function (k) { return '<option value="' + k + '"' + (k === tp ? ' selected' : '') + '>' + esc(J.topics[k]) + '</option>'; }).join('');
    var others = S.profiles.filter(function (x) { return x.id !== p.id; });
    var part = JG_PART[tp] && others.length ? '<label class="jgf"><span>' + esc(J.partner) + '</span><select id="jgw2"><option value="">' + esc(J.partnerNone) + '</option>' + others.map(function (x) { return '<option value="' + esc(x.id) + '"' + (q && q.id === x.id ? ' selected' : '') + '>' + esc(x.name) + '</option>'; }).join('') + '</select><small>' + esc(J.partnerNote) + '</small></label>' : '';
    var form = '<section class="card" style="display:flex;flex-direction:column;gap:12px"><p style="margin:0;font-size:14.5px;line-height:1.75">' + esc(J.intro) + '</p>' +
      '<label class="jgf"><span>' + esc(J.who) + '</span><b>' + esc(p.name) + '</b></label>' +
      '<label class="jgf"><span>' + esc(J.day) + '</span><input type="date" id="jgd" value="' + ymdStr(o) + '" min="' + ymdStr(t) + '" max="2100-12-31"></label>' +
      '<label class="jgf"><span>' + esc(J.topic) + '</span><select id="jgt">' + opts + '</select></label>' + part +
      '<label class="jgf"><span>' + esc(J.memo) + '</span><input id="jgm" maxlength="120" placeholder="' + esc(J.memoPh) + '" value="' + esc(jgMemo(key)) + '"><small>' + esc(J.memoNote) + '</small></label></section>';
    var buys = own ? '<a class="btn" href="' + href + '&r=1">' + esc(J.open) + '</a>' + (own < 2 ? '<button class="btn line" data-jgbuy="jdgx">' + '<span>' + esc(J.upgrade) + ' · <span data-price="jdgx">—</span></span></button>' : '') :
      '<button class="tile" data-jgbuy="jdg" style="border-color:var(--line2)"><span class="h">判</span><b>' + esc(J.basicT) + '</b><small>' + esc(J.basicS) + '</small><b data-price="jdg">—</b></button>' +
      '<button class="tile" data-jgbuy="jdgx" style="border-color:var(--gold)"><span class="h">判</span><b>' + esc(J.detailT) + '</b><small>' + esc(J.detailS) + '</small><b data-price="jdgx">—</b></button>';
    var mine = ((S.ent || {}).jdg || []).filter(function (x) { return x.bkey === bkey(p); }).sort(function (a, b) { return b.d - a.d; });
    var hist = '<section class="list"><h2 style="font-size:16px;margin:0 4px">' + esc(J.history) + '</h2>' + (mine.length ? mine.slice(0, 20).map(function (x) { var od = dobj(+x.d); return '<a class="item row" style="justify-content:space-between;color:var(--ink)" href="#judge?d=' + ymdStr(od) + '&t=' + esc(x.t) + '&r=1"><span>' + esc(jgDate(od)) + ' · ' + esc(J.topics[x.t] || x.t) + '</span><b>' + esc(J.kind[x.x ? 'jdgx' : 'jdg']) + ' ›</b></a>'; }).join('') : '<div class="small" style="padding:0 4px">' + esc(J.historyNone) + '</div>') + '</section>';
    return bar(J.title, esc(J.sub)) + '<div class="wrap" style="padding-top:8px">' + form + (own ? '<div class="small" style="padding:0 4px">✓ ' + esc(J.owned) + '</div>' : '') +
      '<section class="' + (own ? '' : 'two') + '" style="' + (own ? 'display:flex;flex-direction:column;gap:10px' : '') + '">' + buys + '</section><p class="small">' + esc(J.appNote) + '</p>' + hist + '<p class="note">' + esc(J.note) + '</p></div>' + tab('home');
  }
  function jgState() { var d = (document.getElementById('jgd') || {}).value, tp = (document.getElementById('jgt') || {}).value, w = (document.getElementById('jgw2') || {}).value;
    return { d: /^\d{4}-\d{2}-\d{2}$/.test(d || '') ? d : qv('d') || ymdStr(todayYMD()), t: JG_T.indexOf(tp) >= 0 ? tp : (qv('t') || 'move'), w: w != null ? w : (qv('w') || '') }; }
  function jgHash(s, r) { return 'judge?d=' + s.d + '&t=' + s.t + (s.w && JG_PART[s.t] ? '&w=' + s.w : '') + (r ? '&r=1' : ''); }
  document.addEventListener('change', function (e) { var id = e.target && e.target.id; if (id !== 'jgd' && id !== 'jgt' && id !== 'jgw2') return; location.hash = jgHash(jgState()); });
  document.addEventListener('input', function (e) { if (!e.target || e.target.id !== 'jgm') return; var p = prof(), s = jgState(); if (p) jgMemo(bkey(p) + '|' + s.d.replace(/-/g, '') + '|' + s.t, e.target.value.trim()); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-jgbuy]'); if (!b) return; e.preventDefault();
    var p = prof(); if (!p) { location.hash = '#start'; return; }
    var s = jgState(), n = +s.d.replace(/-/g, '');
    if (PRO) { location.hash = jgHash(s, true); return; }
    ls('kf_jgo', '#' + jgHash(s, true));
    if (window.KF_PAY) window.KF_PAY.buy(b.getAttribute('data-jgbuy'), p, n, null, s.t);
  });
  /* ── AI 역술가 상담 (#consult) ── 상담 자체는 Supabase 함수 kf-consult, 결제는 KF_PAY ── */
  var CSX_D = {};
  function CSX() { var c = TX().consult || (window.KF_TXT.en || {}).consult || window.KF_TXT.ko.consult; if (!DOSA) return c;
    var k = S.lang + '|' + (TX().dosa ? 1 : 0); if (CSX_D[k] && CSX_D[k].src === c) return CSX_D[k].v;   // 도사님께 물어봐: 앱 이름을 바꿔 보임
    var v = JSON.parse(JSON.stringify(c).replace(/한국전통운세가/g, '저희가').replace(/한국전통운세/g, '저희').replace(/韓国伝統運勢|韩国传统运势|韓國傳統運勢|KoreanFortune/g, 'Ask Dosa'));
    var nm = DS_NM[S.lang] || DS_NM.ro; CS_GEN.concat(CS_SPEC).forEach(function (a, i) { if (v.adv && v.adv[a]) v.adv[a].n = nm[i]; });   // Ask Dosa 역술가 이름 (한국전통운세와 다름)
    CSX_D[k] = { src: c, v: v }; return v; }
  // Ask Dosa 역술가 이름. 상담 서버 kf-consult 의 ADV · CJK 와 같게. (한국전통운세 이름은 data/<언어>/consult.js)
  var DS_NM = { ko: ['청운 도사', '매화 보살', '백록 선생', '달래 할매', '소담 선생', '연분 보살', '금강 도령', '문창 선생', '길지 영감', '정화 보살'],
    ja: ['青雲道士', '梅花菩薩', '白鹿先生', 'ダレおばあさん', '素談先生', '縁分菩薩', '金剛トリョン', '文昌先生', '吉地ヨンガム', '浄和菩薩'],
    'zh-Hans': ['青云道士', '梅花菩萨', '白鹿先生', '达莱奶奶', '素谈先生', '缘分菩萨', '金刚道令', '文昌先生', '吉地令监', '净和菩萨'],
    'zh-Hant': ['青雲道士', '梅花菩薩', '白鹿先生', '達萊奶奶', '素談先生', '緣分菩薩', '金剛道令', '文昌先生', '吉地令監', '淨和菩薩'],
    ro: ['Cheong-un Dosa', 'Maehwa Bosal', 'Baengnok Seonsaeng', 'Dallae Halmae', 'Sodam Seonsaeng', 'Yeonbun Bosal', 'Geumgang Doryeong', 'Munchang Seonsaeng', 'Gilji Yeonggam', 'Junghwa Bosal'] };
  var CS_URL = window.KF_CS_URL || 'https://lgwzueyhtxiywoqwshxy.supabase.co/functions/v1/kf-consult';
  var CS_GEN = ['cheongun', 'maehwa', 'baekrok', 'dallae', 'sodam'], CS_SPEC = ['yeonbun', 'geumgang', 'munchang', 'gilji', 'junghwa'];
  var CS_HAN = { cheongun: '松', maehwa: '蘭', baekrok: '玄', dallae: '艾', sodam: '海', yeonbun: '月', geumgang: '福', munchang: '奎', gilji: '龍', junghwa: '蓮' };
  if (DOSA) CS_HAN = { cheongun: '雲', maehwa: '梅', baekrok: '鹿', dallae: '福', sodam: '談', yeonbun: '緣', geumgang: '金', munchang: '文', gilji: '吉', junghwa: '和' };
  var CS_MODES = ['tt', 'tv', 'vt', 'vv'];
  var CS = { oid: null, st: null, err: '', busy: '', draft: '', agree: false, typing: false, partner: '', pick: { m: 'tt', t: 1 }, txt: {}, audio: {}, vbusy: -1, playing: -1, rec: null, au: null, endAsk: false };
  function csIsKind(k) { return /^c(tt|tv|vt|vv)[12]$/.test(k || ''); }
  function csAv(k, big) { return '<span class="csav pic' + (big ? ' big' : '') + '" aria-hidden="true"><img src="img/' + (DOSA ? 'adv' : 'kf') + '/' + k + '.svg" alt="" width="64" height="64"></span>'; }   // 얼굴 그림: 한국전통운세 tools/kf_faces.js · Ask Dosa tools/dosa_faces.js
  function csKindTxt(kind) { var C = CSX(); return C.modes[kind.slice(1, 3)] + ' · ' + C.tiers[kind.slice(3)]; }
  function csSt(oid, v) { var m = ls('kf_csst') || {}; if (v === undefined) return m[oid] || 'ready'; m[oid] = v; ls('kf_csst', m); }
  function csMine(a) { return ((S.ent || {}).cs || []).filter(function (x) { return !a || x.a === a; }).sort(function (x, y) { return String(y.at).localeCompare(String(x.at)); }); }
  function csWho(x) { var k = x && x.bkey; return S.profiles.filter(function (p) { return bkey(p) === k; })[0] || prof(); }
  function csApi(act, body) {
    body = body || {}; body.act = act; body.uid = ls('kf_uid') || ''; body.oid = body.oid || CS.oid;
    return fetch(CS_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return { ok: false, error: 'server' }; }); }, function () { return { ok: false, error: 'net' }; });
  }
  function csErr(code) { var C = CSX(); return code === 'agree' ? C.needAgree : (C.err[code] || C.err.server); }
  // 역술가에게 넘길 운세 자료 — 앱의 계산 결과만(글 풀이는 역술가가 직접)
  function csCtx(p, q) {
    var c = chartOf(p), t = todayYMD(), o = { name: String(p.name || '').slice(0, 40), gender: p.gender === 'M' ? 'male' : 'female', today: ymdStr(t), appLanguage: S.lang };
    if (DOSA) o.appSite = 'askdosa';
    var gz = function (x) { return x ? KF.STEMS[x.s] + KF.BRANCHES[x.b] + '(' + KF.STEMS_KO[x.s] + KF.BRANCHES_KO[x.b] + ')' : 'unknown'; };
    var tg = function (i) { return KF.TEN[i] + '/' + KF.TEN_KEY[i]; };
    var sc = function (s) { return { total: s.total, money: s.money, work: s.work, people: s.people, love: s.love, health: s.health, business: s.business, exam: s.exam, family: s.family }; };
    var EN = KF.ELEM, ANI = ['rat', 'ox', 'tiger', 'rabbit', 'dragon', 'snake', 'horse', 'goat', 'monkey', 'rooster', 'dog', 'pig'];
    var SIGN = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
    try {
      var P = c.pillars;
      o.birth = { solar: ymdStr(c.solar), time: p.hh == null ? 'unknown' : ('0' + p.hh).slice(-2) + ':' + ('0' + (p.mm || 0)).slice(-2), enteredAs: p.cal === 'lunar' ? 'lunar calendar' : 'solar calendar' };
      o.pillars = { year: gz(P.year), month: gz(P.month), day: gz(P.day), hour: gz(P.hour) };
      o.dayMaster = KF.STEMS[c.dayMaster] + ' ' + EN[c.dayMasterEl];
      o.elementCount = {}; EN.forEach(function (e, i) { o.elementCount[e] = c.elements[i]; });
      o.missingElements = (c.missing || []).map(function (i) { return EN[i]; });
      o.dayMasterStrength = (c.strong ? 'strong' : 'weak') + ' (' + c.strength + '/100)';
      o.helpfulElements = EN.filter(function (e, i) { return c.fav[i] > 0.3; }); o.burdenElements = EN.filter(function (e, i) { return c.fav[i] < -0.3; });
      var age = t.y - c.solar.y, du = c.daeun.list, ni = -1; du.forEach(function (x, i) { if (age >= x.age) ni = i; });
      o.age = age;
      o.tenYearLuck = du.slice(Math.max(0, ni - 1), ni + 3).map(function (x) { return { fromAge: x.age, pillar: x.pillar.txt, score: x.score, current: x === du[ni] }; });
      [t.y, t.y + 1].forEach(function (Y, i) { var yr = KF.yearly(c, Y); o[i ? 'nextYear' : 'thisYear'] = { year: Y, pillar: gz(yr.pillar), tenGod: tg(yr.tenS), scores: sc(yr.scores) }; });
      o.thisYearMonthScores = { note: 'by lunar month 1-12 (month 1 starts around Feb 4)', scores: monthScores(c, t.y) };
      var r = KF.daily(c, t.y, t.m, t.d);
      o.todayLuck = { dayPillar: gz(r.pillar), tenGod: tg(r.tenS), scores: sc(r.scores), clashWithBirthDay: !!r.chung, harmonyWithBirthDay: !!r.hap,
        bestTime: { morning: r.slots[0].score, afternoon: r.slots[1].score, evening: r.slots[2].score }, lucky: { color: r.lucky.color, numbers: r.lucky.nums, direction: r.lucky.dir } };
      var days = []; for (var i = 1; i <= 30; i++) { var od = addDay(t, i), dr = KF.daily(c, od.y, od.m, od.d); days.push({ date: ymdStr(od), score: dr.scores.total }); }
      days.sort(function (a, b) { return b.score - a.score; }); o.next30Days = { best: days.slice(0, 4), weakest: days.slice(-3) };
      o.zodiacAnimal = KF.BRANCHES[P.year.b] + ' ' + ANI[P.year.b]; o.westernSign = SIGN[signOf(c.solar.m, c.solar.d)];
      var sj = KF_MOVE.samjae(P.year.b, t.y); o.samjae = sj < 0 ? 'not this year' : ['entering year (들삼재)', 'middle year (눌삼재)', 'leaving year (날삼재)'][sj];
    } catch (e) {}
    try { var bl = KF.solarToLunar(c.solar.y, c.solar.m, c.solar.d), lu = KF.solarToLunar(t.y, t.m, t.d), g = KF.tojeong(bl, lu.y), tt = (TX().toj || window.KF_TXT.ko.toj || {})[g.code];
      if (tt && tt.m) o.tojeong = { lunarYear: lu.y, thisLunarMonth: lu.m, monthScores: tt.m.map(function (x) { return x.s; }), thisMonth: String(tt.m[lu.m - 1].t || '').slice(0, 240) }; } catch (e) {}
    try { var mv = KF_MOVE.year(KF_MOVE.ipchunYear(t.y, t.m, t.d), moveCtx(p).me);
      o.movingDirectionsThisYear = { good: KF_MOVE.DIRS.filter(function (d) { return mv.dirs[d].level === 0; }), avoid: KF_MOVE.DIRS.filter(function (d) { return mv.dirs[d].level === 2; }) }; } catch (e) {}
    if (q) try { var c2 = chartOf(q), gg = KF.gunghap(c, c2), Q2 = c2.pillars;
      o.partner = { name: String(q.name || '').slice(0, 40), gender: q.gender === 'M' ? 'male' : 'female', pillars: { year: gz(Q2.year), month: gz(Q2.month), day: gz(Q2.day), hour: gz(Q2.hour) }, dayMaster: KF.STEMS[c2.dayMaster] + ' ' + EN[c2.dayMasterEl], compatibilityScores: gg.scores }; } catch (e) {}
    return o;
  }
  function vConsult() {
    var C = CSX(), p = prof();
    if (!p && !DOSA) return bar(C.title, '') + '<div class="wrap" style="padding-top:8px"><section class="card"><p>' + esc(C.needPerson) + '</p><a class="btn" href="#start">' + esc(U('start')) + '</a></section></div>' + tab('home');
    var oid = qv('o'), a = qv('a');
    if (DOSA && !oid && !(a && C.adv[a])) return vDosaPick();
    if (oid) return csRoom(oid);
    if (a && C.adv[a]) return csAdv(a);
    var card = function (k) { var x = C.adv[k]; return '<a class="card row csc" href="#consult?a=' + k + '">' + csAv(k) + '<span style="flex:1;min-width:0"><b>' + esc(x.n) + '</b> <span class="csbadge">' + esc(C.aiBadge) + '</span><br><span class="cst">' + esc(x.t) + '</span><br><span class="small">' + esc(x.s) + '</span></span></a>'; };
    var mine = csMine();
    var mineH = '<section class="list"><h2 style="font-size:16px;margin:0 4px">' + esc(C.mine) + '</h2>' + (mine.length ? mine.slice(0, 20).map(function (x) {
      var st = csSt(x.oid), w = csWho(x); return '<a class="item row" style="justify-content:space-between;gap:8px;color:var(--ink)" href="#consult?o=' + encodeURIComponent(x.oid) + '"><span style="min-width:0">' + esc((C.adv[x.a] || {}).n || x.a) + ' · ' + esc(csKindTxt(x.p)) + '<br><span class="small">' + esc(w ? w.name : '') + ' · ' + esc(String(x.at || '').slice(0, 10)) + '</span></span><b class="csst ' + st + '">' + esc(C.st[st]) + ' ›</b></a>'; }).join('')
      : '<div class="small" style="padding:0 4px">' + esc(C.mineNone) + '</div>') + '</section>';
    return bar(C.title, esc(C.sub)) + '<div class="wrap" style="padding-top:8px"><section class="card" style="display:flex;flex-direction:column;gap:8px"><p style="margin:0;font-size:14.5px;line-height:1.75">' + esc(C.intro) + '</p><div class="small">' + esc(C.limit) + '</div></section>' +
      (mine.length ? mineH : '') +
      '<h2 style="font-size:17px;margin:6px 4px 0">' + esc(C.genT) + ' <span class="small">' + esc(C.genS) + '</span></h2><section class="list">' + CS_GEN.map(card).join('') + '</section>' +
      '<h2 style="font-size:17px;margin:6px 4px 0">' + esc(C.specT) + ' <span class="small">' + esc(C.specS) + '</span></h2><section class="list">' + CS_SPEC.map(card).join('') + '</section>' +
      (mine.length ? '' : mineH) + '<p class="note">' + esc(C.note) + '</p></div>' + tab('home');
  }
  /* ── 도사님께 물어봐 (DOSA) ── 대문 · 역술가 고르기(고민별 추천) · 내 상담 ── */
  function DT() { return TX().dosa || (window.KF_TXT.en || {}).dosa || window.KF_TXT.ko.dosa || {}; }
  var DS_OK = { home: 1, consult: 1, mine: 1, me: 1, start: 1, about: 1, paid: 1, restore: 1 }, DS_FREE = { home: 1, consult: 1, mine: 1, start: 1, about: 1 };
  var DS_REC = { love: ['yeonbun', 'maehwa'], money: ['geumgang', 'sodam'], work: ['sodam', 'munchang'], move: ['gilji', 'cheongun'], exam: ['munchang', 'baekrok'], family: ['junghwa', 'dallae'], health: ['dallae', 'baekrok'], etc: ['cheongun', 'maehwa'] };
  function dsLive() { return csMine().filter(function (o) { return csSt(o.oid) !== 'over'; }); }
  function dsMineRow(x) { var C = CSX(), st = csSt(x.oid), w = csWho(x);
    return '<a class="item row" style="justify-content:space-between;gap:10px;color:var(--ink)" href="#consult?o=' + encodeURIComponent(x.oid) + '">' + csAv(x.a) + '<span style="flex:1;min-width:0">' + esc((C.adv[x.a] || {}).n || x.a) + ' · ' + esc(csKindTxt(x.p)) + '<br><span class="small">' + esc(w ? w.name : '') + ' · ' + esc(String(x.at || '').slice(0, 10)) + '</span></span><b class="csst ' + st + '">' + esc(C.st[st]) + ' ›</b></a>'; }
  function vDosaHome() {
    var T = DT(), C = CSX(), live = dsLive(), all = CS_GEN.concat(CS_SPEC);
    var faces = all.map(function (k) { return '<a class="dface" href="#consult?a=' + k + '">' + csAv(k) + '<span>' + esc(C.adv[k].n) + '</span></a>'; }).join('');
    var steps = T.steps.map(function (x, i) { return '<li><b class="dnum">' + (i + 1) + '</b><span><b>' + esc(x.t) + '</b><br><span class="small">' + esc(x.s) + '</span></span></li>'; }).join('');
    return '<div class="top"><div class="brand"><div class="seal">問</div><b>' + esc(T.brand) + '</b></div>' + acts(false) + '</div>' +
      '<div class="wrap">' +
      '<section class="dgate"><div class="dsign"><span class="serif">' + esc(T.brand) + '</span><small>ASK DOSA · ' + esc(T.tagline) + '</small></div>' +
      '<p>' + esc(T.heroS) + '</p><a class="btn gold" href="#consult">' + esc(T.enter) + '</a><span class="dai">' + esc(T.aiNote) + '</span></section>' +
      (live.length ? '<section class="list"><h2 style="font-size:16px;margin:0 4px">' + esc(T.liveT) + '</h2>' + live.slice(0, 3).map(dsMineRow).join('') + '</section>' : '') +
      '<h2 style="font-size:17px;margin:6px 4px 0">' + esc(T.meetT) + '</h2><div class="dfaces">' + faces + '</div>' +
      '<section class="card"><h2 style="font-size:16px;margin:0 0 10px">' + esc(T.stepsT) + '</h2><ol class="dsteps">' + steps + '</ol></section>' +
      '<p class="note">' + esc(C.note) + '</p><p class="small" style="text-align:center"><a href="privacy.html" target="_blank" rel="noopener">' + esc(U('privacyL') || 'Privacy') + '</a> · <a href="terms.html" target="_blank" rel="noopener">' + esc(U('terms')) + '</a></p></div>' + tab('home');
  }
  function vDosaPick() {
    var T = DT(), C = CSX(), cat = CS_CATS.indexOf(ls('kf_dcat')) >= 0 ? ls('kf_dcat') : '', rec = cat ? DS_REC[cat] : [];
    var card = function (k, r) { var x = C.adv[k]; return '<a class="card row csc' + (r ? ' hl' : '') + '" href="#consult?a=' + k + '"' + (r ? ' style="border:2px solid var(--gold)"' : '') + '>' + csAv(k) + '<span style="flex:1;min-width:0"><b>' + esc(x.n) + '</b> ' + (r ? '<span class="csbadge drec">' + esc(T.recB) + '</span> ' : '') + '<span class="csbadge">' + esc(C.aiBadge) + '</span><br><span class="cst">' + esc(x.t) + '</span><br><span class="small">' + esc(x.s) + '</span></span></a>'; };
    var cats = '<div class="cwcats">' + CS_CATS.map(function (k) { return '<button class="pill' + (cat === k ? ' on' : '') + '" data-dcat="' + k + '" aria-pressed="' + (cat === k) + '">' + esc(C.w.cats[k]) + '</button>'; }).join('') + '</div>';
    var rest = function (l) { return l.filter(function (k) { return rec.indexOf(k) < 0; }); };
    return bar(T.pickT, esc(T.pickS)) + '<div class="wrap" style="padding-top:8px"><section class="card" style="display:flex;flex-direction:column;gap:10px"><b style="font-size:15.5px">' + esc(T.catQ) + '</b>' + cats + '<span class="small">' + esc(T.catHint) + '</span></section>' +
      (rec.length ? '<h2 style="font-size:17px;margin:6px 4px 0">' + esc(T.recT) + '</h2><section class="list">' + rec.map(function (k) { return card(k, 1); }).join('') + '</section>' : '') +
      '<h2 style="font-size:17px;margin:6px 4px 0">' + esc(C.genT) + ' <span class="small">' + esc(C.genS) + '</span></h2><section class="list">' + rest(CS_GEN).map(function (k) { return card(k); }).join('') + '</section>' +
      '<h2 style="font-size:17px;margin:6px 4px 0">' + esc(C.specT) + ' <span class="small">' + esc(C.specS) + '</span></h2><section class="list">' + rest(CS_SPEC).map(function (k) { return card(k); }).join('') + '</section>' +
      '<section class="card" style="display:flex;flex-direction:column;gap:6px"><div class="small">' + esc(C.limit) + '</div></section><p class="note">' + esc(C.note) + '</p></div>' + tab('consult');
  }
  function vDosaMine() {
    var T = DT(), C = CSX(), mine = csMine();
    return bar(T.mineT, '') + '<div class="wrap" style="padding-top:8px">' + (mine.length ? '<section class="list">' + mine.slice(0, 40).map(dsMineRow).join('') + '</section><p class="small" style="padding:0 4px">' + esc(T.mineNote) + '</p>'
      : '<section class="card" style="display:flex;flex-direction:column;gap:10px"><p style="margin:0">' + esc(C.mineNone) + '</p><a class="btn" href="#consult">' + esc(T.enter) + '</a></section>') +
      '<a class="btn ghost" href="#restore">' + esc(T.restore) + '</a></div>' + tab('mine');
  }
  app.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-dcat]'); if (!b) return;
    var k = b.getAttribute('data-dcat'); ls('kf_dcat', ls('kf_dcat') === k ? '' : k); render();
  });
  function csNotice(open) { var C = CSX(); return '<section class="card csnote"><b style="font-size:15px">' + esc(C.noticeT) + '</b><ol>' + C.notice.slice(0, open ? 99 : 4).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
    (open ? '' : '<details><summary class="small">' + esc(C.noticeMore) + '</summary><ol start="5">' + C.notice.slice(4).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></details>') + '</section>'; }
  function csAdv(k) {
    var C = CSX(), x = C.adv[k], p = prof(), m = CS.pick.m, t = CS.pick.t, kind = 'c' + m + t;
    var own = csMine(k).filter(function (o) { return csSt(o.oid) !== 'over'; });
    var modes = CS_MODES.map(function (md) { return '<button class="csopt' + (md === m ? ' on' : '') + '" data-csm="' + md + '" aria-pressed="' + (md === m) + '"><b>' + esc(C.modes[md]) + '</b><small>' + esc(C.modeS[md]) + '</small></button>'; }).join('');
    var tiers = [1, 2].map(function (tt) { return '<button class="csopt' + (tt === t ? ' on' : '') + '" data-cst="' + tt + '" aria-pressed="' + (tt === t) + '"><b>' + esc(C.tiers[tt]) + ' · <span data-price="c' + m + tt + '">—</span></b><small>' + esc(C.tierS[tt]) + '</small></button>'; }).join('');
    return bar(x.n, esc(x.t), 'consult') + '<div class="wrap" style="padding-top:8px">' + (DOSA ? '<div class="dosabig">' + csAv(k, 1) + '</div>' : '') +
      '<section class="card" style="display:flex;gap:14px;align-items:center">' + (DOSA ? '' : csAv(k, 1)) + '<div style="flex:1;min-width:0"><b style="font-size:19px" class="serif">' + esc(x.n) + '</b> <span class="csbadge">' + esc(C.aiBadge) + '</span><div class="cst" style="margin-top:4px">' + esc(x.t) + '</div><div style="font-size:14px;line-height:1.7;margin-top:6px">' + esc(x.s) + '</div></div></section>' +
      (own.length ? own.map(function (o) { var w = csWho(o), pt = (DOSA && S.lang === 'ko' ? '복채 {p}을 내셨습니다.' : C.paidT || C.owned).split('{p}');   // 결제한 상담: 다시 결제 버튼 대신 들어가기 (2026-12-16)
        return '<section class="card cspaid"><b class="serif" style="font-size:17px">✓ ' + esc(pt[0]) + (pt.length > 1 ? '<span data-price="' + esc(o.p) + '">—</span>' + esc(pt[1]) : '') + '</b><div class="small">' + esc(csKindTxt(o.p)) + (w ? ' · ' + esc(w.name) : '') + ' · ' + esc(C.st[csSt(o.oid)]) + '</div>' +
          '<a class="btn" href="#consult?o=' + encodeURIComponent(o.oid) + '">' + esc(C.enterBtn || C.st[csSt(o.oid)]) + ' ›</a></section>'; }).join('') +
        (CS.more !== k ? '<button class="btn ghost" data-csmore="' + k + '">' + esc(C.moreBtn || '+') + '</button>' : '') : '') +
      (own.length && CS.more !== k ? '' : '<section class="card" style="display:flex;flex-direction:column;gap:12px"><label class="jgf"><span>' + esc(C.who) + '</span><span class="row" style="justify-content:space-between;gap:8px">' + (p ? '<b>' + esc(p.name) + '</b>' : '<span class="small">' + esc(DT().noWho) + '</span>') + (S.profiles.length > 1 ? '<button class="pill" data-whosheet="1">' + esc(X('whoBtn')) + '</button>' : '') + '</span></label>' +
      '<div class="jgf"><span>' + esc(C.modeT) + '</span><div class="csopts">' + modes + '</div></div>' +
      '<div class="jgf"><span>' + esc(C.tierT) + '</span><div class="csopts two1">' + tiers + '</div></div>' +
      '<div class="small">' + esc(C.limit) + '<br>' + esc(C.prep) + '</div>' +
      '<button class="btn" data-csbuy="' + kind + '"><span>' + esc(DOSA ? DT().buy : C.buy) + ' · <span data-price="' + kind + '">—</span></span></button></section>') +
      '<section class="card" style="display:flex;flex-direction:column;gap:8px"><b style="font-size:15px">' + esc(C.examples) + '</b>' + x.q.map(function (s) { return '<div class="item" style="font-size:14px">“' + esc(s) + '”</div>'; }).join('') + '</section>' +
      csNotice(false) + '<p class="note">' + esc(C.note) + '</p></div>' + tab('home');
  }
  function csLoad(oid) {
    CS = { oid: oid, up: [], tkErr: '', st: null, err: '', busy: 'load', draft: '', agree: false, typing: false, partner: '', pick: CS.pick, txt: {}, audio: {}, vbusy: -1, playing: -1, rec: null, au: CS.au, endAsk: false };
    csApi('state', { oid: oid }).then(function (r) { if (CS.oid !== oid) return; CS.busy = ''; if (r.ok) { CS.st = r; csMark(); } else CS.err = r.error || 'server'; if (/^consult/.test((location.hash || '').slice(1))) render(); });
  }
  function csMark() { var s = CS.st; if (s) csSt(CS.oid, !s.started ? 'ready' : s.over ? 'over' : s.paused ? 'paused' : 'live'); }
  function csRoom(oid) {
    var C = CSX(), ent = csMine().filter(function (x) { return x.oid === oid; })[0];
    if (CS.oid !== oid) csLoad(oid);
    var a = (CS.st && CS.st.advisor) || (ent && ent.a) || 'cheongun', x = C.adv[a] || C.adv.cheongun, kind = CS.st ? 'c' + CS.st.mode + CS.st.tier : ent ? ent.p : 'ctt1';
    var head = bar(x.n, esc(csKindTxt(kind)), 'consult?a=' + a);
    if (CS.busy === 'load') return head + '<div class="wrap" style="padding-top:40px;text-align:center"><div class="serif jgspin" style="font-size:40px;color:var(--red)">' + CS_HAN[a] + '</div><p class="small">' + esc(C.loading) + '</p></div>' + tab('home');
    if (!CS.st) return head + '<div class="wrap" style="padding-top:16px"><section class="card"><p style="margin:0 0 10px">' + esc(csErr(CS.err)) + '</p><button class="btn ghost" data-csreload="1">↻</button></section></div>' + tab('home');
    var s = CS.st, w = csWho(ent);
    if (!s.started) return head + csWait(a, x, ent, w) + tab('home');
    var vOut = s.mode === 'tv' || s.mode === 'vv', vIn = s.mode === 'vt' || s.mode === 'vv';
    var msgs = (s.msgs && s.msgs[0] && s.msgs[0].r === 'a') ? '' : '<div class="csb a">' + csAv(a) + '<div class="csm"><b class="csn">' + esc(x.n) + '</b><div>' + esc(fill(C.hello, { n: x.n, p: w ? w.name : '' })) + '</div></div></div>';
    (s.msgs || []).forEach(function (m, i) {
      if (m.r === 'u') { msgs += '<div class="csb u"><div class="csm" dir="auto">' + (m.v ? '<span class="small">🎤 ' + esc(C.heardL) + '</span><br>' : '') + esc(m.t) + '</div></div>'; return; }
      var show = !vOut || CS.txt[i];
      msgs += '<div class="csb a" id="csm' + i + '">' + csAv(a) + '<div class="csm"><b class="csn">' + esc(x.n) + '</b>' +
        (vOut ? '<div class="row" style="gap:8px;flex-wrap:wrap;margin:4px 0"><button class="pill csplay" data-csplay="' + i + '">' + (CS.vbusy === i ? esc(C.speaking) : CS.playing === i ? '■ ' + esc(C.stop) : '▶ ' + esc(CS.audio[i] ? C.replay : C.play)) + '</button><button class="pill" data-cstxt="' + i + '">' + esc(show ? C.hideText : C.showText) + '</button><span class="cstag">' + esc(C.voiceTag) + '</span></div>' : '') +
        (show ? '<div class="cstx" dir="auto">' + esc(m.t).replace(/\n/g, '<br>') + '</div>' : '') + '<span class="cstag">' + esc(C.aiTag) + '</span></div></div>';
    });
    if (CS.pending) msgs += '<div class="csb u"><div class="csm">' + esc(CS.pending) + '</div></div>';
    if (CS.busy === 'ask' || CS.busy === 'listen') msgs += '<div class="csb a">' + csAv(a) + '<div class="csm"><b class="csn">' + esc(x.n) + '</b><div class="csdots" role="status">' + esc(CS.busy === 'listen' ? C.listening : C.thinking) + '<i></i><i></i><i></i></div></div></div>';
    var left = s.q_max - s.q_used, over = s.over;
    var Z = C.pz || {}, canPz = !over && !s.paused && Z.btn && s.pause_left > 0, dis = CS.busy || CS.rec ? ' disabled' : '';
    // 위 띠(화면을 내려도 따라옴)에도 멈춤 · 끝내기 단추 (2026-12-17 대표님: 끝내기가 눈에 잘 띄게)
    var stat = '<div class="csstat"><div class="csst1" role="status"><span>' + esc(fill(C.qLeft, { n: Math.max(0, left) })) + '</span><span id="cstime">' + esc(fill(C.tLeft, { t: csClock(s) })) + '</span></div>' +
      (over ? '' : '<div class="csst2">' + (canPz ? '<button data-cspause="1"' + dis + '>⏸ ' + esc(Z.btn) + '</button>' : '') + '<button class="end" data-csend="1">■ ' + esc(C.endBtn) + '</button></div>') + '</div>';
    var input = '';
    if (!over && s.paused) input = '<section class="card cspz" style="display:flex;flex-direction:column;gap:8px;text-align:center"><b>⏸ ' + esc(Z.t) + '</b><span class="small">' + esc(fill(Z.note || '', { d: csWhen(s.resume_by || s.ends_at) })) + '</span>' +
      (CS.err ? '<div class="small" role="alert" style="color:var(--red)">' + esc(csErr(CS.err)) + '</div>' : '') +
      '<button class="btn" data-csresume="1"' + (CS.busy ? ' disabled' : '') + '>▶ ' + esc(Z.resume) + '</button><button class="btn line" data-csend="1">■ ' + esc(C.endBtn) + '</button></section>';
    else if (over) input = '<section class="card" style="display:flex;flex-direction:column;gap:6px;text-align:center"><b>' + esc(left <= 0 ? C.qUp : csLeftSec(s) <= 0 ? C.timeUp : C.ended) + '</b><span class="small">' + esc(C.ended) + '</span>' + (s.purged ? '<span class="small">' + esc(C.purged) + '</span>' : '') + '<a class="btn ghost" href="#consult">' + esc(C.title) + '</a></section>';
    else {
      var typing = !vIn || CS.typing;
      if (typing) input = '<div class="csin"><textarea id="csq" maxlength="500" rows="2" placeholder="' + esc(C.ph) + '"' + (CS.busy ? ' disabled' : '') + '>' + esc(CS.draft) + '</textarea><button class="btn" data-cssend="1"' + (CS.busy ? ' disabled' : '') + '>' + esc(C.send) + '</button></div>';
      else input = '<div class="csmicw"><button class="csmic' + (CS.rec ? ' on' : '') + '" data-csrec="1"' + (CS.busy ? ' disabled' : '') + ' aria-label="' + esc(CS.rec ? C.recStop : C.rec) + '"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">' + (CS.rec ? '<rect x="7" y="7" width="10" height="10" rx="2"/>' : '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>') + '</svg></button><b>' + esc(CS.rec ? C.recStop : C.rec) + '</b><span class="small" id="csrect">' + esc(CS.rec ? '0:00 / 1:00' : C.recHint) + '</span></div>';
      if (vIn) input += '<button class="pill" style="align-self:center" data-cstype="1">' + esc(typing ? C.voiceInstead : C.typeInstead) + '</button>';
      if (!(s.msgs || []).length && typing) input += '<div class="csex"><span class="small">' + esc(C.examples) + '</span>' + x.q.map(function (q, i) { return '<button class="pill" data-csex="' + i + '">' + esc(q) + '</button>'; }).join('') + '</div>';
      if (CS.err) input += '<div class="small" role="alert" style="color:var(--red);text-align:center">' + esc(csErr(CS.err)) + '</div>';
      input += '<div class="' + (canPz ? 'two' : '') + ' csctl">' + (canPz ? '<button class="btn ghost" data-cspause="1"' + dis + '>⏸ ' + esc(Z.btn) + '</button>' : '') + '<button class="btn line" data-csend="1">■ ' + esc(C.endBtn) + '</button></div>' +
        (canPz && Z.hint ? '<p class="small" style="margin:0;text-align:center">' + esc(fill(Z.hint, { n: s.pause_left })) + '</p>' : '');
    }
    var ask = CS.endAsk && !over ? '<div class="csask" data-csendno="1"><section class="card" role="dialog" aria-modal="true" style="display:flex;flex-direction:column;gap:10px"><b style="font-size:15px">' + esc(C.endAsk) + '</b><div class="two"><button class="btn ghost" data-csendno="1">' + esc(C.endNo) + '</button><button class="btn line" data-csendyes="1">' + esc(C.endYes) + '</button></div></section></div>' : '';
    return head + '<div class="wrap csroom" style="padding-top:8px">' + stat + '<div class="cschat" id="cschat">' + msgs + '</div>' + input + '<p class="note">' + esc(C.note) + '</p></div>' + ask + tab('home');
  }

  /* ── 대기실: 번호표 · 접수지 · 문서 올리기 ── */
  var CW_BASE = 180, CW_MIN = 90, CW_ADD = 180, CW_ADDMAX = 4;   // 기본 3분 · 접수하면 최소 1분 30초 · 3분씩 최대 4번(모두 15분)
  var CS_CATS = ['love', 'money', 'work', 'move', 'exam', 'family', 'health', 'etc'];
  function cwGet(oid) { var m = ls('kf_csw') || {}; return m[oid] || { place: '', cat: DOSA && CS_CATS.indexOf(ls('kf_dcat')) >= 0 ? ls('kf_dcat') : '', q: '', add: 0, sub: 0 }; }
  function cwSet(oid, w) { var m = ls('kf_csw') || {}; m[oid] = w; var k = Object.keys(m); if (k.length > 30) delete m[k[0]]; ls('kf_csw', m); }
  function cwEnd(st, w) {
    var t0 = Date.parse(st.ticket_at) || Date.now(), end = t0 + (CW_BASE + CW_ADD * (w.add || 0)) * 1000;
    if (st.ready && w.sub) end = Math.min(end, Math.max(t0 + CW_MIN * 1000, w.sub));
    return end;
  }
  function cwLeft(st, w) { return Math.max(0, Math.ceil((cwEnd(st, w) - Date.now()) / 1000)); }
  function cwClock(n) { return Math.floor(n / 60) + ':' + ('0' + n % 60).slice(-2); }
  function csPlaceName(p) { try { var r = placeOf(p); return S.lang === 'ko' ? r[1] : (r[2] || r[1]); } catch (e) { return ''; } }
  function csWait(a, x, ent, who) {
    var C = CSX(), st = CS.st, oid = CS.oid;
    if (!st.ticket && CS.busy !== 'ticket' && !CS.tkErr) { CS.busy = 'ticket'; csApi('ticket', {}).then(function (r) { if (CS.oid !== oid) return; CS.busy = ''; if (r.ok) { CS.st = r; if (r.started) csMark(); } else CS.tkErr = r.error || 'server'; render(); }); }
    if (!st.ticket) return '<div class="wrap" style="padding-top:40px;text-align:center"><div class="serif jgspin" style="font-size:40px;color:var(--red)">' + CS_HAN[a] + '</div><p class="small">' + esc(CS.tkErr ? csErr(CS.tkErr) : C.loading) + '</p>' + (CS.tkErr ? '<button class="btn ghost" data-csreload="1">↻</button>' : '') + '</div>';
    var w = cwGet(oid); if (!w.place && who) { w.place = csPlaceName(who); cwSet(oid, w); }
    var left = cwLeft(st, w), ready = !!st.ready, sub = !!st.submitted, docs = st.docs || [], up = CS.up || [];
    var others = S.profiles.filter(function (q) { return !who || q.id !== who.id; });
    var bl = who ? who.y + '.' + who.m + '.' + who.d + ' (' + (who.cal === 'lunar' ? C.w.lunar : C.w.solar) + ') · ' + (who.hh == null ? C.w.timeUnknown : ('0' + who.hh).slice(-2) + ':' + ('0' + (who.mm || 0)).slice(-2)) + ' · ' + (who.gender === 'M' ? C.w.male : C.w.female) : '';
    var lock = sub ? ' disabled' : '';
    var ticket = '<section class="cwtk"><div class="cwtkl">' + esc(C.w.ticketL) + '</div><div class="cwtkn serif">' + esc(fill(C.w.ticketN, { n: st.ticket })) + '</div>' +
      '<div class="cwtka">' + csAv(a) + '<span>' + esc(fill(ready ? C.w.prepDone : C.w.prep, { n: x.n })) + (ready ? '' : '<span class="csdots"><i></i><i></i><i></i></span>') + '</span></div>' +
      '<div class="cwbar"><i id="cwbar" style="width:' + Math.round(100 * (1 - left / Math.max(1, (cwEnd(st, w) - (Date.parse(st.ticket_at) || Date.now())) / 1000))) + '%"></i></div>' +
      '<div class="cwleft" id="cwleft">' + esc(left > 0 ? fill(C.w.left, { t: cwClock(left) }) : ready ? C.w.yourTurn : C.w.timeUp) + '</div></section>';
    var form = '<section class="card cwform"><h2 style="font-size:17px;margin:0">' + esc(C.w.formT) + '</h2><p class="small" style="margin:0">' + esc(C.w.intro) + '</p>' +
      '<div class="jgf"><span>' + esc(C.who) + '</span><div class="row" style="justify-content:space-between;gap:8px;align-items:flex-start"><span><b>' + esc(who ? who.name : '') + '</b><br><span class="small">' + esc(bl) + '</span></span><a class="pill" href="#me">' + esc(C.w.fix) + '</a></div></div>' +
      '<label class="jgf"><span>' + esc(C.w.placeL) + ' *</span><input id="cwplace" maxlength="80" value="' + esc(w.place) + '" placeholder="' + esc(C.w.placePh) + '"' + lock + '></label>' +
      (others.length ? '<label class="jgf"><span>' + esc(C.partner) + '</span><select id="cspart"' + lock + '><option value="">' + esc(C.partnerNone) + '</option>' + others.map(function (q) { return '<option value="' + esc(q.id) + '"' + (CS.partner === q.id ? ' selected' : '') + '>' + esc(q.name) + '</option>'; }).join('') + '</select></label>' : '') +
      '<div class="jgf"><span>' + esc(C.w.catL) + ' *</span><div class="cwcats">' + CS_CATS.map(function (k) { return '<button class="pill' + (w.cat === k ? ' on' : '') + '" data-cwcat="' + k + '" aria-pressed="' + (w.cat === k) + '"' + lock + '>' + esc(C.w.cats[k]) + '</button>'; }).join('') + '</div></div>' +
      '<label class="jgf"><span>' + esc(C.w.qL) + '</span><textarea id="cwq" rows="5" maxlength="2000" placeholder="' + esc(C.w.qPh) + '"' + lock + '>' + esc(w.q) + '</textarea><small id="cwqn" dir="ltr" style="text-align:end">' + w.q.length + ' / 2000</small></label>' + (/^cv/.test((ent && ent.p) || '') && C.w.qVoice ? '<p class="small" style="margin:-4px 0 0">' + esc(C.w.qVoice) + '</p>' : '') + '' +
      '<div class="jgf"><span>' + esc(C.w.docL) + '</span><small>' + esc(C.w.docS) + '</small>' +
        '<div class="cwdocs">' + docs.map(function (d) { return '<div class="cwdoc"><span>📄 ' + esc(d.name) + '</span><b>' + esc(fill(C.w.docOk, { n: d.chars })) + '</b></div>'; }).join('') +
        up.map(function (u) { return '<div class="cwdoc' + (u.err ? ' bad' : '') + '"><span>📄 ' + esc(u.name) + '</span><b>' + esc(u.err ? csErr(u.err) : C.w.docReading) + '</b></div>'; }).join('') + '</div>' +
        (!sub && docs.length + up.filter(function (u) { return !u.err; }).length < 3 ? '<label class="btn line cwpick"><input type="file" id="cwfile" accept=".pdf,.jpg,.jpeg,.png,.webp,.docx,.txt,application/pdf,image/*" multiple hidden>' + esc(C.w.docAdd) + '</label>' : '') + '</div>' +
      '</section>';
    var agree = '<details class="card csnote cwnote"><summary><b>' + esc(C.noticeT) + '</b> <span class="small">' + esc(C.noticeMore) + '</span></summary><ol>' + C.notice.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol></details>' +
      '<label class="card row csagree" style="gap:10px;cursor:pointer"><input type="checkbox" id="csagree"' + (CS.agree ? ' checked' : '') + '><b style="font-size:14.5px">' + esc(C.agree) + '</b></label>';
    var act;
    if (!sub) act = '<button class="btn" data-cwsub="1"' + (CS.busy ? ' disabled' : '') + '>' + esc(CS.busy === 'intake' ? C.w.submitting : C.w.submit) + '</button>' +
      (left <= 60 && (w.add || 0) < CW_ADDMAX ? '<button class="btn ghost" data-cwmore="1">' + esc(C.w.more) + '</button>' : '') +
      (left <= 0 ? '<div class="small" style="text-align:center">' + esc(C.w.timeUpForm) + '</div>' : '');
    else act = '<div class="small" style="text-align:center">✓ ' + esc(ready ? C.w.submitted : C.w.submitting) + '</div>' +
      '<button class="btn" data-csstart="1" id="cwenter"' + (!ready || left > 0 || CS.busy ? ' disabled' : '') + '>' + esc(CS.busy === 'start' ? C.loading : left > 0 ? fill(C.w.enterIn, { t: cwClock(left) }) : C.w.enter) + '</button>';
    var err = CS.err ? '<div class="small" role="alert" style="color:var(--red)">' + esc(csErr(CS.err)) + '</div>' : '';
    return '<div class="wrap cwwrap" style="padding-top:8px">' + ticket + form + agree + err + act + '<p class="note">' + esc(C.w.clockNote) + '</p></div>';
  }
  function cwSubmit() {
    var C = CSX(), oid = CS.oid, w = cwGet(oid);
    if (!CS.agree) { CS.err = 'agree'; return render(); }
    if (!w.place.trim()) { CS.err = 'w_place'; return render(); }
    if (!w.cat) { CS.err = 'w_cat'; return render(); }
    if (!w.q.trim() && !(CS.st.docs || []).length) { CS.err = 'w_q'; return render(); }
    var ent = csMine().filter(function (x) { return x.oid === oid; })[0], p = csWho(ent), q = CS.partner ? S.profiles.filter(function (x) { return x.id === CS.partner; })[0] : null;
    CS.busy = 'intake'; CS.err = ''; render();
    csApi('intake', { lang: S.lang, ctx: csCtx(p, q), intake: { place: w.place, cat: C.w.cats[w.cat] || w.cat, q: w.q, partner: q ? q.name : '' } }).then(function (r) {
      if (CS.oid !== oid) return; CS.busy = '';
      if (r.ok) { var w2 = cwGet(oid); w2.sub = Date.now(); cwSet(oid, w2); CS.st = r; if (r.started) csMark(); } else CS.err = r.error || 'server';
      render();
    });
  }
  function cwImg(file) {   // 사진은 긴 변 1600px JPEG로 줄여서 보냅니다
    return new Promise(function (ok) {
      var fr = new FileReader(); fr.onload = function () {
        var im = new Image(); im.onload = function () {
          var k = Math.min(1, 1600 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
          c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); ok({ mime: 'image/jpeg', data: c.toDataURL('image/jpeg', 0.85).split(',')[1] });
        }; im.onerror = function () { ok({ mime: file.type, data: String(fr.result).split(',')[1] || '' }); }; im.src = fr.result;
      }; fr.readAsDataURL(file);
    });
  }
  function cwRead(file) { return /^image\//.test(file.type) && !/gif/.test(file.type) ? cwImg(file) : new Promise(function (ok) { var fr = new FileReader(); fr.onload = function () { ok({ mime: file.type, data: String(fr.result).split(',')[1] || '' }); }; fr.onerror = function () { ok({ mime: file.type, data: '' }); }; fr.readAsDataURL(file); }); }
  function cwFiles(list) {
    var oid = CS.oid, room = 3 - (CS.st.docs || []).length - (CS.up || []).filter(function (u) { return !u.err; }).length;
    var files = Array.prototype.slice.call(list || [], 0, Math.max(0, room)); if (!files.length) return;
    CS.up = (CS.up || []).filter(function (u) { return !u.err; });
    files.forEach(function (f) { CS.up.push({ name: f.name, f: f, err: f.size > 10 * 1024 * 1024 ? 'doc_big' : /\.hwpx?$/i.test(f.name) ? 'doc_hwp' : '' }); });
    render();
    var next = function () {
      var u = (CS.up || []).filter(function (x) { return !x.err && !x.go; })[0]; if (!u || CS.oid !== oid) return; u.go = 1;
      cwRead(u.f).then(function (d) { return csApi('file', { name: u.name, mime: d.mime, data: d.data }); }).then(function (r) {
        if (CS.oid !== oid) return;
        if (r.ok) { CS.up = CS.up.filter(function (x) { return x !== u; }); CS.st.docs = r.docs || CS.st.docs; } else u.err = r.error || 'server';
        render(); next();
      });
    };
    next();
  }
  var CW_TICK = null, CW_LAST = null;
  function cwAfter() {
    clearInterval(CW_TICK); CW_TICK = null; CW_LAST = null;
    if (!document.getElementById('cwleft') || !CS.st || CS.st.started) return;
    CW_TICK = setInterval(function () {
      var el = document.getElementById('cwleft'); if (!el || !CS.st || CS.st.started) { clearInterval(CW_TICK); return; }
      // 아이폰: 글을 쓰는 동안 화면 글자를 바꾸면 자판이 내려가 버립니다 → 입력 칸에 있는 동안은 시계를 멈춰 둡니다 (2026-12-17)
      var ae = document.activeElement; if (ae && /^(TEXTAREA|INPUT|SELECT)$/.test(ae.tagName) && ae.closest && ae.closest('.cwform')) return;
      var C = CSX(), w = cwGet(CS.oid), left = cwLeft(CS.st, w), tot = Math.max(1, (cwEnd(CS.st, w) - (Date.parse(CS.st.ticket_at) || Date.now())) / 1000);
      el.textContent = left > 0 ? fill(C.w.left, { t: cwClock(left) }) : CS.st.ready ? C.w.yourTurn : C.w.timeUp;
      var bar = document.getElementById('cwbar'); if (bar) bar.style.width = Math.round(100 * (1 - left / tot)) + '%';
      var en = document.getElementById('cwenter'); if (en && left > 0 && !CS.busy) en.textContent = fill(C.w.enterIn, { t: cwClock(left) });
      // 0초 · 1분이 「되는 순간」에만 한 번 다시 그립니다 (예전에는 0초가 된 뒤 매초 다시 그려 입력 중 자판이 내려갔음)
      var was = CW_LAST; CW_LAST = left;
      if (was != null && was !== left && (left === 0 || left === 60)) { var y = window.scrollY; render(); window.scrollTo(0, y); }
    }, 1000);
  }
  document.addEventListener('input', function (e) {
    var id = e.target && e.target.id; if (id !== 'cwplace' && id !== 'cwq' || !CS.oid) return;
    var w = cwGet(CS.oid); if (id === 'cwplace') w.place = e.target.value; else { w.q = e.target.value; var n = document.getElementById('cwqn'); if (n) n.textContent = w.q.length + ' / 2000'; } cwSet(CS.oid, w);
  });
  document.addEventListener('change', function (e) { if (e.target && e.target.id === 'cwfile') { cwFiles(e.target.files); e.target.value = ''; } });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-cwcat],[data-cwsub],[data-cwmore]'); if (!b || !CS.oid) return;
    var w = cwGet(CS.oid), y = window.scrollY;
    if (b.dataset.cwcat) { w.cat = b.dataset.cwcat; cwSet(CS.oid, w); if (CS.err === 'w_cat') CS.err = ''; render(); window.scrollTo(0, y); return; }
    if (b.dataset.cwmore) { if ((w.add || 0) < CW_ADDMAX) { w.add = (w.add || 0) + 1; cwSet(CS.oid, w); } render(); window.scrollTo(0, y); return; }
    if (b.dataset.cwsub) return cwSubmit();
  });
  function csWhen(iso) { var d = new Date(iso); try { return d.toLocaleString(document.documentElement.lang || undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }); } catch (e) { return d.toLocaleString(); } }
  function csLeftSec(s) { if (s.paused) return Math.max(0, s.left_sec | 0); return Math.max(0, Math.round((new Date(s.ends_at).getTime() - Date.now()) / 1000)); }
  function csClock(s) { var n = csLeftSec(s); return Math.floor(n / 60) + ':' + ('0' + n % 60).slice(-2); }
  var CS_TICK = null;
  function csAfter() {
    clearInterval(CS_TICK); CS_TICK = null;
    var ch = document.getElementById('cschat');
    var ky = CS.keepY; CS.keepY = null;
    if (ky != null) window.scrollTo(0, ky); else if (ch && ch.lastElementChild) setTimeout(function () { ch.lastElementChild.scrollIntoView({ block: 'end' }); }, 30);
    var s = CS.st; if (!s || !s.started || s.over || s.paused || !document.getElementById('cstime')) return;
    CS_TICK = setInterval(function () {
      var el = document.getElementById('cstime'); if (!el || !CS.st) { clearInterval(CS_TICK); return; }
      el.textContent = fill(CSX().tLeft, { t: csClock(CS.st) });
      if (csLeftSec(CS.st) <= 0 && !CS.busy) { CS.st.over = true; csMark(); csRecStop(true); render(); }
    }, 1000);
  }
  function csUnlock() {   // 아이폰: 누를 때 소리 길을 한 번 열어 두어야 나중에 답 목소리가 나옵니다
    try { if (!CS.au) { CS.au = new Audio(); CS.au.addEventListener('ended', function () { CS.playing = -1; csPlayUI(); }); }
      if (CS.playing < 0) { var n = 160, b = new Uint8Array(44 + n), v = new DataView(b.buffer), w = function (o, s) { for (var i = 0; i < s.length; i++) b[o + i] = s.charCodeAt(i); };
        w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); b.fill(128, 44);
        CS.au.src = 'data:audio/wav;base64,' + btoa(String.fromCharCode.apply(null, b)); var pr = CS.au.play(); if (pr && pr.catch) pr.catch(function () {}); } } catch (e) {}
  }
  function csPlayUI() { var C = CSX(); document.querySelectorAll('[data-csplay]').forEach(function (b) { var i = +b.getAttribute('data-csplay'); b.textContent = CS.vbusy === i ? C.speaking : CS.playing === i ? '■ ' + C.stop : '▶ ' + (CS.audio[i] ? C.replay : C.play); }); }
  function csPlay(i) {
    if (CS.playing === i && CS.au) { CS.au.pause(); CS.playing = -1; csPlayUI(); return; }
    if (CS.au) CS.au.pause();
    if (!CS.audio[i]) { if (CS.vbusy >= 0) return; CS.vbusy = i; csPlayUI(); var oid = CS.oid;
      csApi('voice', { mid: i }).then(function (r) { if (CS.oid !== oid) return; CS.vbusy = -1; if (r.ok && r.audio) { CS.audio[i] = 'data:audio/mpeg;base64,' + r.audio; csPlay(i); } else { CS.err = r.error || 'server'; render(); } });
      return; }
    try { CS.au = CS.au || new Audio(); CS.au.src = CS.audio[i]; CS.playing = i; var pr = CS.au.play(); if (pr && pr.catch) pr.catch(function () { CS.playing = -1; csPlayUI(); }); } catch (e) { CS.playing = -1; }
    csPlayUI();
  }
  function csAsk(text, audio, mime) {
    if (CS.busy || !CS.st) return;
    var s = CS.st, oid = CS.oid; CS.err = ''; CS.busy = audio ? 'listen' : 'ask'; CS.pending = text || ''; render();
    csApi('ask', audio ? { audio: audio, mime: mime } : { text: text }).then(function (r) {
      if (CS.oid !== oid) return; CS.busy = ''; CS.pending = '';
      if (r.ok) { CS.st = r; CS.draft = ''; csMark(); render(); if ((r.mode === 'tv' || r.mode === 'vv') && r.mid != null) csPlay(r.mid); return; }
      if (!audio && text) CS.draft = text;
      CS.err = r.error || 'server'; if (r.started) { CS.st = r; csMark(); }
      render();
    });
    if (audio) setTimeout(function () { if (CS.oid === oid && CS.busy === 'listen') { CS.busy = 'ask'; render(); } }, 2500);
    void s;
  }
  function csRecStop(drop) { if (!CS.rec) return; CS.rec._drop = !!drop; try { CS.rec.stop(); } catch (e) {} }
  function csRec() {
    if (CS.rec) { csRecStop(false); return; }
    var md = navigator.mediaDevices; if (!md || !md.getUserMedia || !window.MediaRecorder) { CS.err = 'mic'; render(); return; }
    md.getUserMedia({ audio: true }).then(function (stream) {
      var mt = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'].filter(function (m) { try { return MediaRecorder.isTypeSupported(m); } catch (e) { return false; } })[0] || '';
      var mr, chunks = [], t0 = Date.now();
      try { mr = new MediaRecorder(stream, mt ? { mimeType: mt, audioBitsPerSecond: 32000 } : undefined); } catch (e) { mr = new MediaRecorder(stream); }
      mr.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
      mr.onstop = function () {
        stream.getTracks().forEach(function (tr) { tr.stop(); }); clearTimeout(CS.recT); clearInterval(CS.recI); var drop = mr._drop; CS.rec = null;
        var blob = new Blob(chunks, { type: mr.mimeType || mt || 'audio/webm' });
        if (drop || Date.now() - t0 < 700 || blob.size < 800) { render(); return; }
        var fr = new FileReader(); fr.onload = function () { csAsk('', String(fr.result).split(',')[1] || '', (blob.type || '').split(';')[0]); }; fr.readAsDataURL(blob);
      };
      mr.start(1000); CS.rec = mr; CS.err = ''; render();
      CS.recT = setTimeout(function () { csRecStop(false); }, 60000);
      CS.recI = setInterval(function () { var el = document.getElementById('csrect'), n = Math.floor((Date.now() - t0) / 1000); if (el) el.textContent = Math.floor(n / 60) + ':' + ('0' + n % 60).slice(-2) + ' / 1:00'; }, 500);
    }, function () { CS.err = 'mic'; render(); });
  }
  function csStart() {
    if (!CS.agree) { CS.err = 'agree'; render(); return; }
    var ent = csMine().filter(function (x) { return x.oid === CS.oid; })[0], p = csWho(ent), q = CS.partner ? S.profiles.filter(function (x) { return x.id === CS.partner; })[0] : null, oid = CS.oid;
    CS.busy = 'start'; CS.err = ''; render();
    csApi('start', { lang: S.lang, ctx: csCtx(p, q) }).then(function (r) { if (CS.oid !== oid) return; CS.busy = ''; if (r.ok) { CS.st = r; csMark(); } else CS.err = r.error || 'server'; render(); });
  }
  window.addEventListener('hashchange', function () { if (!/^#consult\?o=/.test(location.hash || '')) { csRecStop(true); if (CS.au) { try { CS.au.pause(); } catch (e) {} CS.playing = -1; } } });
  document.addEventListener('input', function (e) { if (e.target && e.target.id === 'csq') CS.draft = e.target.value; });
  document.addEventListener('change', function (e) { var id = e.target && e.target.id; if (id === 'csagree') { CS.agree = e.target.checked; if (CS.agree && CS.err === 'agree') { CS.err = ''; render(); } } else if (id === 'cspart') CS.partner = e.target.value; });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-csm],[data-cst],[data-csbuy],[data-csmore],[data-csstart],[data-cssend],[data-csrec],[data-csplay],[data-cstxt],[data-cstype],[data-csex],[data-csend],[data-csendyes],[data-csendno],[data-csreload],[data-cspause],[data-csresume]'); if (!b) return;
    var d = b.dataset;
    if (d.csm) { CS.pick.m = d.csm; return render(); }
    if (d.cst) { CS.pick.t = +d.cst; return render(); }
    if (d.csmore) { CS.more = d.csmore; return render(); }
    if (d.csbuy) { var p = prof(), a = qv('a'); if (!p) { if (DOSA) ls('kf_dback', '#consult?a=' + a); location.hash = '#start'; return; } ls('kf_cso', '#consult?a=' + a); if (window.KF_PAY) window.KF_PAY.buy(d.csbuy, p, null, null, a); return; }
    if (d.csstart) return csStart();
    if (d.csreload) { CS.oid = null; return render(); }
    if (d.cssend) { var q = document.getElementById('csq'), tx = q ? q.value.trim() : ''; if (!tx) { if (q) q.focus(); return; } csUnlock(); return csAsk(tx.slice(0, 500)); }
    if (d.csrec) { csUnlock(); return csRec(); }
    if (d.csplay) return csPlay(+d.csplay);
    if (d.cstxt) { CS.txt[+d.cstxt] = !CS.txt[+d.cstxt]; CS.keepY = window.scrollY; return render(); }
    if (d.cstype) { CS.typing = !CS.typing; return render(); }
    if (d.csex) { var x = CSX().adv[CS.st && CS.st.advisor]; CS.draft = x ? x.q[+d.csex] : ''; render(); var el = document.getElementById('csq'); if (el) el.focus(); return; }
    if (d.csend) { CS.endAsk = true; CS.keepY = window.scrollY; return render(); }
    if (d.cspause || d.csresume) { var po = CS.oid, act = d.cspause ? 'pause' : 'resume'; csRecStop(true); CS.busy = act; CS.err = ''; render();
      csApi(act, {}).then(function (r) { if (CS.oid !== po) return; CS.busy = ''; if (r.ok) { CS.st = r; csMark(); } else { CS.err = r.error || 'server'; if (r.started) CS.st = r; } render(); }); return; }
    if (d.csendno) { if (b.classList.contains("csask") && e.target !== b) return; CS.endAsk = false; CS.keepY = window.scrollY; return render(); }
    if (d.csendyes) { CS.endAsk = false; var oid = CS.oid; csRecStop(true); csApi('end', {}).then(function (r) { if (CS.oid !== oid) return; if (r.ok) { CS.st = r; csMark(); } render(); }); return; }
  });
  window.KF_APP = { U: U, esc: esc, bkey: bkey, render: render, lang: function () { return S.lang; }, prof: prof,
    csLabel: function (kind, a) { var C = CSX(); return fill(C.payLabel, { a: (C.adv[a] || {}).n || '', m: C.modes[kind.slice(1, 3)] || '', t: C.tiers[kind.slice(3)] || '' }); },
    appUpdate: function () { return CSX().appUpdate; },
    jgLabel: function (kind, n, tp) { var J = JG(); return fill(J.payLabel, { k: J.kind[kind] || '', d: jgDate(dobj(+n)), t: J.topics[tp] || '' }); },
    setEnt: function (e) { if (PRO) return; e = e || {}; if (JSON.stringify(e) === JSON.stringify(S.ent)) return; S.ent = e; ls('kf_ent', S.ent); var h = (location.hash || '').slice(1).split('?')[0]; if (h !== 'start' && h !== 'restore') render(); } };
  app.addEventListener('click', function (e) {
    var sn = e.target.closest('[data-seen]'); if (sn) ls('kf_seen', 1);
    if (e.target.closest('[data-langsheet]')) { langSheet(); return; }
    if (e.target.closest('[data-whosheet]')) { whoSheet(); return; }
    if (e.target.closest('[data-theme-toggle]')) { var o = ['auto', 'light', 'dark']; S.theme = o[(o.indexOf(S.theme || 'auto') + 1) % 3]; ls('kf_theme', S.theme); render(); return; }
    if (e.target.closest('[data-print]')) { doPrint(); return; }
    if (e.target.closest('[data-share]')) { doShare(); return; }
    var t = e.target.closest('[data-cal],[data-g],[data-lang],[data-use],[data-del],[data-buy],[data-buytoj],[data-buylot],[data-buymove],[data-gt],[data-go],[data-q],[data-qw],[data-qgo],[data-qreset]'); if (!t) return;
    if (t.dataset.gt) { G.type = t.dataset.gt; return render(); }
    if (t.dataset.go) { G.other = t.dataset.go; return render(); }
    if (t.dataset.q) { Q.kind = t.dataset.q; Q.shown = false; if (Q.kind === 'match') { location.hash = '#gung'; return; } return render(); }
    if (t.dataset.qw) { Q.who = t.dataset.qw; Q.shown = false; keepQ(); return; }
    if (t.dataset.qgo) { var qd = document.getElementById('qd'); if (qd) Q.date = qd.value; Q.shown = true; return render(); }
    if (t.dataset.qreset) { Q.kind = null; Q.shown = false; return render(); }
    if (t.dataset.cal) { F.cal = t.dataset.cal === 'solar' ? 'solar' : 'lunar'; F.leap = t.dataset.cal === 'leap'; keepForm(); }
    else if (t.dataset.g) { F.gender = t.dataset.g; keepForm(); }
    else if (t.dataset.lang) { setLang(t.dataset.lang); }
    else if (t.dataset.use) { S.active = t.dataset.use; save(); render(); }
    else if (t.dataset.del) { S.profiles = S.profiles.filter(function (p) { return p.id !== t.dataset.del; }); if (S.active === t.dataset.del) S.active = (S.profiles[0] || {}).id; save(); render(); }
    else if (t.dataset.buy && window.KF_PAY) window.KF_PAY.buy(t.dataset.buy, prof(), tojYear());
    else if (t.dataset.buytoj && window.KF_PAY) window.KF_PAY.buy('toj', prof(), Number(t.dataset.buytoj));
    else if (t.dataset.buylot && window.KF_PAY) window.KF_PAY.buy(t.dataset.buylot, prof(), null, +(ls('kf_lg') || 0));
    else if (t.dataset.buymove && window.KF_PAY) window.KF_PAY.buy('move', prof(), Number(t.dataset.buymove));
  });
  function keepQ() { var qd = document.getElementById('qd'); if (qd) Q.date = qd.value; render(); }
  function keepForm() { var ids = ['nm', 'bd', 'bt', 'pl', 'plv', 'pllist'], v = {}; ids.forEach(function (i) { var el = document.getElementById(i); if (el) v[i] = el.value; }); var tu = (document.getElementById('tu') || {}).checked;
    render(); ids.forEach(function (i) { var el = document.getElementById(i); if (el && v[i] != null) el.value = v[i]; }); if (tu) document.getElementById('tu').checked = true; }
  function setLang(l) {
    S.lang = l; save();
    if (window.KF_TXT[l] || l === 'ko') return render();
    var files = ['ui', 'daily', 'saju', 'ilju', 'toj', 'gung', 'extra', 'area6', 'ddi', 'dream', 'pick', 'name', 'dir', 'ddi2', 'star', 'tarot', 'judge', 'consult'].concat(DOSA ? ['dosa'] : []), n = files.length;
    window.KF_TXT[l] = window.KF_TXT[l] || {};
    files.forEach(function (f) { var s = document.createElement('script'); s.src = 'data/' + l + '/' + f + '.js?v=' + (window.KF_VER || 1); s.onload = s.onerror = function () { if (--n === 0) render(); }; document.head.appendChild(s); });
  }
  window.addEventListener('hashchange', render);
  window.KF_APP.state = S; window.KF_APP.save = save;
  if (S.lang !== 'ko' && !window.KF_TXT[S.lang]) setLang(S.lang); else render();
})();
