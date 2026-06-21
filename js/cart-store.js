(function () {
    'use strict';

    const CART_KEY = 'shop_cart';

    function getCart() {
        try {
            const raw = localStorage.getItem(CART_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            return [];
        }
    }

    function saveCart(cart) {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
        updateCartBadge();
    }

    function addToCart(product, color, size, qty) {
        const cart = getCart();
        const existing = cart.find(function (item) {
            return String(item.id) === String(product.id)
                && item.color === color
                && item.size === size;
        });

        if (existing) {
            existing.qty += qty;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                image: product.images ? product.images[0] : '',
                price: product.price,
                color: color,
                size: size,
                qty: qty
            });
        }
        saveCart(cart);
        return cart;
    }

    function changeQty(index, delta) {
        const cart = getCart();
        if (!cart[index]) return cart;
        cart[index].qty += delta;
        if (cart[index].qty < 1) {
            cart.splice(index, 1);
        }
        saveCart(cart);
        return cart;
    }

    function setQty(index, qty) {
        const cart = getCart();
        if (!cart[index]) return cart;
        cart[index].qty = Math.max(1, qty);
        saveCart(cart);
        return cart;
    }

    function removeItem(index) {
        const cart = getCart();
        cart.splice(index, 1);
        saveCart(cart);
        return cart;
    }

    function clearCart() {
        saveCart([]);
    }

    function getTotalCount() {
        return getCart().reduce(function (sum, item) { return sum + item.qty; }, 0);
    }

    function getSubtotal() {
        return getCart().reduce(function (sum, item) {
            return sum + item.price * item.qty;
        }, 0);
    }

    function updateCartBadge() {
        const count = getTotalCount();
        const badges = document.querySelectorAll('[data-cart-count]');
        badges.forEach(function (badge) {
            badge.textContent = String(count);
            badge.style.display = count > 0 ? 'flex' : 'none';
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', updateCartBadge);
    } else {
        updateCartBadge();
    }

    window.CartStore = {
        getCart: getCart,
        saveCart: saveCart,
        addToCart: addToCart,
        changeQty: changeQty,
        setQty: setQty,
        removeItem: removeItem,
        clearCart: clearCart,
        getTotalCount: getTotalCount,
        getSubtotal: getSubtotal,
        updateCartBadge: updateCartBadge
    };
})();
