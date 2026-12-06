function openResetWarning() {
    const modal = document.getElementById('resetModal');
    if (modal) modal.classList.add('active');
}

function closeResetWarning() {
    const modal = document.getElementById('resetModal');
    if (modal) modal.classList.remove('active');
}

function confirmFullReset() {
    closeResetWarning();
    const loader = document.getElementById('loaderOverlay');
    if (loader) loader.classList.add('active');

    setTimeout(() => {
        document.body.classList.remove('portal-active');
        document.getElementById('memberPortalSlide').classList.remove('active-slide');
        document.getElementById('loginSlide').classList.remove('active-slide');
        document.getElementById('usernameSlide').classList.remove('active-slide');
        document.getElementById('homeSlide').classList.add('active-slide');

        const welcome = document.getElementById('welcomeHeading');
        if (welcome) welcome.textContent = 'WELCOME, EXPLORER';

        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => {
            if (loader) loader.classList.remove('active');
        }, 150);
    }, 600);
}

function openResetWarning() {
    const modal = document.getElementById('resetModal');
    if (modal) modal.classList.add('active');
}

function closeResetWarning() {
    const modal = document.getElementById('resetModal');
    if (modal) modal.classList.remove('active');
}

function confirmFullReset() {
    closeResetWarning();
    const loader = document.getElementById('loaderOverlay');
    if (loader) loader.classList.add('active');

    setTimeout(() => {
        document.body.classList.remove('portal-active');
        document.getElementById('memberPortalSlide').classList.remove('active-slide');
        document.getElementById('loginSlide').classList.remove('active-slide');
        document.getElementById('usernameSlide').classList.remove('active-slide');
        document.getElementById('homeSlide').classList.add('active-slide');

        const welcome = document.getElementById('welcomeHeading');
        if (welcome) welcome.textContent = 'WELCOME, EXPLORER';

        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => {
            if (loader) loader.classList.remove('active');
        }, 150);
    }, 600);
}

