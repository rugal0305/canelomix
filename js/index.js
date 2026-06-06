// =========================================================================
// LÓGICA ESPECÍFICA DE LA PÁGINA DE INICIO CANELO MIX (index.html)
// =========================================================================

let currentViewerPage = 1; // Página activa de la carta física (1, 2 o 3)

// Estado del zoom para el visor a pantalla completa
let zoomScale = 1.0;
const ZOOM_STEP = 0.25;
const MAX_ZOOM = 3.0;
const MIN_ZOOM = 1.0;

// Elementos del DOM
const DOM = {
    // Navbar
    header: document.querySelector(".navbar-header"),
    mobileMenuBtn: document.getElementById("mobile-menu-toggle-btn"),
    mobileMenuDropdown: document.getElementById("mobile-dropdown-menu"),
    logoLink: document.getElementById("nav-logo-link"),
    waBtns: document.querySelectorAll(".nav-wa-btn"),
    callBtn: document.getElementById("call-direct-btn"),
    
    // Menú Físico (PDF Slider)
    physicalImg: document.getElementById("physical-menu-img"),
    viewerPrevBtn: document.getElementById("viewer-prev-btn"),
    viewerNextBtn: document.getElementById("viewer-next-btn"),
    viewerIndicator: document.getElementById("viewer-page-indicator"),
    openFullscreenBtn: document.getElementById("open-fullscreen-btn"),
    
    // Modal Fullscreen
    modal: document.getElementById("fullscreen-menu-modal"),
    modalImg: document.getElementById("fullscreen-modal-img"),
    modalCloseBtn: document.getElementById("close-fullscreen-btn"),
    modalRotateBtn: document.getElementById("rotate-fullscreen-btn"),
    modalZoomInBtn: document.getElementById("modal-zoom-in-btn"),
    modalZoomOutBtn: document.getElementById("modal-zoom-out-btn"),
    modalZoomIndicator: document.getElementById("modal-zoom-indicator"),
    modalPrevBtn: document.getElementById("modal-prev-btn"),
    modalNextBtn: document.getElementById("modal-next-btn"),
    modalFooterPrevBtn: document.getElementById("modal-footer-prev-btn"),
    modalFooterNextBtn: document.getElementById("modal-footer-next-btn"),
    modalIndicator: document.getElementById("modal-page-indicator"),
    
    // Formulario de Contacto General
    contactForm: document.getElementById("general-contact-form"),
    businessHoursText: document.getElementById("business-hours-text"),
    socialBadgesContainer: document.getElementById("social-badges-container"),
    googleMapsBtn: document.getElementById("google-maps-btn"),
    themeToggleBtn: document.getElementById("theme-toggle-btn"),
    themeToggleIcon: document.getElementById("theme-toggle-icon")
};

// =========================================================================
// INICIALIZACIÓN
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
    // Inicializar tema antes de renderizar
    initTheme();

    // Inicializar iconos Lucide
    if (window.lucide) {
        window.lucide.createIcons();
    }

    // 1. Cargar Configuración del negocio
    loadBusinessSettings();

    // 2. Sincronizar badges de carrito local
    updateLandingCartBadges();

    // 3. Agregar listeners para eventos
    setupEventListeners();

    // 4. Inicializar animaciones de scroll
    initScrollReveal();

    // 5. Inicializar desplazamiento horizontal drag en el visor de carta
    initMenuDragScroll();

    // 6. Inicializar desplazamiento y zoom en el visor de pantalla completa
    initModalDragScroll();
});

