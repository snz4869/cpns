// SVG renderer untuk soal TIU Figural (Serial, Analogi, Ketidaksamaan, Matriks 3x3).
(function () {
  let hatchCounter = 0;

  function regularPolygon(cx, cy, r, sides, offsetDeg) {
    const pts = [];
    for (let i = 0; i < sides; i++) {
      const rad = ((offsetDeg + (360 / sides) * i) * Math.PI) / 180;
      pts.push(`${(cx + r * Math.cos(rad)).toFixed(1)},${(cy + r * Math.sin(rad)).toFixed(1)}`);
    }
    return pts.join(' ');
  }

  function starPoints(cx, cy, outerR, innerR, points) {
    const pts = [];
    for (let i = 0; i < points * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const rad = ((-90 + (180 / points) * i) * Math.PI) / 180;
      pts.push(`${(cx + r * Math.cos(rad)).toFixed(1)},${(cy + r * Math.sin(rad)).toFixed(1)}`);
    }
    return pts.join(' ');
  }

  function fillAttr(fill, hatchId) {
    if (fill === 'solid') return 'var(--fig-ink)';
    if (fill === 'light') return 'var(--fig-muted)';
    if (fill === 'hatch') return `url(#${hatchId})`;
    return 'none';
  }

  function renderItem(item, hatchId) {
    const x = item.x ?? 50;
    const y = item.y ?? 50;
    const s = item.size ?? 26;
    const rot = item.rot ?? 0;
    const sw = item.strokeWidth ?? 2.6;
    const fill = fillAttr(item.fill || 'none', hatchId);
    const stroke = 'var(--fig-ink)';
    const tr = rot ? ` transform="rotate(${rot} ${x} ${y})"` : '';

    switch (item.shape) {
      case 'circle':
        return `<circle cx="${x}" cy="${y}" r="${s}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${tr}/>`;
      case 'dot':
        return `<circle cx="${x}" cy="${y}" r="${item.size ?? 5.5}" fill="${item.fill === 'none' ? 'var(--fig-bg)' : 'var(--fig-ink)'}" stroke="${stroke}" stroke-width="2"/>`;
      case 'ring':
        return `<g${tr}><circle cx="${x}" cy="${y}" r="${s}" fill="none" stroke="${stroke}" stroke-width="${sw}"/><circle cx="${x}" cy="${y}" r="${(s * 0.5).toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/></g>`;
      case 'square':
        return `<rect x="${(x - s).toFixed(1)}" y="${(y - s).toFixed(1)}" width="${(s * 2).toFixed(1)}" height="${(s * 2).toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${tr}/>`;
      case 'rect': {
        const w = item.w ?? s * 1.6;
        const h = item.h ?? s * 0.85;
        return `<rect x="${(x - w).toFixed(1)}" y="${(y - h).toFixed(1)}" width="${(w * 2).toFixed(1)}" height="${(h * 2).toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${tr}/>`;
      }
      case 'triangle':
        return `<polygon points="${regularPolygon(x, y, s * 1.15, 3, -90)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${tr}/>`;
      case 'diamond':
        return `<polygon points="${x},${y - s * 1.2} ${x + s * 0.9},${y} ${x},${y + s * 1.2} ${x - s * 0.9},${y}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${tr}/>`;
      case 'pentagon':
        return `<polygon points="${regularPolygon(x, y, s * 1.05, 5, -90)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${tr}/>`;
      case 'hexagon':
        return `<polygon points="${regularPolygon(x, y, s * 1.05, 6, -90)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${tr}/>`;
      case 'octagon':
        return `<polygon points="${regularPolygon(x, y, s * 1.05, 8, -67.5)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${tr}/>`;
      case 'sector': {
        // Lingkaran 3/4 (juring 270 derajat) ideal untuk rotasi 45/90/180 derajat
        const d = `M ${x} ${y} L ${x} ${y - s} A ${s} ${s} 0 1 1 ${x - s} ${y} Z`;
        return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${tr}/>`;
      }
      case 'crescent': {
        const d = `M ${x + s * 0.35} ${y - s * 0.95} A ${s} ${s} 0 1 0 ${x + s * 0.35} ${y + s * 0.95} A ${s * 0.72} ${s * 0.72} 0 1 1 ${x + s * 0.35} ${y - s * 0.95} Z`;
        return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${tr}/>`;
      }
      case 'Tshape': {
        const w = s * 0.95;
        const t = s * 0.36;
        const d = `M ${x - w} ${y - s} H ${x + w} V ${y - s + t * 1.5} H ${x + t} V ${y + s} H ${x - t} V ${y - s + t * 1.5} H ${x - w} Z`;
        return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${tr}/>`;
      }
      case 'Zshape': {
        // Bentuk Z asimetris (ideal untuk uji rotasi vs pencerminan)
        const flip = item.flipX ? ` translate(${x * 2} 0) scale(-1 1)` : '';
        const d = `M ${x - s * 0.8} ${y - s * 0.85} H ${x + s * 0.35} V ${y - s * 0.25} H ${x + s * 0.8} V ${y + s * 0.85} H ${x - s * 0.35} V ${y + s * 0.25} H ${x - s * 0.8} Z`;
        return `<g transform="${rot ? `rotate(${rot} ${x} ${y})` : ''}${flip}"><path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/></g>`;
      }
      case 'clock': {
        // Wajah jam dengan jarum penunjuk sudut (hourDeg & minDeg)
        const hRad = (((item.hourDeg ?? 0) - 90) * Math.PI) / 180;
        const mRad = (((item.minDeg ?? 90) - 90) * Math.PI) / 180;
        const hx = (x + s * 0.52 * Math.cos(hRad)).toFixed(1);
        const hy = (y + s * 0.52 * Math.sin(hRad)).toFixed(1);
        const mx = (x + s * 0.82 * Math.cos(mRad)).toFixed(1);
        const my = (y + s * 0.82 * Math.sin(mRad)).toFixed(1);
        return `<g>
          <circle cx="${x}" cy="${y}" r="${s}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>
          <line x1="${x}" y1="${y}" x2="${hx}" y2="${hy}" stroke="${stroke}" stroke-width="3.6" stroke-linecap="round"/>
          <line x1="${x}" y1="${y}" x2="${mx}" y2="${my}" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="${x}" cy="${y}" r="3.2" fill="${stroke}"/>
        </g>`;
      }
      case 'star':
        return `<polygon points="${starPoints(x, y, s * 1.1, s * 0.46, item.points || 5)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${tr}/>`;
      case 'cross': {
        const t = s * 0.34;
        const d = `M ${x - t} ${y - s} H ${x + t} V ${y - t} H ${x + s} V ${y + t} H ${x + t} V ${y + s} H ${x - t} V ${y + t} H ${x - s} V ${y - t} H ${x - t} Z`;
        return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${tr}/>`;
      }
      case 'arrow': {
        // Panah menunjuk ke atas pada rot=0
        const shaft = item.tails || 0;
        let tailSvg = '';
        for (let i = 0; i < shaft; i++) {
          const ty = y + s * 0.85 - i * 6.5;
          tailSvg += `<line x1="${x - 8}" y1="${ty.toFixed(1)}" x2="${x + 8}" y2="${ty.toFixed(1)}" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round"/>`;
        }
        return `<g${tr}>
          <line x1="${x}" y1="${y + s}" x2="${x}" y2="${y - s * 0.7}" stroke="${stroke}" stroke-width="3" stroke-linecap="round"/>
          <polygon points="${x},${y - s} ${x - s * 0.42},${y - s * 0.25} ${x + s * 0.42},${y - s * 0.25}" fill="${fill === 'none' ? 'var(--fig-bg)' : fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>
          ${tailSvg}
        </g>`;
      }
      case 'semicircle': {
        const d = `M ${x - s} ${y} A ${s} ${s} 0 0 1 ${x + s} ${y} Z`;
        return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${tr}/>`;
      }
      case 'Lshape': {
        // Bentuk huruf L tidak simetris (ideal untuk uji rotasi vs pencerminan)
        const d = `M ${x - s * 0.65} ${y - s} H ${x - s * 0.1} V ${y + s * 0.45} H ${x + s * 0.75} V ${y + s} H ${x - s * 0.65} Z`;
        const dot = item.dot ? `<circle cx="${x + s * 0.45}" cy="${y - s * 0.55}" r="4.5" fill="${stroke}"/>` : '';
        return `<g${tr}><path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>${dot}</g>`;
      }
      case 'Fshape': {
        // Bentuk huruf F asimetris (sangat jelas saat dicerminkan)
        const d = `M ${x - s * 0.55} ${y - s} H ${x + s * 0.65} V ${y - s * 0.55} H ${x - s * 0.05} V ${y - s * 0.15} H ${x + s * 0.4} V ${y + s * 0.25} H ${x - s * 0.05} V ${y + s} H ${x - s * 0.55} Z`;
        const flip = item.flipX ? ` translate(${x * 2} 0) scale(-1 1)` : '';
        return `<g transform="${rot ? `rotate(${rot} ${x} ${y})` : ''}${flip}"><path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/></g>`;
      }
      case 'flag': {
        // Tiang bendera asimetris (atas ke kanan) untuk rotasi vs refleksi
        const flip = item.flipX ? ` translate(${x * 2} 0) scale(-1 1)` : '';
        return `<g transform="${rot ? `rotate(${rot} ${x} ${y})` : ''}${flip}">
          <line x1="${x - s * 0.35}" y1="${y + s}" x2="${x - s * 0.35}" y2="${y - s}" stroke="${stroke}" stroke-width="3" stroke-linecap="round"/>
          <polygon points="${x - s * 0.35},${y - s} ${x + s * 0.75},${y - s * 0.55} ${x - s * 0.35},${y - s * 0.1}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>
          <circle cx="${x - s * 0.35}" cy="${y + s}" r="4.5" fill="${stroke}"/>
        </g>`;
      }
      case 'trapezoid': {
        const d = `M ${x - s * 0.55} ${y - s * 0.75} H ${x + s * 0.55} L ${x + s} ${y + s * 0.75} H ${x - s} Z`;
        return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"${tr}/>`;
      }
      case 'line': {
        const len = s;
        return `<line x1="${x}" y1="${y - len}" x2="${x}" y2="${y + len}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"${tr}/>`;
      }
      default:
        return '';
    }
  }

  function renderGrid3(grid, hatchId) {
    // 3x3 kotak di dalam area 14..86 (ukuran 72x72, tiap sel 24x24)
    const start = 14;
    const step = 24;
    let out = `<rect x="${start}" y="${start}" width="72" height="72" fill="none" stroke="var(--fig-grid)" stroke-width="1.5"/>`;
    out += `<line x1="${start + step}" y1="${start}" x2="${start + step}" y2="${start + 72}" stroke="var(--fig-grid)" stroke-width="1.2"/>`;
    out += `<line x1="${start + step * 2}" y1="${start}" x2="${start + step * 2}" y2="${start + 72}" stroke="var(--fig-grid)" stroke-width="1.2"/>`;
    out += `<line x1="${start}" y1="${start + step}" x2="${start + 72}" y2="${start + step}" stroke="var(--fig-grid)" stroke-width="1.2"/>`;
    out += `<line x1="${start}" y1="${start + step * 2}" x2="${start + 72}" y2="${start + step * 2}" stroke="var(--fig-grid)" stroke-width="1.2"/>`;

    for (let idx = 0; idx < 9; idx++) {
      const val = grid[idx];
      if (!val) continue;
      const r = Math.floor(idx / 3);
      const c = idx % 3;
      const cx = start + c * step + step / 2;
      const cy = start + r * step + step / 2;
      if (val === 1) {
        out += `<circle cx="${cx}" cy="${cy}" r="6.8" fill="var(--fig-ink)"/>`;
      } else if (val === 2) {
        out += `<circle cx="${cx}" cy="${cy}" r="6.5" fill="var(--fig-bg)" stroke="var(--fig-ink)" stroke-width="2.4"/>`;
      } else if (val === 3) {
        out += `<rect x="${cx - 7.5}" y="${cy - 7.5}" width="15" height="15" fill="var(--fig-ink)"/>`;
      } else if (val === 4) {
        out += `<rect x="${cx - 7.5}" y="${cy - 7.5}" width="15" height="15" fill="url(#${hatchId})" stroke="var(--fig-ink)" stroke-width="1.8"/>`;
      } else if (val === 5) {
        out += `<polygon points="${cx},${cy - 7.5} ${cx + 7.5},${cy + 6.5} ${cx - 7.5},${cy + 6.5}" fill="var(--fig-ink)"/>`;
      } else if (val === 6) {
        out += `<line x1="${cx - 6}" y1="${cy - 6}" x2="${cx + 6}" y2="${cy + 6}" stroke="var(--fig-ink)" stroke-width="2.6" stroke-linecap="round"/><line x1="${cx + 6}" y1="${cy - 6}" x2="${cx - 6}" y2="${cy + 6}" stroke="var(--fig-ink)" stroke-width="2.6" stroke-linecap="round"/>`;
      }
    }
    return out;
  }

  function renderQuads(quadsSpec, hatchId) {
    // quadsSpec: { frame: 'circle'|'square', vals: [TL, TR, BR, BL] }
    const vals = quadsSpec.vals || ['none', 'none', 'none', 'none'];
    const frame = quadsSpec.frame || 'square';
    let out = '';

    if (frame === 'circle') {
      const r = 34;
      const paths = [
        `M 50 50 L 50 ${50 - r} A ${r} ${r} 0 0 0 ${50 - r} 50 Z`, // TL
        `M 50 50 L ${50 + r} 50 A ${r} ${r} 0 0 0 50 ${50 - r} Z`, // TR
        `M 50 50 L 50 ${50 + r} A ${r} ${r} 0 0 0 ${50 + r} 50 Z`, // BR
        `M 50 50 L ${50 - r} 50 A ${r} ${r} 0 0 0 50 ${50 + r} Z`  // BL
      ];
      const dotPos = [[37, 37], [63, 37], [63, 63], [37, 63]];
      for (let i = 0; i < 4; i++) {
        const v = vals[i];
        const f = v === 'dot' ? 'none' : fillAttr(v, hatchId);
        out += `<path d="${paths[i]}" fill="${f}" stroke="var(--fig-ink)" stroke-width="2.2"/>`;
        if (v === 'dot') out += `<circle cx="${dotPos[i][0]}" cy="${dotPos[i][1]}" r="5" fill="var(--fig-ink)"/>`;
      }
    } else {
      const rects = [
        [16, 16, 34, 34], // TL
        [50, 16, 34, 34], // TR
        [50, 50, 34, 34], // BR
        [16, 50, 34, 34]  // BL
      ];
      const dotPos = [[33, 33], [67, 33], [67, 67], [33, 67]];
      for (let i = 0; i < 4; i++) {
        const v = vals[i];
        const f = v === 'dot' ? 'none' : fillAttr(v, hatchId);
        const [rx, ry, rw, rh] = rects[i];
        out += `<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" fill="${f}" stroke="var(--fig-ink)" stroke-width="2.2"/>`;
        if (v === 'dot') out += `<circle cx="${dotPos[i][0]}" cy="${dotPos[i][1]}" r="5.5" fill="var(--fig-ink)"/>`;
      }
    }
    return out;
  }

  function renderCell(cell, sizePx) {
    const dim = sizePx || 92;
    if (cell === '?') {
      return `<svg class="fig-cell fig-qmark" viewBox="0 0 100 100" width="${dim}" height="${dim}" aria-label="Tanda tanya">
        <rect x="3" y="3" width="94" height="94" rx="10" fill="var(--fig-qbg)" stroke="var(--fig-accent)" stroke-width="2.5" stroke-dasharray="6 4"/>
        <text x="50" y="65" text-anchor="middle" font-size="44" font-weight="800" fill="var(--fig-accent)">?</text>
      </svg>`;
    }

    const hatchId = `fh${++hatchCounter}`;
    let inner = '';

    if (cell.grid3) inner += renderGrid3(cell.grid3, hatchId);
    if (cell.quads) inner += renderQuads(cell.quads, hatchId);
    if (Array.isArray(cell.lines)) {
      for (const l of cell.lines) {
        inner += `<line x1="${l[0]}" y1="${l[1]}" x2="${l[2]}" y2="${l[3]}" stroke="var(--fig-ink)" stroke-width="2.8" stroke-linecap="round"/>`;
      }
    }
    if (Array.isArray(cell.items)) {
      for (const item of cell.items) {
        inner += renderItem(item, hatchId);
      }
    }
    if (cell.label) {
      inner += `<text x="50" y="59" text-anchor="middle" font-size="28" font-weight="700" fill="var(--fig-ink)">${cell.label}</text>`;
    }

    return `<svg class="fig-cell" viewBox="0 0 100 100" width="${dim}" height="${dim}" role="img" aria-label="Diagram figural">
      <defs>
        <pattern id="${hatchId}" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="var(--fig-ink)" stroke-width="2.4"/>
        </pattern>
      </defs>
      <rect x="3" y="3" width="94" height="94" rx="10" fill="var(--fig-bg)" stroke="var(--fig-border)" stroke-width="2"/>
      ${inner}
    </svg>`;
  }

  const ZOOM_HINT = '<span class="fig-zoom-hint" aria-hidden="true"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/><path d="M11 8v6M8 11h6"/></svg> Perbesar</span>';

  function renderPrompt(fig) {
    if (!fig || !fig.promptCells || fig.promptCells.length === 0) return '';

    if (fig.type === 'serial') {
      const html = fig.promptCells
        .map((c, idx) => `${idx > 0 ? '<span class="fig-sep" aria-hidden="true">→</span>' : ''}${renderCell(c, 88)}`)
        .join('');
      return `<div class="fig-prompt fig-serial" data-fig-zoom="1" title="Klik untuk memperbesar diagram">${html}${ZOOM_HINT}</div>`;
    }

    if (fig.type === 'analogi') {
      // [A, B, C, '?'] => A : B :: C : ?
      const [a, b, c, d] = fig.promptCells;
      return `<div class="fig-prompt fig-analogi" data-fig-zoom="1" title="Klik untuk memperbesar diagram">
        <div class="fig-pair">${renderCell(a, 86)}<span class="fig-sep">:</span>${renderCell(b, 86)}</div>
        <span class="fig-sep fig-eq">::</span>
        <div class="fig-pair">${renderCell(c, 86)}<span class="fig-sep">:</span>${renderCell(d, 86)}</div>
        ${ZOOM_HINT}
      </div>`;
    }

    if (fig.type === 'matrix') {
      const cells = fig.promptCells.map((c) => renderCell(c, 82)).join('');
      return `<div class="fig-prompt fig-matrix-wrap" data-fig-zoom="1" title="Klik untuk memperbesar diagram"><div class="fig-matrix">${cells}</div>${ZOOM_HINT}</div>`;
    }

    return '';
  }

  window.FiguralRenderer = {
    renderCell,
    renderPrompt
  };
})();
