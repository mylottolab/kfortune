/* 방향 + 지명 (2026-12)
 * - 오늘의 좋은 방향 · 피할 방향: 일진(日辰)과 음력 날짜로 계산
 *     희신방(喜神方) 일간: 甲己 동북 · 乙庚 서북 · 丙辛 서남 · 丁壬 남 · 戊癸 동남
 *     재신방(財神方) 일간: 甲乙 동북 · 丙丁 서남 · 戊己 북 · 庚辛 동 · 壬癸 남
 *     살방(日煞)     일지: 申子辰 남 · 巳酉丑 동 · 寅午戌 북 · 亥卯未 서
 *     손(損) 방향    음력 날짜 끝자리: 1·2 동 · 3·4 남 · 5·6 서 · 7·8 북 · 9·0 없음(손 없는 날)
 * - 지명: 이용자가 넣은 동네(좌표)에서 그 방향 45° 안에 있는 곳을 가까이 · 조금 멀리 · 멀리로 골라 줌
 *     한국: data/geo/kr.json (행정동 대표점)   외국: data/geo/w/<위도5°>_<경도5°>.json (GeoNames 도시)
 *     외국 주소 찾기만 OpenStreetMap Nominatim 에 한 번 물어봄. 좌표는 이 휴대폰에만 저장.
 */