// Carga las variables de CONFIG a los elementos correspondientes del DOM
function loadBusinessSettings() {
    const config = window.CONFIG || {
        businessName: "Canelo Mix",
        whatsappPhone: "573023241312",
        phoneCall: "+57 302 324 1312",
        businessHours: "Todos los días, 4:00 p.m. - 12:00 a.m.",
        address: "Montería, Colombia",
        instagramUrl: "https://instagram.com/canelomix",
        tiktokUrl: "https://tiktok.com/@canelomix",
        facebookUrl: "https://facebook.com/canelomix"
    };
    
    // Título en el navbar y slogan
    if (DOM.logoLink) DOM.logoLink.setAttribute("aria-label", config.businessName);
    
    // Links de WhatsApp (reemplazar urls dinámicamente)
    const welcomeMsg = `¡Hola Canelo Mix! Quisiera hacer una consulta o realizar un pedido.`;
    const encodedWelcomeMsg = encodeURIComponent(welcomeMsg);
    const waUrl = `https://wa.me/${config.whatsappPhone}?text=${encodedWelcomeMsg}`;
    
    DOM.waBtns.forEach(btn => btn.setAttribute("href", waUrl));
    
    // Teléfono
    if (DOM.callBtn) DOM.callBtn.setAttribute("href", `tel:${config.phoneCall.replace(/\s/g, "")}`);
    if (DOM.businessHoursText) DOM.businessHoursText.textContent = config.businessHours;

    // Google Maps
    if (DOM.googleMapsBtn && config.googleMapsUrl) {
        DOM.googleMapsBtn.setAttribute("href", config.googleMapsUrl);
    }

    // Generar enlaces de redes sociales en el footer
    let socialHTML = "";
    if (config.instagramUrl) socialHTML += `<a href="${config.instagramUrl}" target="_blank" rel="noreferrer" class="social-badge">Instagram</a>`;
    if (config.tiktokUrl) socialHTML += `<a href="${config.tiktokUrl}" target="_blank" rel="noreferrer" class="social-badge">TikTok</a>`;
    if (config.facebookUrl) socialHTML += `<a href="${config.facebookUrl}" target="_blank" rel="noreferrer" class="social-badge">Facebook</a>`;
    if (config.youtubeUrl) socialHTML += `<a href="${config.youtubeUrl}" target="_blank" rel="noreferrer" class="social-badge">YouTube</a>`;
    socialHTML += `<a href="${waUrl}" target="_blank" rel="noreferrer" class="social-badge">WhatsApp</a>`;
    
    if (DOM.socialBadgesContainer) {
        DOM.socialBadgesContainer.innerHTML = socialHTML;
    }
}

// Sincroniza las insignias de carrito en index.html consultando localStorage
function updateLandingCartBadges() {
    const saved = localStorage.getItem("canelomix_cart");
    let count = 0;
    if (saved) {
        try {
            const cartItems = JSON.parse(saved);
            count = cartItems.reduce((sum, item) => sum + item.qty, 0);
        } catch (e) {
            count = 0;
        }
    }
    
    const navCartBadge = document.getElementById("cart-nav-badge");
    const floatingCartBadge = document.getElementById("cart-floating-badge");
    const floatingCartTrigger = document.getElementById("floating-cart-trigger");

    if (navCartBadge) {
        navCartBadge.textContent = count;
        navCartBadge.style.display = count > 0 ? "grid" : "none";
    }

    if (floatingCartBadge) {
        floatingCartBadge.textContent = count;
    }

    if (floatingCartTrigger) {
        floatingCartTrigger.style.display = count > 0 ? "flex" : "none";
    }
}

// =========================================================================
// ACCIONES DE CARTA ORIGINAL (VISOR DE CARTA FÍSICA CON 3 IMÁGENES)
// =========================================================================

function getMenuImagePath(pageNumber) {
    // page 1 -> assets/canelomixcarta.png
    // page 2 -> assets/canelomixcarta2.png
    // page 3 -> assets/canelomixcarta3.png
    const suffix = pageNumber === 1 ? "" : pageNumber;
    return `assets/canelomixcarta${suffix}.png`;
}

function updateViewerImage() {
    if (!DOM.physicalImg) return;
    DOM.physicalImg.style.opacity = "0";
    
    setTimeout(() => {
        DOM.physicalImg.setAttribute("src", getMenuImagePath(currentViewerPage));
        DOM.physicalImg.setAttribute("alt", `Carta página ${currentViewerPage}`);
        if (DOM.viewerIndicator) DOM.viewerIndicator.textContent = `Página ${currentViewerPage} de 3`;
        DOM.physicalImg.style.opacity = "1";
    }, 200);
}

