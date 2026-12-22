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
        document.querySelectorAll('.slide').forEach(s => s.classList.remove('active-slide'));
        const homeSlide = document.getElementById('homeSlide');
        if (homeSlide) homeSlide.classList.add('active-slide');

        const welcome = document.getElementById('welcomeHeading');
        if (welcome) welcome.textContent = 'WELCOME, EXPLORER';

        window.scrollTo({ top: 0, behavior: 'instant' });
        setTimeout(() => {
            if (loader) loader.classList.remove('active');
        }, 150);
    }, 500);
}

document.addEventListener('DOMContentLoaded', () => {
    const loader = document.getElementById('loaderOverlay');
    const navLinks = document.querySelectorAll('.nav-link');
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navBackdrop = document.getElementById('navBackdrop');
    const themeToggleBtn = document.getElementById('themeToggleBtn');

    // 1. DARK MODE
    if (localStorage.getItem('geonature-theme') === 'dark') {
        document.body.classList.add('dark-mode');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            localStorage.setItem('geonature-theme', isDark ? 'dark' : 'light');
        });
    }

    // 2. MOBILE MENU
    function closeMobileMenu() {
        if (navMenu) navMenu.classList.remove('mobile-open');
        if (burgerBtn) burgerBtn.classList.remove('open');
        if (navBackdrop) navBackdrop.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (burgerBtn && navMenu) {
        burgerBtn.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('mobile-open');
            burgerBtn.classList.toggle('open', isOpen);
            if (navBackdrop) navBackdrop.classList.toggle('active', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });
    }

    if (navBackdrop) {
        navBackdrop.addEventListener('click', closeMobileMenu);
    }

    // 3. SLIDES & NAVIGATION
    const slides = {
        home: document.getElementById('homeSlide'),
        login: document.getElementById('loginSlide'),
        signup: document.getElementById('signupSlide'),
        portal: document.getElementById('memberPortalSlide'),
        detail: document.getElementById('cardDetailSlide')
    };

    function openSlide(name, withLoader = false) {
        closeMobileMenu();

        const switchNow = () => {
            Object.values(slides).forEach(s => {
                if (s) s.classList.remove('active-slide');
            });
            if (slides[name]) {
                slides[name].classList.add('active-slide');
            }

            if (name === 'portal' || name === 'detail') {
                document.body.classList.add('portal-active');
            } else {
                document.body.classList.remove('portal-active');
            }

            window.scrollTo({ top: 0, behavior: 'instant' });
        };

        if (withLoader && loader) {
            loader.classList.add('active');
            setTimeout(() => {
                switchNow();
                setTimeout(() => loader.classList.remove('active'), 150);
            }, 450);
        } else {
            switchNow();
        }
    }

    // 4. NAVBAR LINKS
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const target = link.getAttribute('data-slide');
            if (target === 'login') {
                e.preventDefault();
                openSlide('login', true);
            } else if (target === 'signup') {
                e.preventDefault();
                openSlide('signup', true);
            } else if (target === 'portal') {
                e.preventDefault();
                openSlide('portal', true);
            } else {
                openSlide('home', false);
            }
        });
    });

    // 5. BUTTONS NAVIGATION
    const btnMap = [
        { id: 'learnMoreBtn', target: 'portal', load: true },
        { id: 'exploreCardsBtn', target: 'portal', load: true },
        { id: 'signupTriggerBtn', target: 'signup', load: true },
        { id: 'loginTriggerBtn', target: 'login', load: true },
        { id: 'backHomeFromLoginBtn', target: 'home', load: false },
        { id: 'backHomeFromSignupBtn', target: 'home', load: false },
        { id: 'backMainFromPortalBtn', target: 'home', load: false },
        { id: 'backToCardsBtn', target: 'portal', load: false },
        { id: 'backToGeographyBtn', target: 'portal', load: false }
    ];

    btnMap.forEach(item => {
        const el = document.getElementById(item.id);
        if (el) {
            el.addEventListener('click', () => openSlide(item.target, item.load));
        }
    });

    const switchToSignup = document.getElementById('switchToSignup');
    if (switchToSignup) {
        switchToSignup.addEventListener('click', (e) => {
            e.preventDefault();
            openSlide('signup', false);
        });
    }

    const switchToLogin = document.getElementById('switchToLogin');
    if (switchToLogin) {
        switchToLogin.addEventListener('click', (e) => {
            e.preventDefault();
            openSlide('login', false);
        });
    }

    const footerContactLink = document.getElementById('footerContactLink');
    if (footerContactLink) {
        footerContactLink.addEventListener('click', () => openSlide('home', false));
    }

    const brandLogo = document.getElementById('brandLogo');
    if (brandLogo) {
        brandLogo.addEventListener('click', () => {
            if (document.body.classList.contains('portal-active')) {
                openResetWarning();
            } else {
                openSlide('home', false);
            }
        });
    }

    // 6. FORMS (SIGN UP, LOG IN, CONTACT)
    const signupForm = document.getElementById('signupForm');
    const signupUsername = document.getElementById('signupUsername');
    const loginForm = document.getElementById('loginForm');
    const loginEmail = document.getElementById('loginEmail');
    const welcomeHeading = document.getElementById('welcomeHeading');

    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = signupUsername ? signupUsername.value.trim().toUpperCase() : 'EXPLORER';
            if (welcomeHeading && name) welcomeHeading.textContent = 'WELCOME, ' + name;
            signupForm.reset();
            openSlide('portal', true);
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const prefix = loginEmail ? loginEmail.value.split('@')[0].trim().toUpperCase() : 'EXPLORER';
            if (welcomeHeading && prefix) welcomeHeading.textContent = 'WELCOME, ' + prefix;
            loginForm.reset();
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

    // 7. CAROUSEL ARROWS
    const track = document.getElementById('geoCardsTrack');
    const prevBtn = document.getElementById('prevCardBtn');
    const nextBtn = document.getElementById('nextCardBtn');

    if (prevBtn && track) prevBtn.addEventListener('click', () => track.scrollBy({ left: -300, behavior: 'smooth' }));
    if (nextBtn && track) nextBtn.addEventListener('click', () => track.scrollBy({ left: 300, behavior: 'smooth' }));

    // 8. CARD "READ" BUTTONS -> DETAIL PAGE
    const detailTitle = document.getElementById('detailTitle');
    const detailImage = document.getElementById('detailImage');
    const detailTag = document.getElementById('detailTag') || document.getElementById('detailCategory');
    const detailMeta = document.getElementById('detailMeta');
    const detailDescription = document.getElementById('detailDescription');

    document.querySelectorAll('.card-detail-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.geo-card');
            const title = btn.getAttribute('data-title') || (card ? card.querySelector('h3')?.textContent : '');
            const region = btn.getAttribute('data-region') || (card ? card.querySelector('.geo-region')?.textContent : '');
            const tag = btn.getAttribute('data-tag') || (card ? card.querySelector('.geo-tag')?.textContent : '');
            const stat = btn.getAttribute('data-stat') || (card ? card.querySelector('.geo-card-footer span')?.textContent : '');
            const imgSrc = btn.getAttribute('data-img') || (card ? card.querySelector('.geo-card-img-wrap img')?.src : '');
            const desc = btn.getAttribute('data-desc') || btn.getAttribute('data-info') || (card ? card.querySelector('.geo-card-body p')?.textContent : '');

            if (detailTitle) detailTitle.textContent = title;
            if (detailImage && imgSrc) {
                detailImage.src = imgSrc;
                detailImage.alt = title;
            }
            if (detailTag) detailTag.textContent = tag;
                        if (detailMeta) detailMeta.textContent = region + (stat ? ' • ' + stat : '');
            if (detailDescription) detailDescription.textContent = desc;

            openSlide('detail', true);
        });
    });
});

// 9. SEARCH BAR FILTERING
document.addEventListener('input', (e) => {
    if (e.target && e.target.id === 'geoSearchInput') {
        const query = e.target.value.toLowerCase().trim();
        const clearBtn = document.getElementById('clearSearchBtn');
        const cards = document.querySelectorAll('.geo-card');
        const noResults = document.getElementById('noSearchResults');
        let visibleCount = 0;

        if (clearBtn) {
            clearBtn.style.display = query.length > 0 ? 'block' : 'none';
        }

        cards.forEach(card => {
            const isMatch = card.textContent.toLowerCase().includes(query);
            card.style.display = isMatch ? 'flex' : 'none';
            if (isMatch) visibleCount++;
        });

        if (noResults) {
            noResults.style.display = visibleCount === 0 ? 'block' : 'none';
        }
    }
});

document.addEventListener('click', (e) => {
    if (e.target && e.target.id === 'clearSearchBtn') {
        const input = document.getElementById('geoSearchInput');
        if (input) {
            input.value = '';
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.focus();
        }
    }
});
