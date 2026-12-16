/* 한국전통운세 — AI 역술가 10명 얼굴 (수묵 담채 화풍)  node tools/kf_faces.js → img/kf/<key>.svg
   Ask Dosa(img/adv, tools/dosa_faces.js)와 다른 사람 · 다른 화풍: 한지 바탕, 먹선 윤곽, 먹 산수, 붉은 낙관.
   얼굴 · 옷 틀은 dosa_faces.js 를 빌려 쓰고, 머리 · 수염 · 무늬는 따로 그립니다. 모두 직접 지은 그림입니다. */
var fs = require('fs'), path = require('path');
var OUT = path.join(__dirname, '..', 'img', 'kf');
fs.mkdirSync(OUT, { recursive: true });
var INK = '#2B2520';

var A = {
  cheongun: { seal: '松', skin: '#EDCBA8', hair: 'sangtu', hc: '#ECE8E0', robe: '#E8E4DA', robe2: '#BFB8AA', beard: 'wisp', bc: '#F1EEE8', brow: '#ECE8E0', eyes: 'calm', age: 4, motif: 'crane', mc: '#2B2520' },
  maehwa: { seal: '蘭', skin: '#F2D0B3', hair: 'bun', hc: '#2A211B', robe: '#8E7BB0', robe2: '#715E94', ribbon: '#E8DDF2', eyes: 'calm', age: 1, motif: 'orchid', mc: '#4F6B3E', pin: '#C9A040', top: 'orchid', female: 1 },
  baekrok: { seal: '玄', skin: '#E9C39E', hair: 'tanggeon', hc: '#2B241E', robe: '#2F3F52', robe2: '#22303F', beard: 'mustache', bc: '#2B241E', brow: '#2B241E', eyes: 'sharp', age: 2, motif: 'shell', mc: '#3E5A6E' },
  dallae: { seal: '艾', skin: '#E8C29C', hair: 'kerchief', hc: '#B8B1A6', robe: '#7C8A4E', robe2: '#65723D', ribbon: '#C8553D', eyes: 'smile', age: 4, mouth: 'open', motif: 'mugwort', mc: '#6E8A4A', scarfc: '#F4EFE4', female: 1 },
  sodam: { seal: '海', skin: '#F3D4B6', hair: 'longtie', hc: '#2E221B', robe: '#3D8C8C', robe2: '#2E7373', ribbon: '#F2D27A', eyes: 'dot', age: 0, mouth: 'open', motif: 'wave', mc: '#3D8C8C', female: 1 },
  yeonbun: { seal: '月', skin: '#F1CFB2', hair: 'bun', hc: '#1F1A17', robe: '#2E3A6E', robe2: '#222C56', ribbon: '#C2413F', eyes: 'smile', age: 1, motif: 'moon', mc: '#C9A040', pin: '#E6E1D6', top: 'moonpin', female: 1 },
  geumgang: { seal: '福', skin: '#EFCDAA', hair: 'youth', hc: '#1E1915', robe: '#C8553D', robe2: '#A8412D', ribbon: '#2E3A6E', eyes: 'smile', age: 0, mouth: 'open', brow: '#1E1915', motif: 'pouch', mc: '#C8553D' },
  munchang: { seal: '奎', skin: '#EBC8A4', hair: 'jeongja', hc: '#1E1A16', robe: '#6B4E7A', robe2: '#553C63', beard: 'goatee', bc: '#1E1A16', eyes: 'dot', age: 2, brow: '#1E1A16', motif: 'dipper', mc: '#6B4E7A' },
  gilji: { seal: '龍', skin: '#E3BB94', hair: 'bald', hc: '#E4E0D8', robe: '#3F6E5E', robe2: '#30584A', beard: 'longmus', bc: '#ECE8E0', brow: '#ECE8E0', eyes: 'sharp', age: 4, motif: 'dragon', mc: '#3F6E5E' },
  junghwa: { seal: '蓮', skin: '#F0CEAF', hair: 'bun', hc: '#5A4E46', robe: '#E9D3D6', robe2: '#CDAFB4', ribbon: '#B5463D', eyes: 'smile', age: 3, motif: 'pond', mc: '#D9879A', pin: '#E39AB2', top: 'lotuspin', beads: '#5A3E2B', female: 1 }
};