function updateModalImage() {
    if (!DOM.modalImg) return;
    DOM.modalImg.style.opacity = "0";
    resetZoom();
    
    setTimeout(() => {
        DOM.modalImg.setAttribute("src", getMenuImagePath(currentViewerPage));
        DOM.modalImg.setAttribute("alt", `Carta página completa ${currentViewerPage}`);
        if (DOM.modalIndicator) DOM.modalIndicator.textContent = `Página ${currentViewerPage} de 3`;
        DOM.modalImg.style.opacity = "1";
    }, 200);
}

function handleViewerNext() {
    currentViewerPage = currentViewerPage === 3 ? 1 : currentViewerPage + 1;
    updateViewerImage();
    if (DOM.modal && DOM.modal.classList.contains("active")) {
        updateModalImage();
    }
}

function handleViewerPrev() {
    currentViewerPage = currentViewerPage === 1 ? 3 : currentViewerPage - 1;
    updateViewerImage();
    if (DOM.modal && DOM.modal.classList.contains("active")) {
        updateModalImage();
    }
}

function openFullscreenModal() {
    if (!DOM.modal) return;
    DOM.modal.classList.add("active");
    DOM.modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; // Desactivar scroll del fondo
    updateModalImage();
}

function closeFullscreenModal() {
    if (!DOM.modal) return;
    DOM.modal.classList.remove("active");
    DOM.modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = ""; // Restaurar scroll del fondo
    resetZoom();
    
    // Restaurar modo horizontal si estaba activo al cerrar
    if (isModalLandscape) {
        toggleModalLandscape();
    }
}

let isModalLandscape = false;

function toggleModalLandscape() {
    if (!DOM.modal) return;
    isModalLandscape = !isModalLandscape;
    const rotateBtn = DOM.modalRotateBtn;
    
    if (isModalLandscape) {
        // Intentar Screen Orientation API
        if (screen.orientation && screen.orientation.lock) {
            DOM.modal.requestFullscreen().then(() => {
                screen.orientation.lock('landscape').catch(err => {
                    console.log("No se pudo bloquear la orientación:", err);
                });
            }).catch(err => {
                console.log("No se pudo iniciar pantalla completa para orientación:", err);
            });
        }
        
        DOM.modal.classList.add("mobile-landscape-menu");
        if (rotateBtn) {
            rotateBtn.innerHTML = `<i data-lucide="rotate-ccw" class="icon-inline"></i> <span>Girar Vertical</span>`;
            if (window.lucide) window.lucide.createIcons();
        }
    } else {
        if (screen.orientation && screen.orientation.unlock) {
            try {
                screen.orientation.unlock();
            } catch(e) {}
        }
        if (document.fullscreenElement) {
            try {
                document.exitFullscreen();
            } catch(e) {}
        }
        
        DOM.modal.classList.remove("mobile-landscape-menu");
        if (rotateBtn) {
            rotateBtn.innerHTML = `<i data-lucide="rotate-cw" class="icon-inline"></i> <span>Girar Carta</span>`;
            if (window.lucide) window.lucide.createIcons();
        }
    }
}

// Procesa el formulario de contacto general para abrir un canal de chat directo
function submitGeneralContact(e) {
    e.preventDefault();
    const config = window.CONFIG || { businessName: "Canelo Mix", whatsappPhone: "573023241312" };
    const name = document.getElementById("contact-name").value.trim();
    const phone = document.getElementById("contact-phone").value.trim();
    const requestMessage = document.getElementById("contact-message").value.trim();

    let text = `🔥 *CONSULTA / PEDIDO - ${config.businessName}* 🔥\n\n`;
    text += `Hola, mi nombre es *${name}*.\n`;
    text += `Mi número de contacto es: *${phone}*.\n\n`;
    text += `*Detalle de la consulta:*\n${requestMessage}\n\n`;
    text += `Quedo atento(a) a su respuesta.`;

    const finalUrl = `https://wa.me/${config.whatsappPhone}?text=${encodeURIComponent(text)}`;
    window.open(finalUrl, "_blank");
    
    if (DOM.contactForm) DOM.contactForm.reset();
}

