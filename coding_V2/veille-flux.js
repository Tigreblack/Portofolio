/* ══════════════════════════════════════════════════════════════
   VEILLE — fil d'actus automatique
   Lit des flux RSS (via le service gratuit rss2json.com, qui les
   convertit en JSON lisible depuis le navigateur), les mélange par
   date et les affiche en cartes, filtrables par catégorie.
   Les résultats sont gardés 1 h dans le navigateur (localStorage)
   pour aller plus vite et ne pas solliciter le service à chaque visite.
   Pour ajouter / retirer une source : modifier ALL_FEEDS ci-dessous.

   Réutilisable sur une autre page : un bloc avec la classe « vf »
   et l'attribut data-veille-flux, contenant .vf-grid et .vf-foot
   (les onglets .vf-tab sont facultatifs). Réglages possibles :
     data-cats="gaming"      → seulement ces catégories (séparées par des virgules)
     data-max="6"            → nombre de cartes affichées
     data-per-source="3"     → maximum de cartes par source
   ══════════════════════════════════════════════════════════════ */
(function () {
    const ALL_FEEDS = [
        { cat: 'tech',   name: 'Numerama',            url: 'https://www.numerama.com/feed/' },
        { cat: 'tech',   name: 'Frandroid',           url: 'https://www.frandroid.com/feed' },
        { cat: 'gaming', name: 'Jeuxvideo.com',       url: 'https://www.jeuxvideo.com/rss/rss-news.xml' },   // flux « news » (le flux général est plein d'articles buzz)
        { cat: 'gaming', name: 'Gamekult',            url: 'https://www.gamekult.com/feed.xml' },
        { cat: 'cyber',  name: 'CERT-FR',             url: 'https://www.cert.ssi.gouv.fr/feed/' },
        { cat: 'cyber',  name: 'Zataz',               url: 'https://www.zataz.com/feed/' },
        { cat: 'devia',  name: 'Korben',              url: 'https://korben.info/feed' },
        { cat: 'devia',  name: 'Blog du Modérateur',  url: 'https://www.blogdumoderateur.com/feed/' },
    ];
    const CAT_LABEL = { tech: 'Tech', gaming: 'Gaming', cyber: 'Cybersécu', devia: 'Dev / IA' };
    const API = 'https://api.rss2json.com/v1/api.json?rss_url=';
    const root = document.querySelector('[data-veille-flux]') || document.getElementById('veille-flux');
    if (!root) return;
    const onlyCats = (root.dataset.cats || '').split(',').map(s => s.trim()).filter(Boolean);
    const FEEDS = onlyCats.length ? ALL_FEEDS.filter(f => onlyCats.includes(f.cat)) : ALL_FEEDS;

    // changer le numéro de version force le rechargement après une modif des sources
    const CACHE_KEY = 'veille-flux-v2' + (onlyCats.length ? '-' + onlyCats.join('-') : '');
    const CACHE_TTL = 60 * 60 * 1000;   // 1 h
    const MAX_ALL = +root.dataset.max || 12;                // cartes dans l'onglet « Tout »
    const MAX_CAT = 9;                                      // cartes dans un onglet de catégorie
    const MAX_PER_SOURCE_ALL = +root.dataset.perSource || 3; // pour que « Tout » reste varié
    const MAX_PER_SOURCE_CAT = 5;       // idem dans une catégorie (sinon une source très active cache les autres)

    const grid = root.querySelector('.vf-grid');
    const foot = root.querySelector('.vf-foot');
    const tabs = [...root.querySelectorAll('.vf-tab')];
    let items = [];
    let fetchedAt = 0;
    let current = 'all';

    /* ── outils ── */
    const decode = html => {
        const doc = new DOMParser().parseFromString(html || '', 'text/html');
        return (doc.body.textContent || '').replace(/\s+/g, ' ').trim();
    };
    const safeUrl = u => (typeof u === 'string' && /^https?:\/\//i.test(u)) ? u : '';
    const firstImg = html => {
        const m = /<img[^>]+src=["']([^"']+)["']/i.exec(html || '');
        return m ? m[1] : '';
    };
    const parseDate = s => {
        // rss2json renvoie « 2025-12-14 09:30:00 » en heure UTC
        const d = new Date(String(s || '').replace(' ', 'T') + (String(s).includes('Z') ? '' : 'Z'));
        return isNaN(d) ? 0 : d.getTime();
    };
    const ago = t => {
        const m = Math.round((Date.now() - t) / 60000);
        if (m < 1) return "à l'instant";
        if (m < 60) return `il y a ${m} min`;
        const h = Math.round(m / 60);
        if (h < 24) return `il y a ${h} h`;
        const d = Math.round(h / 24);
        if (d < 7) return `il y a ${d} j`;
        return new Date(t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
    };
    const el = (tag, cls, text) => {
        const n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text != null) n.textContent = text;
        return n;
    };

    /* ── récupération ── */
    async function loadFeed(f) {
        const r = await fetch(API + encodeURIComponent(f.url));
        const j = await r.json();
        if (j.status !== 'ok') throw new Error(j.message || 'flux indisponible');
        return (j.items || []).map(it => ({
            cat: f.cat,
            source: f.name,
            title: decode(it.title),
            link: safeUrl(it.link),
            date: parseDate(it.pubDate),
            img: safeUrl(it.thumbnail) ||
                 safeUrl(it.enclosure && /image/i.test(it.enclosure.type || 'image') ? it.enclosure.link : '') ||
                 safeUrl(firstImg(it.description)) || safeUrl(firstImg(it.content)),
        })).filter(it => it.title && it.link);
    }

    async function load() {
        try {
            const c = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
            if (c && Date.now() - c.at < CACHE_TTL && c.items && c.items.length) {
                items = c.items; fetchedAt = c.at; render(); return;
            }
        } catch (e) { /* cache illisible : on recharge */ }

        const res = await Promise.allSettled(FEEDS.map(loadFeed));
        const seen = new Set();
        items = res.flatMap(r => r.status === 'fulfilled' ? r.value : [])
                   .filter(it => !seen.has(it.link) && seen.add(it.link))
                   .sort((a, b) => b.date - a.date);
        fetchedAt = Date.now();
        if (items.length) {
            try { localStorage.setItem(CACHE_KEY, JSON.stringify({ at: fetchedAt, items })); } catch (e) {}
        }
        render();
    }

    /* ── affichage ── */
    // Les sources sont prises à tour de rôle (la plus récente de chacune, puis la suivante…)
    // pour qu'un site qui publie beaucoup ne cache pas les autres. Le résultat est ensuite trié par date.
    function pick(cat) {
        const all = cat === 'all';
        const cap = all ? MAX_PER_SOURCE_ALL : MAX_PER_SOURCE_CAT;
        const max = all ? MAX_ALL : MAX_CAT;
        const bySource = {};
        items.filter(it => all || it.cat === cat)
             .forEach(it => (bySource[it.source] = bySource[it.source] || []).push(it));
        const queues = Object.values(bySource);
        const out = [];
        for (let round = 0; round < cap && out.length < max; round++) {
            for (const q of queues) {
                if (q[round] && out.length < max) out.push(q[round]);
            }
        }
        return out.sort((a, b) => b.date - a.date);
    }

    function card(it) {
        const a = el('a', 'vf-card vf-' + it.cat);
        a.href = it.link; a.target = '_blank'; a.rel = 'noopener noreferrer';

        const thumb = el('div', 'vf-thumb');
        const ph = el('span', 'vf-ph', it.source);   // affiché si pas d'image
        thumb.appendChild(ph);
        if (it.img) {
            const img = el('img');
            img.src = it.img; img.alt = ''; img.loading = 'lazy'; img.referrerPolicy = 'no-referrer';
            img.onerror = () => img.remove();
            thumb.appendChild(img);
        }
        a.appendChild(thumb);

        const body = el('div', 'vf-body');
        const meta = el('div', 'vf-meta');
        meta.appendChild(el('span', 'vf-cat', CAT_LABEL[it.cat]));
        meta.appendChild(el('span', 'vf-src', `${it.source}${it.date ? ' · ' + ago(it.date) : ''}`));
        body.appendChild(meta);
        body.appendChild(el('h3', 'vf-title', it.title));
        a.appendChild(body);
        return a;
    }

    function render() {
        grid.textContent = '';
        const list = pick(current);
        if (!list.length) {
            const msg = el('div', 'vf-msg', items.length
                ? 'Aucune actu dans cette catégorie pour le moment.'
                : "Impossible de charger les actus pour l'instant. Réessaie dans un moment.");
            grid.appendChild(msg);
        } else {
            list.forEach(it => grid.appendChild(card(it)));
        }
        const names = FEEDS.filter(f => current === 'all' || f.cat === current).map(f => f.name).join(', ');
        foot.textContent = `Sources : ${names}${fetchedAt ? ' · mis à jour ' + ago(fetchedAt) : ''}`;
    }

    tabs.forEach(t => t.addEventListener('click', () => {
        current = t.dataset.cat;
        tabs.forEach(b => { const on = b === t; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on); });
        render();
    }));

    // on ne charge le fil que quand la section approche de l'écran
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(es => {
            if (es.some(e => e.isIntersecting)) { io.disconnect(); load(); }
        }, { rootMargin: '600px' });
        io.observe(root);
    } else {
        load();
    }
})();
