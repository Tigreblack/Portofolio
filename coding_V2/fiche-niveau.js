/* Fiche d'analyse de level design — rendu à partir de ANALYSES (niveaux-data.js) */
(function () {
    const root = document.getElementById('an-root');
    const hasData = typeof ANALYSES !== 'undefined';
    // sans ?id (ex. fichier ouvert directement) → première analyse
    const id = new URLSearchParams(location.search).get('id') || (hasData ? Object.keys(ANALYSES)[0] : null);
    const a = id && hasData ? ANALYSES[id] : null;

    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]));
    const ext = u => /^https?:/i.test(u) ? ' target="_blank" rel="noopener"' : '';   // liens externes : nouvel onglet ; vers une autre fiche : même onglet

    if (!a) {
        root.innerHTML = `<p class="an-missing">Cette analyse n'existe pas (encore). <a href="./index.html#analyses">Voir les analyses</a></p>`;
        return;
    }
    document.title = `${a.level} — Analyse de level design — DODÉ Lucas`;
    if (a.theme) document.body.classList.add(`an-theme-${a.theme}`);

    const sections = a.sections.filter(s => s.text && s.text.length);

    const figure = img => `
        <figure class="an-fig${img.concept ? ' an-concept' : ''}${img.map ? ' an-map' : ''}${img.small ? ' an-small' : ''}${img.contain ? ' an-contain' : ''}">
            <button class="an-fig-btn" data-src="${esc(img.src)}" data-cap="${esc(img.caption)}" aria-label="Agrandir l'image">
                <img src="${esc(img.src)}" alt="${esc(img.caption)}" loading="lazy">
            </button>
            <figcaption>${img.concept ? '<span class="an-tag">Concept art</span>' : ''}${img.map ? '<span class="an-tag">Carte</span>' : ''}${esc(img.caption)}</figcaption>
        </figure>`;

    root.innerHTML = `
        <section class="an-hero" data-snow>
            ${a.covers ? `<div class="an-hero-bg an-hero-strips">${a.covers.map(c => `<span style="background-image:url('${esc(c)}')"></span>`).join('')}</div>` : `<div class="an-hero-bg" style="background-image:url('${esc(a.cover)}')"></div>`}
            <div class="an-hero-inner">
                <span class="an-eyebrow">// ANALYSE DE LEVEL DESIGN</span>
                <h1 class="an-title">${esc(a.level)}</h1>
                <p class="an-game">${esc(a.game)} · ${esc(a.platform)} · ${esc(a.year)}</p>
                <p class="an-hook">${esc(a.hook)}</p>
            </div>
        </section>

        <div class="an-layout">
            <aside class="an-sheet">
                <h2 class="an-sheet-title">Fiche technique</h2>
                <dl>${a.facts.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
                <nav class="an-toc" aria-label="Sommaire">
                    <h2 class="an-sheet-title">Sommaire</h2>
                    <ol>${sections.map((s, i) => `<li><a href="#s${i}">${esc(s.title)}</a></li>`).join('')}</ol>
                </nav>
            </aside>

            <article class="an-body">
                <blockquote class="an-verdict">
                    <span class="an-verdict-label">En une phrase</span>
                    ${esc(a.verdict)}
                </blockquote>
                ${sections.map((s, i) => `
                    <section class="an-sec" id="s${i}">
                        <h2><span class="an-num">${String(i + 1).padStart(2, '0')}</span>${esc(s.title)}</h2>
                        ${s.text.map(p => `<p>${esc(p)}</p>`).join('')}
                        ${s.video ? `
                        <figure class="an-video">
                            <div class="an-video-frame">
                                <iframe src="https://www.youtube-nocookie.com/embed/${esc(s.video.youtube)}?autoplay=1&mute=1&loop=1&playlist=${esc(s.video.youtube)}&rel=0&playsinline=1"
                                        title="${esc(s.video.caption)}" loading="lazy"
                                        allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
                            </div>
                            <figcaption><span class="an-tag">Vidéo</span>${esc(s.video.caption)} <a href="https://www.youtube.com/watch?v=${esc(s.video.youtube)}" target="_blank" rel="noopener">Voir sur YouTube</a></figcaption>
                        </figure>` : ''}
                        ${s.images && s.images.length ? `<div class="an-figs an-figs-${Math.min(s.images.length, 3)}">${s.images.map(figure).join('')}</div>` : ''}
                    </section>`).join('')}
                ${a.links && a.links.length ? `
                    <section class="an-links">
                        <h2>Pour aller plus loin</h2>
                        ${a.links.filter(l => l.featured).map(l => `
                            <a class="an-feature" href="${esc(l.url)}"${ext(l.url)}>
                                <span class="an-feature-kicker">★ La référence</span>
                                <span class="an-feature-name">${esc(l.label)}</span>
                                <span class="an-feature-note">${esc(l.note)}</span>
                                <span class="an-feature-cta">${esc(l.cta || 'Visiter son site →')}</span>
                            </a>${l.youtube ? `
                            <figure class="an-video an-feature-video">
                                <div class="an-video-frame">
                                    <iframe src="https://www.youtube-nocookie.com/embed/${esc(l.youtube)}?rel=0&playsinline=1${l.start ? `&start=${+l.start}` : ''}"
                                            title="Une vidéo de ${esc(l.label.split(' — ')[0])}" loading="lazy"
                                            allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>
                                </div>
                                <figcaption><span class="an-tag">Vidéo</span>Une de ses analyses, à regarder. <a href="https://www.youtube.com/watch?v=${esc(l.youtube)}${l.start ? `&t=${+l.start}s` : ''}" target="_blank" rel="noopener">Regarder sur YouTube</a></figcaption>
                            </figure>` : ''}`).join('')}
                        <ul>${a.links.filter(l => !l.featured).map(l => `<li><a href="${esc(l.url)}"${ext(l.url)}>${esc(l.label)}</a>${l.note ? ` — ${esc(l.note)}` : ''}</li>`).join('')}</ul>
                    </section>` : ''}
                <p class="an-credits">${esc(a.credits)}</p>
                <a class="an-back an-back-bottom" href="./index.html#analyses">← Retour au portfolio</a>
            </article>
        </div>`;

    // ── Lightbox
    const lb = document.getElementById('an-lightbox');
    const lbImg = document.getElementById('an-lightbox-img');
    const lbCap = document.getElementById('an-lightbox-cap');
    root.addEventListener('click', e => {
        const b = e.target.closest('.an-fig-btn');
        if (!b) return;
        lbImg.src = b.dataset.src;
        lbCap.textContent = b.dataset.cap;
        lb.classList.add('open');
        lb.setAttribute('aria-hidden', 'false');
    });
    const close = () => { lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); };
    lb.addEventListener('click', close);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();
