
(function () {
    'use strict';

    const USERS_KEY   = 'shop_users';
    const SESSION_KEY = 'shop_session';

    let activeTab = 'login';

    function getUsers() {
        try {
            const raw = localStorage.getItem(USERS_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch (e) { return []; }
    }
    function saveUsers(users) {
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }
    function getSession() {
        return localStorage.getItem(SESSION_KEY);
    }
    function setSession(email) {
        if (email) localStorage.setItem(SESSION_KEY, email);
        else localStorage.removeItem(SESSION_KEY);
    }
    function findUser(email) {
        return getUsers().find(function (u) { return u.email.toLowerCase() === String(email).toLowerCase(); });
    }

    function route() {
        const root = document.getElementById('accountRoot');
        if (!root) return;

        const email = getSession();
        if (email) {

            const user = findUser(email);
            if (user) {
                root.innerHTML = profileHtml(user);
                bindProfile(user);
                return;
            }

            setSession(null);
        }

        root.innerHTML = authCardHtml(activeTab);
        bindAuth();
    }

    function authCardHtml(tab) {
        return '' +
            '<div class="account-card">' +
                '<h1 class="account-card__title">Welcome to SHOP.CO</h1>' +
                '<p class="account-card__subtitle">Sign in or create an account to continue</p>' +

                '<div class="account-tabs">' +
                    '<button type="button" data-tab="login" class="' + (tab === 'login' ? 'is-active' : '') + '">Login</button>' +
                    '<button type="button" data-tab="register" class="' + (tab === 'register' ? 'is-active' : '') + '">Register</button>' +
                '</div>' +

                '<div class="form__msg" id="authMsg"></div>' +

                (tab === 'login' ? loginFormHtml() : registerFormHtml()) +
            '</div>';
    }

    function loginFormHtml() {
        return '' +
            '<form class="form" id="loginForm" novalidate>' +
                field('loginEmail', 'Email', 'email', 'you@example.com') +
                field('loginPassword', 'Password', 'password', '••••••••') +
                '<div class="form__error" id="loginError"></div>' +
                '<button type="submit" class="form__submit">Login</button>' +
                '<p class="form__switch">No account? <a data-tab="register">Register</a></p>' +
            '</form>';
    }

    function registerFormHtml() {
        return '' +
            '<form class="form" id="registerForm" novalidate>' +
                field('regName',     'Full name', 'text', 'Ivan Ivanov') +
                field('regEmail',    'Email',     'email', 'you@example.com') +
                field('regPhone',    'Phone',     'tel',   '+7 999 123-45-67') +
                field('regPassword', 'Password',  'password', '••••••••') +
                field('regPassword2','Repeat password', 'password', '••••••••') +
                '<div class="form__error" id="regError"></div>' +
                '<button type="submit" class="form__submit">Register</button>' +
                '<p class="form__switch">Already have an account? <a data-tab="login">Login</a></p>' +
            '</form>';
    }

    
    function field(id, label, type, placeholder) {
        return '' +
            '<div class="form__field">' +
                '<label class="form__label" for="' + id + '">' + label + '</label>' +
                '<input class="form__input" id="' + id + '" name="' + id + '" type="' + type + '" placeholder="' + placeholder + '" required>' +
            '</div>';
    }

    function bindAuth() {
        const root = document.getElementById('accountRoot');

        root.querySelectorAll('[data-tab]').forEach(function (btn) {
            btn.addEventListener('click', function () {
                activeTab = btn.dataset.tab;
                route();
            });
        });

        const regForm = document.getElementById('registerForm');
        if (regForm) {
            regForm.addEventListener('submit', function (e) {
                e.preventDefault();
                clearError('regError');

                const name  = val('regName').trim();
                const email = val('regEmail').trim().toLowerCase();
                const phone = val('regPhone').trim();
                const pass  = val('regPassword');
                const pass2 = val('regPassword2');

                if (!name || !email || !phone || !pass || !pass2) {
                    return showError('regError', 'Please fill in all fields.');
                }
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                    return showError('regError', 'Please enter a valid email address.');
                }
                if (pass.length < 6) {
                    return showError('regError', 'Password must be at least 6 characters.');
                }

                if (pass !== pass2) {
                    return showError('regError', 'Passwords do not match.');
                }

                if (findUser(email)) {
                    return showError('regError', 'A user with this email already exists.');
                }

                const users = getUsers();
                users.push({ fullName: name, email: email, phone: phone, password: pass });
                saveUsers(users);

                setSession(email);
                showMsg('authMsg', 'Account created! Welcome, ' + name.split(' ')[0] + '.', 'ok');
                setTimeout(route, 600);
            });
        }

        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', function (e) {
                e.preventDefault();
                clearError('loginError');

                const email = val('loginEmail').trim().toLowerCase();
                const pass  = val('loginPassword');

                if (!email || !pass) {
                    return showError('loginError', 'Please enter email and password.');
                }

                const user = findUser(email);
                if (!user || user.password !== pass) {
                    return showError('loginError', 'Invalid email or password.');
                }

                setSession(user.email);
                showMsg('authMsg', 'Welcome back, ' + user.fullName.split(' ')[0] + '!', 'ok');
                setTimeout(route, 500);
            });
        }
    }

    function profileHtml(user) {
        const initials = user.fullName.split(' ')
            .map(function (w) { return w.charAt(0); })
            .join('').toUpperCase().slice(0, 2);

        return '' +
            '<div class="account-card profile-card">' +
                '<div class="profile-card__header">' +
                    '<div class="profile-avatar">' + escapeHtml(initials) + '</div>' +
                    '<h1 class="profile-card__name">' + escapeHtml(user.fullName) + '</h1>' +
                    '<p class="profile-card__email">' + escapeHtml(user.email) + '</p>' +
                '</div>' +

                '<div class="form__msg" id="profileMsg"></div>' +

                '<form class="form" id="profileForm" novalidate>' +
                    fieldWithValue('pName',  'Full name', user.fullName, 'text') +
                    fieldWithValue('pEmail', 'Email',     user.email,    'email') +
                    fieldWithValue('pPhone', 'Phone',     user.phone,    'tel') +
                    '<div class="form__field">' +
                        '<label class="form__label" for="pPassword">New password (leave blank to keep current)</label>' +
                        '<input class="form__input" id="pPassword" name="pPassword" type="password" placeholder="••••••••">' +
                    '</div>' +
                    '<div class="form__error" id="profileError"></div>' +
                    '<button type="submit" class="form__submit">Save changes</button>' +
                '</form>' +

                '<button class="profile-card__logout" id="logoutBtn" type="button">Log out</button>' +
            '</div>';
    }

    function fieldWithValue(id, label, value, type) {
        return '' +
            '<div class="form__field">' +
                '<label class="form__label" for="' + id + '">' + label + '</label>' +
                '<input class="form__input" id="' + id + '" name="' + id + '" type="' + type + '" value="' + escapeAttr(value) + '" required>' +
            '</div>';
    }

    function bindProfile(user) {
        const root = document.getElementById('accountRoot');

        const form = document.getElementById('profileForm');
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            clearError('profileError');

            const newName  = val('pName').trim();
            const newEmail = val('pEmail').trim().toLowerCase();
            const newPhone = val('pPhone').trim();
            const newPass  = val('pPassword');

            if (!newName || !newEmail || !newPhone) {
                return showError('profileError', 'Fields cannot be empty.');
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
                return showError('profileError', 'Please enter a valid email address.');
            }

            const exists = getUsers().some(function (u) {
                return u.email.toLowerCase() === newEmail && u.email.toLowerCase() !== user.email.toLowerCase();
            });
            if (exists) {
                return showError('profileError', 'This email is already used by another account.');
            }

            const users = getUsers();
            const idx = users.findIndex(function (u) { return u.email.toLowerCase() === user.email.toLowerCase(); });
            if (idx === -1) return;

            users[idx].fullName = newName;
            users[idx].email    = newEmail;
            users[idx].phone    = newPhone;
            if (newPass) {
                if (newPass.length < 6) {
                    return showError('profileError', 'Password must be at least 6 characters.');
                }
                users[idx].password = newPass;
            }
            saveUsers(users);
            setSession(newEmail);

            showMsg('profileMsg', 'Changes saved successfully.', 'ok');
            setTimeout(route, 700);
        });

        document.getElementById('logoutBtn').addEventListener('click', function () {
            setSession(null);
            activeTab = 'login';
            route();
        });
    }

    function val(id) {
        const el = document.getElementById(id);
        return el ? el.value : '';
    }
    function showError(errId, msg) {
        const el = document.getElementById(errId);
        if (el) {
            el.textContent = msg;

            const form = el.closest('form');
            if (form) form.querySelectorAll('.form__input').forEach(function (i) { i.classList.add('is-invalid'); });
        }
    }
    function clearError(errId) {
        const el = document.getElementById(errId);
        if (el) el.textContent = '';
        const form = el && el.closest('form');
        if (form) form.querySelectorAll('.form__input').forEach(function (i) { i.classList.remove('is-invalid'); });
    }
    function showMsg(msgId, msg, kind) {
        const el = document.getElementById(msgId);
        if (!el) return;
        el.textContent = msg;
        el.className = 'form__msg is-visible form__msg--' + (kind === 'err' ? 'err' : 'ok');
    }
    function escapeHtml(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }
    function escapeAttr(s) { return escapeHtml(s).replace(/"/g, '&quot;'); }

    function init() { route(); }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
