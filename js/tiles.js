/* ===== 牌面繪製 v3（立體：象牙白牌面＋綠色牌背厚度；高對比、大字，字不超出牌面） ===== */
(function () {
  var cache = {};
  var NUMS = ['一', '二', '三', '四', '五', '六', '七', '八', '九'];
  var BLUE = '#0b3a9e', GREEN = '#00702a', RED = '#d40000', INK = '#000';
  var FONT = "'Noto Serif TC','Songti TC','PMingLiU','Noto Sans TC','PingFang TC',serif";
  function circle(x, y, r, col) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fff" stroke="' + col + '" stroke-width="' + (r > 12 ? 4.2 : 3.2) + '"/>' +
      '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.5) + '" fill="' + col + '"/>' +
      (r > 12 ? '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 0.75) + '" fill="none" stroke="' + col + '" stroke-width="1.4" stroke-dasharray="2.4 2"/>' : '');
  }
  function stick(x, y, col, h) {
    return '<rect x="' + (x - 4.6) + '" y="' + (y - h / 2) + '" width="9.2" height="' + h + '" rx="4" fill="' + col + '"/>' +
      '<rect x="' + (x - 5.4) + '" y="' + (y - 1.5) + '" width="10.8" height="3" rx="1.2" fill="' + col + '"/>' +
      '<rect x="' + (x - 1.2) + '" y="' + (y - h / 2 + 2) + '" width="2.4" height="' + (h - 4) + '" rx="1.2" fill="#fff" opacity=".55"/>';
  }
  var DOT = {
    1: [[30, 40, 19, RED]],
    2: [[30, 21, 11.5, BLUE], [30, 59, 11.5, GREEN]],
    3: [[14, 15, 10, BLUE], [30, 40, 10, RED], [46, 65, 10, GREEN]],
    4: [[16, 21, 10.5, BLUE], [44, 21, 10.5, GREEN], [16, 59, 10.5, GREEN], [44, 59, 10.5, BLUE]],
    5: [[15, 16, 9.5, BLUE], [45, 16, 9.5, GREEN], [30, 40, 9.5, RED], [15, 64, 9.5, GREEN], [45, 64, 9.5, BLUE]],
    6: [[17, 14, 9, GREEN], [43, 14, 9, GREEN], [17, 40, 9, RED], [43, 40, 9, RED], [17, 66, 9, RED], [43, 66, 9, RED]],
    7: [[12, 11, 8, GREEN], [30, 19, 8, GREEN], [48, 27, 8, GREEN], [18, 50, 8, RED], [42, 50, 8, RED], [18, 69, 8, RED], [42, 69, 8, RED]],
    8: [[17, 11, 8, BLUE], [43, 11, 8, BLUE], [17, 30.5, 8, BLUE], [43, 30.5, 8, BLUE], [17, 50, 8, BLUE], [43, 50, 8, BLUE], [17, 69.5, 8, BLUE], [43, 69.5, 8, BLUE]],
    9: [[12, 14, 8, BLUE], [30, 14, 8, BLUE], [48, 14, 8, BLUE], [12, 40, 8, RED], [30, 40, 8, RED], [48, 40, 8, RED], [12, 66, 8, GREEN], [30, 66, 8, GREEN], [48, 66, 8, GREEN]]
  };
  var BAM = {
    2: [[30, 21, GREEN], [30, 59, GREEN]],
    3: [[30, 21, GREEN], [17, 59, GREEN], [43, 59, GREEN]],
    4: [[17, 21, GREEN], [43, 21, BLUE], [17, 59, BLUE], [43, 59, GREEN]],
    5: [[14, 21, GREEN], [46, 21, BLUE], [30, 40, RED], [14, 59, BLUE], [46, 59, GREEN]],
    6: [[12, 21, GREEN], [30, 21, GREEN], [48, 21, GREEN], [12, 59, BLUE], [30, 59, BLUE], [48, 59, BLUE]],
    7: [[30, 12, RED], [12, 40, GREEN], [30, 40, GREEN], [48, 40, GREEN], [12, 67, BLUE], [30, 67, BLUE], [48, 67, BLUE]],
    8: [[10, 21, GREEN], [23.3, 21, GREEN], [36.6, 21, GREEN], [50, 21, GREEN], [10, 59, BLUE], [23.3, 59, BLUE], [36.6, 59, BLUE], [50, 59, BLUE]],
    9: [[12, 13, RED], [30, 13, RED], [48, 13, RED], [12, 40, BLUE], [30, 40, BLUE], [48, 40, BLUE], [12, 67, GREEN], [30, 67, GREEN], [48, 67, GREEN]]
  };
  function txt(x, y, size, col, ch) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" font-weight="900" font-family="' + FONT + '" text-anchor="middle" fill="' + col + '">' + ch + '</text>';
  }
  function face(t, showNum) {
    var s = '';
    if (t < 9) s += txt(30, 35, 35, INK, NUMS[t]) + txt(30, 75, 36, RED, '萬');
    else if (t < 18) DOT[t - 8].forEach(function (d) { s += circle(d[0], d[1], d[2], d[3]); });
    else if (t < 27) {
      var n = t - 17;
      if (n === 1) s += '<path d="M30 8 C17 17 13 30 21 38 C13 45 15 58 23 62 L21 75 L39 75 L37 62 C45 58 47 45 39 38 C47 30 43 17 30 8Z" fill="' + GREEN + '"/>' +
        '<circle cx="30" cy="21" r="5.5" fill="' + RED + '"/><circle cx="28" cy="19.5" r="1.6" fill="#fff"/><path d="M23 38 L37 38 M24 51 L36 51 M24 63 L36 63" stroke="#fff" stroke-width="2.2"/>';
      else BAM[n].forEach(function (d) { s += stick(d[0], d[1], d[2], n >= 7 ? 18 : 26); });
    } else if (t < 34) {
      var ch = '東南西北中發白'[t - 27], col = t < 31 ? INK : t === 31 ? RED : t === 32 ? GREEN : BLUE;
      if (t === 33) s += '<rect x="8" y="9" width="44" height="62" rx="4" fill="none" stroke="' + BLUE + '" stroke-width="5"/><rect x="15" y="16" width="30" height="48" rx="2" fill="none" stroke="' + BLUE + '" stroke-width="2.4"/>';
      else s += txt(30, 59, 52, col, ch);
    } else {
      var fch = '春夏秋冬梅蘭菊竹'[t - 34], fc = t < 38 ? '#a0006e' : '#005f73';
      s += txt(30, 52, 44, fc, fch) + txt(30, 76, 17, fc, String((t - 34) % 4 + 1));
    }
    if (showNum && t >= 9 && t < 27) s += '<text x="58" y="79" font-size="15" font-weight="900" text-anchor="end" fill="#222">' + ((t % 9) + 1) + '</text>';
    return s;
  }
  /* 漸層只定義一次（放在頁面上一個看不見的 SVG 裡） */
  function addDefs() {
    if (document.getElementById('tileDefs')) return;
    var d = document.createElement('div');
    d.innerHTML = '<svg id="tileDefs" width="0" height="0" style="position:absolute;width:0;height:0" aria-hidden="true"><defs>' +
      '<linearGradient id="tfF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#fbf6e6"/><stop offset="1" stop-color="#e9dcb6"/></linearGradient>' +
      '<linearGradient id="tfB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c9a58"/><stop offset="1" stop-color="#084f2b"/></linearGradient>' +
      '<linearGradient id="tfK" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#46c483"/><stop offset=".6" stop-color="#178a4f"/><stop offset="1" stop-color="#0a5d34"/></linearGradient>' +
      '</defs></svg>';
    document.body.insertBefore(d.firstChild, document.body.firstChild);
  }
  if (document.body) addDefs(); else document.addEventListener('DOMContentLoaded', addDefs);
  window.tileSVG = function (t, opt) {
    var showNum = !opt || opt.num !== false;
    var key = t + (showNum ? 'n' : '');
    if (cache[key]) return cache[key];
    var body;
    if (t === -1) body = '<rect x="0.5" y="0.5" width="59" height="79" rx="7" fill="#e8dcb8"/><rect x="0.5" y="0.5" width="59" height="72" rx="7" fill="url(#tfK)" stroke="#06492a" stroke-width="1"/>' +
      '<rect x="4" y="2.5" width="52" height="3" rx="1.5" fill="#fff" opacity=".35"/>';
    else body =
      '<rect x="0.5" y="5" width="59" height="74.5" rx="7" fill="url(#tfB)"/>' +
      '<rect x="1.5" y="68.5" width="57" height="3.5" fill="#f4ecd2"/>' +
      '<rect x="0.5" y="0.5" width="59" height="70" rx="7" fill="url(#tfF)" stroke="#a8956a" stroke-width="1.2"/>' +
      '<path d="M7 1.8 H53" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>' +
      '<g transform="translate(2.4,2) scale(0.92,0.835)">' + face(t, showNum) + '</g>';
    return (cache[key] = '<svg viewBox="0 0 60 80" xmlns="http://www.w3.org/2000/svg" aria-label="' + (t < 0 ? '牌背' : MJ.name(t)) + '">' + body + '</svg>');
  };
  window.tileHTML = function (t, cls, attrs) {
    return '<span class="tile ' + (cls || '') + '"' + (attrs || '') + '>' + tileSVG(t, { num: window.SET ? SET.num : true }) + '</span>';
  };
})();
