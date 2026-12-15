(function () {
  'use strict';
  var KEY = 'dode_loading';

  /* ── Résout un chemin relatif en URL absolue (file:// safe) ── */
  function resolveUrl(path) {
    if (!path) return path;
    var a = document.createElement('a');
    a.href = path;
    return a.href;
  }

  /* ── Appelé par les pages source au clic ── */
  window.navigateWithLoading = function (dest, params) {
    /* Résout tous les chemins relatifs depuis la page source */
    if (params.bg)      params.bg      = resolveUrl(params.bg);
    if (params.vehicle) params.vehicle = resolveUrl(params.vehicle);
    params.ts = Date.now();
    try { sessionStorage.setItem(KEY, JSON.stringify(params)); } catch (e) {}
    window.location.href = dest;
  };

  /* ── CSS injecté sur la page de destination ── */
  var CSS = [
    '#dode-lo{position:fixed;inset:0;z-index:99999;background-color:rgba(5,0,20,.97);background-size:cover;background-position:center;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(16px,3vh,32px);padding:clamp(24px,5vw,80px);font-family:"Press Start 2P","Public Pixel",monospace;transition:opacity .5s;}',
    '#dode-lo .dlo-header{display:flex;flex-direction:column;align-items:center;gap:10px;}',
    '#dode-lo .dlo-dots{width:15px;height:15px;border-radius:50%;animation:dlo-dots 1s infinite linear alternate;}',
    '@keyframes dlo-dots{0%{box-shadow:20px 0 #fff,-20px 0 rgba(255,255,255,.12);background:#fff;}33%{box-shadow:20px 0 #fff,-20px 0 rgba(255,255,255,.12);background:rgba(255,255,255,.12);}66%{box-shadow:20px 0 rgba(255,255,255,.12),-20px 0 #fff;background:rgba(255,255,255,.12);}100%{box-shadow:20px 0 rgba(255,255,255,.12),-20px 0 #fff;background:#fff;}}',
    '#dode-lo .dlo-vehicle{width:100px;height:100px;object-fit:contain;animation:dlo-float 1s infinite linear alternate;}',
    '@keyframes dlo-float{0%,100%{transform:translateY(0);}50%{transform:translateY(-5px);}}',
    '#dode-lo .dlo-title{color:#fff;font-size:clamp(18px,3.5vw,30px);text-align:center;text-shadow:2px 2px 0 #000;margin:0;}',
    '#dode-lo .dlo-title--small{font-size:clamp(11px,1.8vw,15px);}',
    '#dode-lo .dlo-bar-area{display:flex;flex-direction:column;align-items:center;gap:8px;width:100%;}',
    '#dode-lo .dlo-bar-track{width:min(600px,88vw);border-radius:6px;overflow:hidden;height:clamp(18px,2.5vh,26px);}',
    '#dode-lo .dlo-bar-fill{height:100%;width:0;border-radius:6px;transition:width .05s linear;}',
    '#dode-lo .dlo-pins{display:flex;justify-content:space-between;width:min(600px,88vw);}',
    '#dode-lo .dlo-pin-group{display:flex;flex-direction:column;gap:3px;}',
    '#dode-lo .dlo-pin-group:last-child{text-align:right;}',
    '#dode-lo .dlo-pin-txt{color:#fff;font-size:clamp(8px,1.2vw,11px);text-shadow:1px 1px 0 #000;margin:0;}',
    '#dode-lo .dlo-pin-time{color:#fff;font-size:clamp(7px,1vw,10px);letter-spacing:2px;margin:0;opacity:.75;}',
    '#dode-lo .dlo-loading-txt{color:rgba(255,255,255,.65);font-size:clamp(8px,1.5vw,12px);letter-spacing:2px;margin:0;}'
  ].join('');

  /* ── Détection au chargement de la page de destination ── */
  document.addEventListener('DOMContentLoaded', function () {
    var raw;
    try { raw = sessionStorage.getItem(KEY); } catch (e) {}
    if (!raw) return;
    var p;
    try { p = JSON.parse(raw); } catch (e) { return; }
    try { sessionStorage.removeItem(KEY); } catch (e) {}

    /* Pas de loading sur un retour arrière, ni pour un vieux clic resté en mémoire */
    var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    if (nav && nav.type === 'back_forward') return;
    if (p.ts && Date.now() - p.ts > 60000) return;

    /* Injecte la font si absente */
    var hasFont = document.querySelector('link[href*="Press+Start"]') ||
                  document.querySelector('link[href*="Public+Pixel"]') ||
                  document.querySelector('link[href*="cdnfonts"]');
    if (!hasFont) {
      var lnk = document.createElement('link');
      lnk.rel = 'stylesheet';
      lnk.href = 'https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap';
      document.head.appendChild(lnk);
    }

    /* Injecte le CSS */
    var styleEl = document.createElement('style');
    styleEl.textContent = CSS;
    document.head.appendChild(styleEl);

    var hasPins    = !!(p.from && p.to);
    var hasVehicle = !!p.vehicle;

    /* Rien de significatif → pas d'overlay */
    if (!hasVehicle && !hasPins && !p.bg && !p.title) return;

    /* Construit l'overlay */
    var ov = document.createElement('div');
    ov.id = 'dode-lo';
    if (p.bg) {
      ov.style.backgroundImage    = "url('" + p.bg + "')";
      ov.style.backgroundSize     = 'cover';
      ov.style.backgroundPosition = 'center';
    }

    var html = '';
    if (hasVehicle) {
      html += '<img class="dlo-vehicle" src="' + p.vehicle + '" alt="">';
      html += '<div class="dlo-header"><div class="dlo-dots"></div></div>';
    }
    html += '<h1 class="dlo-title' + (hasVehicle ? ' dlo-title--small' : '') + '">' + (p.title || 'Loading...') + '</h1>';
    html += '<div class="dlo-bar-area">';
    html += '<div class="dlo-bar-track" style="background:' + (p.barBg || '#2d0c28') + '">';
    html += '<div class="dlo-bar-fill" id="dode-lo-fill" style="background:' + (p.barColor || '#a855f7') + '"></div>';
    html += '</div>';
    if (hasPins) {
      html += '<div class="dlo-pins">';
      html += '<div class="dlo-pin-group"><p class="dlo-pin-txt">' + p.from + '</p>' + (p.dep ? '<p class="dlo-pin-time">' + p.dep + '</p>' : '') + '</div>';
      html += '<div class="dlo-pin-group"><p class="dlo-pin-txt">' + p.to   + '</p>' + (p.arr ? '<p class="dlo-pin-time">' + p.arr + '</p>' : '') + '</div>';
      html += '</div>';
    } else {
      html += '<p class="dlo-loading-txt">Loading...</p>';
    }
    html += '</div>';

    ov.innerHTML = html;
    document.body.appendChild(ov);

    /* Anime la barre */
    var fill  = document.getElementById('dode-lo-fill');
    function removeOverlay() {
      clearInterval(iv);
      if (ov.parentNode) ov.parentNode.removeChild(ov);
      if (styleEl.parentNode) styleEl.parentNode.removeChild(styleEl);
    }
    /* Avancement calculé sur l'heure réelle : continue même si l'onglet est en arrière-plan */
    var duration = (p.speed || 30) * 100;
    var start = Date.now();
    var iv = setInterval(function () {
      var w = Math.min(100, (Date.now() - start) / duration * 100);
      fill.style.width = w + '%';
      if (w >= 100) {
        clearInterval(iv);
        ov.style.opacity = '0';
        setTimeout(removeOverlay, 500);
      }
    }, 30);
    /* Page quittée pendant le loading : on l'enlève, pour ne pas le revoir avec la flèche retour */
    window.addEventListener('pagehide', removeOverlay);
  });
})();
