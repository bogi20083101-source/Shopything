// ============================================================
//  Практическая работа 12: Система скидок
//  (встраивается в существующую страницу SHOP.CO)
// ============================================================

(function() {
    'use strict';

    const DISCOUNT_CLASS = 'product-card__discount';
    const PRICE_CURRENT_CLASS = 'product-card__price-current';
    const PRICE_ORIGINAL_CLASS = 'product-card__price-original';
    const PRICE_PARENT_CLASS = 'product-card__price';

    function parsePrice(text) {
        const cleaned = String(text).replace(/[^0-9.]/g, '');
        return parseFloat(cleaned) || 0;
    }

    function formatPrice(amount) {
        return '$' + Math.round(amount);
    }

    function updateCard(card, newPrice, discountPercent) {
        const priceContainer = card.querySelector('.' + PRICE_PARENT_CLASS);
        if (!priceContainer) return;

        let currentEl = priceContainer.querySelector('.' + PRICE_CURRENT_CLASS);
        let originalEl = priceContainer.querySelector('.' + PRICE_ORIGINAL_CLASS);
        let discountEl = priceContainer.querySelector('.' + DISCOUNT_CLASS);

        if (!currentEl) {
            currentEl = document.createElement('span');
            currentEl.className = PRICE_CURRENT_CLASS;
            priceContainer.prepend(currentEl);
        }

        if (!originalEl) {
            originalEl = document.createElement('span');
            originalEl.className = PRICE_ORIGINAL_CLASS;
            currentEl.after(originalEl);
        }

        if (!discountEl) {
            discountEl = document.createElement('span');
            discountEl.className = DISCOUNT_CLASS;
            originalEl.after(discountEl);
        }

        const discountMultiplier = (100 - discountPercent) / 100;
        const discountedPrice = Math.round(newPrice * discountMultiplier);

        currentEl.textContent = formatPrice(discountedPrice);
        originalEl.textContent = formatPrice(newPrice);
        discountEl.textContent = '-' + discountPercent + '%';

        if (discountPercent > 0 && discountPercent < 100) {
            originalEl.style.display = 'inline';
            discountEl.style.display = 'inline';
        } else {
            originalEl.style.display = 'none';
            discountEl.style.display = 'none';
            if (discountPercent === 0) {
                currentEl.textContent = formatPrice(newPrice);
            }
        }

        if (discountPercent >= 100) {
            currentEl.textContent = '$0';
            originalEl.style.display = 'inline';
            discountEl.style.display = 'inline';
            discountEl.textContent = '-' + Math.min(discountPercent, 100) + '%';
        }
    }

    function createModal(card, currentPrice, currentDiscount) {
        const oldModal = document.querySelector('.price-editor-modal');
        if (oldModal) oldModal.remove();

        const overlay = document.createElement('div');
        overlay.className = 'price-editor-modal';
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.4);
            backdrop-filter: blur(4px);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            padding: 1rem;
        `;

        const modalBox = document.createElement('div');
        modalBox.style.cssText = `
            background: white;
            max-width: 420px;
            width: 100%;
            border-radius: 2rem;
            padding: 2rem 1.8rem 2rem;
            box-shadow: 0 30px 60px rgba(0,0,0,0.2);
            animation: slideUp 0.25s ease;
        `;

        const styleSheet = document.createElement('style');
        styleSheet.textContent = `
            @keyframes slideUp {
                from { transform: translateY(30px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
        `;
        document.head.appendChild(styleSheet);

        const title = document.createElement('h3');
        title.textContent = 'Редактировать товар';
        title.style.cssText = `
            font-size: 1.4rem;
            font-weight: 600;
            margin: 0 0 0.25rem 0;
            color: #0b1a33;
        `;

        const subtitle = document.createElement('p');
        subtitle.textContent = 'Измените цену и добавьте скидку';
        subtitle.style.cssText = `
            color: #5e6f8d;
            margin: 0 0 1.5rem 0;
            font-size: 0.9rem;
        `;

        const priceLabel = document.createElement('label');
        priceLabel.textContent = 'Цена ($)';
        priceLabel.style.cssText = `
            display: block;
            font-weight: 500;
            font-size: 0.9rem;
            color: #1e293b;
            margin-bottom: 0.25rem;
        `;

        const priceInput = document.createElement('input');
        priceInput.type = 'number';
        priceInput.min = 0;
        priceInput.step = 1;
        priceInput.value = currentPrice;
        priceInput.style.cssText = `
            width: 100%;
            padding: 0.7rem 1rem;
            border: 1px solid #dce3ec;
            border-radius: 60px;
            font-size: 1rem;
            outline: none;
            transition: 0.15s;
            margin-bottom: 1.2rem;
            background: #f8fafc;
        `;
        priceInput.addEventListener('focus', function() {
            this.style.borderColor = '#3b82f6';
            this.style.background = 'white';
        });
        priceInput.addEventListener('blur', function() {
            this.style.borderColor = '#dce3ec';
            this.style.background = '#f8fafc';
        });

        const discountLabel = document.createElement('label');
        discountLabel.textContent = 'Скидка (%)';
        discountLabel.style.cssText = `
            display: block;
            font-weight: 500;
            font-size: 0.9rem;
            color: #1e293b;
            margin-bottom: 0.25rem;
        `;

        const discountInput = document.createElement('input');
        discountInput.type = 'number';
        discountInput.min = 0;
        discountInput.max = 100;
        discountInput.step = 1;
        discountInput.value = currentDiscount;
        discountInput.style.cssText = `
            width: 100%;
            padding: 0.7rem 1rem;
            border: 1px solid #dce3ec;
            border-radius: 60px;
            font-size: 1rem;
            outline: none;
            transition: 0.15s;
            margin-bottom: 1.8rem;
            background: #f8fafc;
        `;
        discountInput.addEventListener('focus', function() {
            this.style.borderColor = '#3b82f6';
            this.style.background = 'white';
        });
        discountInput.addEventListener('blur', function() {
            this.style.borderColor = '#dce3ec';
            this.style.background = '#f8fafc';
        });

        const btnGroup = document.createElement('div');
        btnGroup.style.cssText = `
            display: flex;
            gap: 0.7rem;
            margin-top: 0.25rem;
        `;

        const saveBtn = document.createElement('button');
        saveBtn.textContent = 'Сохранить';
        saveBtn.style.cssText = `
            flex: 1;
            background: #0b1a33;
            color: white;
            border: none;
            padding: 0.7rem 0;
            border-radius: 60px;
            font-weight: 600;
            font-size: 1rem;
            cursor: pointer;
            transition: 0.15s;
        `;
        saveBtn.addEventListener('mouseenter', function() {
            this.style.background = '#1e2f4a';
        });
        saveBtn.addEventListener('mouseleave', function() {
            this.style.background = '#0b1a33';
        });

        const cancelBtn = document.createElement('button');
        cancelBtn.textContent = 'Отмена';
        cancelBtn.style.cssText = `
            flex: 0.6;
            background: #f1f4f9;
            color: #1e293b;
            border: none;
            padding: 0.7rem 0;
            border-radius: 60px;
            font-weight: 500;
            font-size: 1rem;
            cursor: pointer;
            transition: 0.15s;
        `;
        cancelBtn.addEventListener('mouseenter', function() {
            this.style.background = '#e2e8f0';
        });
        cancelBtn.addEventListener('mouseleave', function() {
            this.style.background = '#f1f4f9';
        });

        btnGroup.appendChild(saveBtn);
        btnGroup.appendChild(cancelBtn);

        modalBox.appendChild(title);
        modalBox.appendChild(subtitle);
        modalBox.appendChild(priceLabel);
        modalBox.appendChild(priceInput);
        modalBox.appendChild(discountLabel);
        modalBox.appendChild(discountInput);
        modalBox.appendChild(btnGroup);

        overlay.appendChild(modalBox);
        document.body.appendChild(overlay);

        function closeModal() {
            overlay.remove();
            if (styleSheet.parentNode) styleSheet.remove();
        }

        cancelBtn.addEventListener('click', closeModal);

        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) closeModal();
        });

        saveBtn.addEventListener('click', function() {
            let newPrice = parseFloat(priceInput.value);
            let newDiscount = parseFloat(discountInput.value);

            if (isNaN(newPrice) || newPrice < 0) newPrice = 0;
            if (isNaN(newDiscount) || newDiscount < 0) newDiscount = 0;
            if (newDiscount > 100) newDiscount = 100;

            updateCard(card, newPrice, newDiscount);

            card.dataset.price = newPrice;
            card.dataset.discount = newDiscount;

            closeModal();
        });

        function handleEnter(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                saveBtn.click();
            }
        }
        priceInput.addEventListener('keydown', handleEnter);
        discountInput.addEventListener('keydown', handleEnter);

        priceInput.focus();
        priceInput.select();
    }

    function initEditButtons() {
        const cards = document.querySelectorAll('.product-card');

        cards.forEach(function(card) {
            if (card.querySelector('.edit-product-btn')) return;

            let priceEl = card.querySelector('.' + PRICE_CURRENT_CLASS);
            let originalEl = card.querySelector('.' + PRICE_ORIGINAL_CLASS);
            let discountEl = card.querySelector('.' + DISCOUNT_CLASS);

            let currentPrice = 0;
            let discountPercent = 0;

            if (priceEl) {
                currentPrice = parsePrice(priceEl.textContent);
            } else {
                const plainPrice = card.querySelector('.product-card__price');
                if (plainPrice) {
                    const clone = plainPrice.cloneNode(true);
                    clone.querySelectorAll('span').forEach(el => el.remove());
                    const raw = clone.textContent.trim();
                    currentPrice = parsePrice(raw);
                }
            }

            if (originalEl) {
                const origPrice = parsePrice(originalEl.textContent);
                if (origPrice > 0) {
                    if (priceEl) {
                        const curr = parsePrice(priceEl.textContent);
                        if (curr < origPrice) {
                            discountPercent = Math.round((1 - curr / origPrice) * 100);
                        }
                    }
                    currentPrice = origPrice;
                }
            }

            if (discountEl) {
                const discountText = discountEl.textContent.trim();
                const match = discountText.match(/(\d+)/);
                if (match) {
                    discountPercent = parseInt(match[1], 10);
                }
            }

            card.dataset.price = currentPrice;
            card.dataset.discount = discountPercent;

            const editBtn = document.createElement('button');
            editBtn.className = 'edit-product-btn';
            editBtn.textContent = '✎ Редактировать';
            editBtn.style.cssText = `
                background: #eef2f6;
                border: none;
                border-radius: 40px;
                padding: 0.4rem 1rem;
                font-size: 0.75rem;
                font-weight: 500;
                color: #1e293b;
                cursor: pointer;
                transition: 0.15s;
                margin-top: 0.6rem;
                width: 100%;
                letter-spacing: 0.3px;
            `;
            editBtn.addEventListener('mouseenter', function() {
                this.style.background = '#dce3ec';
            });
            editBtn.addEventListener('mouseleave', function() {
                this.style.background = '#eef2f6';
            });

            const priceContainer = card.querySelector('.' + PRICE_PARENT_CLASS);
            if (priceContainer) {
                priceContainer.parentNode.insertBefore(editBtn, priceContainer.nextSibling);
            } else {
                card.appendChild(editBtn);
            }

            editBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();

                const storedPrice = parseFloat(card.dataset.price) || 0;
                const storedDiscount = parseFloat(card.dataset.discount) || 0;

                createModal(card, storedPrice, storedDiscount);
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initEditButtons);
    } else {
        initEditButtons();
    }

    window.initEditButtons = initEditButtons;
})();