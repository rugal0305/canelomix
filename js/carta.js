// =========================================================================
// LÓGICA DE LA CARTA INTERACTIVA (carta.html)
// =========================================================================

// State variables
let currentViewMode = 'physical'; // physical or interactive or ai
let currentPhysicalPage = 1;
let activeInteractiveCategory = 'all';
let searchQuery = '';
let cart = [];
let tempSelectedModifiers = [];
let currentEditingItem = null;
let currentEditingQty = 1;
let chatHistory = [];

// Initialize App
window.onload = function() {
    initTheme();
    setupHeaderListeners();
    loadBusinessSettings();
    lucide.createIcons();
    loadCart();
    renderPhysicalMenu();
    renderAdicionesList();
    renderInteractiveGrid();
    updateCartUI();
    loadChatHistory();
};

// Format Currency utility helper
function formatCOP(number) {
    return '$' + number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Load cart from localStorage
function loadCart() {
    const saved = localStorage.getItem("canelomix_cart");
    if (saved) {
        try {
            cart = JSON.parse(saved);
        } catch(e) {
            cart = [];
        }
    }
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem("canelomix_cart", JSON.stringify(cart));
}

// Render Physical Pages Content
function renderPhysicalMenu() {
    const data = window.menuData || menuData;

    // Page 1 Salchipapas
    const salchipapasDiv = document.getElementById('items-salchipapas');
    if (salchipapasDiv) salchipapasDiv.innerHTML = data["Salchipapas"].map(item => generateMenuItemHTML(item, 'Salchipapas')).join('');

    // Page 1 Choripapas
    const choripapasDiv = document.getElementById('items-choripapas');
    if (choripapasDiv) choripapasDiv.innerHTML = data["Choripapas"].map(item => generateMenuItemHTML(item, 'Choripapas')).join('');

    // Page 1 Suizos
    const suizosDiv = document.getElementById('items-suizos');
    if (suizosDiv) suizosDiv.innerHTML = data["Suizos"].map(item => generateMenuItemHTML(item, 'Suizos')).join('');

    // Page 1 Patacones
    const pataconesDiv = document.getElementById('items-patacones');
    if (pataconesDiv) pataconesDiv.innerHTML = data["Patacones"].map(item => generateMenuItemHTML(item, 'Patacones')).join('');

    // Page 2 Hamburguesas
    const hambDiv = document.getElementById('items-hamburguesas');
    if (hambDiv) hambDiv.innerHTML = data["Hamburguesas"].map(item => generateMenuItemHTML(item, 'Hamburguesas')).join('');

    // Page 2 Perros
    const perrosDiv = document.getElementById('items-perros');
    if (perrosDiv) perrosDiv.innerHTML = data["Perros"].map(item => generateMenuItemHTML(item, 'Perros')).join('');

    // Page 2 Combos
    const combosDiv = document.getElementById('items-combos');
    if (combosDiv) combosDiv.innerHTML = data["Combos Canelo Mix"].map(item => generateMenuItemHTML(item, 'Combos Canelo Mix')).join('');

    // Page 2 Jugos
    const jugosDiv = document.getElementById('items-jugos');
    if (jugosDiv) jugosDiv.innerHTML = data["Jugos Naturales"].map(item => generateMenuItemHTML(item, 'Jugos Naturales')).join('');

    // Page 3 Pizzas
    const pizzasDiv = document.getElementById('items-pizzas');
    if (pizzasDiv) {
        pizzasDiv.innerHTML = data["Pizzas"].map(item => {
            if (item.singlePrice) {
                return generateMenuItemHTML(item, 'Pizzas');
            } else {
                return `
                <div onclick="openItemModal('${item.id}', 'Pizzas')" class="group cursor-pointer p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900/40 rounded-lg transition-all">
                    <div class="flex items-baseline justify-between w-full">
                        <span class="font-extrabold text-zinc-800 dark:text-zinc-200 text-sm group-hover:text-red-600 dark:group-hover:text-yellow-400 transition-colors">${item.name}</span>
                        <span class="dot-leader"></span>
                        <span class="text-red-600 dark:text-red-500 font-black text-xs">${formatCOP(item.price)} / ${formatCOP(item.pricePersonal)}</span>
                    </div>
                    ${item.desc ? `<p class="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1">${item.desc}</p>` : ''}
                </div>`;
            }
        }).join('');
    }

    // Page 3 Salvajadas
    const salvajadasDiv = document.getElementById('items-salvajadas');
    if (salvajadasDiv) salvajadasDiv.innerHTML = data["Salvajadas"].map(item => generateMenuItemHTML(item, 'Salvajadas')).join('');

    // Page 3 Ensaladas
    const ensaladasDiv = document.getElementById('items-ensaladas');
    if (ensaladasDiv) ensaladasDiv.innerHTML = data["Ensalada de Frutas y Helados"].map(item => generateMenuItemHTML(item, 'Ensalada de Frutas y Helados')).join('');
}

function generateMenuItemHTML(item, category) {
    return `
    <div onclick="openItemModal('${item.id}', '${category}')" class="group cursor-pointer p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900/40 rounded-lg transition-all">
        <div class="flex items-baseline justify-between w-full">
            <span class="font-extrabold text-zinc-800 dark:text-zinc-200 text-sm group-hover:text-red-600 dark:group-hover:text-yellow-400 transition-colors">${item.name}</span>
            <span class="dot-leader"></span>
            <span class="text-red-600 dark:text-red-500 font-black text-xs">${formatCOP(item.price)}</span>
        </div>
        ${item.desc ? `<p class="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1">${item.desc}</p>` : ''}
    </div>`;
}

// Generate Adiciones Checklist items for Modal UI
function renderAdicionesList() {
    const data = window.menuData || menuData;
    const listDiv = document.getElementById('detail-adiciones-list');
    if (listDiv) {
        listDiv.innerHTML = data["Adiciones"].map(ad => `
            <label class="flex items-center justify-between p-2.5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl cursor-pointer hover:border-red-500 dark:hover:border-yellow-500 transition-all">
                <div class="flex items-center gap-2">
                    <input type="checkbox" value="${ad.id}" onchange="toggleModifier('${ad.id}')" class="accent-red-500 w-4 h-4 rounded">
                    <span class="text-xs text-zinc-700 dark:text-zinc-300 font-semibold">${ad.name}</span>
                </div>
                <span class="text-[10px] font-bold text-red-600 dark:text-red-500">+ ${formatCOP(ad.price)}</span>
            </label>
        `).join('');
    }

    // Render Page 3 static Adiciones list
    const staticAdicionesDiv = document.getElementById('items-adiciones');
    if (staticAdicionesDiv) {
        staticAdicionesDiv.innerHTML = data["Adiciones"].map(ad => `
            <div class="flex justify-between items-center text-xs p-1">
                <span class="text-zinc-700 dark:text-zinc-300 font-bold">${ad.name}</span>
                <span class="text-red-600 dark:text-red-500 font-black">${formatCOP(ad.price)}</span>
            </div>
        `).join('');
    }
}

// Change page on physical view mode
function changePage(pageNum) {
    currentPhysicalPage = pageNum;
    const titles = {
        1: "SALCHIPAPAS, SUIZOS Y PATACONES",
        2: "HAMBURGUESAS, PERROS Y COMBOS",
        3: "PIZZAS, SALVAJADAS Y ADICIONES"
    };
    const titleEl = document.getElementById('page-title');
    if (titleEl) titleEl.innerText = titles[pageNum];

    // Hide all pages, show active
    for (let i = 1; i <= 3; i++) {
        const el = document.getElementById(`page-content-${i}`);
        const btn = document.getElementById(`btn-page-${i}`);
        if (el && btn) {
            if (i === pageNum) {
                el.classList.remove('hidden');
                btn.classList.add('bg-yellow-400', 'text-black');
                btn.classList.remove('text-zinc-500');
            } else {
                el.classList.add('hidden');
                btn.classList.remove('bg-yellow-400', 'text-black');
                btn.classList.add('text-zinc-500');
            }
        }
    }
}

// Toggle View mode between Physical Book, Interactive List and AI Concierge
function setViewMode(mode) {
    currentViewMode = mode;
    const btnPhysical = document.getElementById('btn-view-physical');
    const btnInteractive = document.getElementById('btn-view-interactive');
    const btnAi = document.getElementById('btn-view-ai');
    
    const physicalWrapper = document.getElementById('physical-view-wrapper');
    const interactiveWrapper = document.getElementById('interactive-view-wrapper');
    const aiWrapper = document.getElementById('ai-view-wrapper');
    const paginationContainer = document.getElementById('physical-pagination');

    // Reset tabs
    [btnPhysical, btnInteractive, btnAi].forEach(btn => {
        if (btn) {
            btn.classList.remove('bg-red-600', 'bg-purple-600', 'text-white', 'shadow-md');
            btn.classList.add('text-zinc-500');
        }
    });

    if (physicalWrapper) physicalWrapper.classList.add('hidden');
    if (interactiveWrapper) interactiveWrapper.classList.add('hidden');
    if (aiWrapper) aiWrapper.classList.add('hidden');
    if (paginationContainer) paginationContainer.classList.add('hidden');

    if (mode === 'physical') {
        if (btnPhysical) {
            btnPhysical.classList.add('bg-red-600', 'text-white', 'shadow-md');
            btnPhysical.classList.remove('text-zinc-500');
        }
        if (physicalWrapper) physicalWrapper.classList.remove('hidden');
        if (paginationContainer) paginationContainer.classList.remove('hidden');
    } else if (mode === 'interactive') {
        if (btnInteractive) {
            btnInteractive.classList.add('bg-red-600', 'text-white', 'shadow-md');
            btnInteractive.classList.remove('text-zinc-500');
        }
        if (interactiveWrapper) interactiveWrapper.classList.remove('hidden');
        renderInteractiveGrid();
    } else if (mode === 'ai') {
        if (btnAi) {
            btnAi.classList.add('bg-red-600', 'text-white', 'shadow-md');
            btnAi.classList.remove('text-zinc-500');
        }
        if (aiWrapper) aiWrapper.classList.remove('hidden');
        
        // Scroll to bottom of chat
        const history = document.getElementById('ai-chat-history');
        if (history) {
            setTimeout(() => {
                history.scrollTop = history.scrollHeight;
            }, 100);
        }
    }
}

// Render Interactive grid based on filters
function renderInteractiveGrid() {
    const data = window.menuData || menuData;
    const grid = document.getElementById('interactive-grid');
    if (!grid) return;
    
    let itemsToRender = [];

    Object.keys(data).forEach(cat => {
        if (cat === 'Adiciones') return;
        if (activeInteractiveCategory === 'all' || activeInteractiveCategory === cat) {
            data[cat].forEach(item => {
                itemsToRender.push({ ...item, category: cat });
            });
        }
    });

    grid.innerHTML = itemsToRender.map(item => `
        <div onclick="openItemModal('${item.id}', '${item.category}')" class="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 hover:border-yellow-400 dark:hover:border-yellow-500 transition-all rounded-2xl p-5 cursor-pointer relative overflow-hidden group shadow-sm hover:shadow-md">
            <div class="absolute top-2 right-2 bg-red-600/10 text-red-600 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider">
                ${item.category}
            </div>
            <h4 class="font-extrabold text-zinc-800 dark:text-zinc-200 text-base group-hover:text-red-600 dark:group-hover:text-yellow-400 transition-colors mt-2">${item.name}</h4>
            <p class="text-xs text-zinc-500 dark:text-zinc-400 mt-1 italic min-h-[32px]">${item.desc || 'Sin descripción de ingredientes'}</p>
            <div class="flex items-center justify-between mt-4 pt-3 border-t border-zinc-100 dark:border-zinc-900">
                <span class="text-red-600 dark:text-red-500 font-black text-lg">
                    ${item.pricePersonal ? `${formatCOP(item.price)} / ${formatCOP(item.pricePersonal)}` : formatCOP(item.price)}
                </span>
                <span class="bg-zinc-100 dark:bg-zinc-900 group-hover:bg-yellow-400 group-hover:text-black text-yellow-600 dark:text-yellow-500 p-2 rounded-xl transition-all">
                    <i data-lucide="plus" class="w-4 h-4"></i>
                </span>
            </div>
        </div>
    `).join('');

    lucide.createIcons();
}

// Filter categories in interactive mode
function filterInteractiveCategory(category) {
    activeInteractiveCategory = category;
    
    // Highlight active category pill
    const pills = document.querySelectorAll('[id^="pill-"]');
    pills.forEach(p => {
        p.classList.remove('bg-yellow-400', 'text-black');
        p.classList.add('bg-zinc-100', 'text-zinc-600');
    });

    const activePill = document.getElementById(`pill-${category === 'all' ? 'all' : category.split(' ')[0]}`);
    if (activePill) {
        activePill.classList.add('bg-yellow-400', 'text-black');
        activePill.classList.remove('bg-zinc-100', 'text-zinc-600');
    }

    renderInteractiveGrid();
}

// Handle Live Search logic
function handleSearch(query) {
    const data = window.menuData || menuData;
    searchQuery = query.toLowerCase().trim();
    const resultsContainer = document.getElementById('search-results-container');
    const resultsGrid = document.getElementById('search-results-grid');

    if (!resultsContainer || !resultsGrid) return;

    if (searchQuery === '') {
        resultsContainer.classList.add('hidden');
        return;
    }

    let results = [];
    Object.keys(data).forEach(cat => {
        if (cat === 'Adiciones') return;
        data[cat].forEach(item => {
            if (item.name.toLowerCase().includes(searchQuery) || (item.desc && item.desc.toLowerCase().includes(searchQuery))) {
                results.push({ ...item, category: cat });
            }
        });
    });

    if (results.length > 0) {
        resultsContainer.classList.remove('hidden');
        resultsGrid.innerHTML = results.map(item => `
            <div onclick="openItemModal('${item.id}', '${item.category}')" class="bg-white dark:bg-zinc-950 border border-yellow-400/50 dark:border-zinc-800/85 rounded-2xl p-4 cursor-pointer hover:border-yellow-400 transition-all shadow-sm">
                <span class="text-[9px] bg-red-600/10 text-red-600 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">${item.category}</span>
                <h4 class="font-extrabold text-zinc-800 dark:text-zinc-200 text-sm mt-1">${item.name}</h4>
                <p class="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1 italic">${item.desc || ''}</p>
                <p class="text-red-600 dark:text-red-500 font-black text-sm mt-2">${item.pricePersonal ? `${formatCOP(item.price)} / ${formatCOP(item.pricePersonal)}` : formatCOP(item.price)}</p>
            </div>
        `).join('');
    } else {
        resultsContainer.classList.remove('hidden');
        resultsGrid.innerHTML = `<p class="col-span-full text-center text-zinc-500 text-xs py-4">No se encontraron resultados para "${query}"</p>`;
    }
}

function clearSearch() {
    const searchInput = document.getElementById('menu-search');
    if (searchInput) searchInput.value = '';
    const resultsContainer = document.getElementById('search-results-container');
    if (resultsContainer) resultsContainer.classList.add('hidden');
}

// Open Detail Modal to select item & adiciones
function openItemModal(itemId, category) {
    const data = window.menuData || menuData;
    const item = data[category].find(i => i.id === itemId);
    if (!item) return;

    currentEditingItem = { ...item, category };
    currentEditingQty = 1;
    tempSelectedModifiers = [];

    // Reset checkboxes
    const checkboxes = document.querySelectorAll('#detail-adiciones-list input[type="checkbox"]');
    checkboxes.forEach(cb => cb.checked = false);

    const categoryEl = document.getElementById('detail-category');
    const titleEl = document.getElementById('detail-title');
    const descEl = document.getElementById('detail-desc');
    const qtyEl = document.getElementById('detail-qty');

    if (categoryEl) categoryEl.innerText = category;
    if (titleEl) titleEl.innerText = item.name;
    if (descEl) descEl.innerText = item.desc || "Producto fresco preparado con los mejores estándares de calidad.";
    if (qtyEl) qtyEl.innerText = currentEditingQty;

    const pizzaOptions = document.getElementById('detail-pizza-options');
    const singlePriceWrapper = document.getElementById('detail-single-price-wrapper');

    if (category === 'Pizzas' && item.pricePersonal) {
        if (pizzaOptions) pizzaOptions.classList.remove('hidden');
        if (singlePriceWrapper) singlePriceWrapper.classList.add('hidden');
        
        const medianaPriceEl = document.getElementById('detail-price-mediana');
        const personalPriceEl = document.getElementById('detail-price-personal');
        if (medianaPriceEl) medianaPriceEl.innerText = formatCOP(item.price);
        if (personalPriceEl) personalPriceEl.innerText = formatCOP(item.pricePersonal);
    } else {
        if (pizzaOptions) pizzaOptions.classList.add('hidden');
        if (singlePriceWrapper) singlePriceWrapper.classList.remove('hidden');
        
        const priceEl = document.getElementById('detail-price');
        if (priceEl) priceEl.innerText = formatCOP(item.price);
    }

    // Animate Modal Open
    const modal = document.getElementById('item-modal');
    const container = document.getElementById('item-modal-container');
    if (modal && container) {
        modal.classList.remove('pointer-events-none');
        modal.classList.add('opacity-100');
        container.classList.remove('scale-95');
        container.classList.add('scale-100');
    }
}

function closeItemModal() {
    const modal = document.getElementById('item-modal');
    const container = document.getElementById('item-modal-container');
    if (modal && container) {
        modal.classList.add('pointer-events-none');
        modal.classList.remove('opacity-100');
        container.classList.add('scale-95');
        container.classList.remove('scale-100');
    }
}

function changeQty(amt) {
    currentEditingQty = Math.max(1, currentEditingQty + amt);
    const qtyEl = document.getElementById('detail-qty');
    if (qtyEl) qtyEl.innerText = currentEditingQty;
}

function toggleModifier(modId) {
    const index = tempSelectedModifiers.indexOf(modId);
    if (index > -1) {
        tempSelectedModifiers.splice(index, 1);
    } else {
        tempSelectedModifiers.push(modId);
    }
}

// Add to Order cart logic
function addItemToCart() {
    const data = window.menuData || menuData;
    let finalPrice = currentEditingItem.price;
    let selectedSize = 'Estándar';

    // Pizza calculation handling
    if (currentEditingItem.category === 'Pizzas' && currentEditingItem.pricePersonal) {
        const pizzaSizeSelected = document.querySelector('input[name="pizza-size"]:checked').value;
        if (pizzaSizeSelected === 'personal') {
            finalPrice = currentEditingItem.pricePersonal;
            selectedSize = 'Personal';
        } else {
            finalPrice = currentEditingItem.price;
            selectedSize = 'Mediana';
        }
    }

    const activeModifiers = tempSelectedModifiers.map(id => data["Adiciones"].find(ad => ad.id === id));
    
    const cartItem = {
        id: currentEditingItem.id + Date.now(), // unique reference
        name: currentEditingItem.name,
        category: currentEditingItem.category,
        basePrice: finalPrice,
        qty: currentEditingQty,
        size: selectedSize,
        modifiers: activeModifiers
    };

    cart.push(cartItem);
    saveCart();
    updateCartUI();
    closeItemModal();
    showToast(`¡Agregado ${cartItem.qty}x ${cartItem.name} al pedido!`);

    // Confetti explosion desde el botón del carrito
    if (window.spawnConfetti) {
        const cartBtn = document.getElementById('open-cart-btn');
        if (cartBtn) {
            const rect = cartBtn.getBoundingClientRect();
            window.spawnConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2);
        }
    }
}

