/* ===========================================
   DIPLOTECH AI TRAINING: SHARED SCRIPT
   1. Copy buttons on every .prompt (except .quote)
   2. Mountain artwork in every .peaks element
   3. Deck controller (only on body.deck pages)
   =========================================== */
(() => {
    /* === 1. COPY BUTTONS === */
    document.querySelectorAll('.prompt:not(.quote), .doc').forEach(p => {
        const btn = document.createElement('button');
        btn.className = 'copy';
        btn.type = 'button';
        btn.textContent = 'Copy';
        btn.setAttribute('aria-label', 'Copy text');
        btn.addEventListener('click', e => {
            e.stopPropagation();
            const text = p.cloneNode(true);
            text.querySelector('.copy').remove();
            navigator.clipboard.writeText(text.textContent.trim()).then(() => {
                btn.textContent = 'Copied ✓';
                setTimeout(() => { btn.textContent = 'Copy'; }, 1500);
            });
        });
        p.appendChild(btn);
    });

    /* === 2. MOUNTAIN ARTWORK (Himalayan ridge lines + sun) === */
    const ridge = b => `M-40 ${b} L160 ${b - 240} L260 ${b - 150} L420 ${b - 400} L560 ${b - 220} L640 ${b - 290} L820 ${b - 60}`;
    const svg = `<svg viewBox="0 0 760 1080" preserveAspectRatio="xMidYMax slice" fill="none" stroke="#f6f3ec" stroke-width="2" aria-hidden="true">
        <g opacity=".18">${[760, 820, 880, 940].map((y, i) => `<path d="${ridge(y)}" style="animation-delay:${i * .1}s"/>`).join('')}</g>
        <path d="${ridge(700)}" stroke-width="3" opacity=".9" style="animation-delay:.35s"/>
        <circle cx="420" cy="180" r="54" stroke="#dc143c" stroke-width="3" style="animation-delay:.5s"/></svg>`;
    document.querySelectorAll('.peaks').forEach(el => { el.innerHTML = svg; });

    /* === 2b. INTERACTIVE PIECES: flip cards, quizzes, timers === */
    document.querySelectorAll('.flip').forEach(f => {
        f.insertAdjacentHTML('beforeend', '<span class="hint">Click to reveal</span>');
        f.tabIndex = 0;
        f.addEventListener('click', () => f.classList.toggle('open'));
    });
    document.querySelectorAll('.quiz').forEach(q => {
        const items = [...q.children], right = Number(q.dataset.answer) - 1;
        items.forEach((li, i) => li.addEventListener('click', () => {
            li.classList.add(i === right ? 'right' : 'wrong');
            if (i === right) q.nextElementSibling?.classList.add('show');
        }));
    });
    document.querySelectorAll('.timer').forEach(t => {
        const total = Number(t.dataset.min) * 60, label = t.textContent;
        let id = null;
        t.addEventListener('click', () => {
            if (id) { clearInterval(id); id = null; t.textContent = label; t.classList.remove('done'); return; }
            let left = total;
            const tick = () => {
                t.textContent = left > 0 ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')} left · click to stop` : 'Time is up · click to reset';
                t.classList.toggle('done', left <= 0);
                if (left-- <= 0) { clearInterval(id); id = null; }
            };
            tick(); id = setInterval(tick, 1000);
        });
    });


    /* === 2c. VISUAL LIBRARY === */
    const NS = 'http://www.w3.org/2000/svg';

    // Pins and data-tip: click/tap toggles (hover also works for data-tip)
    document.addEventListener('click', e => {
        const pin = e.target.closest('.pin');
        document.querySelectorAll('.pin.open').forEach(p => { if (p !== pin) p.classList.remove('open'); });
        if (pin) { pin.classList.toggle('open'); e.stopPropagation(); }
        const tip = e.target.closest('[data-tip]');
        document.querySelectorAll('.tip-open').forEach(t => { if (t !== tip) t.classList.remove('tip-open'); });
        if (tip) tip.classList.toggle('tip-open');
    });

    // Waffle: data-parts="45|Construction,30|Logistics,..." (must sum to 100), colours in fixed order
    const COLS = ['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)'];
    document.querySelectorAll('.waffle[data-parts]').forEach(w => {
        const parts = w.dataset.parts.split(',').map(p => p.split('|'));
        console.assert(parts.reduce((a, [v]) => a + Number(v), 0) === 100, 'waffle parts must sum to 100', w);
        let cells = '', legend = '', k = 0;
        parts.forEach(([v, label], i) => {
            for (let j = 0; j < Number(v); j++) cells += `<i style="--wc:${COLS[i]};transition-delay:${(k++) * 8}ms" title="${label}: ${v}%"></i>`;
            legend += `<div><i style="--wc:${COLS[i]}"></i><b>${v}%</b>${label}</div>`;
        });
        w.innerHTML = `<div class="cells" role="img" aria-label="${parts.map(([v, l]) => `${l} ${v}%`).join(', ')}">${cells}</div><div class="legend">${legend}</div>`;
    });

    // Line chart: data-points="05:12|0,05:30|900,..." (single series, zero baseline, hover titles)
    document.querySelectorAll('.linechart[data-points]').forEach(c => {
        const pts = c.dataset.points.split(',').map(p => { const [l, v] = p.split('|'); return [l, Number(v)]; });
        const W = 1200, H = 420, L = 90, B = 50, max = Math.max(...pts.map(p => p[1]));
        const x = i => L + i * (W - L - 40) / (pts.length - 1);
        const raw = max / 4, mag = Math.pow(10, Math.floor(Math.log10(raw))), stepV = [1, 2, 2.5, 5, 10].map(m => m * mag).find(m => m >= raw);
        const ticks = [0, 1, 2, 3, 4].map(k => k * stepV), top = ticks[4], y = v => H - B - v / top * (H - B - 20);
        const line = pts.map((p, i) => `${x(i)},${y(p[1])}`).join(' ');
        c.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${c.dataset.label || 'Line chart'}">
            <g class="grid">${ticks.map(t => `<line x1="${L}" x2="${W - 40}" y1="${y(t)}" y2="${y(t)}"/>`).join('')}</g>
            <g class="axis">${ticks.map(t => `<text x="${L - 14}" y="${y(t) + 6}" text-anchor="end">${t.toLocaleString('en-GB')}</text>`).join('')}${pts.map((p, i) => `<text x="${x(i)}" y="${H - 14}" text-anchor="middle">${p[0]}</text>`).join('')}</g>
            <polygon class="area" points="${x(0)},${y(0)} ${line} ${x(pts.length - 1)},${y(0)}"/>
            <g class="draw"><polyline class="ln" pathLength="1" points="${line}"/></g>
            ${pts.map((p, i) => `<circle cx="${x(i)}" cy="${y(p[1])}" r="8"/><rect class="hit" x="${x(i) - 40}" y="0" width="80" height="${H - B}"><title>${p[0]}: ${p[1].toLocaleString('en-GB')}</title></rect>`).join('')}
            <text class="val" x="${x(pts.length - 1) - 10}" y="${y(pts[pts.length - 1][1]) - 22}" text-anchor="end">${pts[pts.length - 1][1].toLocaleString('en-GB')}</text>
        </svg>`;
    });

    // Live next-word generator: data-start="..." and child <script type="application/json"> with steps [{pick, alts:[[word,pct],...]}]
    document.querySelectorAll('.gen').forEach(g => {
        const steps = JSON.parse(g.querySelector('script').textContent);
        const sent = g.querySelector('.sentence'), cands = g.querySelector('.cands'), btn = g.querySelector('button');
        let i = 0, phase = 0;
        const base = sent.textContent;
        const render = () => {
            if (i >= steps.length) { btn.textContent = 'Start again'; return; }
            const st = steps[i];
            if (phase === 0) {
                cands.innerHTML = st.alts.map(([w, p]) => `<div class="bar"><span>${w}</span><i style="--v:${p}%"></i><b>${p}%</b></div>`).join('');
                requestAnimationFrame(() => cands.querySelectorAll('.bar i').forEach(b => { b.style.width = b.style.getPropertyValue('--v'); }));
                btn.textContent = 'Pick the word →'; phase = 1;
            } else {
                sent.querySelector('.cursor')?.remove();
                sent.insertAdjacentHTML('beforeend', ` <span class="new">${st.pick}</span><span class="cursor"></span>`);
                i++; phase = 0; btn.textContent = i < steps.length ? 'Show the odds for the next word →' : 'Start again';
            }
        };
        btn.addEventListener('click', e => {
            e.stopPropagation();
            if (i >= steps.length) { i = 0; phase = 0; sent.innerHTML = base + '<span class="cursor"></span>'; cands.innerHTML = ''; btn.textContent = 'Show the odds for the next word →'; return; }
            render();
        });
        sent.insertAdjacentHTML('beforeend', '<span class="cursor"></span>');
    });

    // Spot the invention
    document.querySelectorAll('.spot').forEach(sp => {
        sp.querySelectorAll('.claim').forEach(c => c.addEventListener('click', e => { e.stopPropagation(); c.classList.toggle('picked'); }));
        const btn = sp.parentElement.querySelector('.spot-btn'), score = sp.parentElement.querySelector('.spot-score');
        btn?.addEventListener('click', e => {
            e.stopPropagation();
            sp.classList.add('revealed');
            const inv = [...sp.querySelectorAll('.claim[data-truth="invented"]')];
            if (score) score.textContent = `You caught ${inv.filter(c => c.classList.contains('picked')).length} of ${inv.length} inventions`;
        });
    });

    // Count-up numbers: run each time their slide becomes visible
    const countUp = root => root.querySelectorAll('.count[data-to]').forEach(el => {
        const to = Number(el.dataset.to), t0 = performance.now(), dur = 1200, suffix = el.dataset.suffix || '', dec = Number(el.dataset.dec || 0);
        const step = now => { const p = Math.min(1, (now - t0) / dur); el.textContent = (to * (1 - Math.pow(1 - p, 3))).toLocaleString('en-GB', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suffix; if (p < 1) requestAnimationFrame(step); };
        requestAnimationFrame(step);
    });
    if (!document.getElementById('deckStage')) countUp(document);

    /* === 3. DECK CONTROLLER === */
    const stage = document.getElementById('deckStage');
    if (!stage) return;
    const slides = [...stage.querySelectorAll('.slide')];
    const label = document.body.dataset.label || '';
    const pad = n => String(n).padStart(2, '0');

    // Chrome bar on every non-title slide
    slides.forEach((s, i) => {
        if (s.classList.contains('title')) return;
        const c = document.createElement('div');
        c.className = 'chrome';
        c.innerHTML = `<span><b>${label}</b> · DiploTech</span><span>${pad(i + 1)} / ${pad(slides.length)}</span>`;
        s.prepend(c);
    });

    // UI outside the stage
    const ui = document.createElement('nav');
    ui.className = 'deck-ui';
    ui.setAttribute('aria-label', 'Slide navigation');
    ui.innerHTML = '<a href="index.html">All days</a><button type="button" data-d="-1" aria-label="Previous slide">←</button><span aria-live="polite"></span><button type="button" data-d="1" aria-label="Next slide">→</button>';
    const counter = ui.querySelector('span');
    const bar = document.createElement('div');
    bar.className = 'progress';
    document.body.append(ui, bar);

    // Scale the 1920×1080 stage to fit the window
    const scale = () => {
        const k = Math.min(innerWidth / 1920, innerHeight / 1080);
        stage.style.transform = `translate(${(innerWidth - 1920 * k) / 2}px, ${(innerHeight - 1080 * k) / 2}px) scale(${k})`;
    };
    scale();
    addEventListener('resize', scale);

    let current = 0;
    const frags = s => [...s.querySelectorAll('.frag')];
    const go = (i, back) => {
        current = Math.max(0, Math.min(i, slides.length - 1));
        frags(slides[current]).forEach(f => f.classList.toggle('on', !!back));
        countUp(slides[current]);
        slides.forEach((s, j) => { s.classList.toggle('active', j === current); s.classList.toggle('visible', j === current); });
        counter.textContent = `${current + 1} / ${slides.length}`;
        bar.style.width = `${((current + 1) / slides.length) * 100}%`;
        history.replaceState(null, '', `#${current + 1}`);
    };

    // Next: reveal the next fragment on this slide first; Back: previous slide, fully revealed
    const next = () => { const f = frags(slides[current]).find(x => !x.classList.contains('on')); if (f) f.classList.add('on'); else if (current < slides.length - 1) go(current + 1); };
    const prev = () => { if (current > 0) go(current - 1, true); };
    ui.addEventListener('click', e => { const d = e.target.dataset.d; if (d) (d === '1' ? next : prev)(); });

    document.addEventListener('keydown', e => {
        if (e.target.closest?.('button, a, input, textarea, .flip')) { if (e.key === ' ' || e.key === 'Enter') return; }
        const k = e.key;
        if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(k)) { e.preventDefault(); next(); }
        else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(k)) { e.preventDefault(); prev(); }
        else if (k === 'Home') go(0);
        else if (k === 'End') go(slides.length - 1);
    });

    // Mouse wheel / trackpad: one slide per gesture
    let lock = 0;
    addEventListener('wheel', e => {
        if (Math.abs(e.deltaY) < 30 || Date.now() < lock) return;
        lock = Date.now() + 700;
        (e.deltaY > 0 ? next : prev)();
    }, { passive: true });

    // Swipe on touch screens
    let tx = 0, ty = 0;
    addEventListener('touchstart', e => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
    addEventListener('touchend', e => {
        const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
        if (Math.max(Math.abs(dx), Math.abs(dy)) > 50) (((Math.abs(dx) > Math.abs(dy) ? dx : dy) < 0) ? next : prev)();
    }, { passive: true });

    go((parseInt(location.hash.slice(1), 10) || 1) - 1);
})();
