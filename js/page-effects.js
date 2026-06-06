// =========================================================================
// CANELO MIX — EFECTOS VISUALES COMPARTIDOS (page-effects.js)
// =========================================================================

(function () {
    'use strict';

    // ── Textos rotativos del loader ──
    var LOADING_MSGS = [
        'Preparando el sabor... 🔥',
        'Asando la carne... 🥩',
        'Poniendo el queso... 🧀',
        'Casi listo... ¡aguanta! 🍔',
        'Calentando el fogón... 🌶️'
    ];
    var msgIndex = 0;
    var msgInterval = null;

    // ── Construir el HTML del loader ──
    function buildLoader() {
        var el = document.createElement('div');
        el.id = 'page-loader';
        el.setAttribute('aria-label', 'Cargando página');
        el.setAttribute('role', 'status');
        el.innerHTML =
            '<div class="loader-center">' +
                '<div class="loader-burger-wrapper">' +
                    '<div class="loader-ring-outer"></div>' +
                    '<div class="loader-ring-inner"></div>' +
                    '<div class="loader-halo"></div>' +
                    '<img src="assets/burger-loader.png" alt="Hamburguesa" class="loader-burger-img" ' +
                         'onerror="this.outerHTML=\'<div style=\\\'font-size:90px;line-height:1;font-family:&quot;Noto Color Emoji&quot;,serif;\\\'>🍔</div>\'">' +
                '</div>' +
                '<div class="loader-brand">Canelo<span>Mix</span></div>' +
                '<div class="loader-bar-wrap"><div class="loader-bar" id="loader-bar-fill"></div></div>' +
                '<div class="loader-status" id="loader-status-text">Preparando el sabor... 🔥</div>' +
                '<div class="loader-dots"><span></span><span></span><span></span></div>' +
            '</div>';
        return el;
    }

    // ── Crear e insertar el loader (VISIBLE por defecto en cada carga) ──
    var loader = document.getElementById('page-loader');
    if (!loader) {
        loader = buildLoader();
        // NO añadimos loader-hidden → aparece en cada carga/recarga
        if (document.body) {
            document.body.insertBefore(loader, document.body.firstChild);
        } else {
            document.addEventListener('DOMContentLoaded', function () {
                document.body.insertBefore(loader, document.body.firstChild);
            });
        }
    }

    // ── Rotar mensajes de estado ──
    function startMsgRotation() {
        var el = document.getElementById('loader-status-text');
        if (!el) return;
        msgIndex = 0;
        el.textContent = LOADING_MSGS[0];
        if (msgInterval) clearInterval(msgInterval);
        msgInterval = setInterval(function () {
            msgIndex = (msgIndex + 1) % LOADING_MSGS.length;
            var statusEl = document.getElementById('loader-status-text');
            if (statusEl) statusEl.textContent = LOADING_MSGS[msgIndex];
        }, 800);
    }

    function stopMsgRotation() {
        if (msgInterval) { clearInterval(msgInterval); msgInterval = null; }
    }

    // ── Reiniciar barra de progreso ──
    function resetBar() {
        var bar = document.getElementById('loader-bar-fill');
        if (!bar) return;
        bar.style.animation = 'none';
        bar.offsetHeight; // forzar reflow
        bar.style.animation = '';
    }

    // ── Mostrar loader ──
    function showLoader() {
        resetBar();
        startMsgRotation();
        loader.classList.remove('loader-hidden');
    }

    // ── Ocultar loader con fade ──
    function hideLoader() {
        stopMsgRotation();
        loader.classList.add('loader-hidden');
        // Aplicar animación de entrada SOLO a elementos no-fixed
        // (NO al body: transform en el body rompe position:fixed en navbar/sub-header)
        var mainEl = document.querySelector('main');
        var paginEl = document.getElementById('physical-pagination');
        if (mainEl) {
            mainEl.classList.add('page-enter');
            setTimeout(function() { mainEl.classList.remove('page-enter'); }, 500);
        }
        if (paginEl) {
            paginEl.classList.add('page-enter');
            setTimeout(function() { paginEl.classList.remove('page-enter'); }, 500);
        }
    }

    // ─────────────────────────────────────────────
    // CARGA INICIAL Y RECARGA — mostrar loader siempre
    // Duración mínima garantizada: 2.5 segundos
    // ─────────────────────────────────────────────
    var MIN_SHOW_MS = 2500;
    var pageStartTime = Date.now();

    // Empezamos los mensajes y barra desde ya
    startMsgRotation();

    function scheduleHide() {
        var elapsed = Date.now() - pageStartTime;
        var remaining = Math.max(0, MIN_SHOW_MS - elapsed);
        setTimeout(hideLoader, remaining);
    }

    // Ocultamos cuando la página esté completamente cargada
    if (document.readyState === 'complete') {
        scheduleHide();
    } else {
        window.addEventListener('load', scheduleHide);
    }

    // Seguro: forzar ocultado tras 7s máximo (si 'load' no dispara)
    setTimeout(function () {
        if (!loader.classList.contains('loader-hidden')) {
            hideLoader();
        }
    }, 7000);


    // ─────────────────────────────────────────────
    // NAVEGACIÓN ENTRE PÁGINAS — mostrar loader al hacer click
    // El loader aparece en la página ACTUAL y luego navega (3 segundos)
    // ─────────────────────────────────────────────
    function isInternalPage(href) {
        if (!href) return false;
        if (href.charAt(0) === '#') return false;
        if (href.startsWith('tel:') || href.startsWith('mailto:') || href.startsWith('javascript:')) return false;
        if (href.startsWith('http') && !href.includes(window.location.hostname)) return false;
        return (
            href.includes('carta.html') ||
            href.includes('index.html') ||
            href === './' ||
            href === '/'
        );
    }

    function navigateTo(href) {
        showLoader();
        // Reiniciamos el tiempo para que la nueva página también muestre 2.5s
        setTimeout(function () {
            window.location.href = href;
        }, 3000);
    }

    // Captura en fase de captura (antes de cualquier otro handler)
    document.addEventListener('click', function (e) {
        var link = e.target;
        while (link && link.tagName !== 'A') { link = link.parentElement; }
        if (!link) return;
        if (link.target === '_blank') return;

        var href = link.getAttribute('href');
        if (isInternalPage(href)) {
            e.preventDefault();
            e.stopPropagation();
            navigateTo(href);
        }
    }, true); // ← capture = máxima fiabilidad


    // ─────────────────────────────────────────────
    // SCROLL PROGRESS BAR (barra en la parte superior)
    // ─────────────────────────────────────────────
    var progressBar = document.createElement('div');
    progressBar.id = 'scroll-progress-bar';

    function insertProgressBar() {
        if (!document.getElementById('scroll-progress-bar')) {
            document.body.appendChild(progressBar);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', insertProgressBar);
    } else {
        insertProgressBar();
    }

    window.addEventListener('scroll', function () {
        var scrollTop = window.scrollY || document.documentElement.scrollTop;
        var docHeight = document.documentElement.scrollHeight - window.innerHeight;
        var pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = pct + '%';
    }, { passive: true });


    // ─────────────────────────────────────────────
    // CONFETTI AL AGREGAR AL CARRITO
    // window.spawnConfetti(x, y)
    // ─────────────────────────────────────────────
    var CONFETTI_COLORS = ['#ef4444', '#eab308', '#facc15', '#ffffff', '#f97316', '#fde68a'];

    window.spawnConfetti = function (originX, originY) {
        var count = 26;
        for (var i = 0; i < count; i++) {
            (function () {
                var el = document.createElement('div');
                el.className = 'confetti-particle';
                var angle = (Math.random() * 360) * (Math.PI / 180);
                var dist = 55 + Math.random() * 90;
                var dx = Math.cos(angle) * dist;
                var dy = -(35 + Math.random() * 90);
                var rot = (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 360);
                var dur = 0.65 + Math.random() * 0.7;
                var color = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
                var size = 5 + Math.random() * 7;
                el.style.setProperty('--start-x', (originX - size / 2) + 'px');
                el.style.setProperty('--start-y', (originY - size / 2) + 'px');
                el.style.setProperty('--dx', dx + 'px');
                el.style.setProperty('--dy', dy + 'px');
                el.style.setProperty('--rot', rot + 'deg');
                el.style.setProperty('--duration', dur + 's');
                el.style.backgroundColor = color;
                el.style.width = size + 'px';
                el.style.height = size + 'px';
                el.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
                document.body.appendChild(el);
                setTimeout(function () { if (el.parentNode) el.remove(); }, (dur + 0.2) * 1000);
            })();
        }
    };


    // ─────────────────────────────────────────────
    // EMOJIS FLOTANTES EN EL HERO
    // Se posicionan en la parte SUPERIOR visible del hero (10–65%)
    // ─────────────────────────────────────────────
    var FOOD_EMOJIS = ['🍔', '🍟', '🌭', '🍕', '🧀', '🥓', '🍗', '🌶️', '🥤'];

    function initHeroEmojis() {
        var hero = document.querySelector('.hero-section');
        if (!hero) return;
        if (hero.querySelector('.food-float-emoji')) return; // evitar duplicados

        // Asegurar posicionamiento relativo
        var heroStyle = window.getComputedStyle(hero);
        if (heroStyle.position === 'static') {
            hero.style.position = 'relative';
        }

        for (var i = 0; i < FOOD_EMOJIS.length; i++) {
            var emoji = document.createElement('div');
            emoji.className = 'food-float-emoji';
            emoji.textContent = FOOD_EMOJIS[i];

            // ← POSICIONAMIENTO CORREGIDO: 5–65% del hero (zona visible sin scroll)
            var col = i % 3; // 3 columnas
            var row = Math.floor(i / 3); // 3 filas
            var leftBase = [8, 45, 82][col];   // izquierda, centro, derecha
            var topBase  = [10, 35, 60][row];  // arriba, medio, abajo (todos visibles)

            emoji.style.setProperty('--left',  (leftBase  + (Math.random() * 10 - 5)) + '%');
            emoji.style.setProperty('--top',   (topBase   + (Math.random() * 8  - 4)) + '%');
            emoji.style.setProperty('--size',  (14 + Math.random() * 14) + 'px');
            emoji.style.setProperty('--dur',   (8 + Math.random() * 6) + 's');
            emoji.style.setProperty('--delay', (i * 0.8 + Math.random() * 2) + 's');

            hero.appendChild(emoji);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initHeroEmojis);
    } else {
        initHeroEmojis();
    }

})();
