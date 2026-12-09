/* Basit QR kod üreticisi (bayt kipi, sürüm 1-10, hata düzeltme L/M/Q).
   Harici kütüphane gerektirmez; internet olmadan da çalışır. */
(function (global) {
  'use strict';

  // [her bloktaki EC kod sözcüğü sayısı, [[blok sayısı, bloktaki veri sözcüğü], ...]]  (sürüm 1..10)
  var T = {
    L: [null, [7,[[1,19]]], [10,[[1,34]]], [15,[[1,55]]], [20,[[1,80]]], [26,[[1,108]]], [18,[[2,68]]], [20,[[2,78]]], [24,[[2,97]]], [30,[[2,116]]], [18,[[2,68],[2,69]]]],
    M: [null, [10,[[1,16]]], [16,[[1,28]]], [26,[[1,44]]], [18,[[2,32]]], [24,[[2,43]]], [16,[[4,27]]], [18,[[4,31]]], [22,[[2,38],[2,39]]], [22,[[3,36],[2,37]]], [26,[[4,43],[1,44]]]],
    Q: [null, [13,[[1,13]]], [22,[[1,22]]], [18,[[2,17]]], [26,[[2,24]]], [18,[[2,15],[2,16]]], [24,[[4,19]]], [18,[[2,14],[4,15]]], [22,[[4,18],[2,19]]], [20,[[4,16],[4,17]]], [24,[[6,19],[2,20]]]]
  };
  var FMT = { L: 1, M: 0, Q: 3 };
  var ALIGN = [null, [], [6,18], [6,22], [6,26], [6,30], [6,34], [6,22,38], [6,24,42], [6,26,46], [6,28,50]];

  function rawModules(v) {
    var r = (16 * v + 128) * v + 64;
    if (v >= 2) { var n = Math.floor(v / 7) + 2; r -= (25 * n - 10) * n - 55; if (v >= 7) r -= 36; }
    return r;
  }
  function dataCodewords(v, lvl) {
    var t = T[lvl][v], s = 0;
    for (var i = 0; i < t[1].length; i++) s += t[1][i][0] * t[1][i][1];
    return s;
  }
  function blockCount(v, lvl) {
    var t = T[lvl][v], s = 0;
    for (var i = 0; i < t[1].length; i++) s += t[1][i][0];
    return s;
  }

  // --- Reed-Solomon (GF(256), 0x11D) ---
  function gfMul(a, b) {
    var r = 0;
    for (var i = 7; i >= 0; i--) { r = (r << 1) ^ ((r >>> 7) * 0x11D); r ^= ((b >>> i) & 1) * a; }
    return r & 0xFF;
  }
  function rsDivisor(deg) {
    var c = [], i, j;
    for (i = 0; i < deg - 1; i++) c.push(0);
    c.push(1);
    var root = 1;
    for (i = 0; i < deg; i++) {
      for (j = 0; j < c.length; j++) {
        c[j] = gfMul(c[j], root);
        if (j + 1 < c.length) c[j] ^= c[j + 1];
      }
      root = gfMul(root, 2);
    }
    return c;
  }
  function rsRemainder(data, div) {
    var res = div.map(function () { return 0; });
    data.forEach(function (b) {
      var f = b ^ res.shift();
      res.push(0);
      div.forEach(function (coef, i) { res[i] ^= gfMul(coef, f); });
    });
    return res;
  }

  function utf8(text) {
    if (typeof TextEncoder !== 'undefined') return Array.prototype.slice.call(new TextEncoder().encode(text));
    var s = unescape(encodeURIComponent(text)), a = [];
    for (var i = 0; i < s.length; i++) a.push(s.charCodeAt(i));
    return a;
  }

  function encode(text, lvl) {
    lvl = lvl || 'M';
    if (!T[lvl]) throw new Error('Hata düzeltme düzeyi L, M veya Q olmalı');
    var bytes = utf8(text), ver, bits;
    for (ver = 1; ver <= 10; ver++) {
      var cc = ver < 10 ? 8 : 16;
      if (4 + cc + bytes.length * 8 <= dataCodewords(ver, lvl) * 8) break;
    }
    if (ver > 10) throw new Error('Metin çok uzun (en fazla ~150 karakter)');
    var size = ver * 4 + 17;

    // --- veri bitleri ---
    bits = [];
    function put(val, len) { for (var i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); }
    put(4, 4);
    put(bytes.length, ver < 10 ? 8 : 16);
    bytes.forEach(function (b) { put(b, 8); });
    var cap = dataCodewords(ver, lvl) * 8;
    put(0, Math.min(4, cap - bits.length));
    while (bits.length % 8) bits.push(0);
    var data = [];
    for (var i = 0; i < bits.length; i += 8) {
      var v = 0; for (var j = 0; j < 8; j++) v = (v << 1) | bits[i + j];
      data.push(v);
    }
    for (var pad = 0xEC; data.length < cap / 8; pad ^= 0xEC ^ 0x11) data.push(pad);

    // --- bloklara böl, EC ekle, serpiştir ---
    var t = T[lvl][ver], ecLen = t[0], nBlocks = blockCount(ver, lvl);
    var total = Math.floor(rawModules(ver) / 8);
    if (data.length + nBlocks * ecLen !== total) throw new Error('Tablo hatası');
    var blocks = [], k = 0, div = rsDivisor(ecLen);
    t[1].forEach(function (g) {
      for (var n = 0; n < g[0]; n++) {
        var d = data.slice(k, k + g[1]); k += g[1];
        blocks.push({ d: d, e: rsRemainder(d, div) });
      }
    });
    var all = [], maxD = 0;
    blocks.forEach(function (b) { if (b.d.length > maxD) maxD = b.d.length; });
    for (i = 0; i < maxD; i++) blocks.forEach(function (b) { if (i < b.d.length) all.push(b.d[i]); });
    for (i = 0; i < ecLen; i++) blocks.forEach(function (b) { all.push(b.e[i]); });

    // --- matris ---
    var m = [], fn = [], y, x;
    for (y = 0; y < size; y++) { m.push(new Array(size).fill(false)); fn.push(new Array(size).fill(false)); }
    function setF(x, y, dark) { m[y][x] = dark; fn[y][x] = true; }

    for (i = 0; i < size; i++) { setF(6, i, i % 2 === 0); setF(i, 6, i % 2 === 0); }
    function finder(cx, cy) {
      for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
        var dist = Math.max(Math.abs(dx), Math.abs(dy)), xx = cx + dx, yy = cy + dy;
        if (xx >= 0 && xx < size && yy >= 0 && yy < size) setF(xx, yy, dist !== 2 && dist !== 4);
      }
    }
    finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
    var ap = ALIGN[ver];
    for (i = 0; i < ap.length; i++) for (var jj = 0; jj < ap.length; jj++) {
      if ((i === 0 && jj === 0) || (i === 0 && jj === ap.length - 1) || (i === ap.length - 1 && jj === 0)) continue;
      for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++)
        setF(ap[i] + dx, ap[jj] + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }
    function bit(v, n) { return ((v >>> n) & 1) !== 0; }
    function formatBits(mask) {
      var d = (FMT[lvl] << 3) | mask, r = d;
      for (var q = 0; q < 10; q++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      var b = ((d << 10) | r) ^ 0x5412, q2;
      for (q2 = 0; q2 <= 5; q2++) setF(8, q2, bit(b, q2));
      setF(8, 7, bit(b, 6)); setF(8, 8, bit(b, 7)); setF(7, 8, bit(b, 8));
      for (q2 = 9; q2 < 15; q2++) setF(14 - q2, 8, bit(b, q2));
      for (q2 = 0; q2 < 8; q2++) setF(size - 1 - q2, 8, bit(b, q2));
      for (q2 = 8; q2 < 15; q2++) setF(8, size - 15 + q2, bit(b, q2));
      setF(8, size - 8, true);
    }
    formatBits(0);
    if (ver >= 7) {
      var r = ver;
      for (i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1F25);
      var vb = (ver << 12) | r;
      for (i = 0; i < 18; i++) {
        var col = bit(vb, i), a = size - 11 + (i % 3), b2 = Math.floor(i / 3);
        setF(a, b2, col); setF(b2, a, col);
      }
    }

    // --- veri sözcüklerini yerleştir ---
    var idx = 0;
    for (var right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < size; vert++) for (var j2 = 0; j2 < 2; j2++) {
        var xx = right - j2, up = ((right + 1) & 2) === 0, yy = up ? size - 1 - vert : vert;
        if (!fn[yy][xx] && idx < all.length * 8) {
          m[yy][xx] = bit(all[idx >>> 3], 7 - (idx & 7));
          idx++;
        }
      }
    }

    function applyMask(mask) {
      for (var yy = 0; yy < size; yy++) for (var xx = 0; xx < size; xx++) {
        var inv;
        switch (mask) {
          case 0: inv = (xx + yy) % 2 === 0; break;
          case 1: inv = yy % 2 === 0; break;
          case 2: inv = xx % 3 === 0; break;
          case 3: inv = (xx + yy) % 3 === 0; break;
          case 4: inv = (Math.floor(xx / 3) + Math.floor(yy / 2)) % 2 === 0; break;
          case 5: inv = (xx * yy) % 2 + (xx * yy) % 3 === 0; break;
          case 6: inv = ((xx * yy) % 2 + (xx * yy) % 3) % 2 === 0; break;
          default: inv = ((xx + yy) % 2 + (xx * yy) % 3) % 2 === 0;
        }
        if (!fn[yy][xx] && inv) m[yy][xx] = !m[yy][xx];
      }
    }
    function penalty() {
      var p = 0, yy, xx, run, line, n;
      var P1 = [1,0,1,1,1,0,1,0,0,0,0], P2 = [0,0,0,0,1,0,1,1,1,0,1];
      function scan(get) {
        for (var a = 0; a < size; a++) {
          run = 1;
          for (var b = 1; b < size; b++) {
            if (get(a, b) === get(a, b - 1)) { run++; if (run === 5) p += 3; else if (run > 5) p++; }
            else run = 1;
          }
          for (b = 0; b + 11 <= size; b++) {
            var f1 = true, f2 = true;
            for (n = 0; n < 11; n++) {
              var v = get(a, b + n) ? 1 : 0;
              if (v !== P1[n]) f1 = false;
              if (v !== P2[n]) f2 = false;
            }
            if (f1) p += 40;
            if (f2) p += 40;
          }
        }
      }
      scan(function (a, b) { return m[a][b]; });
      scan(function (a, b) { return m[b][a]; });
      var dark = 0;
      for (yy = 0; yy < size; yy++) for (xx = 0; xx < size; xx++) {
        if (m[yy][xx]) dark++;
        if (yy + 1 < size && xx + 1 < size && m[yy][xx] === m[yy][xx + 1] && m[yy][xx] === m[yy + 1][xx] && m[yy][xx] === m[yy + 1][xx + 1]) p += 3;
      }
      var tot = size * size;
      p += (Math.ceil(Math.abs(dark * 20 - tot * 10) / tot) - 1) * 10;
      return p;
    }
    var best = 0, bestP = Infinity;
    for (var mk = 0; mk < 8; mk++) {
      applyMask(mk); formatBits(mk);
      var pp = penalty();
      if (pp < bestP) { bestP = pp; best = mk; }
      applyMask(mk);
    }
    applyMask(best); formatBits(best);
    return { size: size, version: ver, modules: m };
  }

  function toSvg(qr, border, dark, light) {
    border = border == null ? 4 : border;
    var s = qr.size + border * 2, d = [];
    for (var y = 0; y < qr.size; y++) for (var x = 0; x < qr.size; x++)
      if (qr.modules[y][x]) d.push('M' + (x + border) + ',' + (y + border) + 'h1v1h-1z');
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + s + ' ' + s + '" shape-rendering="crispEdges">' +
      '<rect width="100%" height="100%" fill="' + (light || '#fff') + '"/><path d="' + d.join('') + '" fill="' + (dark || '#000') + '"/></svg>';
  }

  function toCanvas(canvas, qr, pixels, border, dark, light) {
    border = border == null ? 4 : border;
    var total = qr.size + border * 2, scale = Math.max(1, Math.floor(pixels / total));
    canvas.width = canvas.height = total * scale;
    var c = canvas.getContext('2d');
    c.fillStyle = light || '#fff'; c.fillRect(0, 0, canvas.width, canvas.height);
    c.fillStyle = dark || '#000';
    for (var y = 0; y < qr.size; y++) for (var x = 0; x < qr.size; x++)
      if (qr.modules[y][x]) c.fillRect((x + border) * scale, (y + border) * scale, scale, scale);
    return canvas;
  }

  global.QR = { encode: encode, toSvg: toSvg, toCanvas: toCanvas };
})(typeof window !== 'undefined' ? window : globalThis);
