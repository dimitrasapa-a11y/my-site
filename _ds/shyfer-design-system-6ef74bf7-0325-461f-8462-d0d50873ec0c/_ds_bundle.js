/* @ds-bundle: {"format":4,"namespace":"SHYFERDesignSystem_6ef74b","components":[{"name":"Burst","sourcePath":"components/brand/Burst.jsx"},{"name":"Wordmark","sourcePath":"components/brand/Wordmark.jsx"},{"name":"Lede","sourcePath":"components/content/Lede.jsx"},{"name":"Marquee","sourcePath":"components/content/Marquee.jsx"},{"name":"ProjectTile","sourcePath":"components/content/ProjectTile.jsx"},{"name":"SectionHead","sourcePath":"components/content/SectionHead.jsx"},{"name":"ServiceCard","sourcePath":"components/content/ServiceCard.jsx"},{"name":"TechMeta","sourcePath":"components/content/TechMeta.jsx"},{"name":"TonalCard","sourcePath":"components/content/TonalCard.jsx"},{"name":"Barcode","sourcePath":"components/core/Barcode.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"Pill","sourcePath":"components/core/Pill.jsx"}],"sourceHashes":{"components/brand/Burst.jsx":"6b6479e54de4","components/brand/Wordmark.jsx":"71bfc40647de","components/content/Lede.jsx":"008b3027fac8","components/content/Marquee.jsx":"b30dd562c96b","components/content/ProjectTile.jsx":"7080a824df35","components/content/SectionHead.jsx":"6d2d22ddcc8f","components/content/ServiceCard.jsx":"df88d635c2b1","components/content/TechMeta.jsx":"8593bed20260","components/content/TonalCard.jsx":"78af4fe60894","components/core/Barcode.jsx":"646ec65728c0","components/core/Button.jsx":"21c99b63f108","components/core/Eyebrow.jsx":"9e1f4430179f","components/core/Pill.jsx":"cedf8dfcfac3","ui_kits/documents/DocsApp.jsx":"3e5c2a3a4949","ui_kits/website/SiteApp.jsx":"1cefdba38ba6"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.SHYFERDesignSystem_6ef74b = window.SHYFERDesignSystem_6ef74b || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Burst.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SHYFER burst — the 12-ray (or 8-ray) starburst symbol: an asterisk, a survey
 * mark, a spark, a sun over a plan. It carries the colour and works as a
 * standalone avatar / favicon. Neon mint is its home colour.
 */
function Burst({
  size = 64,
  color = 'var(--shy-neon)',
  rays = 12,
  weight,
  className = '',
  style = {},
  ...rest
}) {
  const px = typeof size === 'number' ? `${size}px` : size;
  const n = rays === 8 ? 8 : 12;
  const step = 360 / n;
  // 12-ray uses thinner strokes reaching further; 8-ray is chunkier.
  const sw = weight != null ? weight : n === 8 ? 11 : 9;
  const y1 = n === 8 ? 12 : 10;
  const y2 = n === 8 ? 46 : 44;
  const lines = Array.from({
    length: n
  }, (_, i) => /*#__PURE__*/React.createElement("line", {
    key: i,
    x1: "60",
    y1: y1,
    x2: "60",
    y2: y2,
    transform: `rotate(${i * step} 60 60)`
  }));
  return /*#__PURE__*/React.createElement("svg", _extends({
    className: `shy-burst ${className}`,
    viewBox: "0 0 120 120",
    width: px,
    height: px,
    role: "img",
    "aria-label": "SHYFER burst",
    style: {
      display: 'block',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("g", {
    stroke: color,
    strokeWidth: sw,
    strokeLinecap: "round"
  }, lines));
}
Object.assign(__ds_scope, { Burst });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Burst.jsx", error: String((e && e.message) || e) }); }

// components/brand/Wordmark.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SHYFER wordmark — the word "Shyfer" in elegant Newsreader, sliced by the
 * signature 15° section-cut through the "y". The cut colour matches the surface
 * behind it, so it reads as a diagonal gap in the letter. One tonal colour owns
 * each surface.
 */
const TONES = {
  cream: {
    fg: 'var(--shy-charcoal)',
    bg: 'var(--shy-cream)'
  },
  paper: {
    fg: 'var(--shy-charcoal)',
    bg: 'var(--shy-paper)'
  },
  charcoal: {
    fg: 'var(--shy-cream)',
    bg: 'var(--shy-charcoal)'
  },
  ink: {
    fg: 'var(--shy-cream)',
    bg: 'var(--shy-ink)'
  },
  berry: {
    fg: 'var(--shy-cream)',
    bg: 'var(--shy-berry)'
  },
  neon: {
    fg: 'var(--shy-ink)',
    bg: 'var(--shy-neon)'
  },
  lilac: {
    fg: 'var(--shy-ink)',
    bg: 'var(--shy-lilac)'
  }
};
function Wordmark({
  size = 40,
  tone = 'cream',
  cutColor,
  showReg = false,
  color,
  href,
  className = '',
  style = {},
  ...rest
}) {
  const t = TONES[tone] || TONES.cream;
  const fg = color || t.fg;
  const cut = cutColor || t.bg;
  const px = typeof size === 'number' ? `${size}px` : size;
  const wrap = {
    fontFamily: 'var(--font-display)',
    fontWeight: 500,
    letterSpacing: '-.01em',
    lineHeight: 1,
    fontSize: px,
    color: fg,
    display: 'inline-block',
    whiteSpace: 'nowrap',
    textDecoration: 'none',
    ...style
  };
  const cutLetter = {
    position: 'relative',
    display: 'inline-block'
  };
  const cutStyle = {
    position: 'absolute',
    left: '48%',
    top: '47%',
    transform: 'translate(-50%,-50%) rotate(15deg)',
    width: '.09em',
    height: '1.18em',
    background: cut
  };
  const regStyle = {
    fontFamily: 'var(--font-narrow)',
    fontWeight: 400,
    fontSize: '.3em',
    verticalAlign: '.85em',
    marginLeft: '.06em'
  };
  const Tag = href ? 'a' : 'span';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    className: `shy-wordmark ${className}`,
    style: wrap
  }, rest), "Sh", /*#__PURE__*/React.createElement("span", {
    style: cutLetter
  }, "y", /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: cutStyle
  })), "fer", showReg && /*#__PURE__*/React.createElement("span", {
    style: regStyle
  }, "\xAE"));
}
Object.assign(__ds_scope, { Wordmark });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Wordmark.jsx", error: String((e && e.message) || e) }); }