// =========================================================================
// EVENTOS Y LISTENERS
// =========================================================================
function setupEventListeners() {
    // Tema claro / oscuro
    if (DOM.themeToggleBtn) {
        DOM.themeToggleBtn.addEventListener("click", toggleTheme);
    }

    // 1. Control del menú responsivo móvil (Hamburger)
    if (DOM.mobileMenuBtn && DOM.header) {
        DOM.mobileMenuBtn.addEventListener("click", () => {
            DOM.header.classList.toggle("mobile-open");
        });
    }

    // Cerrar menú móvil al hacer clic en un enlace de navegación
    const navLinks = document.querySelectorAll(".mobile-nav-link, .mobile-dropdown-menu .btn");
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (DOM.header) DOM.header.classList.remove("mobile-open");
        });
    });

    // 2. Lógica de Paginación y Modales de Carta Física
    if (DOM.viewerPrevBtn) DOM.viewerPrevBtn.addEventListener("click", handleViewerPrev);
    if (DOM.viewerNextBtn) DOM.viewerNextBtn.addEventListener("click", handleViewerNext);
    if (DOM.openFullscreenBtn) DOM.openFullscreenBtn.addEventListener("click", openFullscreenModal);
    
    if (DOM.modalCloseBtn) DOM.modalCloseBtn.addEventListener("click", closeFullscreenModal);
    if (DOM.modalRotateBtn) {
        DOM.modalRotateBtn.addEventListener("click", toggleModalLandscape);
    }
    if (DOM.modalZoomInBtn) DOM.modalZoomInBtn.addEventListener("click", zoomIn);
    if (DOM.modalZoomOutBtn) DOM.modalZoomOutBtn.addEventListener("click", zoomOut);
    if (DOM.modalPrevBtn) DOM.modalPrevBtn.addEventListener("click", handleViewerPrev);
    if (DOM.modalNextBtn) DOM.modalNextBtn.addEventListener("click", handleViewerNext);
    if (DOM.modalFooterPrevBtn) DOM.modalFooterPrevBtn.addEventListener("click", handleViewerPrev);
    if (DOM.modalFooterNextBtn) DOM.modalFooterNextBtn.addEventListener("click", handleViewerNext);

    // Cerrar modal al hacer clic en el backdrop
    if (DOM.modal) {
        DOM.modal.addEventListener("click", (e) => {
            if (e.target === DOM.modal || e.target.classList.contains("fullscreen-modal-body")) {
                closeFullscreenModal();
            }
        });
    }

    // Atajos de teclado en el modal
    document.addEventListener("keydown", (e) => {
        if (DOM.modal && DOM.modal.classList.contains("active")) {
            if (e.key === "Escape") closeFullscreenModal();
            if (e.key === "ArrowRight") handleViewerNext();
            if (e.key === "ArrowLeft") handleViewerPrev();
            if (e.key === "+" || e.key === "=") zoomIn();
            if (e.key === "-") zoomOut();
        }
    });

    // 3. Envío de formulario de consulta general
    if (DOM.contactForm) {
        DOM.contactForm.addEventListener("submit", submitGeneralContact);
    }
}

// =========================================================================
// ANIMACIÓN DE ELEMENTOS CON SCROLL (Intersection Observer)
// =========================================================================
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    const elementsToReveal = document.querySelectorAll(".scroll-reveal, section, footer");
    elementsToReveal.forEach(el => {
        if (!el.classList.contains("scroll-reveal")) {
            el.classList.add("scroll-reveal");
        }
        observer.observe(el);
    });
}

