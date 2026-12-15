/* ════════════════════════════════════════════════════════
   NEIGE — même effet que la page Gaming (3 couches de profondeur)
   Usage : <section data-snow> … → un canvas est ajouté derrière le contenu.
   L'animation ne tourne que quand la section est visible (30 fps).
   ════════════════════════════════════════════════════════ */
(function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const hosts = document.querySelectorAll('[data-snow]');
    if (!hosts.length) return;
    const mobile = window.matchMedia('(max-width: 768px)').matches;

    // nombre de flocons par couche pour 1000 px² de surface environ (densité proche de la page Gaming)
    const LAYERS = [
        { n: 35, r: [0.3, 0.9],  sp: [0.08, 0.22], drift: [0.04, 0.18], op: [0.05, 0.18], turn: 0.008, glow: false },
        { n: 22, r: [0.9, 1.6],  sp: [0.18, 0.40], drift: [0.15, 0.50], op: [0.18, 0.30], turn: 0.012, glow: false },
        { n: 10, r: [2.0, 2.8],  sp: [0.30, 0.55], drift: [0.30, 0.90], op: [0.45, 0.35], turn: 0.007, glow: true  },
    ];
    const rnd = ([a, b]) => a + Math.random() * b;

    hosts.forEach(host => {
        const canvas = document.createElement('canvas');
        canvas.className = 'snow-layer';
        canvas.setAttribute('aria-hidden', 'true');
        host.prepend(canvas);
        const ctx = canvas.getContext('2d');
        let flakes = [], running = false, last = 0, raf = 0;

        function build() {
            canvas.width = host.offsetWidth;
            canvas.height = host.offsetHeight;
            // la section peut être haute : on garde la même densité que sur un écran de la page Gaming
            const scale = Math.max(0.5, (canvas.width * canvas.height) / (1440 * 900)) * (mobile ? 0.5 : 1);
            flakes = [];
            for (const L of LAYERS) {
                for (let i = 0; i < Math.round(L.n * scale); i++) flakes.push({
                    x: Math.random() * canvas.width, y: Math.random() * canvas.height,
                    r: rnd(L.r), sp: rnd(L.sp), drift: rnd(L.drift), op: rnd(L.op),
                    angle: Math.random() * Math.PI * 2,
                    turn: (Math.random() - 0.5) * L.turn,
                    glow: L.glow && !mobile,
                });
            }
        }

        function frame(ts) {
            if (!running) return;
            raf = requestAnimationFrame(frame);
            if (ts - last < 33) return;
            last = ts;
            const W = canvas.width, H = canvas.height;
            ctx.clearRect(0, 0, W, H);
            for (const f of flakes) {
                f.angle += f.turn;
                f.y += f.sp;
                f.x += Math.sin(f.angle) * f.drift;
                if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; }
                if (f.x > W + 6) f.x = -6;
                if (f.x < -6)    f.x = W + 6;
                if (f.glow) {
                    const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 4);
                    g.addColorStop(0,   `rgba(180,230,255,${f.op * 0.6})`);
                    g.addColorStop(0.5, `rgba(140,210,255,${f.op * 0.2})`);
                    g.addColorStop(1,   'rgba(80,180,255,0)');
                    ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 3.5, 0, Math.PI * 2);
                    ctx.fillStyle = g; ctx.fill();
                }
                ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(230,238,255,${f.op})`; ctx.fill();
            }
        }

        build();
        let resizeT;
        new ResizeObserver(() => { clearTimeout(resizeT); resizeT = setTimeout(build, 150); }).observe(host);

        new IntersectionObserver(([e]) => {
            if (e.isIntersecting && !running) { running = true; raf = requestAnimationFrame(frame); }
            else if (!e.isIntersecting && running) { running = false; cancelAnimationFrame(raf); }
        }).observe(host);
    });
})();