(function (root) {
  'use strict';
  var DIRS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  var HUI = ['NE', 'NW', 'SW', 'S', 'SE'];                       // 일간 % 5
  var JAE = ['NE', 'NE', 'SW', 'SW', 'N', 'N', 'E', 'E', 'S', 'S']; // 일간
  var SAL = ['S', 'E', 'N', 'W'];                                 // 일지 % 4
  var SON = [null, 'E', 'E', 'S', 'S', 'W', 'W', 'N', 'N', null]; // 음력 날짜 % 10

  function day(stem, branch, lunarDay) {
    var good = [{ k: 'hui', d: HUI[stem % 5] }, { k: 'jae', d: JAE[stem] }];
    var bad = [{ k: 'sal', d: SAL[branch % 4] }];
    var sd = lunarDay ? SON[lunarDay % 10] : null; if (sd) bad.push({ k: 'son', d: sd });
    var badD = bad.map(function (x) { return x.d; });
    good.forEach(function (g) { g.clash = badD.indexOf(g.d) >= 0; });
    return { good: good, bad: bad, sonFree: lunarDay ? !SON[lunarDay % 10] : false };
  }

  /* ── 거리 · 방위 ── */
  var R = 6371, rad = Math.PI / 180;
  function dist(a, b) { var dla = (b.la - a.la) * rad, dlo = (b.lo - a.lo) * rad, s = Math.sin(dla / 2) * Math.sin(dla / 2) + Math.cos(a.la * rad) * Math.cos(b.la * rad) * Math.sin(dlo / 2) * Math.sin(dlo / 2); return 2 * R * Math.asin(Math.min(1, Math.sqrt(s))); }
  function bearing(a, b) { var y = Math.sin((b.lo - a.lo) * rad) * Math.cos(b.la * rad), x = Math.cos(a.la * rad) * Math.sin(b.la * rad) - Math.sin(a.la * rad) * Math.cos(b.la * rad) * Math.cos((b.lo - a.lo) * rad); return (Math.atan2(y, x) / rad + 360) % 360; }
  function dir8(b) { return DIRS[Math.round(b / 45) % 8]; }

  /* ── 한국 지명 로마자 (국어의 로마자 표기법, 간단한 연음만) ── */
  var RI = ['g', 'kk', 'n', 'd', 'tt', 'r', 'm', 'b', 'pp', 's', 'ss', '', 'j', 'jj', 'ch', 'k', 't', 'p', 'h'];
  var RV = ['a', 'ae', 'ya', 'yae', 'eo', 'e', 'yeo', 'ye', 'o', 'wa', 'wae', 'oe', 'yo', 'u', 'wo', 'we', 'wi', 'yu', 'eu', 'ui', 'i'];
  var RF = ['', 'k', 'k', 'k', 'n', 'n', 'n', 't', 'l', 'k', 'm', 'l', 'l', 'l', 'p', 'l', 'm', 'p', 'p', 't', 't', 'ng', 't', 't', 'k', 't', 'p', 't'];
  var VOICE = { k: 'g', t: 'd', p: 'b', l: 'r' };
  function romaWord(w) {
    var out = '', prevF = '';
    for (var i = 0; i < w.length; i++) {
      var c = w.charCodeAt(i) - 0xAC00;
      if (c < 0 || c > 11171) { out += prevF + w[i]; prevF = ''; continue; }
      var ini = Math.floor(c / 588), med = Math.floor((c % 588) / 28), fin = c % 28, I = RI[ini];
      if (prevF) {
        if (ini === 11 && VOICE[prevF] && prevF !== 'ng') { out += ''; I = VOICE[prevF]; }
        else if (prevF === 'l' && ini === 5) { out += 'l'; I = 'l'; }
        else if (prevF === 'n' && ini === 5) { out += 'l'; I = 'l'; }
        else if ((prevF === 'ng' || prevF === 'm') && ini === 5) { out += prevF; I = 'n'; }
        else out += prevF;
      }
      if (i === 0 && ini === 5) I = 'r';
      out += I + RV[med]; prevF = RF[fin];
    }
    return out + prevF;
  }
  var SUF = [['특별자치시', 'si'], ['특별자치도', 'do'], ['특별시', 'si'], ['광역시', 'si'], ['시', 'si'], ['군', 'gun'], ['구', 'gu'], ['읍', 'eup'], ['면', 'myeon'], ['동', 'dong'], ['가', 'ga'], ['로', 'ro']];
  function romaPart(w) {
    var m = w.match(/^(.*?)(\d*)(특별자치시|특별자치도|특별시|광역시|시|군|구|읍|면|동|가|로)$/);
    if (!m || !m[1]) { var r = romaWord(w); return r.charAt(0).toUpperCase() + r.slice(1); }
    var s = SUF.filter(function (x) { return x[0] === m[3]; })[0][1], b = romaWord(m[1]);
    return b.charAt(0).toUpperCase() + b.slice(1) + m[2] + '-' + s;
  }
  function roma(t) { return String(t).split(' ').map(romaPart).join(' '); }

  /* ── 데이터 불러오기 ── */
  var KR = null, KRP = null, TILES = {};
  function ver() { return root.KF_VER || ''; }
  function loadKR() {
    if (KR) return Promise.resolve(KR); if (KRP) return KRP;
    KRP = fetch('data/geo/kr.json?v=' + ver()).then(function (r) { return r.json(); }).then(function (d) {
      // 시 · 군 · 구 대표점 = 그 안 동네 대표점 평균
      var acc = d.sgg.map(function () { return [0, 0, 0]; });
      d.emd.forEach(function (e) { var a = acc[e[0]]; a[0] += e[2]; a[1] += e[3]; a[2]++; });
      d.sggPt = acc.map(function (a) { return a[2] ? { la: a[0] / a[2], lo: a[1] / a[2] } : null; });
      KR = d; return d;
    }).catch(function (e) { KRP = null; throw e; });
    return KRP;
  }
  function sggName(i) { var s = KR.sgg[i], sd = KR.sido[s[0]]; if (!s[1]) return sd.replace(/특별자치시$/, '시'); return s[1].replace(/^(.+?시)(.+구)$/, '$1 $2'); }
  function loadTile(k) {
    if (TILES[k] !== undefined) return Promise.resolve(TILES[k]);
    return fetch('data/geo/w/' + k + '.json?v=' + ver()).then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; }).then(function (d) { TILES[k] = d; return d; });
  }
  function inKorea(p) { return p.la > 32.8 && p.la < 38.8 && p.lo > 124.4 && p.lo < 131.2; }

  /* ── 동네 찾기 ── */
  function fold(t) { return String(t || '').toLowerCase().replace(/\s+/g, ''); }
  function searchKR(q) {
    return loadKR().then(function (d) {
      var toks = String(q).trim().split(/[\s,]+/).filter(Boolean).map(fold); if (!toks.length) return [];
      var last = toks[toks.length - 1], rest = toks.slice(0, -1), out = [];
      var hit = function (s, t) { var a = fold(s); return a.indexOf(t) === 0 || a.indexOf(t.replace(/(시|군|구|도)$/, '')) === 0 && t.length >= 2; };
      d.emd.forEach(function (e) {
        var nm = fold(e[1]), s = d.sgg[e[0]], sd = d.sido[s[0]];
        var full = sd + ' ' + (s[1] || '');
        if (!(nm === last || nm.indexOf(last) === 0 && last.length >= 2 || nm.replace(/\d+동$/, '동') === last)) return;
        if (!rest.every(function (r) { return hit(s[1], r) || hit(sd, r) || fold(full).indexOf(r) >= 0 || fold(s[1]).indexOf(r) >= 0; })) return;
        out.push({ n: sggName(e[0]) + ' ' + e[1], la: e[2], lo: e[3], kr: 1, full: full.trim() + ' ' + e[1], exact: nm === last });
      });
      var only = toks.length === 1 && /^[가-힣]{2,}$/.test(last);
      if (!out.length || only) {   // 시 · 군 · 구만 적었을 때 (과천 · 과천시)
        var sgOut = [];
        d.sgg.forEach(function (s, i) {
          var sd = d.sido[s[0]], nm = fold(s[1] || sd);
          if (!(nm.indexOf(last) >= 0 || nm.indexOf(last.replace(/(시|군|구)$/, '')) >= 0 && last.length >= 2)) return;
          if (!rest.every(function (r) { return fold(sd).indexOf(r.replace(/(시|도)$/, '')) >= 0 || nm.indexOf(r) >= 0; })) return;
          var p = d.sggPt[i]; if (p) sgOut.push({ n: sggName(i), la: p.la, lo: p.lo, kr: 1, full: sd + ' ' + (s[1] || ''), exact: true });
        });
        out = sgOut.concat(out);
      }
      out = out.map(function (x, i) { x.o = i; return x; }).sort(function (a, b) { return (b.exact ? 1 : 0) - (a.exact ? 1 : 0) || a.o - b.o; });
      return out.slice(0, 8);
    });
  }
  function searchWorld(q, lang) {
    var u = 'https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&addressdetails=1&accept-language=' + encodeURIComponent(lang || 'en') + '&q=' + encodeURIComponent(q);
    return fetch(u, { headers: { 'Accept': 'application/json' } }).then(function (r) { if (!r.ok) throw new Error('geo'); return r.json(); }).then(function (a) {
      return a.map(function (x) {
        var ad = x.address || {}, cc = (ad.country_code || '').toUpperCase();
        var parts = [ad.suburb || ad.neighbourhood || ad.quarter || ad.city_district, ad.city || ad.town || ad.village || ad.municipality || ad.county, ad.state, ad.country].filter(Boolean);
        var seen = {}; parts = parts.filter(function (p) { if (seen[p]) return false; seen[p] = 1; return true; });
        return { n: parts.slice(0, 3).join(', ') || x.display_name, la: +(+x.lat).toFixed(4), lo: +(+x.lon).toFixed(4), cc: cc, kr: cc === 'KR' ? 1 : 0 };
      });
    });
  }
  function search(q, lang) {
    q = String(q || '').trim(); if (!q) return Promise.resolve([]);
    var hasH = /[가-힣]/.test(q);
    var kr = hasH ? searchKR(q).catch(function () { return []; }) : Promise.resolve([]);
    return kr.then(function (a) { if (a.length) return a; return searchWorld(q, lang); });
  }

  /* ── 방향마다 지명 고르기 ── */
  var CACHE = {};
  function pick(list, base, d, lo, hi, n, keyF) {
    var out = [], seen = {};
    list.forEach(function (c) {
      var km = dist(base, c); if (km < lo || km >= hi) return;
      if (dir8(bearing(base, c)) !== d) return;
      var k = keyF ? keyF(c) : c.name; if (seen[k]) return; seen[k] = 1;
      out.push({ name: c.name, km: km, pop: c.pop || 0 });
    });
    if (out.length && out[0].pop) out.sort(function (a, b) { return b.pop - a.pop; }); else out.sort(function (a, b) { return a.km - b.km; });
    return out.slice(0, n);
  }
  function around(base, lang) {
    var key = base.la + ',' + base.lo + ',' + (base.kr ? 'k' : 'w') + ',' + (lang === 'ko' ? 'ko' : 'x');
    if (CACHE[key]) return Promise.resolve(CACHE[key]);
    var job;
    if (base.kr && inKorea(base)) {
      job = loadKR().then(function (d) {
        var ko = lang === 'ko', nm = function (t) { return ko ? t : roma(t); };
        var me = null, best = 1e9;
        var meE = -1; d.emd.forEach(function (e, i) { var km = dist(base, { la: e[2], lo: e[3] }); if (km < best) { best = km; me = e[0]; meE = i; } });
        var dongs = d.emd.map(function (e, i) { return i === meE ? null : { name: nm(e[0] === me ? e[1] : sggName(e[0]).split(' ').pop() + ' ' + e[1]), la: e[2], lo: e[3], g: e[0] }; }).filter(Boolean);
        var sggs = d.sgg.map(function (s, i) { var p = d.sggPt[i]; return p && i !== me ? { name: nm(sggName(i)), la: p.la, lo: p.lo, g: i } : null; }).filter(Boolean);
        var far = d.sgg.map(function (s, i) { var p = d.sggPt[i]; if (!p || i === me) return null; var nmx = sggName(i); return { name: nm(/^(서울|부산|대구|인천|광주|대전|울산|세종)/.test(KR.sido[s[0]]) ? KR.sido[s[0]].replace(/(특별시|광역시|특별자치시)$/, '') + ' ' + nmx : nmx), la: p.la, lo: p.lo, g: i }; }).filter(Boolean);
        var r = {};
        DIRS.forEach(function (dd) {
          r[dd] = { near: pick(dongs, base, dd, 0.6, 7, 3, function (c) { return c.name; }), mid: pick(sggs, base, dd, 5, 35, 3), far: pick(far, base, dd, 35, 220, 3) };
          r[dd].empty = !r[dd].near.length && !r[dd].mid.length && !r[dd].far.length;
        });
        return r;
      });
    } else {
      var ks = {}, step = 5;
      for (var a = -2.5; a <= 2.5; a += 2.5) for (var b = -3.5; b <= 3.5; b += 3.5) ks[Math.floor((base.la + a) / step) + '_' + Math.floor((base.lo + b / Math.max(0.2, Math.cos(base.la * rad))) / step)] = 1;
      job = Promise.all(Object.keys(ks).map(loadTile)).then(function (ts) {
        var list = [];
        ts.forEach(function (t) { t.forEach(function (c) { list.push({ name: c[0], la: c[1], lo: c[2], pop: c[3], cc: c[4] }); }); });
        var nearKR = base.la > 30 && base.la < 42 && base.lo > 120 && base.lo < 135;
        var add = nearKR ? loadKR().then(function (d) { d.sgg.forEach(function (s, i) { var p = d.sggPt[i]; if (p) list.push({ name: lang === 'ko' ? sggName(i) : roma(sggName(i)), la: p.la, lo: p.lo, pop: 100000, cc: 'KR' }); }); }).catch(function () {}) : Promise.resolve();
        return add.then(function () {
          var tag = function (c) { return c.cc && base.cc && c.cc !== base.cc ? c.name + ' (' + c.cc + ')' : c.name; };
          var L = list.map(function (c) { return { name: tag(c), la: c.la, lo: c.lo, pop: c.pop }; });
          var r = {};
          DIRS.forEach(function (dd) {
            r[dd] = { near: pick(L, base, dd, 1.5, 15, 3), mid: pick(L, base, dd, 15, 70, 3), far: pick(L, base, dd, 70, 260, 3) };
            r[dd].empty = !r[dd].near.length && !r[dd].mid.length && !r[dd].far.length;
          });
          return r;
        });
      });
    }
    return job.then(function (r) { CACHE[key] = r; return r; });
  }
  function cached(base, lang) { return CACHE[base.la + ',' + base.lo + ',' + (base.kr ? 'k' : 'w') + ',' + (lang === 'ko' ? 'ko' : 'x')] || null; }

  root.KF_GEO = { DIRS: DIRS, day: day, dist: dist, bearing: bearing, dir8: dir8, roma: roma, search: search, searchKR: searchKR, around: around, cached: cached, inKorea: inKorea };
})(typeof window !== 'undefined' ? window : globalThis);