// Update Cart list on side drawer
function updateCartUI() {
    const data = window.menuData || menuData;
    const countBadge = document.getElementById('cart-count');
    const container = document.getElementById('cart-items-container');
    const emptyState = document.getElementById('cart-empty-state');
    const totalVal = document.getElementById('cart-total-value');

    let itemsCount = 0;
    let grandTotal = 0;

    if (cart.length === 0) {
        if (emptyState) emptyState.classList.remove('hidden');
        if (container) {
            container.innerHTML = '';
            if (emptyState) container.appendChild(emptyState);
        }
        if (countBadge) countBadge.innerText = '0';
        if (totalVal) totalVal.innerText = formatCOP(0);
        
        // Also update local index badges if any
        updateIndexBadges(0);
        return;
    }

    if (emptyState) emptyState.classList.add('hidden');
    
    let html = cart.map((item, index) => {
        itemsCount += item.qty;
        let modsTotal = item.modifiers.reduce((acc, m) => acc + m.price, 0);
        let itemTotal = (item.basePrice + modsTotal) * item.qty;
        grandTotal += itemTotal;

        return `
        <div class="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-3 rounded-xl flex justify-between items-start gap-3 relative shadow-sm">
            <div class="flex-grow">
                <div class="flex items-center gap-1.5 flex-wrap">
                    <span class="text-xs bg-red-600/10 text-red-600 px-1.5 py-0.5 rounded font-bold">${item.qty}x</span>
                    <span class="font-extrabold text-zinc-800 dark:text-zinc-200 text-xs">${item.name}</span>
                    ${item.size !== 'Estándar' ? `<span class="text-[9px] bg-yellow-400 text-black px-1 rounded font-bold uppercase">${item.size}</span>` : ''}
                </div>
                
                ${item.modifiers.length > 0 ? `
                <div class="mt-2 space-y-0.5">
                    <p class="text-[9px] text-zinc-500 dark:text-zinc-400 uppercase font-bold">Adiciones:</p>
                    ${item.modifiers.map(m => `
                        <span class="inline-block text-[10px] bg-zinc-50 dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400 px-1.5 py-0.5 rounded border border-zinc-200 dark:border-zinc-800 mr-1 mt-1">
                            + ${m.name} (${formatCOP(m.price)})
                        </span>
                    `).join('')}
                </div>
                ` : ''}
                
                <p class="text-red-600 dark:text-red-500 font-black text-xs mt-2">${formatCOP(itemTotal)}</p>
            </div>

            <button onclick="removeItemFromCart('${item.id}')" class="text-zinc-400 hover:text-red-500 p-1">
                <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
        </div>
        `;
    }).join('');

    if (container) container.innerHTML = html;
    if (countBadge) countBadge.innerText = itemsCount;
    if (totalVal) totalVal.innerText = formatCOP(grandTotal);

    updateIndexBadges(itemsCount);
    lucide.createIcons();
}