document.addEventListener('DOMContentLoaded', () => {
    // --- DARK MODE LOGIC ---
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    const themeIcon = document.getElementById('themeIcon');

    function applyTheme(isDark) {
        if (isDark) {
            document.body.classList.add('dark-mode');
            if (themeIcon) themeIcon.textContent = '☀';
        } else {
            document.body.classList.remove('dark-mode');
            if (themeIcon) themeIcon.textContent = '☾';
        }
    }

    const savedTheme = localStorage.getItem('geonature-theme');
    applyTheme(savedTheme === 'dark');

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const isDark = !document.body.classList.contains('dark-mode');
            applyTheme(isDark);
            localStorage.setItem('geonature-theme', isDark ? 'dark' : 'light');
        });
    }
    // -----------------------

    const slides = {
        home: document.getElementById('homeSlide'),
        login: document.getElementById('loginSlide'),
        username: document.getElementById('usernameSlide'),
        portal: document.getElementById('memberPortalSlide')
    };

    const loader = document.getElementById('loaderOverlay');
    const navLinks = document.querySelectorAll('.nav-link');
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu = document.getElementById('navMenu');

    function openSlide(name, withLoader = false) {
        if (navMenu) navMenu.classList.remove('mobile-open');
        if (burgerBtn) burgerBtn.classList.remove('open');

        const switchNow = () => {
            Object.values(slides).forEach(s => {
                if (s) s.classList.remove('active-slide');
            });
            if (slides[name]) slides[name].classList.add('active-slide');

            if (name === 'portal') {
                document.body.classList.add('portal-active');
            } else {
                document.body.classList.remove('portal-active');
            }

            navLinks.forEach(l => l.classList.remove('active'));
            const targetNavName = name === 'portal' ? 'home' : (name === 'username' ? 'login' : name);
            const activeNav = document.querySelector(`.nav-link[data-slide="${targetNavName}"]`);
            if (activeNav) activeNav.classList.add('active');

            window.scrollTo({ top: 0, behavior: 'smooth' });
        };

        if (withLoader && loader) {
            loader.classList.add('active');
            setTimeout(() => {
                switchNow();
                setTimeout(() => loader.classList.remove('active'), 150);
            }, 600);
        } else {
            switchNow();
        }
    }

    if (burgerBtn) {
        burgerBtn.addEventListener('click', () => {
            burgerBtn.classList.toggle('open');
            navMenu.classList.toggle('mobile-open');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const target = link.getAttribute('data-slide');
            if (target === 'login') {
                e.preventDefault();
                openSlide('login', true);
            } else {
                openSlide('home', false);
            }
        });
    });

    const learnMoreBtn = document.getElementById('learnMoreBtn');
    const registerBtn = document.getElementById('registerTriggerBtn');
    const backHomeBtn = document.getElementById('backHomeBtn');
    const backToLoginBtn = document.getElementById('backToLoginBtn');
    const brandLogo = document.getElementById('brandLogo');

    if (learnMoreBtn) learnMoreBtn.addEventListener('click', () => openSlide('login', true));
    if (registerBtn) registerBtn.addEventListener('click', () => openSlide('login', true));
    if (backHomeBtn) backHomeBtn.addEventListener('click', () => openSlide('home', false));
    if (backToLoginBtn) backToLoginBtn.addEventListener('click', () => openSlide('login', false));

    if (brandLogo) {
        brandLogo.addEventListener('click', () => {
            if (document.body.classList.contains('portal-active')) {
                openResetWarning();
            } else {
                openSlide('home', false);
            }
        });
    }

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            openSlide('username', true);
        });
    }

    const usernameForm = document.getElementById('usernameForm');
    const usernameInput = document.getElementById('usernameInput');
    const welcomeHeading = document.getElementById('welcomeHeading');

    if (usernameForm) {
        usernameForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = usernameInput.value.trim().toUpperCase();
            if (welcomeHeading) welcomeHeading.textContent = `WELCOME, ${name}`;
            if (loginForm) loginForm.reset();
            usernameForm.reset();
            openSlide('portal', true);
        });
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you! Your message has been sent.');
            contactForm.reset();
        });
    }

    const track = document.getElementById('geoCardsTrack');
    const prevBtn = document.getElementById('prevCardBtn');
    const nextBtn = document.getElementById('nextCardBtn');

    if (prevBtn && track) prevBtn.addEventListener('click', () => track.scrollBy({ left: -300, behavior: 'smooth' }));
    if (nextBtn && track) nextBtn.addEventListener('click', () => track.scrollBy({ left: 300, behavior: 'smooth' }));

    document.querySelectorAll('.card-detail-btn').forEach(btn => {
        btn.addEventListener('click', () => alert(btn.getAttribute('data-info')));
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const slides = {
        home: document.getElementById('homeSlide'),
        login: document.getElementById('loginSlide'),
        username: document.getElementById('usernameSlide'),
        portal: document.getElementById('memberPortalSlide')
    };

    const loader = document.getElementById('loaderOverlay');
    const navLinks = document.querySelectorAll('.nav-link');
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu = document.getElementById('navMenu');

    function openSlide(name, withLoader = false) {
        if (navMenu) navMenu.classList.remove('mobile-open');
        if (burgerBtn) burgerBtn.classList.remove('open');

        const switchNow = () => {
            Object.values(slides).forEach(s => {
                if (s) s.classList.remove('active-slide');
            });
            if (slides[name]) slides[name].classList.add('active-slide');

            if (name === 'portal') {
                document.body.classList.add('portal-active');
            } else {
                document.body.classList.remove('portal-active');
            }

            navLinks.forEach(l => l.classList.remove('active'));
            const targetNavName = name === 'portal' ? 'home' : (name === 'username' ? 'login' : name);
            const activeNav = document.querySelector(`.nav-link[data-slide="${targetNavName}"]`);
            if (activeNav) activeNav.classList.add('active');

            window.scrollTo({ top: 0, behavior: 'instant' });
        };

        if (withLoader && loader) {
            loader.classList.add('active');
            setTimeout(() => {
                switchNow();
                setTimeout(() => loader.classList.remove('active'), 150);
            }, 600);
        } else {
            switchNow();
        }
    }

    if (burgerBtn) {
        burgerBtn.addEventListener('click', () => {
            burgerBtn.classList.toggle('open');
            navMenu.classList.toggle('mobile-open');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const target = link.getAttribute('data-slide');
            if (target === 'login') {
                e.preventDefault();
                openSlide('login', true);
            } else {
                openSlide('home', false);
            }
        });
    });

    const learnMoreBtn = document.getElementById('learnMoreBtn');
    const registerBtn = document.getElementById('registerTriggerBtn');
    const backHomeBtn = document.getElementById('backHomeBtn');
    const backToLoginBtn = document.getElementById('backToLoginBtn');
    const brandLogo = document.getElementById('brandLogo');

    if (learnMoreBtn) learnMoreBtn.addEventListener('click', () => openSlide('login', true));
    if (registerBtn) registerBtn.addEventListener('click', () => openSlide('login', true));
    if (backHomeBtn) backHomeBtn.addEventListener('click', () => openSlide('home', false));
    if (backToLoginBtn) backToLoginBtn.addEventListener('click', () => openSlide('login', false));

    if (brandLogo) {
        brandLogo.addEventListener('click', () => {
            if (document.body.classList.contains('portal-active')) {
                openResetWarning();
            } else {
                openSlide('home', false);
            }
        });
    }

    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            openSlide('username', true);
        });
    }

    const usernameForm = document.getElementById('usernameForm');
    const usernameInput = document.getElementById('usernameInput');
    const welcomeHeading = document.getElementById('welcomeHeading');

    if (usernameForm) {
        usernameForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = usernameInput.value.trim().toUpperCase();
            if (welcomeHeading) welcomeHeading.textContent = `WELCOME, ${name}`;
            if (loginForm) loginForm.reset();
            usernameForm.reset();
            openSlide('portal', true);
        });
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you! Your message has been sent.');
            contactForm.reset();
        });
    }

    const track = document.getElementById('geoCardsTrack');
    const prevBtn = document.getElementById('prevCardBtn');
    const nextBtn = document.getElementById('nextCardBtn');

    if (prevBtn && track) prevBtn.addEventListener('click', () => track.scrollBy({ left: -300, behavior: 'smooth' }));
    if (nextBtn && track) nextBtn.addEventListener('click', () => track.scrollBy({ left: 300, behavior: 'smooth' }));

        const articleSlide = document.getElementById('articleSlide');
    const backToPortalBtn = document.getElementById('backToPortalBtn');

    document.querySelectorAll('.card-detail-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.geo-card');
            document.getElementById('artTag').textContent = card.querySelector('.geo-tag').textContent;
            document.getElementById('artRegion').textContent = card.querySelector('.geo-region').textContent;
            document.getElementById('artTitle').textContent = card.querySelector('h3').textContent;
            document.getElementById('artImg').src = card.querySelector('img').src;
            document.getElementById('artText').textContent = btn.getAttribute('data-info');

            if (loader) loader.classList.add('active');
            setTimeout(() => {
                Object.values(slides).forEach(s => { if (s) s.classList.remove('active-slide'); });
                if (articleSlide) articleSlide.classList.add('active-slide');
                window.scrollTo({ top: 0, behavior: 'instant' });
                setTimeout(() => { if (loader) loader.classList.remove('active'); }, 150);
            }, 400);
        });
    });

    if (backToPortalBtn) {
        backToPortalBtn.addEventListener('click', () => {
            if (articleSlide) articleSlide.classList.remove('active-slide');
            openSlide('portal', false);
        });
    }

});