function motif(k, c) {
  var o = '';
  if (k === 'cloud') o = cloud(36, 46, 1) + cloud(160, 34, .8) + cloud(170, 126, .7);
  if (k === 'plum') [[30, 40], [168, 54], [40, 120], [172, 132], [150, 24]].forEach(function (p, i) { o += blossom(p[0], p[1], i % 2 ? 7 : 9, c); });
  if (k === 'pine') o = pine(22, 36, c) + pine(160, 28, c, 1);
  if (k === 'flower') [[28, 48], [170, 40], [36, 128], [170, 120]].forEach(function (p) { o += star6(p[0], p[1], 8, c); });
  if (k === 'sun') o = '<circle cx="160" cy="40" r="16" fill="' + c + '" opacity=".75"/>' + rays(160, 40, 22, 30, c) + '<circle cx="34" cy="124" r="5" fill="' + c + '" opacity=".6"/><circle cx="26" cy="54" r="3.5" fill="' + c + '" opacity=".6"/>';
  if (k === 'thread') o = '<path d="M14 70 C40 40, 60 90, 40 110 S 20 160, 60 176" fill="none" stroke="' + c + '" stroke-width="2.2" opacity=".55" stroke-linecap="round"/><path d="M186 60 C160 40, 150 96, 170 112 S 184 160, 146 180" fill="none" stroke="' + c + '" stroke-width="2.2" opacity=".55" stroke-linecap="round"/>' + heart(36, 40, 7, c) + heart(166, 32, 6, c);
  if (k === 'coin') [[30, 44, 11], [168, 36, 9], [172, 120, 10], [28, 126, 8]].forEach(function (p) { o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="' + c + '" opacity=".7"/><rect x="' + (p[0] - p[2] * .32) + '" y="' + (p[1] - p[2] * .32) + '" width="' + p[2] * .64 + '" height="' + p[2] * .64 + '" fill="#F2E6C6"/>'; });
  if (k === 'star') [[30, 40, 7], [168, 30, 6], [176, 110, 5], [22, 118, 5], [150, 56, 3.5], [48, 64, 3.5]].forEach(function (p) { o += star4(p[0], p[1], p[2], c); });
  if (k === 'compass') o = '<g opacity=".5" stroke="' + c + '" fill="none" stroke-width="1.6"><circle cx="164" cy="40" r="18"/><circle cx="164" cy="40" r="11"/><path d="M164 18v44M142 40h44"/></g><path d="M164 26l4 14-4 14-4-14z" fill="' + c + '" opacity=".7"/><path d="M14 150 L44 112 L64 136 L84 108 L110 150" fill="' + c + '" opacity=".18"/>';
  if (k === 'lotus') o = lotus(34, 52, c) + lotus(166, 44, c) + '<circle cx="168" cy="124" r="4" fill="' + c + '" opacity=".5"/><circle cx="30" cy="128" r="3" fill="' + c + '" opacity=".5"/>';
  return o;
}
function cloud(x, y, s) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="#FFFFFF" opacity=".85"><circle cx="-10" cy="2" r="8"/><circle cx="2" cy="-3" r="10"/><circle cx="14" cy="3" r="7"/><rect x="-18" y="2" width="38" height="8" rx="4"/></g>'; }
function blossom(x, y, r, c) { var o = '<g fill="' + c + '" opacity=".7">'; for (var i = 0; i < 5; i++) { var a = i * 72 * Math.PI / 180 - Math.PI / 2; o += '<circle cx="' + (x + Math.cos(a) * r * .62).toFixed(1) + '" cy="' + (y + Math.sin(a) * r * .62).toFixed(1) + '" r="' + (r * .5).toFixed(1) + '"/>'; } return o + '</g><circle cx="' + x + '" cy="' + y + '" r="' + (r * .25).toFixed(1) + '" fill="#F2D27A"/>'; }
function star6(x, y, r, c) { var o = '<g fill="' + c + '" opacity=".75">'; for (var i = 0; i < 6; i++) { var a = i * 60 * Math.PI / 180; o += '<ellipse cx="' + (x + Math.cos(a) * r * .55).toFixed(1) + '" cy="' + (y + Math.sin(a) * r * .55).toFixed(1) + '" rx="' + (r * .42).toFixed(1) + '" ry="' + (r * .22).toFixed(1) + '" transform="rotate(' + i * 60 + ' ' + (x + Math.cos(a) * r * .55).toFixed(1) + ' ' + (y + Math.sin(a) * r * .55).toFixed(1) + ')"/>'; } return o + '</g><circle cx="' + x + '" cy="' + y + '" r="' + (r * .2).toFixed(1) + '" fill="#FBF8F2"/>'; }
function star4(x, y, r, c) { return '<path d="M' + x + ' ' + (y - r) + ' Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + ' Q' + x + ' ' + y + ' ' + x + ' ' + (y + r) + ' Q' + x + ' ' + y + ' ' + (x - r) + ' ' + y + ' Q' + x + ' ' + y + ' ' + x + ' ' + (y - r) + 'z" fill="' + c + '" opacity=".7"/>'; }
function rays(x, y, r1, r2, c) { var o = '<g stroke="' + c + '" stroke-width="2.2" stroke-linecap="round" opacity=".6">'; for (var i = 0; i < 8; i++) { var a = i * 45 * Math.PI / 180; o += '<path d="M' + (x + Math.cos(a) * r1).toFixed(1) + ' ' + (y + Math.sin(a) * r1).toFixed(1) + 'L' + (x + Math.cos(a) * r2).toFixed(1) + ' ' + (y + Math.sin(a) * r2).toFixed(1) + '"/>'; } return o + '</g>'; }
function heart(x, y, s, c) { return '<path d="M' + x + ' ' + (y + s) + ' C' + (x - s * 1.6) + ' ' + (y - s * .2) + ' ' + (x - s * .6) + ' ' + (y - s * 1.3) + ' ' + x + ' ' + (y - s * .4) + ' C' + (x + s * .6) + ' ' + (y - s * 1.3) + ' ' + (x + s * 1.6) + ' ' + (y - s * .2) + ' ' + x + ' ' + (y + s) + 'z" fill="' + c + '" opacity=".6"/>'; }
function pine(x, y, c, flip) { var o = '<g transform="translate(' + x + ' ' + y + ')' + (flip ? ' scale(-1 1) translate(-20 0)' : '') + '" stroke="' + c + '" stroke-width="1.6" stroke-linecap="round" opacity=".55" fill="none"><path d="M0 0 Q18 6 30 22"/>'; [[8, 3], [16, 7], [24, 14]].forEach(function (p) { for (var i = -2; i <= 2; i++) o += '<path d="M' + p[0] + ' ' + p[1] + 'l' + (i * 3) + ' -9"/>'; }); return o + '</g>'; }
function lotus(x, y, c) { return '<g fill="' + c + '" opacity=".6"><path d="M' + x + ' ' + (y - 12) + ' Q' + (x + 6) + ' ' + y + ' ' + x + ' ' + (y + 6) + ' Q' + (x - 6) + ' ' + y + ' ' + x + ' ' + (y - 12) + 'z"/><path d="M' + (x - 12) + ' ' + (y - 4) + ' Q' + (x - 2) + ' ' + (y + 2) + ' ' + x + ' ' + (y + 6) + ' Q' + (x - 10) + ' ' + (y + 6) + ' ' + (x - 12) + ' ' + (y - 4) + 'z"/><path d="M' + (x + 12) + ' ' + (y - 4) + ' Q' + (x + 2) + ' ' + (y + 2) + ' ' + x + ' ' + (y + 6) + ' Q' + (x + 10) + ' ' + (y + 6) + ' ' + (x + 12) + ' ' + (y - 4) + 'z"/></g>'; }

function eyes(t, age) {
  var s = '#2A211B', o = '';
  [[86, 1], [114, -1]].forEach(function (e) {
    var x = e[0];
    if (t === 'smile') o += '<path d="M' + (x - 6) + ' 96 Q' + x + ' 89 ' + (x + 6) + ' 96" fill="none" stroke="' + s + '" stroke-width="2.6" stroke-linecap="round"/>';
    else if (t === 'calm') o += '<path d="M' + (x - 6) + ' 94 Q' + x + ' 99 ' + (x + 6) + ' 94" fill="none" stroke="' + s + '" stroke-width="2.6" stroke-linecap="round"/><path d="M' + (x - 5) + ' 93 l-2 -1.6" stroke="' + s + '" stroke-width="1.6" stroke-linecap="round"/>';
    else if (t === 'sharp') o += '<path d="M' + (x - 6) + ' 94 Q' + x + ' 90 ' + (x + 6) + ' 94" fill="none" stroke="' + s + '" stroke-width="2.4" stroke-linecap="round"/><circle cx="' + x + '" cy="95" r="2.6" fill="' + s + '"/>';
    else o += '<ellipse cx="' + x + '" cy="94" rx="3.4" ry="4.2" fill="' + s + '"/><circle cx="' + (x + 1.2) + '" cy="92.4" r="1.2" fill="#FFFFFF"/>';
  });
  if (age >= 3) o += '<path d="M73 98 l-4 2 M127 98 l4 2" stroke="#B88F6E" stroke-width="1.4" stroke-linecap="round"/>';
  return o;
}
function brows(t, c, age) {
  var w = age >= 3 ? 4 : 2.8, o = '';
  if (t === 'sharp') return '<path d="M77 84 L93 87 M123 84 L107 87" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"/>';
  return '<path d="M78 85 Q86 80 94 84 M122 85 Q114 80 106 84" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round"/>';
}
function mouth(t) {
  if (t === 'open') return '<path d="M90 112 Q100 124 110 112 Z" fill="#9C3B33"/><path d="M93 113 Q100 116 107 113" fill="none" stroke="#FFFFFF" stroke-width="2"/>';
  return '<path d="M91 113 Q100 120 109 113" fill="none" stroke="#8C3A31" stroke-width="2.6" stroke-linecap="round"/>';
}
function robe(a, female) {
  var o = '<path d="M26 206 Q30 158 72 146 L100 166 L128 146 Q170 158 174 206 Z" fill="' + a.robe + '"/>';
  o += '<path d="M72 146 L100 166 L128 146 L122 143 L100 158 L78 143 Z" fill="' + a.robe2 + '"/>';
  // 깃 · 동정
  o += '<path d="M78 145 L100 170 L120 150" fill="none" stroke="#FBF8F2" stroke-width="6" stroke-linejoin="round"/>';
  if (female) o += '<path d="M112 168 q8 2 10 10 M112 168 q-2 12 -8 28 M112 168 q6 14 4 30" fill="none" stroke="' + a.ribbon + '" stroke-width="5" stroke-linecap="round"/><circle cx="112" cy="168" r="4" fill="' + a.ribbon + '"/>';
  else o += '<path d="M100 170 L100 206" stroke="' + a.robe2 + '" stroke-width="2"/>';
  return o;
}
function face(a) {
  var o = '<rect x="89" y="116" width="22" height="34" rx="8" fill="' + a.skin + '"/><path d="M89 136 q11 8 22 0 v6 q-11 6 -22 0z" fill="#000" opacity=".08" stroke="none"/>';
  o += '<ellipse cx="67" cy="98" rx="6" ry="8.5" fill="' + a.skin + '"/><ellipse cx="133" cy="98" rx="6" ry="8.5" fill="' + a.skin + '"/>';
  o += '<path d="M67 88 C66 60 82 54 100 54 C118 54 134 60 133 88 C134 112 122 130 100 130 C78 130 66 112 67 88 Z" fill="' + a.skin + '"/>';
  o += '<ellipse cx="80" cy="106" rx="6" ry="3.6" fill="#E58B7B" opacity=".35" stroke="none"/><ellipse cx="120" cy="106" rx="6" ry="3.6" fill="#E58B7B" opacity=".35" stroke="none"/>';
  o += '<path d="M99 99 q-3 7 1 9" fill="none" stroke="#C99A78" stroke-width="2" stroke-linecap="round"/>';
  if (a.age >= 2) o += '<path d="M89 74 q11 -3 22 0" fill="none" stroke="#C99A78" stroke-width="1.3" stroke-linecap="round" opacity=".8"/>';
  if (a.age >= 3) o += '<path d="M86 70 q14 -4 28 0 M83 110 q-3 6 0 10 M117 110 q3 6 0 10" fill="none" stroke="#C99A78" stroke-width="1.3" stroke-linecap="round" opacity=".8"/>';
  return o;
}
function hairBack(a) {
  var c = a.hc;
  if (a.hair === 'bun') return '<ellipse cx="128" cy="122" rx="15" ry="11" fill="' + c + '"/><rect x="96" y="118" width="54" height="5" rx="2.5" fill="' + a.pin + '" transform="rotate(-8 123 120)"/><circle cx="148" cy="117" r="4" fill="' + a.pin + '"/>';
  if (a.hair === 'bob') return '<path d="M62 92 C58 54 78 44 100 44 C122 44 142 54 138 92 L140 124 Q120 132 116 120 L84 120 Q80 132 60 124 Z" fill="' + c + '"/>';
  if (a.hair === 'braid') return '<path d="M120 116 q14 10 10 28 q-4 14 2 26" fill="none" stroke="' + c + '" stroke-width="10" stroke-linecap="round"/>' + [0, 1, 2, 3].map(function (i) { return '<path d="M' + (125 + (i % 2) * 2) + ' ' + (126 + i * 10) + ' l8 -3" stroke="#3A322B" stroke-width="1.4"/>'; }).join('') + '<path d="M128 168 l-6 22 h8 l2 -12 l4 12 h8 z" fill="' + a.ribbon + '"/>';
  return '';
}
function hairFront(a) {
  var c = a.hc, o = '';
  if (a.hair === 'bun') { o = '<path d="M66 92 C62 58 80 48 100 48 C120 48 138 58 134 92 C130 76 122 66 104 62 L100 58 L96 62 C78 66 70 76 66 92 Z" fill="' + c + '"/>';
    if (a.top === 'plum') o += blossom(80, 58, 9, '#E07A92') + '<path d="M86 60 l10 -6" stroke="#D9B45A" stroke-width="2.4" stroke-linecap="round"/>';
    if (a.top === 'bangs') o += '<path d="M100 58 C88 62 74 72 68 92 C76 80 88 72 104 70 Z" fill="' + c + '"/><circle cx="124" cy="64" r="6" fill="#C2413F"/><circle cx="124" cy="64" r="2.4" fill="#F2D27A"/>';
    if (a.top === 'streak') o += '<path d="M100 50 C88 52 76 60 70 80" fill="none" stroke="#B8B0A6" stroke-width="4" stroke-linecap="round"/>';
    if (a.top === 'knot') o += '<ellipse cx="100" cy="46" rx="14" ry="10" fill="' + c + '"/><rect x="82" y="44" width="36" height="4" rx="2" fill="' + a.pin + '"/>' + '<path d="M78 66 q8 -4 16 -2 M106 64 q8 -2 16 2" fill="none" stroke="#B9B3AA" stroke-width="1.6"/>';
    if (a.scarf) o += '<path d="M64 84 C62 50 82 40 100 40 C118 40 138 50 136 84 C126 66 114 60 100 60 C86 60 74 66 64 84 Z" fill="' + a.scarf + '"/><path d="M64 84 C74 66 86 60 100 60 C114 60 126 66 136 84" fill="none" stroke="#CDBA97" stroke-width="2"/>' + [74, 92, 110, 126].map(function (x) { return '<circle cx="' + x + '" cy="' + (54 - (x > 90 && x < 112 ? 6 : 0)) + '" r="2.4" fill="#B5463D" opacity=".7"/>'; }).join(''); return o; }
  if (a.hair === 'bob') return '<path d="M66 90 C64 62 80 52 100 52 C120 52 136 62 134 90 C128 74 118 66 96 70 C84 72 72 80 66 90 Z" fill="' + c + '"/><path d="M96 70 q-8 -8 -2 -16" fill="none" stroke="#5A4434" stroke-width="2"/>';
  if (a.hair === 'braid') return '<path d="M66 90 C62 58 80 46 100 46 C120 46 138 58 134 90 C128 72 116 64 100 64 C84 64 72 72 66 90 Z" fill="' + c + '"/><path d="M100 50 v14" stroke="#3A322B" stroke-width="1.6"/><path d="M66 80 Q100 70 134 80" fill="none" stroke="' + a.ribbon + '" stroke-width="5"/>';
  if (a.hair === 'manggeon') return '<path d="M67 86 C64 58 80 48 100 48 C120 48 136 58 133 86 C126 70 116 64 100 64 C84 64 74 70 67 86 Z" fill="' + c + '"/><path d="M68 74 Q100 62 132 74 L131 82 Q100 70 69 82 Z" fill="#1A1714"/><ellipse cx="100" cy="40" rx="9" ry="9" fill="' + c + '"/><rect x="88" y="44" width="24" height="5" rx="2.5" fill="#1A1714"/><rect x="99" y="28" width="2.4" height="16" fill="#8A6A3F"/>';
  if (a.hair === 'bokgeon') return '<path d="M67 84 C64 60 80 52 100 52 C120 52 136 60 133 84 C126 70 116 66 100 66 C84 66 74 70 67 84 Z" fill="' + c + '"/><path d="M68 76 C66 40 82 22 100 22 C118 22 134 40 132 76 Q100 62 68 76 Z" fill="#2A2724"/><path d="M100 24 v48" stroke="#3E3A36" stroke-width="2"/><path d="M68 76 Q100 62 132 76" fill="none" stroke="#3E3A36" stroke-width="3"/>';
  if (a.hair === 'gat') {
    o = '<path d="M67 86 C64 60 80 52 100 52 C120 52 136 60 133 86 C126 72 116 66 100 66 C84 66 74 72 67 86 Z" fill="' + c + '"/><path d="M68 76 Q100 64 132 76 L131 82 Q100 70 69 82 Z" fill="#1A1714"/>';
    o += '<path d="M80 62 L82 28 Q100 22 118 28 L120 62 Z" fill="#1A1714" opacity=".88"/><rect x="80" y="54" width="40" height="7" fill="#2E2925"/>';
    o += '<ellipse cx="100" cy="63" rx="64" ry="10" fill="#1A1714" opacity=".82"/><ellipse cx="100" cy="62" rx="64" ry="10" fill="none" stroke="#3B3530" stroke-width="1.2"/>';
    o += '<path d="M70 70 Q66 112 82 132 M130 70 Q134 112 118 132" fill="none" stroke="#1A1714" stroke-width="1.4" opacity=".7"/>';
    var bd = a.motif === 'compass' ? '#8C2E2A' : '#7A93B8';
    for (var i = 0; i < 6; i++) o += '<circle cx="' + (140 - i * 2.4) + '" cy="' + (80 + i * 9) + '" r="2.2" fill="' + bd + '"/><circle cx="' + (60 + i * 2.4) + '" cy="' + (80 + i * 9) + '" r="2.2" fill="' + bd + '"/>';
    return o;
  }
  return o;
}
function beard(a) {
  var c = a.bc || a.hc;
  if (a.beard === 'long') return '<path d="M78 112 Q80 124 90 128 Q100 132 110 128 Q120 124 122 112 Q126 140 112 162 Q104 176 100 182 Q96 176 88 162 Q74 140 78 112 Z" fill="' + c + '"/><path d="M86 112 Q100 106 114 112 Q108 118 100 117 Q92 118 86 112 Z" fill="' + c + '"/><path d="M100 140 v34 M92 140 q2 16 4 28 M108 140 q-2 16 -4 28" stroke="#CFC8BB" stroke-width="1.2" fill="none"/>';
  if (a.beard === 'mustache') return '<path d="M84 114 Q92 106 100 111 Q108 106 116 114 Q108 112 100 115 Q92 112 84 114 Z" fill="' + c + '"/><path d="M95 124 Q100 140 105 124 Z" fill="' + c + '"/>';
  if (a.beard === 'goatee') return '<path d="M94 122 Q100 134 106 122 Q100 126 94 122 Z" fill="' + c + '"/>';
  return '';
}
function glasses(t) {
  if (t === 'rect') return '<g fill="none" stroke="#1E1A16" stroke-width="2.6" stroke-linejoin="round"><rect x="74" y="88" width="23" height="13" rx="2.5"/><rect x="103" y="88" width="23" height="13" rx="2.5"/><path d="M97 92 H103 M74 91 L67 89 M126 91 L133 89"/></g><path d="M77 90 l5 0 M106 90 l5 0" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>';
  return '<g fill="none" stroke="#5A4A3A" stroke-width="2"><circle cx="86" cy="94" r="9"/><circle cx="114" cy="94" r="9"/><path d="M95 93 Q100 90 105 93 M77 92 L68 90 M123 92 L132 90"/></g>'; }


// ── 한국전통운세 전용 무늬 · 머리 · 수염 ──
function kmotif(k, c) {
  var o = '';
  if (k === 'crane') o = '<g fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round"><path d="M138 40 q14 -10 30 -6 q-10 2 -14 8 q12 -2 20 4 q-14 0 -22 6"/><path d="M152 46 q-6 8 -16 10"/><path d="M150 50 l-4 14 M154 50 l-2 14"/></g><circle cx="166" cy="34" r="2.4" fill="#C2413F"/>' + pine(14, 40, INK);
  if (k === 'orchid') o = '<g fill="none" stroke="' + c + '" stroke-width="1.8" stroke-linecap="round" opacity=".8"><path d="M20 150 Q30 90 60 60"/><path d="M24 150 Q20 100 34 70"/><path d="M180 150 Q170 100 146 70"/><path d="M176 150 Q186 110 170 80"/></g><g fill="#8E7BB0" opacity=".8"><ellipse cx="60" cy="58" rx="6" ry="3" transform="rotate(-30 60 58)"/><ellipse cx="146" cy="68" rx="6" ry="3" transform="rotate(30 146 68)"/></g>';
  if (k === 'shell') { o = '<g fill="none" stroke="' + c + '" stroke-width="1.4" opacity=".55">'; [[30, 44], [170, 40], [176, 124], [24, 126]].forEach(function (p) { o += hex(p[0], p[1], 10); }); o += '</g>'; }
  if (k === 'mugwort') [[28, 46, -20], [172, 40, 20], [30, 128, -10], [172, 124, 15]].forEach(function (p) { o += '<g transform="translate(' + p[0] + ' ' + p[1] + ') rotate(' + p[2] + ')" fill="' + c + '" opacity=".7"><path d="M0 14 V-12"  stroke="' + c + '" stroke-width="1.4"/><ellipse cx="-5" cy="-4" rx="5" ry="2.4" transform="rotate(30 -5 -4)"/><ellipse cx="5" cy="0" rx="5" ry="2.4" transform="rotate(-30 5 0)"/><ellipse cx="-5" cy="6" rx="5" ry="2.4" transform="rotate(30 -5 6)"/><ellipse cx="0" cy="-12" rx="2.4" ry="4"/></g>'; });
  if (k === 'wave') o = '<g fill="none" stroke="' + c + '" stroke-width="1.8" stroke-linecap="round" opacity=".6"><path d="M10 50 q10 -12 20 0 t20 0"/><path d="M150 40 q10 -12 20 0 t20 0"/><path d="M8 130 q10 -12 20 0 t20 0"/><path d="M152 126 q10 -12 20 0 t20 0"/></g><circle cx="168" cy="72" r="6" fill="#C2413F" opacity=".7"/>';
  if (k === 'moon') o = '<path d="M168 22 a20 20 0 1 0 14 34 a16 16 0 1 1 -14 -34z" fill="' + c + '" opacity=".8"/>' + star4(34, 40, 6, c) + star4(22, 120, 4, c) + '<path d="M16 76 C40 60, 30 100, 50 96" fill="none" stroke="#C2413F" stroke-width="1.8" opacity=".55" stroke-linecap="round"/>';
  if (k === 'pouch') [[30, 48, 1], [170, 44, .9], [172, 126, .8], [28, 128, .8]].forEach(function (p) { o += '<g transform="translate(' + p[0] + ' ' + p[1] + ') scale(' + p[2] + ')" opacity=".8"><path d="M-10 -2 Q-14 14 0 14 Q14 14 10 -2 Q0 -6 -10 -2z" fill="' + c + '" stroke="' + INK + '" stroke-width="1.2"/><path d="M-6 -3 L-8 -10 M6 -3 L8 -10 M-8 -10 Q0 -6 8 -10" fill="none" stroke="#C9A040" stroke-width="1.6"/><circle cx="0" cy="5" r="2.4" fill="#C9A040"/></g>'; });
  if (k === 'dipper') { var pts = [[20, 40], [36, 34], [50, 40], [62, 52], [60, 68], [80, 74], [78, 56]]; o = '<path d="M' + pts.map(function (p) { return p.join(' '); }).join(' L') + '" fill="none" stroke="' + c + '" stroke-width="1" opacity=".5"/>'; pts.forEach(function (p) { o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.6" fill="' + c + '" opacity=".8"/>'; }); o += star4(170, 40, 6, c) + star4(176, 118, 4, c); }
  if (k === 'dragon') o = '<path d="M150 20 C190 30, 150 60, 186 70 S 160 110, 190 120" fill="none" stroke="' + c + '" stroke-width="5" stroke-linecap="round" opacity=".45"/><path d="M150 20 l-6 -4 M150 20 l-2 -7" stroke="' + c + '" stroke-width="2" opacity=".6"/><circle cx="22" cy="44" r="7" fill="#C9A040" opacity=".8"/><path d="M14 150 Q24 120 40 140 T 70 150" fill="none" stroke="' + c + '" stroke-width="1.6" opacity=".5"/>';
  if (k === 'pond') o = '<g fill="none" stroke="#7FA8A0" stroke-width="1.4" opacity=".6"><ellipse cx="34" cy="132" rx="18" ry="5"/><ellipse cx="34" cy="132" rx="10" ry="2.6"/><ellipse cx="168" cy="128" rx="16" ry="4.6"/></g>' + lotus(34, 46, c) + lotus(168, 40, c) + '<ellipse cx="168" cy="72" rx="12" ry="5" fill="#6E8A4A" opacity=".5"/>';
  return o;
}
function hex(x, y, r) { var p = []; for (var i = 0; i < 6; i++) { var a = (i * 60 + 30) * Math.PI / 180; p.push((x + Math.cos(a) * r).toFixed(1) + ' ' + (y + Math.sin(a) * r).toFixed(1)); } return '<path d="M' + p.join(' L') + 'z"/>'; }
function ink() { // 한지 바탕 + 먹 산수
  return '<rect width="200" height="200" fill="#F3EBDD"/><path d="M0 176 L30 140 L52 160 L86 118 L120 156 L150 128 L200 170 V200 H0Z" fill="#2B2520" opacity=".07"/><path d="M0 190 L40 160 L70 178 L110 150 L160 182 L200 166 V200 H0Z" fill="#2B2520" opacity=".1"/>';
}
function khairBack(a) {
  var c = a.hc;
  if (a.hair === 'longtie') return '<path d="M64 90 C60 56 80 46 100 46 C120 46 140 56 136 90 L138 150 Q128 158 120 150 L120 120 L80 120 L80 150 Q72 158 62 150 Z" fill="' + c + '"/>';
  if (a.hair === 'kerchief') return '<path d="M128 100 q20 20 16 46 l-10 -2 q2 -24 -12 -40z" fill="' + a.scarfc + '"/>';
  if (a.hair === 'bun') return hairBack(a);
  return '';
}
function khairFront(a) {
  var c = a.hc, o = '';
  if (a.hair === 'bun') {
    o = '<path d="M66 92 C62 58 80 48 100 48 C120 48 138 58 134 92 C130 76 122 66 104 62 L100 58 L96 62 C78 66 70 76 66 92 Z" fill="' + c + '"/>';
    if (a.top === 'orchid') o += '<path d="M118 58 l16 -10" stroke="' + a.pin + '" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="134" cy="48" rx="6" ry="3.4" fill="#B9A3D6" transform="rotate(-30 134 48)"/><ellipse cx="130" cy="44" rx="5" ry="3" fill="#8E7BB0" transform="rotate(20 130 44)"/>';
    if (a.top === 'moonpin') o += '<path d="M90 50 a10 10 0 1 0 14 4 a8 8 0 1 1 -14 -4z" fill="#E6E1D6" stroke="' + INK + '" stroke-width="1.2"/><path d="M100 58 C88 62 76 72 70 90 C80 78 90 72 100 72 C110 72 120 78 130 90 C124 72 112 62 100 58 Z" fill="' + c + '"/>';
    if (a.top === 'lotuspin') o += lotus(80, 56, a.pin) + '<path d="M100 50 C112 52 124 60 130 80" fill="none" stroke="#B8B0A6" stroke-width="4" stroke-linecap="round"/>';
    return o;
  }
  if (a.hair === 'longtie') return '<path d="M66 92 C62 58 80 48 100 48 C120 48 138 58 134 92 C126 74 116 66 100 66 C84 66 74 74 66 92 Z" fill="' + c + '"/><path d="M68 72 Q100 56 132 72" fill="none" stroke="' + a.ribbon + '" stroke-width="5" stroke-linecap="round"/>';
  if (a.hair === 'kerchief') return '<path d="M66 86 C64 64 80 56 100 56 C120 56 136 64 134 86 C126 74 116 70 100 70 C84 70 74 74 66 86 Z" fill="' + c + '"/><path d="M62 90 C58 52 80 38 100 38 C120 38 142 52 138 90 C130 72 118 64 100 64 C82 64 70 72 62 90 Z" fill="' + a.scarfc + '"/><path d="M128 74 l14 -4 l-4 10 z" fill="' + a.scarfc + '"/><path d="M62 90 C70 72 82 64 100 64 C118 64 130 72 138 90" fill="none" stroke="#D8CFBE" stroke-width="2"/>';
  if (a.hair === 'sangtu') return '<path d="M67 86 C64 60 80 50 100 50 C120 50 136 60 133 86 C126 72 116 66 100 66 C84 66 74 72 67 86 Z" fill="' + c + '"/><path d="M68 76 Q100 64 132 76 L131 82 Q100 70 69 82 Z" fill="#1A1714"/><ellipse cx="100" cy="42" rx="10" ry="11" fill="' + c + '"/><rect x="86" y="48" width="28" height="5" rx="2.5" fill="#1A1714"/><path d="M90 38 l20 0" stroke="#8A6A3F" stroke-width="2.4" stroke-linecap="round"/>';
  if (a.hair === 'tanggeon') return '<path d="M67 86 C64 60 80 52 100 52 C120 52 136 60 133 86 C126 72 116 66 100 66 C84 66 74 72 67 86 Z" fill="' + c + '"/><path d="M70 80 C70 50 84 40 100 40 C116 40 130 50 130 80 Q100 66 70 80 Z" fill="#1A1714"/><path d="M84 44 L84 30 Q100 24 116 30 L116 44" fill="#1A1714"/><path d="M84 36 Q100 30 116 36" fill="none" stroke="#4A433C" stroke-width="1.4"/>';
  if (a.hair === 'youth') return '<path d="M66 90 C62 58 80 46 100 46 C120 46 138 58 134 90 C128 72 116 64 100 64 C84 64 72 72 66 90 Z" fill="' + c + '"/><ellipse cx="100" cy="38" rx="9" ry="9" fill="' + c + '"/><path d="M66 74 Q100 60 134 74" fill="none" stroke="' + a.ribbon + '" stroke-width="5"/><path d="M134 74 q8 6 6 18 M134 74 q12 2 14 12" fill="none" stroke="' + a.ribbon + '" stroke-width="3" stroke-linecap="round"/>';
  if (a.hair === 'jeongja') return '<path d="M67 84 C64 60 80 52 100 52 C120 52 136 60 133 84 C126 70 116 66 100 66 C84 66 74 70 67 84 Z" fill="' + c + '"/><path d="M70 76 L72 46 L128 46 L130 76 Q100 66 70 76 Z" fill="#1A1714"/><path d="M78 46 L80 26 L120 26 L122 46 Z" fill="#1A1714"/><path d="M80 26 L100 14 L120 26" fill="#1A1714"/><path d="M72 58 H128 M78 38 H122" stroke="#4A433C" stroke-width="1.4"/>';
  if (a.hair === 'bald') return '<path d="M67 96 C64 80 70 72 76 70 L76 96 Z M133 96 C136 80 130 72 124 70 L124 96 Z" fill="' + c + '"/><path d="M84 62 q16 -6 32 0" fill="none" stroke="#C99A78" stroke-width="1.3" opacity=".8"/>';
  return '';
}
function kbeard(a) {
  var c = a.bc || a.hc;
  if (a.beard === 'wisp') return '<path d="M86 114 Q92 107 100 111 Q108 107 114 114 Q107 112 100 115 Q93 112 86 114 Z" fill="' + c + '"/><path d="M92 122 Q100 128 108 122 Q110 150 100 174 Q90 150 92 122 Z" fill="' + c + '"/><path d="M100 132 v36" stroke="#CFC8BB" stroke-width="1.1"/>';
  if (a.beard === 'longmus') return '<path d="M98 112 C86 108 76 116 72 142 C80 124 88 116 98 116 Z M102 112 C114 108 124 116 128 142 C120 124 112 116 102 116 Z" fill="' + c + '"/><path d="M96 124 Q100 138 104 124 Z" fill="' + c + '"/>';
  return beard(a);
}
function seal(ch) {
  return '<g transform="translate(148 138) rotate(-4)"><rect x="0" y="0" width="30" height="30" rx="3" fill="#B8322A"/><rect x="2.5" y="2.5" width="25" height="25" rx="2" fill="none" stroke="#F3EBDD" stroke-width="1.2"/><text x="15" y="22.5" text-anchor="middle" font-size="19" font-weight="700" fill="#F3EBDD" font-family="\'Noto Serif KR\',\'Noto Serif CJK KR\',\'Nanum Myeongjo\',\'Batang\',\'Songti SC\',serif">' + ch + '</text></g>';
}
function draw(k) {
  var a = A[k], female = !!a.female;
  var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img"><defs><clipPath id="k' + k + '"><circle cx="100" cy="100" r="100"/></clipPath></defs><g clip-path="url(#k' + k + ')">';
  s += ink() + kmotif(a.motif, a.mc);
  s += '<g transform="translate(100 118) scale(1.14) translate(-100 -118)" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round">';
  s += khairBack(a) + robe(a, female) + face(a) + khairFront(a);
  s += eyes(a.eyes, a.age) + brows(a.eyes, a.brow || a.hc, a.age) + (a.beard ? '' : mouth(a.mouth)) + kbeard(a);
  if (a.beard) s += '<path d="M94 119 Q100 122 106 119" fill="none" stroke="#8C3A31" stroke-width="2" stroke-linecap="round"/>';
  if (a.beads) s += [0, 1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { var t = i / 8, x = 80 + 40 * t, y = 150 + 32 * 4 * t * (1 - t) * .5; return '<circle cx="' + x.toFixed(1) + '" cy="' + (y + 4).toFixed(1) + '" r="2.6" fill="' + a.beads + '" stroke="none"/>'; }).join('');
  s += '</g>' + seal(a.seal) + '</g><circle cx="100" cy="100" r="99" fill="none" stroke="' + INK + '" stroke-width="2"/></svg>';
  return s;
}
Object.keys(A).forEach(function (k) { fs.writeFileSync(path.join(OUT, k + '.svg'), draw(k)); });
console.log('wrote', Object.keys(A).length, 'faces to', OUT);