// =========================================================================
// DESPLAZAMIENTO HORIZONTAL DRAG EN EL VISOR DE CARTA FÍSICA
// =========================================================================
function initMenuDragScroll() {
    const scroller = document.getElementById("menu-drag-scroll");
    if (!scroller) return;

    let isDragging = false;
    let startX = 0;
    let scrollStartX = 0;
    let dragMoved = false;

    // --- MOUSE EVENTS (desktop) ---
    scroller.addEventListener("mousedown", (e) => {
        isDragging = true;
        dragMoved = false;
        startX = e.clientX;
        scrollStartX = scroller.scrollLeft;
        scroller.classList.add("is-dragging");
        // Prevent text selection while dragging
        e.preventDefault();
    });

    document.addEventListener("mousemove", (e) => {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        if (Math.abs(dx) > 3) dragMoved = true;
        scroller.scrollLeft = scrollStartX - dx;
    });

    document.addEventListener("mouseup", () => {
        if (!isDragging) return;
        isDragging = false;
        scroller.classList.remove("is-dragging");
    });

    // Prevent click from firing if user dragged
    scroller.addEventListener("click", (e) => {
        if (dragMoved) {
            e.preventDefault();
            e.stopPropagation();
        }
    });

    // --- TOUCH EVENTS (mobile) ---
    let touchStartX = 0;
    let touchScrollStartX = 0;

    scroller.addEventListener("touchstart", (e) => {
        touchStartX = e.touches[0].clientX;
        touchScrollStartX = scroller.scrollLeft;
    }, { passive: true });

    scroller.addEventListener("touchmove", (e) => {
        const dx = e.touches[0].clientX - touchStartX;
        scroller.scrollLeft = touchScrollStartX - dx;
        const dy = e.touches[0].clientY - (e.touches[0].screenY - e.touches[0].clientY);
        if (Math.abs(dx) > Math.abs(dy || 0)) {
            // Allow browser to handle horizontal, prevent native scroll conflict
        }
    }, { passive: true });
}

// =========================================================================
// INTERACCIONES DE ZOOM EN EL VISOR MODAL A PANTALLA COMPLETA
// =========================================================================

function applyZoom() {
    const modalImg = DOM.modalImg;
    const container = DOM.modal ? DOM.modal.querySelector(".fullscreen-modal-image-container") : null;
    const zoomIndicator = DOM.modalZoomIndicator;
    
    if (!modalImg || !container) return;
    
    if (zoomIndicator) {
        zoomIndicator.textContent = `${Math.round(zoomScale * 100)}%`;
    }
    
    container.style.setProperty('--zoom-factor', zoomScale);
    
    if (zoomScale === 1.0) {
        modalImg.classList.remove("is-zoomed");
        container.classList.remove("is-draggable");
        container.scrollLeft = 0;
        container.scrollTop = 0;
    } else {
        modalImg.classList.add("is-zoomed");
        container.classList.add("is-draggable");
    }
}

function zoomIn() {
    if (zoomScale < MAX_ZOOM) {
        zoomScale += ZOOM_STEP;
        applyZoom();
    }
}

function zoomOut() {
    if (zoomScale > MIN_ZOOM) {
        zoomScale -= ZOOM_STEP;
        applyZoom();
    }
}

function resetZoom() {
    zoomScale = 1.0;
    applyZoom();
}

