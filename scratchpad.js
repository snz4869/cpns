// Kertas Coretan Digital (Canvas + Catatan Cepat) & Pengingat Audio WebAudio (tanpa dependensi eksternal).
(function () {
  // --- Synthesized Web Audio Helper ---
  let audioCtx = null;

  function getAudioContext() {
    if (typeof window === 'undefined') return null;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      try {
        audioCtx = new Ctx();
      } catch {
        return null;
      }
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, startOffset, duration, volume, type) {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume || 0.08, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  window.SoundFX = {
    play(kind, enabled) {
      if (!enabled) return;
      if (kind === 'warn') {
        playTone(660, 0, 0.18, 0.07, 'sine');
        playTone(880, 0.2, 0.24, 0.07, 'sine');
      } else if (kind === 'danger') {
        playTone(784, 0, 0.14, 0.08, 'triangle');
        playTone(784, 0.18, 0.14, 0.08, 'triangle');
        playTone(1046, 0.36, 0.26, 0.08, 'triangle');
      } else if (kind === 'finish') {
        playTone(523.25, 0, 0.16, 0.06, 'sine');
        playTone(659.25, 0.12, 0.16, 0.06, 'sine');
        playTone(783.99, 0.24, 0.28, 0.07, 'sine');
      }
    }
  };

  // --- Digital Scratchpad (Kertas Buram CAT) ---
  const padState = {
    initialized: false,
    open: false,
    mode: 'draw',       // 'draw' | 'text'
    tool: 'pen',        // 'pen' | 'eraser'
    color: 'ink',       // 'ink' | '#2563eb' | '#dc2626' | '#059669'
    drawing: false,
    strokes: [],        // Vector strokes so resize & dark-mode re-render cleanly!
    currentStroke: null,
    canvas: null,
    ctx: null
  };

  function resolveColor(c) {
    if (c === 'ink') {
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      return dark ? '#e2e8f0' : '#0f172a';
    }
    return c;
  }

  function resizeCanvas() {
    const canvas = padState.canvas;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    padState.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redraw();
  }

  function drawGrid(ctx, w, h) {
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    ctx.save();
    ctx.strokeStyle = dark ? 'rgba(148,163,184,0.12)' : 'rgba(15,23,42,0.06)';
    ctx.lineWidth = 1;
    const step = 22;
    ctx.beginPath();
    for (let x = step; x < w; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let y = step; y < h; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();
    ctx.restore();
  }

  function redraw() {
    const canvas = padState.canvas;
    const ctx = padState.ctx;
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.clearRect(0, 0, rect.width, rect.height);
    drawGrid(ctx, rect.width, rect.height);

    for (const stroke of padState.strokes) {
      if (!stroke.points || stroke.points.length === 0) continue;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (stroke.tool === 'eraser') {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.strokeStyle = 'rgba(0,0,0,1)';
        ctx.lineWidth = 18;
      } else {
        ctx.globalCompositeOperation = 'source-over';
        ctx.strokeStyle = resolveColor(stroke.color);
        ctx.lineWidth = 2.6;
      }
      ctx.beginPath();
      const p0 = stroke.points[0];
      ctx.moveTo(p0.x * rect.width, p0.y * rect.height);
      if (stroke.points.length === 1) {
        ctx.lineTo(p0.x * rect.width + 0.5, p0.y * rect.height + 0.5);
      } else {
        for (let i = 1; i < stroke.points.length; i++) {
          const pt = stroke.points[i];
          ctx.lineTo(pt.x * rect.width, pt.y * rect.height);
        }
      }
      ctx.stroke();
      ctx.restore();
    }
    // Re-draw subtle grid behind erased areas using destination-over
    ctx.save();
    ctx.globalCompositeOperation = 'destination-over';
    drawGrid(ctx, rect.width, rect.height);
    ctx.restore();
  }

  function getPoint(e) {
    const rect = padState.canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) / Math.max(1, rect.width),
      y: (e.clientY - rect.top) / Math.max(1, rect.height)
    };
  }

  function init() {
    if (padState.initialized || typeof document === 'undefined') return;
    const panel = document.getElementById('scratchpad-modal');
    const canvas = document.getElementById('scratchpad-canvas');
    if (!panel || !canvas) return;

    padState.initialized = true;
    padState.canvas = canvas;
    padState.ctx = canvas.getContext('2d');

    canvas.addEventListener('pointerdown', (e) => {
      if (e.button && e.button !== 0) return;
      canvas.setPointerCapture(e.pointerId);
      padState.drawing = true;
      padState.currentStroke = {
        tool: padState.tool,
        color: padState.color,
        points: [getPoint(e)]
      };
      padState.strokes.push(padState.currentStroke);
      redraw();
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!padState.drawing || !padState.currentStroke) return;
      padState.currentStroke.points.push(getPoint(e));
      redraw();
    });

    const endStroke = () => {
      padState.drawing = false;
      padState.currentStroke = null;
    };
    canvas.addEventListener('pointerup', endStroke);
    canvas.addEventListener('pointercancel', endStroke);

    // Tab switching (Canvas vs Teks)
    panel.querySelectorAll('[data-pad-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        padState.mode = btn.getAttribute('data-pad-tab');
        panel.querySelectorAll('[data-pad-tab]').forEach((b) => b.classList.toggle('active', b === btn));
        document.getElementById('pad-draw-pane').classList.toggle('hidden', padState.mode !== 'draw');
        document.getElementById('pad-text-pane').classList.toggle('hidden', padState.mode !== 'text');
        if (padState.mode === 'draw') requestAnimationFrame(resizeCanvas);
      });
    });

    // Color chips
    panel.querySelectorAll('[data-pad-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        padState.tool = 'pen';
        padState.color = btn.getAttribute('data-pad-color');
        syncToolbar(panel);
      });
    });

    // Eraser / Undo / Clear / Close
    const eraserBtn = document.getElementById('pad-btn-eraser');
    if (eraserBtn) {
      eraserBtn.addEventListener('click', () => {
        padState.tool = padState.tool === 'eraser' ? 'pen' : 'eraser';
        syncToolbar(panel);
      });
    }
    const undoBtn = document.getElementById('pad-btn-undo');
    if (undoBtn) {
      undoBtn.addEventListener('click', () => {
        padState.strokes.pop();
        redraw();
      });
    }
    const clearBtn = document.getElementById('pad-btn-clear');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (padState.mode === 'draw') {
          padState.strokes = [];
          redraw();
        } else {
          const ta = document.getElementById('scratchpad-textarea');
          if (ta) ta.value = '';
        }
      });
    }
    const closeBtn = document.getElementById('pad-btn-close');
    if (closeBtn) closeBtn.addEventListener('click', close);

    panel.addEventListener('click', (e) => {
      if (e.target === panel) close();
    });

    window.addEventListener('resize', () => {
      if (padState.open && padState.mode === 'draw') resizeCanvas();
    });

    syncToolbar(panel);
  }

  function syncToolbar(panel) {
    panel.querySelectorAll('[data-pad-color]').forEach((b) => {
      b.classList.toggle('active', padState.tool === 'pen' && b.getAttribute('data-pad-color') === padState.color);
    });
    const eraserBtn = document.getElementById('pad-btn-eraser');
    if (eraserBtn) eraserBtn.classList.toggle('active', padState.tool === 'eraser');
  }

  function open() {
    init();
    const panel = document.getElementById('scratchpad-modal');
    if (!panel) return;
    padState.open = true;
    panel.classList.remove('hidden');
    if (padState.mode === 'draw') {
      requestAnimationFrame(resizeCanvas);
    }
  }

  function close() {
    const panel = document.getElementById('scratchpad-modal');
    if (!panel) return;
    padState.open = false;
    panel.classList.add('hidden');
  }

  function toggle() {
    if (padState.open) close();
    else open();
  }

  function reset() {
    padState.strokes = [];
    const ta = document.getElementById('scratchpad-textarea');
    if (ta) ta.value = '';
    if (padState.open) redraw();
  }

  function refreshTheme() {
    if (padState.initialized) redraw();
  }

  window.Scratchpad = { init, open, close, toggle, reset, refreshTheme, isOpen: () => padState.open };
})();
