
(function () {
    'use strict';

    const state = {
        categories: new Set(),
        styles:      new Set(),
        colors:      new Set(),
        sizes:       new Set(),
        priceMin:    50,
        priceMax:    200,
        sort:        'featured'
    };

    const PRICE_BOUND_MIN = 50;
    const PRICE_BOUND_MAX = 200;

    function renderFilters() {
        const sidebar = document.getElementById('filtersSidebar');
        if (!sidebar) return;

        sidebar.innerHTML = '' +
            filterGroup('categories', 'Categories', renderCategories()) +
            filterGroup('price', 'Price', renderPriceRange()) +
            filterGroup('colors', 'Colors', renderColors()) +
            filterGroup('sizes', 'Size', renderSizes()) +
            filterGroup('styles', 'Dress Style', renderStyles()) +
            '<div class="filters__actions">' +
                '<button class="filters__apply" id="applyFilters" type="button">Apply Filter</button>' +
                '<button class="filters__reset" id="resetFilters" type="button">Reset all filters</button>' +
            '</div>';

        bindFilterEvents();
    }

    
    function filterGroup(key, title, bodyHtml) {
        return '' +
            '<div class="filter-group" data-group="' + key + '">' +
                '<button class="filter-group__title" type="button">' + title + '</button>' +
                '<div class="filter-group__body">' + bodyHtml + '</div>' +
            '</div>';
    }

    function renderCategories() {

        const counts = {};
        PRODUCTS.forEach(function (p) { counts[p.category] = (counts[p.category] || 0) + 1; });

        return Object.keys(CATEGORIES).map(function (slug) {
            return '' +
                '<label class="check">' +
                    '<input type="checkbox" name="category" value="' + slug + '">' +
                    '<span class="check__box"></span>' +
                    '<span class="check__label">' + CATEGORIES[slug] + '</span>' +
                    '<span class="check__count">' + (counts[slug] || 0) + '</span>' +
                '</label>';
        }).join('');
    }

    function renderPriceRange() {
        return '' +
            '<div class="price-range">' +
                '<div class="price-range__track">' +
                    '<div class="price-range__fill" id="priceFill"></div>' +
                    '<input type="range" id="priceMinInput" min="' + PRICE_BOUND_MIN + '" max="' + PRICE_BOUND_MAX + '" value="' + state.priceMin + '" step="1">' +
                    '<input type="range" id="priceMaxInput" min="' + PRICE_BOUND_MIN + '" max="' + PRICE_BOUND_MAX + '" value="' + state.priceMax + '" step="1">' +
                '</div>' +
                '<div class="price-range__values">' +
                    '<span class="price-range__value" id="priceMinValue">$' + state.priceMin + '</span>' +
                    '<span class="price-range__value" id="priceMaxValue">$' + state.priceMax + '</span>' +
                '</div>' +
            '</div>';
    }

    function renderColors() {
        return '<div class="swatches">' +
            Object.keys(COLORS).map(function (slug) {
                const c = COLORS[slug];
                return '<button class="swatch" type="button" data-color="' + slug + '" ' +
                       'style="background:' + c.hex + '" title="' + c.name + '" aria-label="' + c.name + '"></button>';
            }).join('') +
        '</div>';
    }

    function renderSizes() {
        return '<div class="size-options">' +
            SIZES.map(function (s) {
                return '<button type="button" data-size="' + s + '">' + s + '</button>';
            }).join('') +
        '</div>';
    }

    function renderStyles() {
        const counts = {};
        PRODUCTS.forEach(function (p) { counts[p.style] = (counts[p.style] || 0) + 1; });
        return STYLES.map(function (s) {
            return '' +
                '<label class="check">' +
                    '<input type="checkbox" name="style" value="' + s + '">' +
                    '<span class="check__box"></span>' +
                    '<span class="check__label">' + s + '</span>' +
                    '<span class="check__count">' + (counts[s] || 0) + '</span>' +
                '</label>';
        }).join('');
    }

    function bindFilterEvents() {

        sidebar().querySelectorAll('.filter-group__title').forEach(function (btn) {
            btn.addEventListener('click', function () {
                btn.closest('.filter-group').classList.toggle('is-collapsed');
            });
        });

        sidebar().querySelectorAll('input[name="category"]').forEach(function (cb) {
            cb.addEventListener('change', function () {
                toggleInSet(state.categories, cb.value, cb.checked);
            });
        });

        sidebar().querySelectorAll('input[name="style"]').forEach(function (cb) {
            cb.addEventListener('change', function () {
                toggleInSet(state.styles, cb.value, cb.checked);
            });
        });

        sidebar().querySelectorAll('.swatch').forEach(function (btn) {
            btn.addEventListener('click', function () {
                const slug = btn.dataset.color;
                const active = btn.classList.toggle('is-active');
                toggleInSet(state.colors, slug, active);
            });
        });

        sidebar().querySelectorAll('.size-options button').forEach(function (btn) {
            btn.addEventListener('click', function () {
                const size = btn.dataset.size;
                const active = btn.classList.toggle('is-active');
                toggleInSet(state.sizes, size, active);
            });
        });

        bindPriceRange();

        document.getElementById('applyFilters').addEventListener('click', function () {
            applyAndRender();
            closeMobileDrawer();
        });
        document.getElementById('resetFilters').addEventListener('click', resetFilters);

        sidebar().addEventListener('change', function () {});
    }

    function sidebar() { return document.getElementById('filtersSidebar'); }

    function toggleInSet(set, value, on) {
        if (on) set.add(value); else set.delete(value);
    }

    function bindPriceRange() {
        const minInput = document.getElementById('priceMinInput');
        const maxInput = document.getElementById('priceMaxInput');
        const fill     = document.getElementById('priceFill');
        const minVal   = document.getElementById('priceMinValue');
        const maxVal   = document.getElementById('priceMaxValue');

        function update() {
            let lo = parseInt(minInput.value, 10);
            let hi = parseInt(maxInput.value, 10);

            if (lo > hi - 1) {

                if (document.activeElement === minInput) { lo = hi - 1; minInput.value = lo; }
                else { hi = lo + 1; maxInput.value = hi; }
            }
            state.priceMin = lo;
            state.priceMax = hi;
            minVal.textContent = '$' + lo;
            maxVal.textContent = '$' + hi;

            const range = PRICE_BOUND_MAX - PRICE_BOUND_MIN;
            const left  = ((lo - PRICE_BOUND_MIN) / range) * 100;
            const right = ((hi - PRICE_BOUND_MIN) / range) * 100;
            fill.style.left  = left + '%';
            fill.style.width = (right - left) + '%';
        }

        minInput.addEventListener('input', update);
        maxInput.addEventListener('input', update);
        update();
    }

    function resetFilters() {
        state.categories.clear();
        state.styles.clear();
        state.colors.clear();
        state.sizes.clear();
        state.priceMin = PRICE_BOUND_MIN;
        state.priceMax = PRICE_BOUND_MAX;

        sidebar().querySelectorAll('input[type=checkbox]').forEach(function (cb) { cb.checked = false; });
        sidebar().querySelectorAll('.swatch.is-active, .size-options button.is-active').forEach(function (b) {
            b.classList.remove('is-active');
        });

        renderFilters();
        applyAndRender();
    }

    function getFilteredProducts() {

        let list = PRODUCTS.filter(function (p) {

            if (state.categories.size && !state.categories.has(p.category)) return false;

            if (state.styles.size && !state.styles.has(p.style)) return false;

            if (p.price < state.priceMin || p.price > state.priceMax) return false;

            if (state.colors.size) {
                const hit = p.colors.some(function (c) { return state.colors.has(c); });
                if (!hit) return false;
            }

            if (state.sizes.size) {
                const hit = p.sizes.some(function (s) { return state.sizes.has(s); });
                if (!hit) return false;
            }
            return true;
        });

        list = applySort(list);
        return list;
    }

    function applySort(list) {
        const arr = list.slice();
        switch (state.sort) {
            case 'price-asc':  arr.sort(function (a, b) { return a.price - b.price; }); break;
            case 'price-desc': arr.sort(function (a, b) { return b.price - a.price; }); break;
            case 'rating':     arr.sort(function (a, b) { return b.rating - a.rating; }); break;

        }
        return arr;
    }

    function applyAndRender() {
        const list = getFilteredProducts();
        renderProducts(list);
        const countEl = document.getElementById('catalogCount');
        if (countEl) countEl.textContent = '(' + list.length + ' items)';
    }

    
    function renderProducts(list) {
        const grid = document.getElementById('productsGrid');
        const empty = document.getElementById('catalogEmpty');
        if (!grid) return;

        if (!list.length) {
            grid.innerHTML = '';
            empty.style.display = 'block';
            return;
        }
        empty.style.display = 'none';

        grid.innerHTML = list.map(cardHtml).join('');

        grid.querySelectorAll('.product-card').forEach(function (card) {
            card.addEventListener('click', function (e) {

                if (e.target.closest('.edit-price-btn, .product-card__fav, .product-card__quick-add')) return;
                const id = card.dataset.id;
                if (window.ProductModal && id) window.ProductModal.open(id);
            });
        });

        if (typeof initEditButtons === 'function') initEditButtons();
    }

    
    function cardHtml(p) {

        let priceBlock;
        if (p.discountPercent > 0 && p.oldPrice) {
            priceBlock = '' +
                '<p class="product-card__price">' +
                    '<span class="product-card__price-current">$' + p.price + '</span>' +
                    '<span class="product-card__price-original">$' + p.oldPrice + '</span>' +
                    '<span class="product-card__discount">-' + p.discountPercent + '%</span>' +
                '</p>';
        } else {
            priceBlock = '<p class="product-card__price"><span class="product-card__price-current">$' + p.price + '</span></p>';
        }

        const discountBadge = (p.discountPercent > 0)
            ? '<span class="product-card__discount">-' + p.discountPercent + '%</span>'
            : '';

        return '' +
            '<li class="products__item">' +
                '<article class="product-card" data-id="' + p.id + '">' +
                    discountBadge +
                    '<button class="product-card__fav" type="button" aria-label="Add to wishlist">♥</button>' +
                    '<button class="product-card__view" type="button">Quick view</button>' +
                    '<div class="product-card__image-wrap">' +
                        '<img src="' + p.images[0] + '" alt="' + escapeHtml(p.name) + '" class="product-card__image">' +
                    '</div>' +
                    '<h3 class="product-card__title">' + escapeHtml(p.name) + '</h3>' +
                    '<div class="product-card__rating">' +
                        '<span class="pdetails__stars">' + buildStarsHtml(p.rating) + '</span>' +
                        '<span class="product-card__rating-value">' + p.rating.toFixed(1) + '/5</span>' +
                    '</div>' +
                    priceBlock +
                '</article>' +
            '</li>';
    }

    function escapeHtml(s) {
        return String(s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    }

    function bindMobileDrawer() {
        const toggle  = document.getElementById('filtersToggle');
        const sidebar = document.getElementById('filtersSidebar');
        const overlay = document.getElementById('filtersOverlay');
        if (!toggle || !sidebar || !overlay) return;

        toggle.addEventListener('click', function () {
            sidebar.classList.add('is-open');
            overlay.classList.add('is-open');
        });
        overlay.addEventListener('click', closeMobileDrawer);
    }
    function closeMobileDrawer() {
        const sidebar = document.getElementById('filtersSidebar');
        const overlay = document.getElementById('filtersOverlay');
        sidebar && sidebar.classList.remove('is-open');
        overlay && overlay.classList.remove('is-open');
    }

    function bindHeaderSearch() {
        const input = document.querySelector('.header__search-input');
        if (!input) return;
        input.addEventListener('input', function () {
            const q = input.value.trim().toLowerCase();
            if (!q) { applyAndRender(); return; }
            const list = getFilteredProducts().filter(function (p) {
                return p.name.toLowerCase().indexOf(q) !== -1;
            });
            renderProducts(list);
        });
    }

    function init() {
        renderFilters();
        bindMobileDrawer();
        bindHeaderSearch();

        const sortSelect = document.getElementById('sortSelect');
        if (sortSelect) {
            sortSelect.addEventListener('change', function () {
                state.sort = sortSelect.value;
                applyAndRender();
            });
        }

        applyAndRender();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {

            Promise.resolve().then(init);
        });
    } else {
        init();
    }
})();
