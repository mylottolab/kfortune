/* 도사님께 물어봐 — 역술가 10명 얼굴 그림 (SVG)  node tools/dosa_faces.js → img/adv/<key>.svg
   한 틀(얼굴 · 머리 · 옷 · 배경 무늬)에 사람마다 다른 값을 넣어 그립니다. 모두 직접 지은 그림입니다. */
var fs = require('fs'), path = require('path');
var OUT = path.join(__dirname, '..', 'img', 'adv');
fs.mkdirSync(OUT, { recursive: true });

var A = {
  cheongun: { bg: '#DCE3EE', bg2: '#C3CFE2', skin: '#EFCFAE', hair: 'gat', hc: '#E9E4DA', robe: '#5E7598', robe2: '#4A6084', beard: 'long', brow: '#E9E4DA', eyes: 'smile', age: 3, motif: 'cloud', mc: '#FFFFFF' },
  maehwa: { bg: '#F6DCD7', bg2: '#EFC6C0', skin: '#F3D3B5', hair: 'bun', hc: '#2A211B', robe: '#D9879A', robe2: '#B9667A', ribbon: '#8E2F45', eyes: 'smile', age: 1, motif: 'plum', mc: '#C2546C', pin: '#D9B45A', top: 'plum' },
  baekrok: { bg: '#DDEBDF', bg2: '#C6DDCA', skin: '#EDCBA8', hair: 'manggeon', hc: '#2B241E', robe: '#5C8A68', robe2: '#477356', eyes: 'dot', glasses: 1, age: 2, brow: '#2B241E', beard: 'goatee', bc: '#3A322B', motif: 'pine', mc: '#3E6B4A' },
  dallae: { bg: '#EADFCB', bg2: '#DCCDB0', skin: '#EBC7A2', hair: 'bun', hc: '#D9D4CC', robe: '#8C6B9E', robe2: '#73578A', ribbon: '#B5463D', eyes: 'smile', age: 4, mouth: 'open', motif: 'flower', mc: '#A28BB8', pin: '#A9322A', top: 'knot' },
  sodam: { bg: '#FBEFD0', bg2: '#F4E0AE', skin: '#F4D5B8', hair: 'bob', hc: '#3A2A20', robe: '#E3B23C', robe2: '#C99724', ribbon: '#FBF8F2', eyes: 'dot', age: 0, mouth: 'open', motif: 'sun', mc: '#E7C27A' },
  yeonbun: { bg: '#F8DDE3', bg2: '#F0C4CF', skin: '#F2D0B3', hair: 'bun', hc: '#2B1E1A', robe: '#C2413F', robe2: '#A1302F', ribbon: '#F2D27A', eyes: 'calm', age: 1, motif: 'thread', mc: '#C2413F', pin: '#F2D27A', top: 'bangs' },
  geumgang: { bg: '#F2E6C6', bg2: '#E6D29E', skin: '#EECCA9', hair: 'braid', hc: '#1E1915', robe: '#23406A', robe2: '#1A3155', ribbon: '#C2413F', eyes: 'dot', age: 0, brow: '#1E1915', motif: 'coin', mc: '#C9A040' },
  munchang: { bg: '#E3E6F0', bg2: '#CDD3E6', skin: '#EECCA9', hair: 'bokgeon', hc: '#1E1A16', robe: '#3F4E7A', robe2: '#2F3C63', eyes: 'dot', glasses: 'rect', age: 1, brow: '#1E1A16', motif: 'star', mc: '#6A78A6' },
  gilji: { bg: '#E6E0D4', bg2: '#D5CBB8', skin: '#E6BE97', hair: 'gat', hc: '#B9B2A6', robe: '#8A6A3F', robe2: '#715531', beard: 'mustache', bc: '#D8D2C6', brow: '#D8D2C6', eyes: 'sharp', age: 3, motif: 'compass', mc: '#8A6A3F' },
  junghwa: { bg: '#DCEDE8', bg2: '#C3E0D8', skin: '#F0CEAF', hair: 'bun', hc: '#3B302A', robe: '#5A9C8C', robe2: '#45806F', ribbon: '#E9D9F0', eyes: 'calm', age: 2, motif: 'lotus', mc: '#E39AB2', pin: '#7FB8A6', top: 'streak', beads: '#7A5A3A' }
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
  var o = '<rect x="89" y="116" width="22" height="34" rx="8" fill="' + a.skin + '"/><path d="M89 136 q11 8 22 0 v6 q-11 6 -22 0z" fill="#000" opacity=".08"/>';
  o += '<ellipse cx="67" cy="98" rx="6" ry="8.5" fill="' + a.skin + '"/><ellipse cx="133" cy="98" rx="6" ry="8.5" fill="' + a.skin + '"/>';
  o += '<path d="M67 88 C66 60 82 54 100 54 C118 54 134 60 133 88 C134 112 122 130 100 130 C78 130 66 112 67 88 Z" fill="' + a.skin + '"/>';
  o += '<ellipse cx="80" cy="106" rx="6" ry="3.6" fill="#E58B7B" opacity=".35"/><ellipse cx="120" cy="106" rx="6" ry="3.6" fill="#E58B7B" opacity=".35"/>';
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

function draw(k) {
  var a = A[k], female = a.hair === 'bun' || a.hair === 'bob';
  var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img"><defs><clipPath id="c' + k + '"><circle cx="100" cy="100" r="100"/></clipPath></defs><g clip-path="url(#c' + k + ')">';
  s += '<rect width="200" height="200" fill="' + a.bg + '"/><circle cx="100" cy="230" r="120" fill="' + a.bg2 + '"/>' + motif(a.motif, a.mc) + '<g transform="translate(100 118) scale(1.17) translate(-100 -118)">';
  s += hairBack(a) + robe(a, female) + face(a) + hairFront(a);
  s += eyes(a.eyes, a.age) + brows(a.eyes, a.brow || a.hc, a.age) + (a.glasses ? glasses(a.glasses) : '') + (a.beard === 'long' || a.beard === 'mustache' ? '' : mouth(a.mouth)) + beard(a);
  if (a.beard === 'mustache') s += '<path d="M93 118 Q100 122 107 118" fill="none" stroke="#8C3A31" stroke-width="2.2" stroke-linecap="round"/>';
  if (a.beads) s += '<path d="M80 150 Q100 182 120 150" fill="none" stroke="' + a.beads + '" stroke-width="1" />' + [0,1,2,3,4,5,6,7,8].map(function (i) { var t = i / 8, x = 80 + 40 * t, y = 150 + 32 * 4 * t * (1 - t) * .5; return '<circle cx="' + x.toFixed(1) + '" cy="' + (y + 4).toFixed(1) + '" r="2.6" fill="' + a.beads + '"/>'; }).join('');
  s += '</g></g></svg>';
  return s;
}
Object.keys(A).forEach(function (k) { fs.writeFileSync(path.join(OUT, k + '.svg'), draw(k)); });
console.log('wrote', Object.keys(A).length, 'faces to', OUT);
