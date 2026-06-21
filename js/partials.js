
(function () {
    'use strict';

    function headerHtml() {
        return '' +
        '<header class="header">' +
            '<div class="container header__inner">' +
                '<a href="index.html" class="header__logo">SHOP.CO</a>' +

                '<nav class="header__nav" aria-label="Main navigation">' +
                    '<ul class="header__nav-list">' +
                        '<li class="header__nav-item header__nav-item--dropdown">' +
                            '<a href="catalog.html" class="header__nav-link">' +
                                'Shop <img src="assets/icons/chevron-down.svg" alt="" width="14" height="14">' +
                            '</a>' +
                        '</li>' +
                        '<li class="header__nav-item"><a href="catalog.html" class="header__nav-link">On Sale</a></li>' +
                        '<li class="header__nav-item"><a href="catalog.html" class="header__nav-link">New Arrivals</a></li>' +
                        '<li class="header__nav-item"><a href="catalog.html" class="header__nav-link">Brands</a></li>' +
                    '</ul>' +
                '</nav>' +

                '<form class="header__search" role="search" onsubmit="return false">' +
                    '<img src="image/Vector (2).png" alt="" class="header__search-icon" width="20" height="20">' +
                    '<input type="search" class="header__search-input" placeholder="Search for products..." aria-label="Search for products">' +
                '</form>' +

                '<div class="header__actions">' +
                    '<a href="account.html" class="header__action" aria-label="User profile">' +
                        '<img src="image/Vector (1).png" alt="" width="24" height="24">' +
                    '</a>' +
                    '<a href="cart.html" class="header__action" aria-label="Shopping cart">' +
                        '<img src="image/Vector.png" alt="" width="24" height="24">' +
                        '<span class="cart-badge" data-cart-count>0</span>' +
                    '</a>' +
                '</div>' +
            '</div>' +
        '</header>';
    }

    function footerHtml() {
        return '' +
        '<footer class="footer">' +
            '<div class="container">' +
                '<div class="footer__top">' +
                    '<div class="footer__brand">' +
                        '<a href="index.html" class="footer__logo">SHOP.CO</a>' +
                        '<p class="footer__description">We have clothes that suits your style and which you\'re proud to wear. From women to men.</p>' +
                        '<ul class="footer__social">' +
                            '<li><a href="#" class="footer__social-link"><img src="image/Vector (14).png" alt="" width="20" height="20"></a></li>' +
                            '<li><a href="#" class="footer__social-link"><img src="image/Vector (12).png" alt="" width="20" height="20"></a></li>' +
                            '<li><a href="#" class="footer__social-link" style="background-color:black;"><img src="image/Vector (13).png" alt="" width="20" height="20"></a></li>' +
                            '<li><a href="#" class="footer__social-link"><img src="image/Group.png" alt="" width="20" height="20"></a></li>' +
                        '</ul>' +
                    '</div>' +
                    '<nav class="footer__nav"><h3 class="footer__nav-title">COMPANY</h3><ul class="footer__nav-list">' +
                        '<li><a href="#" class="footer__nav-link">About</a></li>' +
                        '<li><a href="#" class="footer__nav-link">Features</a></li>' +
                        '<li><a href="#" class="footer__nav-link">Works</a></li>' +
                        '<li><a href="#" class="footer__nav-link">Career</a></li>' +
                    '</ul></nav>' +
                    '<nav class="footer__nav"><h3 class="footer__nav-title">HELP</h3><ul class="footer__nav-list">' +
                        '<li><a href="#" class="footer__nav-link">Customer Support</a></li>' +
                        '<li><a href="#" class="footer__nav-link">Delivery Details</a></li>' +
                        '<li><a href="#" class="footer__nav-link">Terms &amp; Conditions</a></li>' +
                        '<li><a href="#" class="footer__nav-link">Privacy Policy</a></li>' +
                    '</ul></nav>' +
                    '<nav class="footer__nav"><h3 class="footer__nav-title">FAQ</h3><ul class="footer__nav-list">' +
                        '<li><a href="#" class="footer__nav-link">Account</a></li>' +
                        '<li><a href="#" class="footer__nav-link">Manage Deliveries</a></li>' +
                        '<li><a href="#" class="footer__nav-link">Orders</a></li>' +
                        '<li><a href="#" class="footer__nav-link">Payments</a></li>' +
                    '</ul></nav>' +
                    '<nav class="footer__nav"><h3 class="footer__nav-title">RESOURCES</h3><ul class="footer__nav-list">' +
                        '<li><a href="#" class="footer__nav-link">Free eBooks</a></li>' +
                        '<li><a href="#" class="footer__nav-link">Development Tutorial</a></li>' +
                        '<li><a href="#" class="footer__nav-link">How to - Blog</a></li>' +
                        '<li><a href="#" class="footer__nav-link">Youtube Playlist</a></li>' +
                    '</ul></nav>' +
                '</div>' +
                '<div class="footer__bottom">' +
                    '<p class="footer__copyright">SHOP.CO &copy; 2000-2023, All Rights Reserved</p>' +
                    '<ul class="footer__payments">' +
                        '<li class="footer__payment"><img src="image/G Pay.png" alt="" width="46" height="30"></li>' +
                        '<li class="footer__payment"><img src="image/Visa.png" alt="" width="46" height="30"></li>' +
                        '<li class="footer__payment"><img src="image/Paypal.png" alt="" width="46" height="30"></li>' +
                        '<li class="footer__payment"><img src="image/Mastercard.png" alt="" width="46" height="30"></li>' +
                    '</ul>' +
                '</div>' +
            '</div>' +
        '</footer>';
    }

    function render() {
        document.querySelectorAll('[data-header]').forEach(function (el) {
            el.innerHTML = headerHtml();
        });
        document.querySelectorAll('[data-footer]').forEach(function (el) {
            el.innerHTML = footerHtml();
        });

        if (window.CartStore) window.CartStore.updateCartBadge();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', render);
    } else {
        render();
    }

    window.ShopPartials = { render: render };
})();
