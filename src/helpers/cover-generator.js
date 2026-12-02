var INK = '#1F1B16',
  PAPER = '#FAF6EF'
var uid = 0

// ---------- color ----------
function hexToRgb(h) {
  h = h.replace('#', '')
  if (h.length === 3)
    h = h
      .split('')
      .map(function (c) {
        return c + c
      })
      .join('')
  var n = parseInt(h, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
function rgbToHex(r) {
  return (
    '#' +
    r
      .map(function (v) {
        return Math.round(Math.max(0, Math.min(255, v)))
          .toString(16)
          .padStart(2, '0')
      })
      .join('')
  )
}
function mix(a, b, t) {
  var A = hexToRgb(a),
    B = hexToRgb(b)
  return rgbToHex(
    A.map(function (v, i) {
      return v + (B[i] - v) * t
    }),
  )
}
function luminance(h) {
  var c = hexToRgb(h).map(function (v) {
    v /= 255
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}
function contrast(a, b) {
  var x = luminance(a),
    y = luminance(b)
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05)
}
function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}
function round2(v) {
  return Math.round(v * 100) / 100
}

// ---------- text ----------
function wrap(text, max) {
  var words = String(text).trim().split(/\s+/),
    lines = [],
    cur = ''
  words.forEach(function (w) {
    if (!cur) cur = w
    else if ((cur + ' ' + w).length <= max) cur += ' ' + w
    else {
      lines.push(cur)
      cur = w
    }
  })
  if (cur) lines.push(cur)
  return lines
}
function fitTitle(title, boxW, boxH, maxFs) {
  for (var fs = maxFs; fs >= 14; fs -= 2) {
    var max = Math.floor(boxW / (fs * 0.58)),
      lines = wrap(title, max)
    if (
      lines.every(function (l) {
        return l.length <= max
      }) &&
      lines.length * fs * 1.14 <= boxH
    )
      return { fs: fs, lines: lines }
  }
  return { fs: 14, lines: wrap(title, Math.floor(boxW / (14 * 0.58))) }
}
function titleSvg(title, cx, cy, boxW, boxH, maxFs) {
  var f = fitTitle(title, boxW, boxH, maxFs),
    lh = f.fs * 1.14,
    y0 = cy - ((f.lines.length - 1) * lh) / 2 + f.fs * 0.34
  return (
    '<text class="cv-tx" font-size="' +
    f.fs +
    '" x="' +
    cx +
    '" y="' +
    round2(y0) +
    '">' +
    f.lines
      .map(function (l, i) {
        return (
          '<tspan x="' +
          cx +
          '" dy="' +
          (i ? round2(lh) : 0) +
          '">' +
          esc(l) +
          '</tspan>'
        )
      })
      .join('') +
    '</text>'
  )
}
function authorSvg(author, cx, cy, boxW) {
  var a = String(author).toUpperCase(),
    fs = Math.min(13, boxW / (a.length * 0.82))
  return (
    '<text class="cv-tx cv-au" font-size="' +
    round2(fs) +
    '" letter-spacing="' +
    round2(fs * 0.14) +
    '" x="' +
    cx +
    '" y="' +
    round2(cy + fs * 0.35) +
    '">' +
    esc(a) +
    '</text>'
  )
}
function divider(cx, y, half) {
  return (
    '<path class="cv-o" stroke-width="1.2" d="M' +
    (cx - half) +
    ' ' +
    y +
    'H' +
    (cx - 7) +
    'M' +
    (cx + 7) +
    ' ' +
    y +
    'H' +
    (cx + half) +
    '"/>' +
    '<path class="cv-of" d="M' +
    cx +
    ' ' +
    (y - 4.5) +
    'L' +
    (cx + 4.5) +
    ' ' +
    y +
    'L' +
    cx +
    ' ' +
    (y + 4.5) +
    'L' +
    (cx - 4.5) +
    ' ' +
    y +
    'Z"/>'
  )
}

// ---------- ornaments ----------
function quatrefoil(cx, cy, r, sw, ring) {
  var a = r * 0.5,
    t = r * 0.4995
  var d =
    'M' +
    round2(cx + t) +
    ' ' +
    round2(cy - t) +
    'A' +
    a +
    ' ' +
    a +
    ' 0 1 1 ' +
    round2(cx + t) +
    ' ' +
    round2(cy + t) +
    'A' +
    a +
    ' ' +
    a +
    ' 0 1 1 ' +
    round2(cx - t) +
    ' ' +
    round2(cy + t) +
    'A' +
    a +
    ' ' +
    a +
    ' 0 1 1 ' +
    round2(cx - t) +
    ' ' +
    round2(cy - t) +
    'A' +
    a +
    ' ' +
    a +
    ' 0 1 1 ' +
    round2(cx + t) +
    ' ' +
    round2(cy - t) +
    'Z'
  return (
    (ring
      ? '<circle class="cv-o" stroke-width="1.2" cx="' +
        cx +
        '" cy="' +
        cy +
        '" r="' +
        round2(r * 1.3) +
        '"/>'
      : '') +
    '<path class="cv-o" stroke-width="' +
    (sw || 1.6) +
    '" d="' +
    d +
    '"/><circle class="cv-of" cx="' +
    cx +
    '" cy="' +
    cy +
    '" r="' +
    round2(r * 0.13) +
    '"/>'
  )
}
function arch(x0, x1, ys, yb) {
  var w = x1 - x0,
    h = Math.sqrt(w * w - (w / 2) * (w / 2)),
    mx = (x0 + x1) / 2
  return (
    'M' +
    x0 +
    ' ' +
    yb +
    'V' +
    ys +
    'A' +
    w +
    ' ' +
    w +
    ' 0 0 1 ' +
    mx +
    ' ' +
    round2(ys - h) +
    'A' +
    w +
    ' ' +
    w +
    ' 0 0 1 ' +
    x1 +
    ' ' +
    ys +
    'V' +
    yb
  )
}
function petalDef(id, r0, r1, hw) {
  var m = (r0 + r1) / 2
  return (
    '<g id="' +
    id +
    '"><path class="cv-o" stroke-width="1.4" d="M' +
    -hw +
    ' ' +
    -r0 +
    'Q' +
    round2(-hw * 1.15) +
    ' ' +
    -m +
    ' 0 ' +
    -r1 +
    'Q' +
    round2(hw * 1.15) +
    ' ' +
    -m +
    ' ' +
    hw +
    ' ' +
    -r0 +
    'Z"/>' +
    '<path class="cv-o" stroke-width="0.8" d="M0 ' +
    -(r0 + 4) +
    'V' +
    -(r1 - 8) +
    '"/></g>'
  )
}
function ring(id, cx, cy, count, offset) {
  var s = ''
  for (var i = 0; i < count; i++)
    s +=
      '<use href="#' +
      id +
      '" transform="translate(' +
      cx +
      ' ' +
      cy +
      ') rotate(' +
      round2(offset + (i * 360) / count) +
      ')"/>'
  return s
}
function cornerArcs(tx, ty, sx, sy) {
  // concentric arcs in one corner of the frame
  return (
    '<g transform="translate(' +
    tx +
    ' ' +
    ty +
    ') scale(' +
    sx +
    ' ' +
    sy +
    ')">' +
    '<path class="cv-o" stroke-width="1.4" d="M0 64A64 64 0 0 0 64 0"/><path class="cv-o" stroke-width="1.4" d="M0 82A82 82 0 0 0 82 0"/>' +
    '<path class="cv-o" stroke-width="1" d="M0 46A46 46 0 0 0 46 0"/></g>'
  )
}
function lattice(id, x, y, w, h, s) {
  var d = ''
  for (var i = -h; i < w; i += s)
    d +=
      'M' +
      (x + i) +
      ' ' +
      y +
      'L' +
      (x + i + h) +
      ' ' +
      (y + h) +
      'M' +
      (x + i) +
      ' ' +
      (y + h) +
      'L' +
      (x + i + h) +
      ' ' +
      y
  return (
    '<clipPath id="' +
    id +
    '"><rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '"/></clipPath>' +
    '<path class="cv-o" stroke-width="0.9" stroke-opacity=".55" clip-path="url(#' +
    id +
    ')" d="' +
    d +
    '"/>'
  )
}
function frame() {
  return (
    '<rect class="cv-bg" width="400" height="600" rx="6"/>' +
    '<rect class="cv-o" stroke-width="3" x="14" y="14" width="372" height="572" rx="3"/>' +
    '<rect class="cv-o" stroke-width="1.2" x="22" y="22" width="356" height="556"/>'
  )
}

// ---------- variants ----------
function variant1(p) {
  // gothic arch
  var s = frame()
  ;[
    [50, 52],
    [350, 52],
    [50, 548],
    [350, 548],
  ].forEach(function (c) {
    s += quatrefoil(c[0], c[1], 15, 1.6, true)
  })
  s += '<path class="cv-pn" d="' + arch(90, 310, 360, 548) + '"/>'
  s +=
    '<path class="cv-o" stroke-width="3" d="' + arch(66, 334, 360, 548) + '"/>'
  s +=
    '<path class="cv-o" stroke-width="1.2" d="' +
    arch(78, 322, 360, 548) +
    '"/>'
  s +=
    '<path class="cv-o" stroke-width="1.2" d="' +
    arch(90, 310, 360, 548) +
    '"/>'
  s += '<path class="cv-o" stroke-width="3" d="M66 548H334"/>'
  s += quatrefoil(200, 212, 24, 1.8, true)
  // flame motifs on the shoulders of the arch
  s +=
    '<path class="cv-o" stroke-width="1.2" d="M66 150C66 100 100 70 130 62M334 150C334 100 300 70 270 62"/>'
  s += '<path class="cv-o" stroke-width="1.2" d="M52 300V120M348 300V120"/>'
  s +=
    titleSvg(p.title, 200, 362, 176, 110, 34) +
    divider(200, 428, 46) +
    authorSvg(p.author, 200, 456, 190)
  s += quatrefoil(200, 508, 13, 1.4, true)
  return s
}
function variant2(p, id) {
  // rose window
  var s =
    '<defs>' +
    petalDef(id + 'a', 104, 146, 11) +
    petalDef(id + 'b', 104, 128, 7) +
    '</defs>' +
    frame()
  s +=
    cornerArcs(22, 22, 1, 1) +
    cornerArcs(378, 22, -1, 1) +
    cornerArcs(22, 578, 1, -1) +
    cornerArcs(378, 578, -1, -1)
  ;[
    [52, 52],
    [348, 52],
    [52, 548],
    [348, 548],
  ].forEach(function (c) {
    s += quatrefoil(c[0], c[1], 14, 1.6, true)
  })
  s += quatrefoil(200, 84, 14, 1.6, true) + quatrefoil(200, 516, 14, 1.6, true)
  s +=
    '<circle class="cv-o" stroke-width="3" cx="200" cy="300" r="158"/><circle class="cv-o" stroke-width="1.2" cx="200" cy="300" r="150"/>'
  s += ring(id + 'a', 200, 300, 20, 0) + ring(id + 'b', 200, 300, 20, 9)
  s +=
    '<circle class="cv-bg" cx="200" cy="300" r="98"/><circle class="cv-pn" cx="200" cy="300" r="98"/>'
  s +=
    '<circle class="cv-o" stroke-width="3" cx="200" cy="300" r="98"/><circle class="cv-o" stroke-width="1.2" cx="200" cy="300" r="91"/>'
  s +=
    titleSvg(p.title, 200, 282, 150, 88, 30) +
    divider(200, 334, 34) +
    authorSvg(p.author, 200, 358, 122)
  return s
}
function variant3(p, id) {
  // classic frame
  var s = frame() + lattice(id + 'l', 22, 22, 356, 556, 30)
  s +=
    cornerArcs(22, 22, 1, 1) +
    cornerArcs(378, 22, -1, 1) +
    cornerArcs(22, 578, 1, -1) +
    cornerArcs(378, 578, -1, -1)
  ;[
    [56, 56],
    [344, 56],
    [56, 544],
    [344, 544],
  ].forEach(function (c) {
    s +=
      '<circle class="cv-bg" cx="' +
      c[0] +
      '" cy="' +
      c[1] +
      '" r="22"/>' +
      quatrefoil(c[0], c[1], 15, 1.6, true)
  })
  s +=
    '<ellipse class="cv-bg" cx="200" cy="300" rx="118" ry="188"/><ellipse class="cv-pn" cx="200" cy="300" rx="118" ry="188"/>'
  s +=
    '<ellipse class="cv-o" stroke-width="3" cx="200" cy="300" rx="118" ry="188"/><ellipse class="cv-o" stroke-width="1.2" cx="200" cy="300" rx="110" ry="180"/>'
  s +=
    '<circle class="cv-bg" cx="200" cy="112" r="21"/>' +
    quatrefoil(200, 112, 15, 1.6, true)
  s +=
    '<circle class="cv-bg" cx="200" cy="488" r="21"/>' +
    quatrefoil(200, 488, 15, 1.6, true)
  s +=
    titleSvg(p.title, 200, 292, 168, 128, 36) +
    divider(200, 372, 46) +
    authorSvg(p.author, 200, 398, 170)
  return s
}
function variant4(p, id) {
  // stained glass
  var s = frame() + lattice(id + 'l', 22, 22, 356, 556, 26)
  ;[
    [38, 38, 324, 84, 79],
    [38, 480, 324, 84, 521],
  ].forEach(function (b) {
    s +=
      '<rect class="cv-bg" x="' +
      b[0] +
      '" y="' +
      b[1] +
      '" width="' +
      b[2] +
      '" height="' +
      b[3] +
      '"/><rect class="cv-o" stroke-width="2" x="' +
      b[0] +
      '" y="' +
      b[1] +
      '" width="' +
      b[2] +
      '" height="' +
      b[3] +
      '"/>'
    ;[80, 160, 240, 320].forEach(function (x) {
      s +=
        '<circle class="cv-o" stroke-width="1.2" cx="' +
        x +
        '" cy="' +
        b[4] +
        '" r="27"/>' +
        quatrefoil(x, b[4], 17, 1.6, false)
    })
  })
  s +=
    '<rect class="cv-bg" x="58" y="150" width="284" height="300"/><rect class="cv-pn" x="58" y="150" width="284" height="300"/>'
  s +=
    '<rect class="cv-o" stroke-width="3" x="58" y="150" width="284" height="300"/><rect class="cv-o" stroke-width="1.2" x="67" y="159" width="266" height="282"/>'
  ;[
    [58, 150],
    [342, 150],
    [58, 450],
    [342, 450],
  ].forEach(function (c) {
    s +=
      '<circle class="cv-bg" cx="' +
      c[0] +
      '" cy="' +
      c[1] +
      '" r="17"/>' +
      quatrefoil(c[0], c[1], 11, 1.4, true)
  })
  s +=
    titleSvg(p.title, 200, 288, 220, 112, 36) +
    divider(200, 356, 56) +
    authorSvg(p.author, 200, 384, 230)
  return s
}

var PALETTE = ['#A8432B', '#6F8F72', '#7A2E18', '#D9704F', '#1F1B16', '#5C5449']

function hash(str) {
  var h = 5381
  str = String(str)
  for (var i = 0; i < str.length; i++)
    h = ((h << 5) + h + str.charCodeAt(i)) | 0
  return Math.abs(h)
}

function coverSVG(item, options) {
  item = item || {}
  options = options || {}
  var title = String(
    item.title == null || item.title === '' ? 'Book title' : item.title,
  )
  var author = String(
    item.author == null || item.author === '' ? 'Author' : item.author,
  )
  var palette =
    options.palette && options.palette.length ? options.palette : PALETTE
  var v = parseInt(item.variant, 10)
  var variant = v >= 1 && v <= 4 ? v : (hash(title) % 4) + 1
  var color = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.test(item.color || '')
    ? '#' + String(item.color).replace('#', '')
    : palette[hash(author + '|' + title) % palette.length]
  var dark = contrast(color, INK) < 3.2
  var ornament = dark ? mix(color, PAPER, 0.5) : mix(color, INK, 0.58)
  var panel = mix(color, ornament, 0.14)
  var textColor = contrast(panel, INK) >= contrast(panel, PAPER) ? INK : PAPER
  var id = 'cv' + ++uid + '-'
  var body = [variant1, variant2, variant3, variant4][variant - 1](
    { title: title, author: author },
    id,
  )
  var css =
    '.cv-bg{fill:var(--c)}.cv-o{fill:none;stroke:var(--o);stroke-linecap:round;stroke-linejoin:round}' +
    '.cv-of{fill:var(--o)}.cv-pn{fill:var(--o);fill-opacity:.14}' +
    ".cv-tx{fill:var(--t);font-family:'Fraunces','Playfair Display',Georgia,serif;font-weight:600;text-anchor:middle}" +
    ".cv-au{font-family:'Inter',system-ui,sans-serif;font-weight:600}"
  var size = options.responsive
    ? ' style="width:100%;height:auto;display:block;--c:'
    : ' width="400" height="600" style="--c:'
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600"' +
    size +
    color +
    ';--o:' +
    ornament +
    ';--t:' +
    textColor +
    '"' +
    ' role="img" aria-label="Cover: ' +
    esc(title) +
    ', by ' +
    esc(author) +
    '">' +
    '<style>' +
    css +
    '</style>' +
    body +
    '</svg>'
  )
}

function withDefaults(o) {
  o = o || {}
  var r = {}
  for (var k in o) r[k] = o[k]
  if (r.responsive === undefined) r.responsive = true
  return r
}

function coversSVG(items, options) {
  var o = withDefaults(options)
  return Array.prototype.map.call(items || [], function (item) {
    return coverSVG(item, o)
  })
}

function coverDataURI(item, options) {
  var o = {}
  for (var k in options || {}) o[k] = options[k]
  o.responsive = false
  return (
    'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(coverSVG(item, o))
  )
}

function renderCovers(container, items, options) {
  var o = withDefaults(options)
  var el =
    typeof container === 'string'
      ? document.querySelector(container)
      : container
  if (!el) throw new Error('renderCovers: container not found')
  var frag = document.createDocumentFragment(),
    created = []
  Array.prototype.forEach.call(items || [], function (item, i) {
    var div = document.createElement('div')
    div.className = o.className || 'cover'
    div.innerHTML = coverSVG(item, o)
    if (typeof o.onCreate === 'function') o.onCreate(div, item, i)
    frag.appendChild(div)
    created.push(div)
  })
  el.appendChild(frag)
  return created
}

export { coverDataURI, coverSVG, coversSVG, renderCovers }
export default { coverSVG, coversSVG, coverDataURI, renderCovers }