// components/content/Lede.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SHYFER lede — the one warm human line, set in Newsreader italic. Used sparingly:
 * a hero sub, a studio quote, a doc opener. Never for long body copy.
 */
function Lede({
  children,
  color = 'var(--shy-charcoal)',
  size,
  className = '',
  style = {},
  ...rest
}) {
  const css = {
    fontFamily: 'var(--font-serif)',
    fontStyle: 'italic',
    fontSize: size ? typeof size === 'number' ? `${size}px` : size : 'var(--fs-lede)',
    lineHeight: 1.38,
    color,
    maxWidth: '54ch',
    margin: 0,
    ...style
  };
  return /*#__PURE__*/React.createElement("p", _extends({
    className: `shy-lede ${className}`,
    style: css
  }, rest), children);
}
Object.assign(__ds_scope, { Lede });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Lede.jsx", error: String((e && e.message) || e) }); }

// components/content/Marquee.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SHYFER marquee — a berry strip of uppercase Space Mono words scrolling
 * horizontally, separated by the burst glyph (✳). The studio's tagline ribbon.
 */
function Marquee({
  items = ['Architecture', 'Interiors', 'Renovation', 'From the blank slate'],
  bg = 'var(--shy-berry)',
  color = 'var(--shy-cream)',
  speed = '22s',
  className = '',
  style = {},
  ...rest
}) {
  const loop = [...items, ...items];
  const wrap = {
    background: bg,
    color,
    overflow: 'hidden',
    padding: '12px 0',
    fontFamily: 'var(--font-narrow)',
    fontWeight: 700,
    fontSize: '14px',
    letterSpacing: '.18em',
    textTransform: 'uppercase',
    whiteSpace: 'nowrap',
    ...style
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `shy-marquee ${className}`,
    style: wrap
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-block',
      animation: `shy-marquee-scroll ${speed} linear infinite`
    }
  }, loop.map((it, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      margin: '0 22px'
    }
  }, it), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, "\u2733")))), /*#__PURE__*/React.createElement("style", null, `@keyframes shy-marquee-scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}`));
}
Object.assign(__ds_scope, { Marquee });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Marquee.jsx", error: String((e && e.message) || e) }); }

// components/content/ProjectTile.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SHYFER project tile — a work-grid card: a natural project photo (or tonal
 * gradient placeholder) with a category tag, a bottom-left title/subtitle, and
 * a dark scrim so text stays legible. Colour lives in the layout, not filters.
 */
const GRADS = {
  charcoal: 'linear-gradient(135deg,#3a3d42,#1d1f22)',
  neon: 'linear-gradient(135deg,#5FD3B2,#2f9d7f)',
  berry: 'linear-gradient(135deg,#C8386B,#8f244b)',
  lilac: 'linear-gradient(135deg,#9A86D0,#6a5aa0)'
};
function ProjectTile({
  title,
  subtitle,
  tag,
  image,
  tone = 'charcoal',
  darkText = false,
  ratio = '4 / 3',
  className = '',
  style = {},
  ...rest
}) {
  const ink = darkText || tone === 'neon' || tone === 'lilac';
  const fg = ink ? 'var(--shy-ink)' : 'var(--shy-cream)';
  const wrap = {
    borderRadius: 'var(--r-md)',
    overflow: 'hidden',
    position: 'relative',
    aspectRatio: ratio,
    display: 'flex',
    alignItems: 'flex-end',
    padding: '22px',
    color: fg,
    cursor: 'pointer',
    background: image ? `#1d1f22 url(${image}) center/cover` : GRADS[tone] || GRADS.charcoal,
    ...style
  };
  const scrim = {
    content: '""',
    position: 'absolute',
    inset: 0,
    zIndex: 1,
    background: 'linear-gradient(transparent 40%, rgba(20,21,23,.62))',
    opacity: ink && !image ? 0 : 1
  };
  const tagStyle = {
    position: 'absolute',
    top: '18px',
    left: '18px',
    zIndex: 2,
    fontFamily: 'var(--font-narrow)',
    fontSize: '11px',
    letterSpacing: '.14em',
    textTransform: 'uppercase',
    background: 'rgba(20,21,23,.4)',
    color: 'var(--shy-cream)',
    padding: '5px 10px',
    borderRadius: 'var(--r-xs)'
  };
  const meta = {
    position: 'relative',
    zIndex: 2
  };
  const tStyle = {
    fontFamily: 'var(--font-display)',
    fontWeight: 800,
    fontSize: '22px',
    letterSpacing: '-.01em'
  };
  const sStyle = {
    fontFamily: 'var(--font-narrow)',
    fontSize: '12px',
    letterSpacing: '.12em',
    textTransform: 'uppercase',
    opacity: .85,
    marginTop: '4px'
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `shy-projecttile ${className}`,
    style: wrap
  }, rest), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: scrim
  }), tag && /*#__PURE__*/React.createElement("span", {
    style: tagStyle
  }, tag), /*#__PURE__*/React.createElement("div", {
    style: meta
  }, title && /*#__PURE__*/React.createElement("div", {
    style: tStyle
  }, title), subtitle && /*#__PURE__*/React.createElement("div", {
    style: sStyle
  }, subtitle)));
}
Object.assign(__ds_scope, { ProjectTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ProjectTile.jsx", error: String((e && e.message) || e) }); }

// components/content/SectionHead.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SHYFER section head — a numbered berry label and a heavy uppercase headline,
 * separated from the content below by a hairline rule. The standard way a
 * section opens across the site and docs.
 */
function SectionHead({
  label,
  title,
  labelColor = 'var(--shy-berry)',
  align = 'row',
  className = '',
  style = {},
  ...rest
}) {
  const wrap = {
    display: 'flex',
    alignItems: align === 'row' ? 'baseline' : 'flex-start',
    flexDirection: align === 'stack' ? 'column' : 'row',
    justifyContent: 'space-between',
    gap: align === 'stack' ? '10px' : '20px',
    flexWrap: 'wrap',
    borderBottom: '1px solid var(--border-strong)',
    paddingBottom: '16px',
    ...style
  };
  const lbl = {
    fontFamily: 'var(--font-narrow)',
    fontWeight: 700,
    fontSize: '12px',
    letterSpacing: '.24em',
    textTransform: 'uppercase',
    color: labelColor,
    whiteSpace: 'nowrap'
  };
  const h = {
    fontFamily: 'var(--font-display)',
    fontWeight: 900,
    fontSize: 'var(--fs-display-sm)',
    letterSpacing: '-.02em',
    textTransform: 'uppercase',
    lineHeight: 1.05,
    margin: 0,
    color: 'var(--text-strong)'
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `shy-sectionhead ${className}`,
    style: wrap
  }, rest), label && /*#__PURE__*/React.createElement("span", {
    style: lbl
  }, label), title && /*#__PURE__*/React.createElement("h2", {
    style: h
  }, title));
}
Object.assign(__ds_scope, { SectionHead });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/SectionHead.jsx", error: String((e && e.message) || e) }); }