// =========================================================================
// ARRASTRE Y DESPLAZAMIENTO (PAN) EN EL VISOR MODAL A PANTALLA COMPLETA
// =========================================================================
function initModalDragScroll() {
    const scroller = DOM.modal ? DOM.modal.querySelector(".fullscreen-modal-image-container") : null;
    if (!scroller) return;

    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let scrollStartX = 0;
    let scrollStartY = 0;
    let dragMoved = false;

    // --- EVENTOS DE MOUSE ---
    scroller.addEventListener("mousedown", (e) => {
        // Solo arrastrar si estamos en modo zoom
        if (zoomScale === 1.0) return;
        
        isDragging = true;
        dragMoved = false;
        startX = e.clientX;
        startY = e.clientY;
        scrollStartX = scroller.scrollLeft;
        scrollStartY = scroller.scrollTop;
        scroller.classList.add("is-dragging");
        e.preventDefault(); // Evitar selección de texto
    });

    document.addEventListener("mousemove", (e) => {
        if (!isDragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) dragMoved = true;
        
        // Si la pantalla móvil está rotada en modo horizontal portrait
        const isRotated = isModalLandscape && window.matchMedia("(orientation: portrait)").matches;
        if (isRotated) {
            // Rotación 90 grados: el movimiento Y del mouse desplaza el scroll horizontal,
            // y el movimiento X desplaza el scroll vertical.
            scroller.scrollLeft = scrollStartX + dy;
            scroller.scrollTop = scrollStartY + dx;
        } else {
            scroller.scrollLeft = scrollStartX - dx;
            scroller.scrollTop = scrollStartY - dy;
        }
    });

    document.addEventListener("mouseup", () => {
        if (!isDragging) return;
        isDragging = false;
        scroller.classList.remove("is-dragging");
    });

    // Evitar que haga clic en el fondo del modal si se arrastró
    scroller.addEventListener("click", (e) => {
        if (dragMoved) {
            e.preventDefault();
            e.stopPropagation();
        }
    });

    // --- EVENTOS TÁCTILES (móvil) ---
    let touchStartX = 0;
    let touchStartY = 0;
    let touchScrollStartX = 0;
    let touchScrollStartY = 0;

    scroller.addEventListener("touchstart", (e) => {
        if (zoomScale === 1.0 || e.touches.length > 1) return;
        
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchScrollStartX = scroller.scrollLeft;
        touchScrollStartY = scroller.scrollTop;
    }, { passive: true });

    scroller.addEventListener("touchmove", (e) => {
        if (zoomScale === 1.0 || e.touches.length > 1) return;
        
        const dx = e.touches[0].clientX - touchStartX;
        const dy = e.touches[0].clientY - touchStartY;
        
        // Si la pantalla móvil está rotada en modo horizontal portrait
        const isRotated = isModalLandscape && window.matchMedia("(orientation: portrait)").matches;
        if (isRotated) {
            scroller.scrollLeft = touchScrollStartX + dy;
            scroller.scrollTop = touchScrollStartY + dx;
        } else {
            scroller.scrollLeft = touchScrollStartX - dx;
            scroller.scrollTop = touchScrollStartY - dy;
        }
    }, { passive: true });
}

// =========================================================================
// GESTIÓN DE TEMA (CLARO / OSCURO)
// =========================================================================
function initTheme() {
    const currentTheme = localStorage.getItem("theme") || "light";
    if (currentTheme === "dark") {
        document.documentElement.classList.add("dark-theme");
        document.body.classList.add("dark-theme");
        if (DOM.themeToggleIcon) {
            DOM.themeToggleIcon.setAttribute("data-lucide", "sun");
        }
    } else {
        document.documentElement.classList.remove("dark-theme");
        document.body.classList.remove("dark-theme");
        if (DOM.themeToggleIcon) {
            DOM.themeToggleIcon.setAttribute("data-lucide", "moon");
        }
    }
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

function toggleTheme() {
    const isDark = document.documentElement.classList.contains("dark-theme");
    if (isDark) {
        document.documentElement.classList.remove("dark-theme");
        document.body.classList.remove("dark-theme");
        localStorage.setItem("theme", "light");
        if (DOM.themeToggleIcon) {
            DOM.themeToggleIcon.setAttribute("data-lucide", "moon");
        }
    } else {
        document.documentElement.classList.add("dark-theme");
        document.body.classList.add("dark-theme");
        localStorage.setItem("theme", "dark");
        if (DOM.themeToggleIcon) {
            DOM.themeToggleIcon.setAttribute("data-lucide", "sun");
        }
    }
    if (window.lucide) {
        window.lucide.createIcons();
    }
}
