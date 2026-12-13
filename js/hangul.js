/* 외국 이름 → 한글 소리 (추정) — 로마자 · 키릴 · 일본 가나
   정확한 표기가 아니라 '이렇게 소리 나나요?' 하고 보여 주기 위한 짐작입니다. 이용자가 고칠 수 있습니다. */
(function (root) {
  'use strict';
  var CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', JUNG = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ', JONG = ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ';
  function syl(c, v, f) { var ci = CHO.indexOf(c), vi = JUNG.indexOf(v), fi = f ? JONG.indexOf(f) : 0; if (ci < 0 || vi < 0 || fi < 0) return ''; return String.fromCharCode(0xAC00 + ci * 588 + vi * 28 + fi); }
  var CYR = { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'i', ь: '', э: 'e', ю: 'yu', я: 'ya' };
  var KANA = { あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o', か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko', さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so', た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to', な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no', は: 'ha', ひ: 'hi', ふ: 'hu', へ: 'he', ほ: 'ho', ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo', や: 'ya', ゆ: 'yu', よ: 'yo', ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro', わ: 'wa', を: 'o', ん: 'N',
    が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go', ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo', だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do', ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo', ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
    ゃ: 'Ya', ゅ: 'Yu', ょ: 'Yo', っ: 'Q', ー: '', ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o' };
  function kana(ch) { var c = ch.charCodeAt(0); if (c >= 0x30A1 && c <= 0x30F6) ch = String.fromCharCode(c - 0x60); return KANA[ch]; }
  function prep(s) {
    var o = '';
    for (var i = 0; i < s.length; i++) { var ch = s[i], lo = ch.toLowerCase(), k = kana(ch);
      if (k != null) o += k; else if (CYR[lo] != null) o += CYR[lo]; else o += ch; }
    // 가나 작은 글자: kiYa → kya, Q(っ) → 받침 없이 무시, N → n
    o = o.replace(/([a-z]*?)i(Y[aou])/g, function (m, a, y) { return a + y.toLowerCase(); }).replace(/Y([aou])/g, 'y$1').replace(/Q/g, '').replace(/N/g, 'n');
    if (/[\u3040-\u30ff]/.test(s)) o = o.replace(/ou/g, 'o').replace(/uu/g, 'u').replace(/ei/g, 'e').replace(/ii/g, 'i').replace(/hu/g, 'hu');
    return o.normalize ? o.normalize('NFD').replace(/[̀-ͯ]/g, '') : o;
  }
  // 첫소리
  var ON = [['sch', 'ㅅ', 'y'], ['tch', 'ㅊ', ''], ['sh', 'ㅅ', 'y'], ['ch', 'ㅊ', ''], ['zh', 'ㅈ', ''], ['ts', 'ㅊ', ''], ['tz', 'ㅊ', ''], ['ph', 'ㅍ', ''], ['th', 'ㅅ', ''], ['kh', 'ㅋ', ''], ['gh', 'ㄱ', ''], ['ng', 'ㅇ', ''], ['qu', 'ㅋ', 'w'],
    ['b', 'ㅂ', ''], ['c', 'ㅋ', ''], ['d', 'ㄷ', ''], ['f', 'ㅍ', ''], ['g', 'ㄱ', ''], ['h', 'ㅎ', ''], ['j', 'ㅈ', ''], ['k', 'ㅋ', ''], ['l', 'ㄹ', ''], ['m', 'ㅁ', ''], ['n', 'ㄴ', ''], ['p', 'ㅍ', ''], ['q', 'ㅋ', ''], ['r', 'ㄹ', ''], ['s', 'ㅅ', ''], ['t', 'ㅌ', ''], ['v', 'ㅂ', ''], ['x', 'ㅅ', ''], ['z', 'ㅈ', ''], ['w', 'ㅇ', 'w'], ['y', 'ㅇ', 'y']];
  // 모음 (긴 것부터)
  var VW = [['E', 'ㅓ', ''], ['ai', 'ㅏ', 'ㅣ'], ['ay', 'ㅔ', 'ㅣ'], ['ei', 'ㅔ', 'ㅣ'], ['ey', 'ㅔ', 'ㅣ'], ['oi', 'ㅗ', 'ㅣ'], ['oy', 'ㅗ', 'ㅣ'], ['au', 'ㅗ', ''], ['aw', 'ㅗ', ''], ['ou', 'ㅜ', ''], ['ow', 'ㅗ', 'ㅜ'], ['oo', 'ㅜ', ''], ['ee', 'ㅣ', ''], ['ea', 'ㅣ', ''], ['ie', 'ㅣ', ''], ['ae', 'ㅐ', ''], ['eu', 'ㅠ', ''], ['oa', 'ㅗ', ''],
    ['a', 'ㅏ', ''], ['e', 'ㅔ', ''], ['i', 'ㅣ', ''], ['o', 'ㅗ', ''], ['u', 'ㅜ', ''], ['y', 'ㅣ', '']];
  var GLIDE = { y: { 'ㅏ': 'ㅑ', 'ㅔ': 'ㅖ', 'ㅗ': 'ㅛ', 'ㅜ': 'ㅠ', 'ㅐ': 'ㅒ', 'ㅓ': 'ㅕ', 'ㅣ': 'ㅣ' }, w: { 'ㅏ': 'ㅘ', 'ㅔ': 'ㅞ', 'ㅣ': 'ㅟ', 'ㅗ': 'ㅝ', 'ㅜ': 'ㅜ', 'ㅐ': 'ㅙ' } };
  var CODA = { m: 'ㅁ', n: 'ㄴ', l: 'ㄹ' };
  var TAIL = { sh: ['ㅅ', 'ㅣ'], ch: ['ㅊ', 'ㅣ'], j: ['ㅈ', 'ㅣ'], ge: ['ㅈ', 'ㅣ'], ts: ['ㅊ', 'ㅡ'], tz: ['ㅊ', 'ㅡ'], th: ['ㅅ', 'ㅡ'], ph: ['ㅍ', 'ㅡ'], x: ['ㅅ', 'ㅡ'] };
  var DIC = {'michael': '마이클', 'peter': '피터', 'jane': '제인', 'charlotte': '샬럿', 'david': '데이비드', 'james': '제임스', 'john': '존', 'mary': '메리', 'elizabeth': '엘리자베스', 'william': '윌리엄', 'robert': '로버트', 'thomas': '토머스', 'daniel': '대니얼', 'sarah': '세라', 'sara': '사라', 'jennifer': '제니퍼', 'jessica': '제시카', 'emily': '에밀리', 'chris': '크리스', 'christopher': '크리스토퍼', 'kevin': '케빈', 'brian': '브라이언', 'george': '조지', 'joseph': '조지프', 'linda': '린다', 'susan': '수전', 'karen': '캐런', 'nancy': '낸시', 'lisa': '리사', 'paul': '폴', 'mark': '마크', 'steven': '스티븐', 'stephen': '스티븐', 'andrew': '앤드루', 'anthony': '앤서니', 'alice': '앨리스', 'grace': '그레이스', 'lucy': '루시', 'kate': '케이트', 'tom': '톰', 'alex': '알렉스', 'sam': '샘', 'ben': '벤', 'jack': '잭', 'henry': '헨리', 'oliver': '올리버', 'lucas': '루카스', 'noah': '노아', 'liam': '리엄', 'mia': '미아', 'ella': '엘라', 'amelia': '어밀리아', 'isabella': '이사벨라', 'harry': '해리', 'smith': '스미스', 'johnson': '존슨', 'brown': '브라운', 'taylor': '테일러', 'wilson': '윌슨', 'anderson': '앤더슨', 'garcia': '가르시아', 'martinez': '마르티네스', 'rodriguez': '로드리게스', 'lopez': '로페스', 'muller': '뮐러', 'mueller': '뮐러', 'schmidt': '슈미트', 'nguyen': '응우옌', 'tran': '쩐', 'pham': '팜', 'muhammad': '무함마드', 'mohammed': '무함마드', 'mohamed': '무함마드', 'ahmed': '아흐메드', 'ali': '알리', 'fatima': '파티마', 'wang': '왕', 'zhang': '장', 'chen': '천', 'liu': '류', 'yang': '양', 'huang': '황', 'zhao': '자오', 'zhou': '저우', 'xu': '쉬', 'sophie': '소피', 'olivia': '올리비아', 'emma': '에마', 'anna': '안나', 'maria': '마리아', 'natalia': '나탈리아', 'natalya': '나탈리야', 'jose': '호세', 'juan': '후안', 'carlos': '카를로스', 'pierre': '피에르', 'jean': '장', 'marie': '마리', 'louis': '루이', 'hans': '한스', 'nicole': '니콜', 'michelle': '미셸', 'laura': '로라', 'julia': '율리아', 'jun': '준', 'wei': '웨이', 'ming': '밍'};
  function isV(c) { return 'aeiouyE'.indexOf(c) >= 0; }
  function word(w) {
    if (DIC[w]) return DIC[w];
    w = w.replace(/([bcdfgkprstvz])\1/g, '$1').replace(/(?:er|ur)$/, 'E');
    if (w.length > 3 && /[^aeiouy]e$/.test(w) && !/(ee|ie|ye)$/.test(w)) w = w.slice(0, -1);   // 영어식 묵음 e (Mike, Jane)
    var out = '', i = 0;
    while (i < w.length) {
      var c0 = 'ㅇ', gl = '', m = null;
      if (!isV(w[i]) || (w[i] === 'y' && isV(w[i + 1] || ''))) {
        for (var a = 0; a < ON.length; a++) if (w.substr(i, ON[a][0].length) === ON[a][0]) { m = ON[a]; break; }
        if (!m) { i++; continue; }
        // 소리 날 모음이 없으면 받침이나 '으' 음절
        var rest = w.slice(i + m[0].length);
        if (!rest.length || !isV(rest[0]) || (rest[0] === 'y' && m[0] === 'y')) {
          if (out && m[0] === 'ng') { out = addCoda(out, 'ㅇ'); i += 2; continue; }
          if (out && CODA[m[0]] && (!rest.length || !isV(rest[0]))) { out = addCoda(out, CODA[m[0]]); i += m[0].length; continue; }
          if (m[0] === 'r' && !rest.length) { i++; continue; }   // 영어식 r 받침은 소리 내지 않음 (Peter → 피터 쪽으로)
          var t = TAIL[m[0]] || [m[1], 'ㅡ'];
          if (m[0] === 'y' || m[0] === 'w') { i++; continue; }
          out += syl(t[0], t[1]); i += m[0].length; continue;
        }
        if (m[0] === 'l' && out && i > 0 && isV(w[i - 1]) && !/[가-힣]/.test('') ) { var lc = out.charCodeAt(out.length - 1) - 0xAC00; if (lc >= 0 && lc % 28 === 0) out = out.slice(0, -1) + String.fromCharCode(0xAC00 + lc + 8); }
        c0 = m[1]; gl = m[2]; i += m[0].length;
        if (gl === 'y' && w[i] === 'y') i++;
        if (gl === 'w' && w[i] === 'w') i++;
        if (m[0] === 'c' && 'eiy'.indexOf(w[i]) >= 0) c0 = 'ㅅ';
      }
      var v = null; for (var b = 0; b < VW.length; b++) if (w.substr(i, VW[b][0].length) === VW[b][0]) { v = VW[b]; break; }
      if (!v) { i++; continue; }
      i += v[0].length;
      var vv = v[1]; if (gl && GLIDE[gl][vv]) vv = GLIDE[gl][vv];
      if (gl === 'y' && c0 === 'ㅅ' && vv === 'ㅣ') vv = 'ㅣ';
      out += syl(c0, vv);
      if (v[2]) out += syl('ㅇ', v[2]);
    }
    return out;
  }
  function addCoda(out, f) { var last = out.charCodeAt(out.length - 1) - 0xAC00; if (last < 0 || last % 28) return out + syl(f === 'ㅇ' ? 'ㅇ' : f, 'ㅡ'); return out.slice(0, -1) + String.fromCharCode(0xAC00 + last + JONG.indexOf(f)); }
  function toHangul(s) {
    s = String(s || '').trim(); if (!s) return '';
    var p = prep(s), parts = p.split(/[\s\-·.,_]+/), out = [];
    for (var k = 0; k < parts.length; k++) { var x = parts[k];
      if (/^[가-힣]+$/.test(x)) { out.push(x); continue; }
      var w = x.toLowerCase().replace(/[^a-z]/g, ''); if (w) { var h = word(w); if (h) out.push(h); } }
    return out.join(' ');
  }
  root.KF_HANGUL = { toHangul: toHangul };
})(typeof window !== 'undefined' ? window : globalThis);