// components/content/ServiceCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SHYFER service card — a numbered white card with a hairline border, a berry
 * Narrow code (S/01), an uppercase title and a short description. Used in
 * three-up service / offering rows.
 */
function ServiceCard({
  code,
  title,
  children,
  className = '',
  style = {},
  ...rest
}) {
  const wrap = {
    border: '1px solid var(--border)',
    borderRadius: 'var(--r-md)',
    padding: '26px',
    background: 'var(--surface-card)',
    ...style
  };
  const codeStyle = {
    fontFamily: 'var(--font-narrow)',
    fontWeight: 700,
    fontSize: '13px',
    letterSpacing: '.14em',
    color: 'var(--shy-berry)'
  };
  const titleStyle = {
    fontFamily: 'var(--font-display)',
    fontSize: '17px',
    textTransform: 'uppercase',
    margin: '10px 0 8px',
    fontWeight: 800,
    letterSpacing: '-.01em',
    color: 'var(--text-strong)'
  };
  const pStyle = {
    fontSize: '13.5px',
    color: 'var(--text-muted)',
    margin: 0,
    lineHeight: 1.5
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `shy-servicecard ${className}`,
    style: wrap
  }, rest), code && /*#__PURE__*/React.createElement("div", {
    style: codeStyle
  }, code), title && /*#__PURE__*/React.createElement("h4", {
    style: titleStyle
  }, title), children && /*#__PURE__*/React.createElement("p", {
    style: pStyle
  }, children));
}
Object.assign(__ds_scope, { ServiceCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ServiceCard.jsx", error: String((e && e.message) || e) }); }

// components/content/TechMeta.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SHYFER tech-meta — a spaced row of small uppercase Space Mono codes
 * (ISO refs, dates, © lines, locations). The "topline" that frames dark panels
 * and doc headers, part of the editorial codes layer.
 */
function TechMeta({
  items = [],
  color = 'var(--shy-ash)',
  divider = false,
  className = '',
  style = {},
  ...rest
}) {
  const wrap = {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '24px',
    flexWrap: 'wrap',
    fontFamily: 'var(--font-narrow)',
    fontSize: '11px',
    letterSpacing: '.14em',
    textTransform: 'uppercase',
    color,
    borderBottom: divider ? '1px solid var(--border-on-dark)' : 'none',
    paddingBottom: divider ? '14px' : 0,
    ...style
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `shy-techmeta ${className}`,
    style: wrap
  }, rest), items.map((it, i) => /*#__PURE__*/React.createElement("span", {
    key: i
  }, it)));
}
Object.assign(__ds_scope, { TechMeta });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/TechMeta.jsx", error: String((e && e.message) || e) }); }

// components/content/TonalCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SHYFER tonal card — a colour-blocked card where one brand colour owns the
 * whole surface (berry / neon / charcoal / cream). Carries a corner code, the
 * wordmark or burst, and a two-column technical info grid. The signature
 * "tonal colour-blocking" pattern.
 */