// Update helper for index page elements in case they are present
function updateIndexBadges(count) {
    const navBadge = document.getElementById('cart-nav-badge');
    const floatBadge = document.getElementById('cart-floating-badge');
    const floatTrigger = document.getElementById('floating-cart-trigger');

    if (navBadge) {
        navBadge.innerText = count;
        navBadge.style.display = count > 0 ? 'grid' : 'none';
    }
    if (floatBadge) {
        floatBadge.innerText = count;
    }
    if (floatTrigger) {
        floatTrigger.style.display = count > 0 ? 'flex' : 'none';
    }
}

function removeItemFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
    showToast("Platillo removido de tu pedido.");
}

// Cart Drawer Drawer animations
function toggleCartModal() {
    const modal = document.getElementById('cart-modal');
    const sidebar = document.getElementById('cart-sidebar');

    if (!modal || !sidebar) return;

    if (modal.classList.contains('pointer-events-none')) {
        modal.classList.remove('pointer-events-none');
        modal.classList.add('opacity-100');
        sidebar.classList.remove('translate-x-full');
    } else {
        modal.classList.add('pointer-events-none');
        modal.classList.remove('opacity-100');
        sidebar.classList.add('translate-x-full');
    }
}

// Show feedback Toast
function showToast(msg) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-msg');
    if (!toast || !toastMsg) return;

    toastMsg.innerText = msg;
    toast.classList.remove('opacity-0', 'scale-90', 'pointer-events-none');
    toast.classList.add('opacity-100', 'scale-100');

    setTimeout(() => {
        toast.classList.add('opacity-0', 'scale-90', 'pointer-events-none');
        toast.classList.remove('opacity-100', 'scale-100');
    }, 2500);
}

