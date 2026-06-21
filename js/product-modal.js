
(function () {
    'use strict';

    let currentProduct = null;
    let selectedColor  = null;
    let selectedSize   = null;
    let selectedQty    = 1;
    let activeImageIdx = 0;

    function open(productId) {
        const product = getProductById(productId);
        if (!product) return;

        currentProduct = product;

        selectedColor   = product.colors[0];
        selectedSize    = product.sizes[0];
        selectedQty     = 1;
        activeImageIdx  = 0;

        renderModal();
        document.body.style.overflow = 'hidden';
        bindEvents();
    }

    function close() {
        const root = document.getElementById('productModalRoot');
        if (root) root.innerHTML = '';
        document.body.style.overflow = '';
        currentProduct = null;
    }

    function renderModal() {
        const root = document.getElementById('productModalRoot');
        if (!root) return;
        const p = currentProduct;

        root.innerHTML = '' +
        '<div class="product-modal" id="productModal">' +
            '<div class="product-modal__card" role="dialog" aria-modal="true" aria-label="' + escapeAttr(p.name) + '">' +
                '<button class="product-modal__close" id="modalClose" aria-label="Close">×</button>' +
                '<div class="product-modal__grid">' +

                    '<div class="gallery">' +
                        '<div class="gallery__main" id="galleryMain">' +
                            '<img src="' + p.images[0] + '" alt="' + escapeAttr(p.name) + '" id="galleryMainImg">' +
                        '</div>' +
                        '<div class="gallery__thumbs" id="galleryThumbs">' +
                            p.images.map(function (src, i) {
                                return '<button class="gallery__thumb' + (i === 0 ? ' is-active' : '') + '" data-img="' + i + '" type="button">' +
                                    '<img src="' + src + '" alt="">' +
                                '</button>';
                            }).join('') +
                        '</div>' +
                    '</div>' +

                    '<div class="pdetails">' +
                        '<div class="pdetails__category">' + escapeHtml(CATEGORIES[p.category]) + ' / ' + escapeHtml(p.style) + '</div>' +
                        '<h2 class="pdetails__title">' + escapeHtml(p.name) + '</h2>' +
                        '<div class="pdetails__rating">' +
                            '<span class="pdetails__stars">' + buildStarsHtml(p.rating) + '</span>' +
                            '<span>' + p.rating.toFixed(1) + '/5</span>' +
                        '</div>' +
                        priceBlockHtml(p) +
                        '<p class="pdetails__desc">' + escapeHtml(p.description) + '</p>' +

                        '<div class="pdetails__option">' +
                            '<span class="pdetails__option-label">Select Colors <span id="colorName">' + escapeHtml(COLORS[selectedColor].name) + '</span></span>' +
                            '<div class="pdetails__colors" id="colorPicker">' +
                                p.colors.map(function (slug) {
                                    return '<button type="button" class="pdetails__color-btn' + (slug === selectedColor ? ' is-active' : '') + '" ' +
                                        'data-color="' + slug + '" style="background:' + COLORS[slug].hex + '" ' +
                                        'aria-label="' + escapeAttr(COLORS[slug].name) + '"></button>';
                                }).join('') +
                            '</div>' +
                        '</div>' +

                        '<div class="pdetails__option">' +
                            '<span class="pdetails__option-label">Choose Size</span>' +
                            '<div class="pdetails__sizes" id="sizePicker">' +
                                p.sizes.map(function (s) {
                                    return '<button type="button" class="pdetails__size-btn' + (s === selectedSize ? ' is-active' : '') + '" data-size="' + s + '">' + s + '</button>';
                                }).join('') +
                            '</div>' +
                        '</div>' +

                        '<div class="pdetails__buy">' +
                            '<div class="qty-stepper">' +
                                '<button type="button" id="qtyMinus" aria-label="Decrease">−</button>' +
                                '<span class="qty-stepper__value" id="qtyValue">1</span>' +
                                '<button type="button" id="qtyPlus" aria-label="Increase">+</button>' +
                            '</div>' +
                            '<button type="button" class="pdetails__add" id="addToCartBtn">Add to Cart</button>' +
                        '</div>' +

                        '<div class="tabs" id="tabs">' +
                            '<div class="tabs__nav">' +
                                '<button class="tabs__btn is-active" data-tab="details">Product Details</button>' +
                                '<button class="tabs__btn" data-tab="rating">Rating &amp; Reviews</button>' +
                                '<button class="tabs__btn" data-tab="faq">FAQs</button>' +
                            '</div>' +
                            '<div class="tabs__panel is-active" data-panel="details">' + detailsPanel(p) + '</div>' +
                            '<div class="tabs__panel" data-panel="rating">' + ratingPanel(p) + '</div>' +
                            '<div class="tabs__panel" data-panel="faq">' + faqPanel(p) + '</div>' +
                        '</div>' +
                    '</div>' +

                '</div>' +
            '</div>' +
        '</div>';
    }

    function priceBlockHtml(p) {
        if (p.discountPercent > 0 && p.oldPrice) {
            return '' +
                '<div class="pdetails__price">' +
                    '<span class="pdetails__price-current">$' + p.price + '</span>' +
                    '<span class="pdetails__price-original">$' + p.oldPrice + '</span>' +
                    '<span class="pdetails__discount">-' + p.discountPercent + '%</span>' +
                '</div>';
        }
        return '<div class="pdetails__price"><span class="pdetails__price-current">$' + p.price + '</span></div>';
    }

    function detailsPanel(p) {
        return '' +
            '<p>' + escapeHtml(p.description) + '</p>' +
            '<ul style="margin-top:12px; padding-left:18px; list-style:disc;">' +
                '<li>Category: ' + escapeHtml(CATEGORIES[p.category]) + '</li>' +
                '<li>Style: ' + escapeHtml(p.style) + '</li>' +
                '<li>Available colors: ' + p.colors.map(function (c) { return escapeHtml(COLORS[c].name); }).join(', ') + '</li>' +
                '<li>Available sizes: ' + p.sizes.join(', ') + '</li>' +
            '</ul>';
    }
    function ratingPanel(p) {
        return '' +
            '<p><strong>' + p.rating.toFixed(1) + ' / 5.0</strong> average rating</p>' +
            '<p style="margin-top:8px;">"Great quality and fits perfectly! Exactly as described." — Verified Buyer</p>' +
            '<p style="margin-top:8px;">"Comfortable material and the print hasn\'t faded after several washes." — Happy Customer</p>';
    }
    function faqPanel(p) {
        return '' +
            '<p><strong>How does it fit?</strong><br>This item is a regular fit. If you are between sizes, we recommend sizing up for a more relaxed look.</p>' +
            '<p style="margin-top:8px;"><strong>What is it made of?</strong><br>100% organic cotton, machine washable at 30°C.</p>' +
            '<p style="margin-top:8px;"><strong>When will it arrive?</strong><br>Standard delivery takes 3–5 business days.</p>';
    }

    function bindEvents() {
        const modal = document.getElementById('productModal');
        if (!modal) return;

        document.getElementById('modalClose').addEventListener('click', close);
        modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
        document.addEventListener('keydown', onEscKey);

        document.getElementById('galleryThumbs').addEventListener('click', function (e) {
            const btn = e.target.closest('.gallery__thumb');
            if (!btn) return;
            activeImageIdx = parseInt(btn.dataset.img, 10);
            setActiveImage();
        });

        document.getElementById('colorPicker').addEventListener('click', function (e) {
            const btn = e.target.closest('.pdetails__color-btn');
            if (!btn) return;
            selectedColor = btn.dataset.color;

            this.querySelectorAll('.pdetails__color-btn').forEach(function (b) { b.classList.remove('is-active'); });
            btn.classList.add('is-active');
            document.getElementById('colorName').textContent = COLORS[selectedColor].name;
        });

        document.getElementById('sizePicker').addEventListener('click', function (e) {
            const btn = e.target.closest('.pdetails__size-btn');
            if (!btn) return;
            selectedSize = btn.dataset.size;
            this.querySelectorAll('.pdetails__size-btn').forEach(function (b) { b.classList.remove('is-active'); });
            btn.classList.add('is-active');
        });

        document.getElementById('qtyMinus').addEventListener('click', function () {
            selectedQty = Math.max(1, selectedQty - 1);
            document.getElementById('qtyValue').textContent = selectedQty;
        });
        document.getElementById('qtyPlus').addEventListener('click', function () {
            selectedQty = Math.min(99, selectedQty + 1);
            document.getElementById('qtyValue').textContent = selectedQty;
        });

        document.getElementById('addToCartBtn').addEventListener('click', function () {

            window.CartStore.addToCart(currentProduct, selectedColor, selectedSize, selectedQty);
            showToast(currentProduct.name + ' added to cart');
        });

        document.getElementById('tabs').addEventListener('click', function (e) {
            const btn = e.target.closest('.tabs__btn');
            if (!btn) return;
            const tab = btn.dataset.tab;
            this.querySelectorAll('.tabs__btn').forEach(function (b) { b.classList.remove('is-active'); });
            btn.classList.add('is-active');
            this.parentElement.querySelectorAll('.tabs__panel').forEach(function (panel) {
                panel.classList.toggle('is-active', panel.dataset.panel === tab);
            });
        });
    }

    function setActiveImage() {
        const p = currentProduct;
        document.getElementById('galleryMainImg').src = p.images[activeImageIdx];
        document.querySelectorAll('#galleryThumbs .gallery__thumb').forEach(function (t, i) {
            t.classList.toggle('is-active', i === activeImageIdx);
        });
    }

    function onEscKey(e) {
        if (e.key === 'Escape') {
            close();
            document.removeEventListener('keydown', onEscKey);
        }
    }

    let toastTimer = null;
    function showToast(msg) {
        const toast = document.getElementById('toast');
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 2200);
    }

    function escapeHtml(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }
    function escapeAttr(s) { return escapeHtml(s).replace(/"/g, '&quot;'); }

    window.ProductModal = { open: open, close: close };
})();