const TONES = {
  berry: {
    bg: 'var(--shy-berry)',
    tone: 'berry',
    fg: 'var(--shy-cream)',
    dim: 'rgba(241,240,234,.85)'
  },
  neon: {
    bg: 'var(--shy-neon)',
    tone: 'neon',
    fg: 'var(--shy-ink)',
    dim: 'rgba(20,21,23,.7)'
  },
  charcoal: {
    bg: 'var(--shy-charcoal)',
    tone: 'charcoal',
    fg: 'var(--shy-cream)',
    dim: '#8b9096'
  },
  cream: {
    bg: 'var(--shy-paper)',
    tone: 'paper',
    fg: 'var(--shy-charcoal)',
    dim: '#5c6167'
  }
};
function TonalCard({
  tone = 'berry',
  code,
  info = [],
  symbol = 'wordmark',
  width = 272,
  height = 164,
  className = '',
  style = {},
  ...rest
}) {
  const t = TONES[tone] || TONES.berry;
  const wrap = {
    width: typeof width === 'number' ? `${width}px` : width,
    height: typeof height === 'number' ? `${height}px` : height,
    borderRadius: 'var(--r-md)',
    padding: '20px',
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: symbol === 'burst-center' ? 'center' : 'space-between',
    alignItems: symbol === 'burst-center' ? 'center' : 'stretch',
    background: t.bg,
    color: t.fg,
    ...style
  };
  const cornerStyle = {
    position: 'absolute',
    top: '16px',
    right: '18px',
    fontFamily: 'var(--font-narrow)',
    fontSize: '9.5px',
    letterSpacing: '.14em',
    textTransform: 'uppercase',
    opacity: .85
  };
  const infoStyle = {
    fontFamily: 'var(--font-narrow)',
    fontSize: '9px',
    letterSpacing: '.1em',
    textTransform: 'uppercase',
    lineHeight: 1.7,
    opacity: .92,
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1px 12px'
  };
  const burstColor = tone === 'neon' || tone === 'cream' ? 'var(--shy-charcoal)' : 'var(--shy-neon)';
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `shy-tonalcard ${className}`,
    style: wrap
  }, rest), code && /*#__PURE__*/React.createElement("span", {
    style: cornerStyle
  }, code), symbol === 'burst-center' ? /*#__PURE__*/React.createElement(__ds_scope.Burst, {
    size: 64,
    color: burstColor
  }) : symbol === 'burst' ? /*#__PURE__*/React.createElement(__ds_scope.Burst, {
    size: 40,
    color: burstColor
  }) : /*#__PURE__*/React.createElement(__ds_scope.Wordmark, {
    tone: t.tone,
    size: 26
  }), info.length > 0 && symbol !== 'burst-center' && /*#__PURE__*/React.createElement("div", {
    style: infoStyle
  }, info.map((s, i) => /*#__PURE__*/React.createElement("span", {
    key: i
  }, s))));
}
Object.assign(__ds_scope, { TonalCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/TonalCard.jsx", error: String((e && e.message) || e) }); }

// components/core/Barcode.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SHYFER barcode — a decorative technical barcode strip, part of the editorial
 * "codes" layer that makes a young studio look like an established system.
 * Purely ornamental; deterministic bar pattern from the source system.
 */
function Barcode({
  height = 32,
  color = 'var(--shy-cream)',
  bars = 22,
  className = '',
  style = {},
  ...rest
}) {
  const items = Array.from({
    length: bars
  }, (_, i) => {
    const n = i + 1;
    let h = '100%',
      w = 2;
    if (n % 3 === 0) {
      h = '88%';
      w = 3;
    } else if (n % 5 === 0) h = '55%';else if (n % 2 === 0) h = '70%';
    return /*#__PURE__*/React.createElement("i", {
      key: i,
      style: {
        display: 'block',
        width: `${w}px`,
        height: h,
        background: color
      }
    });
  });
  return /*#__PURE__*/React.createElement("div", _extends({
    className: `shy-barcode ${className}`,
    "aria-hidden": "true",
    style: {
      display: 'flex',
      gap: '2px',
      alignItems: 'flex-end',
      height: typeof height === 'number' ? `${height}px` : height,
      ...style
    }
  }, rest), items);
}
Object.assign(__ds_scope, { Barcode });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Barcode.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SHYFER button — an uppercase Space Mono control with wide tracking and a
 * small 3px radius. Editorial, not soft. Variants map to the brand surfaces.
 */
const VARIANTS = {
  dark: {
    bg: 'var(--shy-charcoal)',
    fg: 'var(--shy-cream)',
    hover: 'var(--shy-berry)',
    hoverFg: 'var(--shy-cream)'
  },
  neon: {
    bg: 'var(--shy-neon)',
    fg: 'var(--shy-ink)',
    hover: 'var(--shy-cream)',
    hoverFg: 'var(--shy-ink)'
  },
  berry: {
    bg: 'var(--shy-berry)',
    fg: 'var(--shy-cream)',
    hover: 'var(--shy-charcoal)',
    hoverFg: 'var(--shy-cream)'
  },
  ghost: {
    bg: 'transparent',
    fg: 'var(--shy-charcoal)',
    hover: 'var(--shy-charcoal)',
    hoverFg: 'var(--shy-cream)',
    border: 'currentColor'
  }
};
const SIZES = {
  sm: {
    padding: '9px 16px',
    fontSize: '12px'
  },
  md: {
    padding: '13px 22px',
    fontSize: '13px'
  },
  lg: {
    padding: '16px 30px',
    fontSize: '14px'
  }
};
function Button({
  children,
  variant = 'dark',
  size = 'md',
  href,
  disabled = false,
  onClick,
  className = '',
  style = {},
  ...rest
}) {
  const v = VARIANTS[variant] || VARIANTS.dark;
  const s = SIZES[size] || SIZES.md;
  const [hover, setHover] = React.useState(false);
  const active = hover && !disabled;
  const css = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    fontFamily: 'var(--font-narrow)',
    fontWeight: 700,
    letterSpacing: '.14em',
    textTransform: 'uppercase',
    textDecoration: 'none',
    border: v.border ? `1px solid ${v.border}` : '1px solid transparent',
    borderRadius: 'var(--r-sm)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    background: active ? v.hover : v.bg,
    color: active ? v.hoverFg : v.fg,
    opacity: disabled ? .4 : 1,
    transition: 'background var(--dur) var(--ease), color var(--dur) var(--ease)',
    ...s,
    ...style
  };
  const Tag = href && !disabled ? 'a' : 'button';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    href: href,
    onClick: disabled ? undefined : onClick,
    disabled: Tag === 'button' ? disabled : undefined,
    className: `shy-btn ${className}`,
    style: css,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SHYFER eyebrow — the small uppercase kicker that labels a section, usually
 * berry, wide-tracked Space Mono. Often numbered ("01 — The idea").
 */
function Eyebrow({
  children,
  color = 'var(--shy-berry)',
  className = '',
  style = {},
  ...rest
}) {
  const css = {
    fontFamily: 'var(--font-narrow)',
    fontWeight: 700,
    fontSize: '12px',
    letterSpacing: '.24em',
    textTransform: 'uppercase',
    color,
    display: 'block',
    ...style
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    className: `shy-eyebrow ${className}`,
    style: css
  }, rest), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/core/Pill.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SHYFER pill — a small uppercase Space Mono chip for taxonomy / tonal tags.
 * Tinted fills (neon / berry / lilac) or a quiet outline. 2px radius.
 */
const TINTS = {
  neon: {
    bg: 'rgba(95,211,178,.24)',
    fg: '#1c6b57'
  },
  berry: {
    bg: 'rgba(200,56,107,.16)',
    fg: 'var(--shy-berry-dk)'
  },
  lilac: {
    bg: 'rgba(154,134,208,.2)',
    fg: 'var(--shy-lilac-dk)'
  },
  paper: {
    bg: 'var(--shy-paper)',
    fg: 'var(--shy-charcoal)'
  },
  outline: {
    bg: 'transparent',
    fg: 'currentColor',
    border: 'rgba(30,32,35,.24)'
  },
  'outline-light': {
    bg: 'transparent',
    fg: 'var(--shy-cream)',
    border: 'rgba(241,240,234,.24)'
  }
};
function Pill({
  children,
  tint = 'neon',
  className = '',
  style = {},
  ...rest
}) {
  const t = TINTS[tint] || TINTS.neon;
  const css = {
    display: 'inline-block',
    fontFamily: 'var(--font-narrow)',
    fontWeight: 700,
    fontSize: '12px',
    letterSpacing: '.1em',
    textTransform: 'uppercase',
    borderRadius: 'var(--r-xs)',
    padding: '6px 12px',
    background: t.bg,
    color: t.fg,
    border: t.border ? `1px solid ${t.border}` : 'none',
    ...style
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    className: `shy-pill ${className}`,
    style: css
  }, rest), children);
}
Object.assign(__ds_scope, { Pill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Pill.jsx", error: String((e && e.message) || e) }); }

// ui_kits/documents/DocsApp.jsx
try { (() => {
// SHYFER client documents — tabbed viewer: Welcome pack cover · Fee proposal · Invoice.
// Recreated from 03 · Client documents. Composes the design-system primitives.
const DS = window.SHYFERDesignSystem_6ef74b;
const {
  Wordmark,
  Burst,
  TechMeta,
  Lede,
  Button
} = DS;
function WelcomeCover() {
  return /*#__PURE__*/React.createElement("div", {
    className: "page cover"
  }, /*#__PURE__*/React.createElement("div", {
    className: "pad"
  }, /*#__PURE__*/React.createElement(TechMeta, {
    items: ['Client Welcome Pack', '2026'],
    color: "#8b9096",
    divider: true
  }), /*#__PURE__*/React.createElement("div", {
    className: "bwrap"
  }, /*#__PURE__*/React.createElement(Burst, {
    size: 56
  })), /*#__PURE__*/React.createElement("div", {
    className: "spacer"
  }), /*#__PURE__*/React.createElement("div", {
    className: "welcome"
  }, "Welcome to"), /*#__PURE__*/React.createElement("div", {
    className: "bigtitle"
  }, "Your", /*#__PURE__*/React.createElement("br", null), "project."), /*#__PURE__*/React.createElement("div", {
    className: "spacer"
  }), /*#__PURE__*/React.createElement("div", {
    className: "projrow"
  }, /*#__PURE__*/React.createElement("div", {
    className: "k"
  }, "Project"), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, "Kolonaki Residence")), /*#__PURE__*/React.createElement("div", {
    className: "projrow nb"
  }, /*#__PURE__*/React.createElement("div", {
    className: "k"
  }, "Prepared for"), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, "[ Client name ]")), /*#__PURE__*/React.createElement("div", {
    className: "spacer",
    style: {
      flex: '0 0 20px'
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "cfoot"
  }, /*#__PURE__*/React.createElement(Wordmark, {
    tone: "charcoal",
    size: 30
  }), /*#__PURE__*/React.createElement("span", null, "from the blank slate"))));
}
function Proposal() {
  const rows = [['1 · Brief & concept', 'Site analysis, concept design, initial layouts', '€ 3,200'], ['2 · Design development', 'Developed design, materials, 3D views', '€ 4,800'], ['3 · Technical', 'Construction drawings, specification, register', '€ 5,600'], ['4 · Site support', 'Tender, site visits, snagging', '€ 4,400']];
  return /*#__PURE__*/React.createElement("div", {
    className: "doc"
  }, /*#__PURE__*/React.createElement("div", {
    className: "phead"
  }, /*#__PURE__*/React.createElement(TechMeta, {
    items: ['Fee Proposal', 'Ref · SHY·P·026', '07 · 2026'],
    color: "#8b9096",
    divider: true
  }), /*#__PURE__*/React.createElement("div", {
    className: "phead-bwrap"
  }, /*#__PURE__*/React.createElement(Burst, {
    size: 52
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '28px'
    }
  }, /*#__PURE__*/React.createElement(Wordmark, {
    tone: "charcoal",
    size: 38
  })), /*#__PURE__*/React.createElement("div", {
    className: "pbig"
  }, "Architectural & interior design services"), /*#__PURE__*/React.createElement("div", {
    className: "psub"
  }, "Kolonaki Residence \u2014 full renovation")), /*#__PURE__*/React.createElement("div", {
    className: "torow"
  }, /*#__PURE__*/React.createElement("div", {
    className: "m"
  }, /*#__PURE__*/React.createElement("div", {
    className: "k"
  }, "Prepared for"), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, "[ Client name ]")), /*#__PURE__*/React.createElement("div", {
    className: "m"
  }, /*#__PURE__*/React.createElement("div", {
    className: "k"
  }, "Project"), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, "Kolonaki Residence, Athens")), /*#__PURE__*/React.createElement("div", {
    className: "m"
  }, /*#__PURE__*/React.createElement("div", {
    className: "k"
  }, "Date"), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, "07 \xB7 2026"))), /*#__PURE__*/React.createElement("div", {
    className: "dsec"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lbl"
  }, "Scope"), /*#__PURE__*/React.createElement("p", null, "SHYFER will provide architecture and interior design for the full renovation of the property \u2014 from concept through to construction information and site support. Fees are proposed as a percentage of construction cost, staged against the RIBA plan of work.")), /*#__PURE__*/React.createElement("table", null, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, "Stage"), /*#__PURE__*/React.createElement("th", null, "Deliverables"), /*#__PURE__*/React.createElement("th", {
    className: "r"
  }, "Fee"))), /*#__PURE__*/React.createElement("tbody", null, rows.map(([s, d, f], i) => /*#__PURE__*/React.createElement("tr", {
    key: i
  }, /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
    className: "stg"
  }, s)), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
    className: "dsc"
  }, d)), /*#__PURE__*/React.createElement("td", {
    className: "amt r"
  }, f))), /*#__PURE__*/React.createElement("tr", {
    className: "totrow"
  }, /*#__PURE__*/React.createElement("td", {
    colSpan: "2"
  }, "Subtotal"), /*#__PURE__*/React.createElement("td", {
    className: "r"
  }, "\u20AC 18,000")), /*#__PURE__*/React.createElement("tr", {
    className: "grand"
  }, /*#__PURE__*/React.createElement("td", {
    colSpan: "2"
  }, "Total fee (excl. VAT)"), /*#__PURE__*/React.createElement("td", {
    className: "r"
  }, "\u20AC 18,000")))), /*#__PURE__*/React.createElement("div", {
    className: "dsec terms"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lbl"
  }, "Terms"), /*#__PURE__*/React.createElement("div", {
    className: "t"
  }, /*#__PURE__*/React.createElement("b", null, "Payment \xB7"), " Invoiced per stage on completion, net 14 days."), /*#__PURE__*/React.createElement("div", {
    className: "t"
  }, /*#__PURE__*/React.createElement("b", null, "Excludes \xB7"), " VAT, permits, survey, engineering, construction costs."), /*#__PURE__*/React.createElement("div", {
    className: "t"
  }, /*#__PURE__*/React.createElement("b", null, "Validity \xB7"), " This proposal is valid for 30 days from the date above.")), /*#__PURE__*/React.createElement("div", {
    className: "dfoot"
  }, /*#__PURE__*/React.createElement("span", null, "SHYFER \xB7 Architecture & Interiors \xB7 hello@shyfer.studio"), /*#__PURE__*/React.createElement("span", null, "from the blank slate")));
}
function Invoice() {
  return /*#__PURE__*/React.createElement("div", {
    className: "doc"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ihead"
  }, /*#__PURE__*/React.createElement(Wordmark, {
    tone: "berry",
    size: 30
  }), /*#__PURE__*/React.createElement("div", {
    className: "ittl"
  }, /*#__PURE__*/React.createElement("div", {
    className: "t"
  }, "Invoice"), /*#__PURE__*/React.createElement("div", {
    className: "s"
  }, "No. SHY\xB7026\xB701"))), /*#__PURE__*/React.createElement("div", {
    className: "torow"
  }, /*#__PURE__*/React.createElement("div", {
    className: "m"
  }, /*#__PURE__*/React.createElement("div", {
    className: "k"
  }, "Bill to"), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, "[ Client name ]")), /*#__PURE__*/React.createElement("div", {
    className: "m"
  }, /*#__PURE__*/React.createElement("div", {
    className: "k"
  }, "Project"), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, "Kolonaki Residence")), /*#__PURE__*/React.createElement("div", {
    className: "m"
  }, /*#__PURE__*/React.createElement("div", {
    className: "k"
  }, "Issued"), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, "07 \xB7 2026")), /*#__PURE__*/React.createElement("div", {
    className: "m"
  }, /*#__PURE__*/React.createElement("div", {
    className: "k"
  }, "Due"), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, "21 \xB7 07 \xB7 2026"))), /*#__PURE__*/React.createElement("table", null, /*#__PURE__*/React.createElement("thead", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("th", null, "Description"), /*#__PURE__*/React.createElement("th", {
    className: "r"
  }, "Qty"), /*#__PURE__*/React.createElement("th", {
    className: "r"
  }, "Rate"), /*#__PURE__*/React.createElement("th", {
    className: "r"
  }, "Amount"))), /*#__PURE__*/React.createElement("tbody", null, /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
    className: "stg"
  }, "Stage 1 \xB7 Brief & concept"), /*#__PURE__*/React.createElement("div", {
    className: "dsc"
  }, "Architecture & interior design")), /*#__PURE__*/React.createElement("td", {
    className: "r"
  }, "1"), /*#__PURE__*/React.createElement("td", {
    className: "r"
  }, "\u20AC 3,200"), /*#__PURE__*/React.createElement("td", {
    className: "amt r"
  }, "\u20AC 3,200")), /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("span", {
    className: "stg"
  }, "Reimbursables"), /*#__PURE__*/React.createElement("div", {
    className: "dsc"
  }, "Prints, travel")), /*#__PURE__*/React.createElement("td", {
    className: "r"
  }, "1"), /*#__PURE__*/React.createElement("td", {
    className: "r"
  }, "\u20AC 120"), /*#__PURE__*/React.createElement("td", {
    className: "amt r"
  }, "\u20AC 120")), /*#__PURE__*/React.createElement("tr", {
    className: "totrow"
  }, /*#__PURE__*/React.createElement("td", {
    colSpan: "3"
  }, "Subtotal"), /*#__PURE__*/React.createElement("td", {
    className: "r"
  }, "\u20AC 3,320")), /*#__PURE__*/React.createElement("tr", null, /*#__PURE__*/React.createElement("td", {
    colSpan: "3",
    style: {
      textAlign: 'right',
      color: '#5c6167'
    }
  }, "VAT 24%"), /*#__PURE__*/React.createElement("td", {
    className: "amt r"
  }, "\u20AC 797")), /*#__PURE__*/React.createElement("tr", {
    className: "grand"
  }, /*#__PURE__*/React.createElement("td", {
    colSpan: "3"
  }, "Total due"), /*#__PURE__*/React.createElement("td", {
    className: "r"
  }, "\u20AC 4,117")))), /*#__PURE__*/React.createElement("div", {
    className: "pay"
  }, /*#__PURE__*/React.createElement("div", {
    className: "blk"
  }, /*#__PURE__*/React.createElement("div", {
    className: "k"
  }, "Payment to"), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, "SHYFER \u2014 [ account name ]", /*#__PURE__*/React.createElement("br", null), "IBAN GR\u2022\u2022 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022 \u2022\u2022\u2022\u2022", /*#__PURE__*/React.createElement("br", null), "BIC \u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022")), /*#__PURE__*/React.createElement("div", {
    className: "blk"
  }, /*#__PURE__*/React.createElement("div", {
    className: "k"
  }, "Reference"), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, "SHY\xB7026\xB701")), /*#__PURE__*/React.createElement("div", {
    className: "blk"
  }, /*#__PURE__*/React.createElement("div", {
    className: "k"
  }, "Terms"), /*#__PURE__*/React.createElement("div", {
    className: "v"
  }, "Net 14 days", /*#__PURE__*/React.createElement("br", null), "hello@shyfer.studio"))), /*#__PURE__*/React.createElement("div", {
    className: "dfoot"
  }, /*#__PURE__*/React.createElement("span", null, "SHYFER \xB7 VAT [ no. ] \xB7 Athens, GR"), /*#__PURE__*/React.createElement("span", null, "\xA9 2026 \xB7 from the blank slate")));
}
const TABS = [['welcome', 'Welcome pack'], ['proposal', 'Fee proposal'], ['invoice', 'Invoice']];
function DocsApp() {
  const [tab, setTab] = React.useState('welcome');
  return /*#__PURE__*/React.createElement("div", {
    className: "docsapp"
  }, /*#__PURE__*/React.createElement("div", {
    className: "tabbar"
  }, /*#__PURE__*/React.createElement(Wordmark, {
    tone: "cream",
    size: 20
  }), /*#__PURE__*/React.createElement("div", {
    className: "tabs"
  }, TABS.map(([id, label]) => /*#__PURE__*/React.createElement("button", {
    key: id,
    className: `tab ${tab === id ? 'on' : ''}`,
    onClick: () => setTab(id)
  }, label))), /*#__PURE__*/React.createElement("a", {
    className: "printhint",
    href: "#",
    onClick: e => {
      e.preventDefault();
      window.print();
    }
  }, "Print / PDF \u2192")), /*#__PURE__*/React.createElement("div", {
    className: "stage"
  }, tab === 'welcome' && /*#__PURE__*/React.createElement(WelcomeCover, null), tab === 'proposal' && /*#__PURE__*/React.createElement(Proposal, null), tab === 'invoice' && /*#__PURE__*/React.createElement(Invoice, null)));
}
window.DocsApp = DocsApp;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/documents/DocsApp.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/SiteApp.jsx
try { (() => {
// SHYFER website — full one-page marketing site, recreated from SHYFER_website.html.
// Composes the design-system primitives. Interactive: EN/EL toggle, smooth-scroll nav.
const DS = window.SHYFERDesignSystem_6ef74b;
const {
  Wordmark,
  Burst,
  Button,
  Marquee,
  ProjectTile,
  ServiceCard,
  SectionHead,
  Lede,
  TechMeta
} = DS;
const COPY = {
  en: {
    nav: ['Work', 'Studio', 'Services'],
    cta: 'Start a project',
    top: ['Architecture & Interiors', 'Athens', 'Est. 2026'],
    h1a: 'Space,',
    h1b: 'written',
    h1c: 'in ',
    h1em: 'slate.',
    lede: 'A studio for architecture and interiors that begins every project from the blank slate.',
    heroCta: 'Start your project →',
    marq: ['Architecture', 'Interiors', 'Renovation', 'From the blank slate'],
    workLbl: '01 — Selected work',
    workTitle: 'Projects',
    studioLbl: '02 — The studio',
    studioTitle: 'Who is behind it',
    studioQuote: '"I start every project the same way — with an empty slate, and a long conversation."',
    studioP1: 'SHYFER is led by Dimitra, an architect who believes the best spaces come from understanding people first and drawing second. The studio works across architecture, interiors and renovation — bold in form, warm in feeling, precise in detail.',
    studioP2: 'Small studio, close involvement: you work with the person whose name is on the door, from the blank slate to the finished room.',
    sign: '— Dimitra, Founder',
    svcLbl: '03 — What we do',
    svcTitle: 'Services',
    contactH: ['Have a project', 'in mind?'],
    contactP: "Tell us about your space, and let's give it form.",
    contactMeta: ['@shyfer.studio', '+30', 'Athens']
  },
  el: {
    nav: ['Έργα', 'Στούντιο', 'Υπηρεσίες'],
    cta: 'Ξεκινήστε ένα έργο',
    top: ['Αρχιτεκτονική & Εσωτερικοί χώροι', 'Αθήνα', 'Est. 2026'],
    h1a: 'Χώρος,',
    h1b: 'γραμμένος',
    h1c: 'σε ',
    h1em: 'σχιστόλιθο.',
    lede: 'Ένα στούντιο αρχιτεκτονικής και εσωτερικών χώρων που ξεκινά κάθε έργο από λευκή σελίδα.',
    heroCta: 'Ξεκινήστε το έργο σας →',
    marq: ['Αρχιτεκτονική', 'Εσωτερικοί χώροι', 'Ανακαίνιση', 'Από λευκή σελίδα'],
    workLbl: '01 — Επιλεγμένα έργα',
    workTitle: 'Έργα',
    studioLbl: '02 — Το στούντιο',
    studioTitle: 'Ποιος είναι πίσω',
    studioQuote: '«Ξεκινώ κάθε έργο με τον ίδιο τρόπο — με μια λευκή σελίδα και μια μεγάλη συζήτηση.»',
    studioP1: 'Το SHYFER το οδηγεί η Δήμητρα, μια αρχιτέκτονας που πιστεύει ότι οι καλύτεροι χώροι προκύπτουν όταν κατανοείς πρώτα τους ανθρώπους και σχεδιάζεις μετά.',
    studioP2: 'Μικρό στούντιο, στενή συνεργασία: δουλεύετε με το πρόσωπο που έχει το όνομά του στην πόρτα.',
    sign: '— Δήμητρα, Ιδρύτρια',
    svcLbl: '03 — Τι κάνουμε',
    svcTitle: 'Υπηρεσίες',
    contactH: ['Έχετε ένα έργο', 'στο μυαλό σας;'],
    contactP: 'Πείτε μας για τον χώρο σας, και ας του δώσουμε μορφή.',
    contactMeta: ['@shyfer.studio', '+30', 'Αθήνα']
  }
};
const PROJECTS = [{
  tag: 'Residential',
  title: 'Kolonaki',
  sub: 'Full renovation · 2026',
  tone: 'charcoal'
}, {
  tag: 'Interior',
  title: 'Studio Void',
  sub: 'Apartment · 2026',
  tone: 'neon',
  dark: true
}, {
  tag: 'Commercial',
  title: 'Marl House',
  sub: 'Retail & office · 2025',
  tone: 'berry'
}, {
  tag: 'Concept',
  title: 'Datum',
  sub: 'Competition · 2025',
  tone: 'lilac',
  dark: true
}];
const SERVICES = {
  en: [['S/01', 'Architecture', 'New builds, extensions and whole-building design, from concept to completion.'], ['S/02', 'Interiors', 'Interior design and full renovation — layouts, materials, lighting, bespoke detail.'], ['S/03', 'Consultation', 'Feasibility, spatial strategy and a clear direction before you commit to building.']],
  el: [['S/01', 'Αρχιτεκτονική', 'Νέες κατασκευές, προσθήκες και σχεδιασμός κτιρίων, από την ιδέα ως την ολοκλήρωση.'], ['S/02', 'Εσωτερικοί χώροι', 'Εσωτερικός σχεδιασμός και πλήρης ανακαίνιση — διάταξη, υλικά, φωτισμός, λεπτομέρεια.'], ['S/03', 'Συμβουλευτική', 'Σκοπιμότητα, χωρική στρατηγική και σαφής κατεύθυνση πριν δεσμευτείτε.']]
};
function SiteApp() {
  const [lang, setLang] = React.useState('en');
  const t = COPY[lang];
  const scroll = id => e => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  };
  const svc = SERVICES[lang];
  return /*#__PURE__*/React.createElement("div", {
    className: "shy-site"
  }, /*#__PURE__*/React.createElement("nav", {
    className: "nav"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap bar"
  }, /*#__PURE__*/React.createElement(Wordmark, {
    tone: "cream",
    size: 24,
    href: "#top",
    onClick: scroll('top')
  }), /*#__PURE__*/React.createElement("div", {
    className: "links"
  }, t.nav.map((n, i) => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#",
    onClick: scroll(['work', 'studio', 'services'][i])
  }, n))), /*#__PURE__*/React.createElement("div", {
    className: "navright"
  }, /*#__PURE__*/React.createElement("button", {
    className: "langtog",
    onClick: () => setLang(lang === 'en' ? 'el' : 'en')
  }, /*#__PURE__*/React.createElement("span", {
    className: lang === 'en' ? 'on' : ''
  }, "EN"), /*#__PURE__*/React.createElement("span", {
    className: "sep"
  }, "/"), /*#__PURE__*/React.createElement("span", {
    className: lang === 'el' ? 'on' : ''
  }, "\u0395\u039B")), /*#__PURE__*/React.createElement(Button, {
    variant: "dark",
    size: "sm",
    href: "#contact",
    onClick: scroll('contact')
  }, t.cta)))), /*#__PURE__*/React.createElement("header", {
    className: "hero",
    id: "top"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap"
  }, /*#__PURE__*/React.createElement(TechMeta, {
    items: t.top,
    divider: true
  }), /*#__PURE__*/React.createElement("h1", {
    className: "h1"
  }, t.h1a, /*#__PURE__*/React.createElement("br", null), t.h1b, /*#__PURE__*/React.createElement("br", null), t.h1c, /*#__PURE__*/React.createElement("span", {
    className: "em"
  }, t.h1em)), /*#__PURE__*/React.createElement("div", {
    className: "hrow"
  }, /*#__PURE__*/React.createElement(Lede, {
    color: "var(--shy-cream)",
    style: {
      maxWidth: '34ch'
    }
  }, t.lede), /*#__PURE__*/React.createElement("div", {
    className: "bwrap"
  }, /*#__PURE__*/React.createElement(Burst, {
    size: 90
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: '30px'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "neon",
    href: "#contact",
    onClick: scroll('contact')
  }, t.heroCta)))), /*#__PURE__*/React.createElement(Marquee, {
    items: t.marq
  }), /*#__PURE__*/React.createElement("section", {
    id: "work",
    className: "wrap sec"
  }, /*#__PURE__*/React.createElement(SectionHead, {
    label: t.workLbl,
    title: t.workTitle
  }), /*#__PURE__*/React.createElement("div", {
    className: "work"
  }, PROJECTS.map((p, i) => /*#__PURE__*/React.createElement(ProjectTile, {
    key: i,
    tag: p.tag,
    title: p.title,
    subtitle: p.sub,
    tone: p.tone,
    darkText: p.dark
  })))), /*#__PURE__*/React.createElement("section", {
    id: "studio",
    className: "studiowrap"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap sec"
  }, /*#__PURE__*/React.createElement(SectionHead, {
    label: t.studioLbl,
    title: t.studioTitle
  }), /*#__PURE__*/React.createElement("div", {
    className: "studio"
  }, /*#__PURE__*/React.createElement("div", {
    className: "portrait"
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/portrait-dimitra.jpg",
    alt: "Dimitra, founder"
  })), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Lede, null, t.studioQuote), /*#__PURE__*/React.createElement("p", {
    className: "body"
  }, t.studioP1), /*#__PURE__*/React.createElement("p", {
    className: "body"
  }, t.studioP2), /*#__PURE__*/React.createElement("div", {
    className: "sign"
  }, t.sign))))), /*#__PURE__*/React.createElement("section", {
    id: "services",
    className: "wrap sec"
  }, /*#__PURE__*/React.createElement(SectionHead, {
    label: t.svcLbl,
    title: t.svcTitle
  }), /*#__PURE__*/React.createElement("div", {
    className: "svc"
  }, svc.map(([c, h, p], i) => /*#__PURE__*/React.createElement(ServiceCard, {
    key: i,
    code: c,
    title: h
  }, p)))), /*#__PURE__*/React.createElement("section", {
    id: "contact",
    className: "wrap sec"
  }, /*#__PURE__*/React.createElement("div", {
    className: "contact"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cbwrap"
  }, /*#__PURE__*/React.createElement(Burst, {
    size: 70,
    rays: 8
  })), /*#__PURE__*/React.createElement("h2", {
    className: "ch"
  }, t.contactH[0], /*#__PURE__*/React.createElement("br", null), t.contactH[1]), /*#__PURE__*/React.createElement("p", {
    className: "cp"
  }, t.contactP), /*#__PURE__*/React.createElement("a", {
    href: "mailto:hello@shyfer.studio",
    className: "cem"
  }, "hello@shyfer.studio"), /*#__PURE__*/React.createElement("div", {
    className: "cmeta"
  }, t.contactMeta.map((m, i) => /*#__PURE__*/React.createElement("span", {
    key: i
  }, m))))), /*#__PURE__*/React.createElement("footer", {
    className: "footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wrap fbar"
  }, /*#__PURE__*/React.createElement(Wordmark, {
    tone: "ink",
    size: 20
  }), /*#__PURE__*/React.createElement("div", {
    className: "fn"
  }, "\xA9 2026 SHYFER \xB7 Architecture & Interiors \xB7 from the blank slate"))));
}
window.SiteApp = SiteApp;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/SiteApp.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Burst = __ds_scope.Burst;

__ds_ns.Wordmark = __ds_scope.Wordmark;

__ds_ns.Lede = __ds_scope.Lede;

__ds_ns.Marquee = __ds_scope.Marquee;

__ds_ns.ProjectTile = __ds_scope.ProjectTile;

__ds_ns.SectionHead = __ds_scope.SectionHead;

__ds_ns.ServiceCard = __ds_scope.ServiceCard;

__ds_ns.TechMeta = __ds_scope.TechMeta;

__ds_ns.TonalCard = __ds_scope.TonalCard;

__ds_ns.Barcode = __ds_scope.Barcode;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.Pill = __ds_scope.Pill;

})();
