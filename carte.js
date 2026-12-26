const book = document.getElementById('menu-book');
const bookStage = document.getElementById('menu-book-top');
const leaves = Array.from(document.querySelectorAll('.leaf'));
const allPages = Array.from(document.querySelectorAll('.menu-page'));
const chapterTabs = Array.from(document.querySelectorAll('.chapter-tab'));
const prevBtn = document.getElementById('prev-page-btn');
const nextBtn = document.getElementById('next-page-btn');
const indicator = document.getElementById('book-indicator');

if (book && prevBtn && nextBtn && indicator) {
    const MOBILE_BREAKPOINT = 960;
    const totalSpreads = leaves.length + 1; // 3 doubles pages (6 pages)
    const totalPages = allPages.length;

    let currentSpread = 0;      // 0, 1 ou 2 (ordinateur)
    let currentMobilePage = 0;  // 0 à 5 (tablette / smartphone)
    let wasMobile = window.innerWidth <= MOBILE_BREAKPOINT;

    const isMobileView = () => window.innerWidth <= MOBILE_BREAKPOINT;

    // Applique l'ordre d'empilement au repos pour que le bon feuillet soit visible
    function applyRestingZIndex() {
        leaves.forEach((leaf, index) => {
            leaf.style.zIndex = index < currentSpread
                ? index + 1
                : leaves.length - index;
        });
    }

    // Met à jour l'indicateur, les boutons et l'onglet actif
    function updateUI() {
        if (isMobileView()) {
            allPages.forEach((page, index) => {
                page.classList.toggle('is-mobile-active', index === currentMobilePage);
            });

            indicator.textContent = `Page ${currentMobilePage + 1} / ${totalPages}`;
            prevBtn.disabled = currentMobilePage === 0;
            nextBtn.disabled = currentMobilePage === totalPages - 1;

            chapterTabs.forEach((tab) => {
                const target = Number(tab.dataset.mobilePage);
                tab.classList.toggle('is-active', target === currentMobilePage);
            });
        } else {
            const leftNum = currentSpread * 2 + 1;
            const rightNum = leftNum + 1;

            indicator.textContent = `Pages ${leftNum} – ${rightNum} / ${totalPages}`;
            prevBtn.disabled = currentSpread === 0;
            nextBtn.disabled = currentSpread === totalSpreads - 1;

            chapterTabs.forEach((tab) => {
                const target = Number(tab.dataset.spread);
                tab.classList.toggle('is-active', target === currentSpread);
            });
        }
    }

    // Remonte doucement en haut du livre si l'utilisateur était en bas de page
    function scrollToBookTop() {
        if (!bookStage) return;
        const rect = bookStage.getBoundingClientRect();
        if (rect.top < 80 || rect.top > window.innerHeight * 0.6) {
            bookStage.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    // Tourne les feuillets en 3D sur ordinateur
    function goToSpread(targetSpread, shouldScroll = true) {
        const clamped = Math.max(0, Math.min(totalSpreads - 1, targetSpread));
        if (clamped === currentSpread) return;

        const goingForward = clamped > currentSpread;
        currentSpread = clamped;
        currentMobilePage = currentSpread * 2;

        leaves.forEach((leaf, index) => {
            const shouldBeFlipped = index < currentSpread;
            const isCurrentlyFlipped = leaf.classList.contains('is-flipped');

            if (shouldBeFlipped !== isCurrentlyFlipped) {
                if (leaf._zTimer) clearTimeout(leaf._zTimer);

                // Passe le feuillet en cours de rotation au-dessus des autres
                leaf.style.zIndex = leaves.length + 2 + (goingForward ? leaves.length - index : index);
                leaf.classList.toggle('is-flipped', shouldBeFlipped);

                // À mi-parcours (90°), replace le feuillet à son niveau final
                leaf._zTimer = setTimeout(() => {
                    leaf.style.zIndex = index < currentSpread
                        ? index + 1
                        : leaves.length - index;
                }, 420);
            } else {
                leaf.style.zIndex = index < currentSpread
                    ? index + 1
                    : leaves.length - index;
            }
        });

        updateUI();
        if (shouldScroll) scrollToBookTop();
    }

    // Change de page sur mobile
    function goToMobilePage(targetPage, shouldScroll = true) {
        const clamped = Math.max(0, Math.min(totalPages - 1, targetPage));
        if (clamped === currentMobilePage) return;

        currentMobilePage = clamped;
        currentSpread = Math.floor(currentMobilePage / 2);

        // Synchronise les feuillets en arrière-plan au cas où l'écran repasse en mode PC
        leaves.forEach((leaf, index) => {
            leaf.classList.toggle('is-flipped', index < currentSpread);
        });
        applyRestingZIndex();

        updateUI();
        if (shouldScroll) scrollToBookTop();
    }

    // Boutons Précédent / Suivant
    prevBtn.addEventListener('click', () => {
        if (isMobileView()) {
            goToMobilePage(currentMobilePage - 1);
        } else {
            goToSpread(currentSpread - 1);
        }
    });

    nextBtn.addEventListener('click', () => {
        if (isMobileView()) {
            goToMobilePage(currentMobilePage + 1);
        } else {
            goToSpread(currentSpread + 1);
        }
    });

    // Onglets de chapitres en haut
    chapterTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            if (isMobileView()) {
                goToMobilePage(Number(tab.dataset.mobilePage), false);
            } else {
                goToSpread(Number(tab.dataset.spread), false);
            }
        });
    });

    // Navigation au clavier (flèches gauche / droite)
    document.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowRight') {
            nextBtn.click();
        } else if (event.key === 'ArrowLeft') {
            prevBtn.click();
        }
    });

    // Synchronisation fluide si la fenêtre change de taille
    window.addEventListener('resize', () => {
        const nowMobile = isMobileView();
        if (nowMobile !== wasMobile) {
            wasMobile = nowMobile;
            leaves.forEach((leaf, index) => {
                leaf.classList.toggle('is-flipped', index < currentSpread);
            });
            applyRestingZIndex();
            updateUI();
        }
    });

    // Initialisation au chargement
    applyRestingZIndex();
    updateUI();
}