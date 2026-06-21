
(function () {
    'use strict';

    const PROMO_CODES = {
        'SAVE10': 10,
        'SAVE20': 20
    };

    let activePromo = null;
    const SHIPPING_FLAT = 20;

    function render() {
        const inner = document.getElementById('cartInner');
        if (!inner) return;

        const cart = CartStore.getCart();

        if (!cart.length) {
            inner.innerHTML = emptyHtml();
            return;
        }

        inner.innerHTML = '' +
            '<div class="cart-items" id="cartItems">' +
                cart.map(itemHtml).join('') +
            '</div>' +
            summaryHtml();
    }

    
    function itemHtml(item, index) {
        const colorName = COLORS[item.color] ? COLORS[item.color].name : item.color;
        return '' +
            '<div class="cart-item" data-index="' + index + '">' +
                '<div class="cart-item__img">' +
                    '<img src="' + item.image + '" alt="' + escapeAttr(item.name) + '">' +
                '</div>' +
                '<div class="cart-item__info">' +
                    '<h3 class="cart-item__name">' + escapeHtml(item.name) + '</h3>' +
                    '<p class="cart-item__meta">Color: <strong>' + escapeHtml(colorName) + '</strong></p>' +
                    '<p class="cart-item__meta">Size: <strong>' + item.size + '</strong></p>' +
                    '<div class="cart-item__qty">' +
                        '<button type="button" data-action="dec" aria-label="Decrease quantity">−</button>' +
                        '<span>' + item.qty + '</span>' +
                        '<button type="button" data-action="inc" aria-label="Increase quantity">+</button>' +
                    '</div>' +
                '</div>' +
                '<div class="cart-item__price">$' + (item.price * item.qty) + '</div>' +
                '<button class="cart-item__remove" type="button" data-action="remove" aria-label="Remove item">×</button>' +
            '</div>';
    }

    
    function emptyHtml() {
        return '' +
            '<div class="cart-empty">' +
                '<h2>Your cart is empty</h2>' +
                '<p>Looks like you haven\'t added anything yet.</p>' +
                '<a href="catalog.html" class="btn btn--primary">Continue shopping</a>' +
            '</div>';
    }

    
    function summaryHtml() {
        const subtotal = CartStore.getSubtotal();

        let promoDiscount = 0;
        if (activePromo) {
            promoDiscount = Math.round(subtotal * activePromo.percent / 100);
        }

        const shipping = (subtotal === 0) ? 0 : (subtotal - promoDiscount >= 150 ? 0 : SHIPPING_FLAT);
        const total = subtotal - promoDiscount + shipping;

        const appliedNote = activePromo
            ? '<div class="promo__msg promo__msg--ok">Promo "' + activePromo.code + '" applied (−' + activePromo.percent + '%)</div>'
            : '<div class="promo__msg" id="promoMsg"></div>';

        return '' +
            '<aside class="summary">' +
                '<h2 class="summary__title">Order Summary</h2>' +

                '<div class="summary__row"><span>Subtotal</span><span class="summary__subtotal">$' + subtotal + '</span></div>' +
                '<div class="summary__row"><span>Discount (-' + activePromoPercent() + '%)</span><span class="summary__discount">-$' + promoDiscount + '</span></div>' +
                '<div class="summary__row"><span>Delivery fee</span><span class="summary__shipping">$' + shipping + '</span></div>' +
                '<div class="summary__divider"></div>' +
                '<div class="summary__total"><span>Total</span><span>$' + total + '</span></div>' +

                '<div class="promo">' +
                    '<input type="text" class="promo__input" id="promoInput" placeholder="Add promo code" autocomplete="off">' +
                    '<button class="promo__btn" id="promoBtn" type="button">Apply</button>' +
                '</div>' +
                appliedNote +

                '<button class="summary__checkout" id="checkoutBtn" type="button">Go to checkout</button>' +
                '<div style="margin-top:12px;"><a href="catalog.html" style="color:var(--color-text-muted); text-decoration:underline; font-size:14px;">← Continue shopping</a></div>' +
            '</aside>';
    }

    function activePromoPercent() {
        return activePromo ? activePromo.percent : 0;
    }

    function bindEvents() {
        const inner = document.getElementById('cartInner');
        if (!inner) return;

        inner.addEventListener('click', function (e) {
            const btn = e.target.closest('[data-action]');
            if (!btn) return;
            const row = btn.closest('.cart-item');
            if (!row) return;
            const index = parseInt(row.dataset.index, 10);
            const action = btn.dataset.action;

            if (action === 'inc')      CartStore.changeQty(index, +1);
            else if (action === 'dec') CartStore.changeQty(index, -1);
            else if (action === 'remove') {
                CartStore.removeItem(index);
                showToast('Item removed');
            }

            render();
        });

        const promoBtn = document.getElementById('promoBtn');
        const promoInput = document.getElementById('promoInput');
        if (promoBtn && promoInput) {
            promoBtn.addEventListener('click', applyPromo);
            promoInput.addEventListener('keydown', function (e) {
                if (e.key === 'Enter') { e.preventDefault(); applyPromo(); }
            });
        }

        const checkout = document.getElementById('checkoutBtn');
        if (checkout) {
            checkout.addEventListener('click', function () {
                showToast('Checkout is not part of this assignment 🛒');
            });
        }
    }

    function applyPromo() {
        const input = document.getElementById('promoInput');
        const code = (input.value || '').trim().toUpperCase();
        const msg = document.getElementById('promoMsg');
        if (!msg) return;

        if (PROMO_CODES.hasOwnProperty(code)) {
            activePromo = { code: code, percent: PROMO_CODES[code] };
            showToast('Promo code applied: ' + code);
            render();
            bindPromoAgain();
        } else {
            activePromo = null;
            msg.className = 'promo__msg promo__msg--err promo__msg--visible';
            msg.textContent = 'Invalid promo code. Try SAVE10 or SAVE20.';
            render();
            bindPromoAgain();
        }
    }

    function bindPromoAgain() {
        const promoBtn = document.getElementById('promoBtn');
        const promoInput = document.getElementById('promoInput');
        if (promoBtn && promoInput) {
            promoBtn.addEventListener('click', applyPromo);
            promoInput.addEventListener('keydown', function (e) {
                if (e.key === 'Enter') { e.preventDefault(); applyPromo(); }
            });
            promoInput.focus();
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

    function init() {
        render();
        bindEvents();
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