// Send detailed Order by Whatsapp
function sendOrderWhatsApp() {
    if (cart.length === 0) {
        showToast("Tu carrito está vacío.");
        return;
    }

    const notes = document.getElementById('cart-customer-notes').value.trim();
    let total = 0;

    let message = `🍔 *PEDIDO NUEVO: CANELO MIX* 🍟\n\n`;
    
    cart.forEach((item, index) => {
        let modsTotal = item.modifiers.reduce((acc, m) => acc + m.price, 0);
        let itemTotal = (item.basePrice + modsTotal) * item.qty;
        total += itemTotal;

        message += `Categoría: ${item.category} -> *${item.qty}x* ${item.name} `;
        if (item.size !== 'Estándar') message += `(_${item.size}_) `;
        message += `-> *${formatCOP(itemTotal)}*\n`;
        
        if (item.modifiers.length > 0) {
            message += `   _Adiciones: ${item.modifiers.map(m => m.name).join(', ')}_\n`;
        }
        message += `\n`;
    });

    message += `━━━━━━━━━━━━━━━━━\n`;
    message += `💰 *TOTAL A PAGAR:* ${formatCOP(total)}\n\n`;

    if (notes !== "") {
        message += `📝 *Detalles de Entrega:*\n${notes}\n`;
    } else {
        message += `📝 *Detalles de Entrega:*\n_No especificado_\n`;
    }
message += `\n🚀 ¡Muchas gracias por preferir *Canelo Mix Comidas Rápidas*!`;

    const config = window.CONFIG || { whatsappPhone: "573023241312" };
    const encodedText = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${config.whatsappPhone}?text=${encodedText}`;

    window.open(whatsappURL, '_blank');
}

// =========================================================================
// ASISTENTE VIRTUAL IA CON API DE GROQ Y HISTORIAL EN LOCALSTORAGE
// =========================================================================

// Sleep utility for exponential backoff retry mechanism
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Carga e inicialización del chat desde localStorage
function loadChatHistory() {
    const saved = localStorage.getItem("canelomix_chat_history");
    const historyContainer = document.getElementById('ai-chat-history');
    if (!historyContainer) return;
    
    // Limpiar contenido previo
    historyContainer.innerHTML = '';
    
    if (saved) {
        try {
            chatHistory = JSON.parse(saved);
        } catch(e) {
            chatHistory = [];
        }
    }
    
    if (chatHistory.length === 0) {
        // Mensaje inicial de bienvenida
        const initialMsg = {
            sender: 'ia',
            text: "¡Hola! Bienvenido a Canelo Mix. 🍟\n\nSoy tu Asistente Virtual y estoy aquí para ayudarte con lo que necesites: conocer nuestros ingredientes, calcular precios o sugerirte las mejores salchipapas, suizos, patacones, hamburguesas y pizzas de Montería.\n\n¿Qué te gustaría probar hoy, mi llave?",
            recommendedItemIds: []
        };
        chatHistory.push(initialMsg);
        saveChatHistory();
    }
    
    // Renderizar mensajes del historial
    chatHistory.forEach(msg => {
        appendChatMessageDOM(msg.sender, msg.text, msg.recommendedItemIds);
    });
}

function saveChatHistory() {
    localStorage.setItem("canelomix_chat_history", JSON.stringify(chatHistory));
}

function clearChatHistory() {
    if (confirm("¿Seguro que deseas borrar el historial de conversación?")) {
        chatHistory = [];
        localStorage.removeItem("canelomix_chat_history");
        loadChatHistory();
    }
}

// Quick AI suggestion triggers
function sendQuickAiPrompt(text) {
    const input = document.getElementById('ai-chat-input');
    if (input) {
        input.value = text;
        sendAiMessage();
    }
}

// Handles user message submissions to the AI Assistant
// Handles user message submissions to the AI Assistant using local FAQ matching
function sendAiMessage() {
    const inputEl = document.getElementById('ai-chat-input');
    if (!inputEl) return;
    const userText = inputEl.value.trim();
    if (!userText) return;

    // Clear input box
    inputEl.value = '';

    // Guardar y renderizar mensaje del usuario
    appendChatMessage('user', userText);

    // Loader animado de carga para simular escritura y dar sensación de realismo
    const loaderId = 'ai-loader-' + Date.now();
    appendLoaderMessage(loaderId);

    // Pequeño retardo de 600ms para simular tiempo de escritura/búsqueda
    setTimeout(() => {
        removeLoaderMessage(loaderId);
        
        // Obtener respuesta localmente usando FAQ y catálogo
        const responseData = getLocalAIResponse(userText);
        
        // Renderizar la respuesta e interactivos
        appendChatMessage('ia', responseData.conversationalResponse, responseData.recommendedItemIds);
    }, 600);
}

// Local FAQ matching engine for instant local processing
function getLocalAIResponse(userInput) {
    const data = window.menuData || menuData;
    // Normalizar texto eliminando acentos y mayúsculas
    const normalizedInput = userInput.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

    let conversationalResponse = "";
    let recommendedItemIds = [];

    // 1. Detección de categorías de productos para adjuntar tarjetas interactivas
    let matchedCategory = null;
    if (normalizedInput.includes("salchipapa")) {
        matchedCategory = "Salchipapas";
    } else if (normalizedInput.includes("choripapa")) {
        matchedCategory = "Choripapas";
    } else if (normalizedInput.includes("suizo")) {
        matchedCategory = "Suizos";
    } else if (normalizedInput.includes("patacon")) {
        matchedCategory = "Patacones";
    } else if (normalizedInput.includes("hamburguesa") || normalizedInput.includes("burger")) {
        matchedCategory = "Hamburguesas";
    } else if (normalizedInput.includes("perro")) {
        matchedCategory = "Perros";
    } else if (normalizedInput.includes("combo")) {
        matchedCategory = "Combos Canelo Mix";
    } else if (normalizedInput.includes("jugo") || normalizedInput.includes("bebida")) {
        matchedCategory = "Jugos Naturales";
    } else if (normalizedInput.includes("pizza")) {
        matchedCategory = "Pizzas";
    } else if (normalizedInput.includes("salvajada")) {
        matchedCategory = "Salvajadas";
    } else if (normalizedInput.includes("ensalada") || normalizedInput.includes("helado") || normalizedInput.includes("postre")) {
        matchedCategory = "Ensalada de Frutas y Helados";
    }

    if (matchedCategory && data[matchedCategory]) {
        // Recomendar hasta 4 ítems de esa categoría
        recommendedItemIds = data[matchedCategory].slice(0, 4).map(item => item.id);
    }

    // 2. Escaneo de window.FAQ_DATA
    const faqs = window.FAQ_DATA || [];
    let matchedFaq = null;

    for (const faq of faqs) {
        for (const keyword of faq.keywords) {
            const normalizedKeyword = keyword.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
            if (normalizedInput.includes(normalizedKeyword)) {
                matchedFaq = faq;
                break;
            }
        }
        if (matchedFaq) break;
    }

    if (matchedFaq) {
        conversationalResponse = matchedFaq.answer;
    } else if (matchedCategory) {
        conversationalResponse = `¡Ajá compae! Aquí tienes algunas de nuestras opciones de **${matchedCategory}**. Tocando en cualquiera de ellas puedes ver los detalles y agregar adiciones a tu pedido. ¿Cuál te provoca hoy, mi llave?`;
    } else {
        conversationalResponse = `¡Ajá mi compae! No logré captar del todo tu consulta. Recuerda que soy el Asistente Virtual de Canelo Mix y te puedo orientar con lo siguiente:\n\n` +
            `• 💳 **Métodos de pago** (Nequi, Daviplata, efectivo, transferencias)\n` +
            `• 📍 **Dirección y ubicación** de nuestro local en Monteria\n` +
            `• 🕒 **Horarios de atención**\n` +
            `• 💰 **Precios** de nuestros platos (salchipapas, perros, pizzas, etc.)\n` +
            `• 🔥 **Recomendaciones** de platos baratos o las famosas Megasalvajadas de la casa.\n\n` +
            `¿Sobre qué te gustaría preguntar, mi llave?`;
    }

    return {
        conversationalResponse,
        recommendedItemIds
    };
}

// Appends custom styled chat elements with inline dynamic product cards to memory and calls DOM renderer
function appendChatMessage(sender, text, recommendedItemIds = []) {
    chatHistory.push({ sender, text, recommendedItemIds });
    saveChatHistory();
    appendChatMessageDOM(sender, text, recommendedItemIds);
}

// Appends elements to DOM
function appendChatMessageDOM(sender, text, recommendedItemIds = []) {
    const data = window.menuData || menuData;
    const history = document.getElementById('ai-chat-history');
    if (!history) return;

    const bubble = document.createElement('div');
    bubble.className = "flex gap-3 items-start animate-fade-in";

    const isUser = sender === 'user';
    const avatarBg = isUser ? 'bg-zinc-500' : 'bg-red-600';
    const avatarLabel = isUser ? 'Tú' : 'IA';
    const bubbleBg = isUser ? 'bg-zinc-100 dark:bg-zinc-900 ml-auto border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200' : 'bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 text-zinc-800 dark:text-zinc-200';
    const maxW = isUser ? 'max-w-[80%]' : 'max-w-[85%]';
    const textClass = 'text-zinc-800 dark:text-zinc-200';

    let innerHTML = `
        ${isUser ? '' : `<div class="w-8 h-8 rounded-lg ${avatarBg} flex items-center justify-center text-white text-xs shrink-0 font-bold">${avatarLabel}</div>`}
        <div class="${bubbleBg} rounded-2xl p-3.5 ${maxW} text-xs leading-relaxed ${textClass}">
            <p class="whitespace-pre-line">${text}</p>
    `;

    // Render interactive cards inside the bot conversation
    if (!isUser && recommendedItemIds && recommendedItemIds.length > 0) {
        let cardsHtml = '<div class="mt-4 pt-3 border-t border-red-200 space-y-2">';
        cardsHtml += '<p class="text-[9px] text-red-600 font-bold uppercase tracking-wider flex items-center gap-1"><i data-lucide="sparkles" class="w-3 h-3 text-yellow-500"></i> ¡Agrégalo directamente desde aquí!</p>';
        
        let renderedCardsCount = 0;
        recommendedItemIds.forEach(id => {
            let matchedItem = null;
            let matchedCat = '';
            
            Object.keys(data).forEach(cat => {
                if (cat === 'Adiciones') return;
                const match = data[cat].find(i => i.id === id);
                if (match) {
                    matchedItem = match;
                    matchedCat = cat;
                }
            });

            if (matchedItem) {
                renderedCardsCount++;
                cardsHtml += `
                <div onclick="openItemModal('${matchedItem.id}', '${matchedCat}')" class="bg-white dark:bg-zinc-900 hover:bg-zinc-50 dark:hover:bg-zinc-800/40 border border-red-200 dark:border-zinc-800 hover:border-red-400 transition-all rounded-xl p-3 flex justify-between items-center cursor-pointer gap-2 shadow-sm">
                    <div class="flex-grow min-w-0">
                        <span class="text-[8px] bg-red-600/10 text-red-600 px-1.5 py-0.5 rounded font-extrabold uppercase tracking-widest">${matchedCat}</span>
                        <h5 class="font-bold text-zinc-800 dark:text-zinc-200 text-xs mt-1 truncate">${matchedItem.name}</h5>
                        <p class="text-[9px] text-zinc-500 dark:text-zinc-400 truncate mt-0.5 italic">${matchedItem.desc || 'Preparación especial'}</p>
                    </div>
                    <div class="text-right shrink-0">
                        <span class="text-red-600 dark:text-red-500 font-black text-xs block">${formatCOP(matchedItem.price)}</span>
                        <span class="text-[9px] text-red-600 dark:text-red-400 font-bold flex items-center gap-0.5 justify-end mt-1">Ordenar <i data-lucide="plus" class="w-3 h-3 text-yellow-500"></i></span>
                    </div>
                </div>
                `;
            }
        });

        cardsHtml += '</div>';
        if (renderedCardsCount > 0) {
            innerHTML += cardsHtml;
        }
    }

    innerHTML += `</div>
        ${isUser ? `<div class="w-8 h-8 rounded-lg ${avatarBg} flex items-center justify-center text-white text-xs shrink-0 font-bold">${avatarLabel}</div>` : ''}
    `;

    bubble.innerHTML = innerHTML;
    history.appendChild(bubble);
    history.scrollTop = history.scrollHeight;
    lucide.createIcons();
}

// Appends streaming status loader
function appendLoaderMessage(loaderId) {
    const history = document.getElementById('ai-chat-history');
    if (!history) return;

    const bubble = document.createElement('div');
    bubble.className = "flex gap-3 items-start animate-pulse";
    bubble.id = loaderId;
    bubble.innerHTML = `
        <div class="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center text-white text-xs shrink-0 font-bold">IA</div>
        <div class="bg-red-50 dark:bg-zinc-900 border border-red-200 dark:border-zinc-800 rounded-2xl p-4 max-w-[85%] text-xs text-zinc-600 dark:text-zinc-400 flex items-center gap-2">
            <span>El Asistente está escribiendo</span>
            <span class="flex gap-1">
                <span class="w-1.5 h-1.5 rounded-full bg-red-500 animate-bounce" style="animation-delay: 0ms"></span>
                <span class="w-1.5 h-1.5 rounded-full bg-red-500 animate-bounce" style="animation-delay: 150ms"></span>
                <span class="w-1.5 h-1.5 rounded-full bg-red-500 animate-bounce" style="animation-delay: 300ms"></span>
            </span>
        </div>
    `;
    history.appendChild(bubble);
    history.scrollTop = history.scrollHeight;
}

// Removes loader from screen
function removeLoaderMessage(loaderId) {
    const el = document.getElementById(loaderId);
    if (el) el.remove();
}

// El Asistente Virtual procesa todas las solicitudes localmente a través de faq-data.js y el catálogo.

// =========================================================================
// GESTIÓN DE TEMA (CLARO / OSCURO)
// =========================================================================
function initTheme() {
    const currentTheme = localStorage.getItem("theme") || "light";
    const icon = document.getElementById("theme-toggle-icon");
    if (currentTheme === "dark") {
        document.documentElement.classList.add("dark");
        if (icon) icon.setAttribute("data-lucide", "sun");
    } else {
        document.documentElement.classList.remove("dark");
        if (icon) icon.setAttribute("data-lucide", "moon");
    }
    if (window.lucide) window.lucide.createIcons();
}

function toggleTheme() {
    const isDark = document.documentElement.classList.contains("dark");
    const icon = document.getElementById("theme-toggle-icon");
    if (isDark) {
        document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
        if (icon) icon.setAttribute("data-lucide", "moon");
    } else {
        document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
        if (icon) icon.setAttribute("data-lucide", "sun");
    }
    if (window.lucide) window.lucide.createIcons();
}

// Global navbar mobile dropdown and click listeners
function setupHeaderListeners() {
    const mobileMenuBtn = document.getElementById("mobile-menu-toggle-btn");
    const header = document.querySelector(".navbar-header");
    
    if (mobileMenuBtn && header) {
        mobileMenuBtn.addEventListener("click", () => {
            header.classList.toggle("mobile-open");
        });
    }

    const navLinks = document.querySelectorAll(".mobile-nav-link");
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            if (header) header.classList.remove("mobile-open");
        });
    });

    const themeToggleBtn = document.getElementById("theme-toggle-btn");
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", toggleTheme);
    }
}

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
    
    const logoLink = document.getElementById("nav-logo-link");
    if (logoLink) logoLink.setAttribute("aria-label", config.businessName);
    
    const welcomeMsg = `¡Hola Canelo Mix! Quisiera hacer una consulta o realizar un pedido.`;
    const encodedWelcomeMsg = encodeURIComponent(welcomeMsg);
    const waUrl = `https://wa.me/${config.whatsappPhone}?text=${encodedWelcomeMsg}`;
    
    const waBtns = document.querySelectorAll(".nav-wa-btn");
    waBtns.forEach(btn => btn.setAttribute("href", waUrl));

    let socialHTML = "";
    if (config.instagramUrl) socialHTML += `<a href="${config.instagramUrl}" target="_blank" rel="noreferrer" class="social-badge">Instagram</a>`;
    if (config.tiktokUrl) socialHTML += `<a href="${config.tiktokUrl}" target="_blank" rel="noreferrer" class="social-badge">TikTok</a>`;
    if (config.facebookUrl) socialHTML += `<a href="${config.facebookUrl}" target="_blank" rel="noreferrer" class="social-badge">Facebook</a>`;
    if (config.youtubeUrl) socialHTML += `<a href="${config.youtubeUrl}" target="_blank" rel="noreferrer" class="social-badge">YouTube</a>`;
    socialHTML += `<a href="${waUrl}" target="_blank" rel="noreferrer" class="social-badge">WhatsApp</a>`;
    
    const socialBadgesContainer = document.getElementById("social-badges-container");
    if (socialBadgesContainer) {
        socialBadgesContainer.innerHTML = socialHTML;
    }
}
