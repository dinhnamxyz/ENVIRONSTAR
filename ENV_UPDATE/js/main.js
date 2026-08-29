document.addEventListener('DOMContentLoaded', function () {


    /* =========================================================
       HEADER
    ========================================================= */

    const header =
        document.getElementById('header');

    const navLinks =
        document.getElementById('navLinks');

    const menuBtn =
        document.getElementById('menuBtn');


    if (header) {

        window.addEventListener(
            'scroll',
            function () {

                header.classList.toggle(
                    'scrolled',
                    window.scrollY > 25
                );

            },
            {
                passive: true
            }
        );

    }


    /* =========================================================
       MENU MOBILE
    ========================================================= */

    if (menuBtn && navLinks) {

        menuBtn.addEventListener(
            'click',
            function () {

                navLinks.classList.toggle(
                    'mobile-open'
                );


                document.body.classList.toggle(
                    'no-scroll',
                    navLinks.classList.contains(
                        'mobile-open'
                    )
                );

            }
        );


        navLinks
            .querySelectorAll('a')
            .forEach(function (a) {

                a.addEventListener(
                    'click',
                    function () {

                        navLinks.classList.remove(
                            'mobile-open'
                        );


                        document.body.classList.remove(
                            'no-scroll'
                        );

                    }
                );

            });

    }


    /* =========================================================
       REVEAL
    ========================================================= */

    const revealElements =
        document.querySelectorAll('.reveal');


    if (
        revealElements.length &&
        'IntersectionObserver' in window
    ) {

        const revealObserver =
            new IntersectionObserver(
                function (entries) {

                    entries.forEach(
                        function (entry) {

                            if (
                                entry.isIntersecting
                            ) {

                                entry.target.classList.add(
                                    'visible'
                                );


                                revealObserver.unobserve(
                                    entry.target
                                );

                            }

                        }
                    );

                },
                {
                    threshold: 0.1
                }
            );


        revealElements.forEach(
            function (el) {

                revealObserver.observe(el);

            }
        );

    }
    else {

        revealElements.forEach(
            function (el) {

                el.classList.add(
                    'visible'
                );

            }
        );

    }


    /* =========================================================
       ACTIVE NAV
    ========================================================= */

    const sections =
        document.querySelectorAll(
            'main section[id]'
        );


    const navItems =
        document.querySelectorAll(
            '.nav-links a'
        );


    if (
        sections.length &&
        navItems.length &&
        'IntersectionObserver' in window
    ) {

        const navObserver =
            new IntersectionObserver(
                function (entries) {

                    entries.forEach(
                        function (entry) {

                            if (
                                entry.isIntersecting
                            ) {

                                navItems.forEach(
                                    function (a) {

                                        a.classList.toggle(
                                            'active',
                                            a.getAttribute(
                                                'href'
                                            ) ===
                                            '#' +
                                            entry.target.id
                                        );

                                    }
                                );

                            }

                        }
                    );

                },
                {
                    rootMargin:
                        '-35% 0px -55% 0px'
                }
            );


        sections.forEach(
            function (section) {

                navObserver.observe(
                    section
                );

            }
        );

    }


    /* =========================================================
       HERO SLIDESHOW
       AUTO PLAY: 5 GIÂY
    ========================================================= */

    const slides =
        Array.from(
            document.querySelectorAll(
                '.hero-slide'
            )
        );


    const dots =
        Array.from(
            document.querySelectorAll(
                '.hero-dot'
            )
        );


    const progress =
        document.getElementById(
            'heroProgress'
        );


    let heroIndex = 0;

    let heroTimer = null;


    const HERO_DELAY = 5000;


    /* =========================================================
       HERO PROGRESS
    ========================================================= */

    function resetProgress() {

        if (!progress) return;


        progress.style.animation =
            'none';


        void progress.offsetWidth;


        progress.style.animation =
            'progress 5s linear infinite';

    }


    /* =========================================================
       SHOW HERO
    ========================================================= */

    function showHero(index) {

        if (!slides.length) return;


        heroIndex =
            (
                index +
                slides.length
            ) %
            slides.length;


        slides.forEach(
            function (slide, i) {

                slide.classList.toggle(
                    'active',
                    i === heroIndex
                );

            }
        );


        dots.forEach(
            function (dot, i) {

                dot.classList.toggle(
                    'active',
                    i === heroIndex
                );

            }
        );


        resetProgress();

    }


    /* =========================================================
       NEXT HERO
    ========================================================= */

    function nextHero() {

        showHero(
            heroIndex + 1
        );

    }


    /* =========================================================
       PREVIOUS HERO
    ========================================================= */

    function prevHero() {

        showHero(
            heroIndex - 1
        );

    }


    /* =========================================================
       START HERO
    ========================================================= */

    function startHero() {

        if (!slides.length) return;


        clearInterval(
            heroTimer
        );


        heroTimer =
            setInterval(
                nextHero,
                HERO_DELAY
            );

    }


    /* =========================================================
       HERO NEXT BUTTON
    ========================================================= */

    const heroNext =
        document.getElementById(
            'heroNext'
        );


    if (heroNext) {

        heroNext.addEventListener(
            'click',
            function () {

                nextHero();

                startHero();

            }
        );

    }


    /* =========================================================
       HERO PREVIOUS BUTTON
    ========================================================= */

    const heroPrev =
        document.getElementById(
            'heroPrev'
        );


    if (heroPrev) {

        heroPrev.addEventListener(
            'click',
            function () {

                prevHero();

                startHero();

            }
        );

    }


    /* =========================================================
       HERO DOTS
    ========================================================= */

    dots.forEach(
        function (dot) {

            dot.addEventListener(
                'click',
                function () {

                    showHero(
                        Number(
                            dot.dataset.slide
                        )
                    );


                    startHero();

                }
            );

        }
    );


    /* =========================================================
       HERO SWIPE MOBILE
    ========================================================= */

    let touchStartX = 0;

    let touchStartY = 0;


    const heroSlider =
        document.getElementById(
            'heroSlider'
        );


    if (heroSlider) {

        heroSlider.addEventListener(
            'touchstart',
            function (e) {

                if (!e.changedTouches.length)
                    return;


                touchStartX =
                    e.changedTouches[0]
                        .screenX;


                touchStartY =
                    e.changedTouches[0]
                        .screenY;

            },
            {
                passive: true
            }
        );


        heroSlider.addEventListener(
            'touchend',
            function (e) {

                if (!e.changedTouches.length)
                    return;


                const dx =
                    e.changedTouches[0]
                        .screenX -
                    touchStartX;


                const dy =
                    e.changedTouches[0]
                        .screenY -
                    touchStartY;


                if (
                    Math.abs(dx) > 45 &&
                    Math.abs(dx) >
                    Math.abs(dy)
                ) {

                    if (dx < 0) {

                        nextHero();

                    }
                    else {

                        prevHero();

                    }


                    startHero();

                }

            },
            {
                passive: true
            }
        );

    }


    /* =========================================================
       START HERO
    ========================================================= */

    if (slides.length) {

        showHero(0);

        startHero();

    }


    /* =========================================================
       GALLERY
       AUTO PLAY
    ========================================================= */

    const carousel =
        document.getElementById(
            'galleryCarousel'
        );


    const galleryNext =
        document.getElementById(
            'galleryNext'
        );


    const galleryPrev =
        document.getElementById(
            'galleryPrev'
        );


    let galleryTimer = null;


    function getGalleryStep() {

        if (!carousel) return 438;


        const item =
            carousel.querySelector(
                '.gallery-item'
            );


        if (!item) return 438;


        const style =
            window.getComputedStyle(
                carousel
            );


        const gap =
            parseFloat(
                style.columnGap ||
                style.gap ||
                0
            );


        return (
            item.getBoundingClientRect().width +
            gap
        );

    }


    /* =========================================================
       NEXT GALLERY
    ========================================================= */

    if (
        galleryNext &&
        carousel
    ) {

        galleryNext.addEventListener(
            'click',
            function () {

                carousel.scrollBy({

                    left:
                        getGalleryStep(),

                    behavior:
                        'smooth'

                });


                restartGallery();

            }
        );

    }


    /* =========================================================
       PREVIOUS GALLERY
    ========================================================= */

    if (
        galleryPrev &&
        carousel
    ) {

        galleryPrev.addEventListener(
            'click',
            function () {

                carousel.scrollBy({

                    left:
                        -getGalleryStep(),

                    behavior:
                        'smooth'

                });


                restartGallery();

            }
        );

    }


    /* =========================================================
       START GALLERY
    ========================================================= */

    function startGallery() {

        if (!carousel) return;


        clearInterval(
            galleryTimer
        );


        galleryTimer =
            setInterval(
                function () {

                    const maxScroll =
                        carousel.scrollWidth -
                        carousel.clientWidth;


                    if (
                        carousel.scrollLeft >=
                        maxScroll - 8
                    ) {

                        carousel.scrollTo({

                            left: 0,

                            behavior:
                                'smooth'

                        });

                    }
                    else {

                        carousel.scrollBy({

                            left:
                                getGalleryStep(),

                            behavior:
                                'smooth'

                        });

                    }

                },
                3000
            );

    }


    /* =========================================================
       RESTART GALLERY
    ========================================================= */

    function restartGallery() {

        startGallery();

    }


    /* =========================================================
       PAUSE GALLERY DESKTOP
    ========================================================= */

    if (carousel) {

        carousel.addEventListener(
            'mouseenter',
            function () {

                clearInterval(
                    galleryTimer
                );

            }
        );


        carousel.addEventListener(
            'mouseleave',
            function () {

                startGallery();

            }
        );

    }


    /* =========================================================
       START GALLERY
    ========================================================= */

    startGallery();


    /* =========================================================
       LIGHTBOX
    ========================================================= */

    const lightbox =
        document.getElementById(
            'lightbox'
        );


    const lightboxContent =
        document.getElementById(
            'lightboxContent'
        );


    const galleryItems =
        document.querySelectorAll(
            '.gallery-item'
        );


    galleryItems.forEach(
        function (item) {

            item.addEventListener(
                'click',
                function () {

                    if (!lightboxContent)
                        return;


                    lightboxContent
                        .querySelectorAll(
                            'img, video'
                        )
                        .forEach(
                            function (x) {

                                x.remove();

                            }
                        );


                    const src =
                        item.dataset.src;


                    if (!src) return;


                    /* VIDEO */

                    if (
                        item.dataset.type ===
                        'video'
                    ) {

                        const video =
                            document.createElement(
                                'video'
                            );


                        video.src = src;

                        video.controls = true;

                        video.autoplay = true;

                        video.playsInline = true;


                        lightboxContent.appendChild(
                            video
                        );

                    }


                    /* IMAGE */

                    else {

                        const img =
                            document.createElement(
                                'img'
                            );


                        img.src = src;

                        img.alt =
                            'ENVIRONSTAR';


                        lightboxContent.appendChild(
                            img
                        );

                    }


                    if (lightbox) {

                        lightbox.classList.add(
                            'open'
                        );

                    }

                }
            );

        }
    );


    /* =========================================================
       CLOSE LIGHTBOX
    ========================================================= */

    function closeLightbox() {

        if (!lightbox) return;


        lightbox.classList.remove(
            'open'
        );


        if (lightboxContent) {

            lightboxContent
                .querySelectorAll(
                    'video'
                )
                .forEach(
                    function (video) {

                        video.pause();

                        video.removeAttribute(
                            'src'
                        );

                        video.load();

                    }
                );

        }

    }


    /* =========================================================
       LIGHTBOX CLOSE BUTTON
    ========================================================= */

    const lightboxClose =
        document.getElementById(
            'lightboxClose'
        );


    if (lightboxClose) {

        lightboxClose.addEventListener(
            'click',
            closeLightbox
        );

    }


    /* =========================================================
       CLICK OUTSIDE LIGHTBOX
    ========================================================= */

    if (lightbox) {

        lightbox.addEventListener(
            'click',
            function (e) {

                if (
                    e.target === lightbox
                ) {

                    closeLightbox();

                }

            }
        );

    }


    /* =========================================================
       ESC LIGHTBOX
    ========================================================= */

    document.addEventListener(
        'keydown',
        function (e) {

            if (
                e.key ===
                'Escape'
            ) {

                closeLightbox();

            }

        }
    );


    /* =========================================================
       COUNTERS
    ========================================================= */

    const counters =
        document.querySelectorAll(
            '.stat-number'
        );


    if (
        counters.length &&
        'IntersectionObserver' in window
    ) {

        const counterObserver =
            new IntersectionObserver(
                function (entries) {

                    entries.forEach(
                        function (entry) {

                            if (
                                !entry.isIntersecting
                            ) {

                                return;

                            }


                            const el =
                                entry.target;


                            const target =
                                Number(
                                    el.dataset.target
                                );


                            const suffix =
                                el.dataset.suffix ||
                                '';


                            const start =
                                performance.now();


                            const duration =
                                1500;


                            function tick(now) {

                                const progress =
                                    Math.min(
                                        (
                                            now -
                                            start
                                        ) /
                                        duration,
                                        1
                                    );


                                const eased =
                                    1 -
                                    Math.pow(
                                        1 -
                                        progress,
                                        3
                                    );


                                el.textContent =
                                    Math.floor(
                                        target *
                                        eased
                                    )
                                    .toLocaleString(
                                        'vi-VN'
                                    )
                                    +
                                    suffix;


                                if (
                                    progress <
                                    1
                                ) {

                                    requestAnimationFrame(
                                        tick
                                    );

                                }

                            }


                            requestAnimationFrame(
                                tick
                            );


                            counterObserver.unobserve(
                                el
                            );

                        }
                    );

                },
                {
                    threshold: 0.65
                }
            );


        counters.forEach(
            function (counter) {

                counterObserver.observe(
                    counter
                );

            }
        );

    }


    /* =========================================================
       CONTACT FORM DEMO
    ========================================================= */

    const form =
        document.getElementById(
            'contactForm'
        );


    const toast =
        document.getElementById(
            'toast'
        );


    if (form) {

        form.addEventListener(
            'submit',
            function (e) {

                e.preventDefault();


                if (toast) {

                    toast.classList.add(
                        'show'
                    );

                }


                form.reset();


                setTimeout(
                    function () {

                        if (toast) {

                            toast.classList.remove(
                                'show'
                            );

                        }

                    },
                    3000
                );

            }
        );

    }


    /* =========================================================
       PRODUCT SLIDER
       
       DESKTOP: 3 CARD
       TABLET : 2 CARD
       MOBILE : 1 CARD
       
       AUTO SLIDE: 4 GIÂY
    ========================================================= */

    const productSlider =
        document.querySelector(
            '.product-slider'
        );


    const productTrack =
        document.querySelector(
            '.product-track'
        );


    const productCards =
        document.querySelectorAll(
            '.product-card'
        );


    const productNext =
        document.querySelector(
            '.product-next'
        );


    const productPrev =
        document.querySelector(
            '.product-prev'
        );


    const productCurrent =
        document.querySelector(
            '.product-progress-current'
        );


    const productTotal =
        document.querySelector(
            '.product-progress-total'
        );


    let productIndex = 0;

    let productTimer = null;


    if (
        productSlider &&
        productTrack &&
        productCards.length
    ) {


        /* =====================================================
           VISIBLE CARDS
        ===================================================== */

        function getProductVisible() {

            if (
                window.innerWidth <=
                700
            ) {

                return 1;

            }


            if (
                window.innerWidth <=
                1000
            ) {

                return 2;

            }


            return 3;

        }


        /* =====================================================
           GAP
        ===================================================== */

        function getProductGap() {

            if (
                window.innerWidth <=
                700
            ) {

                return 16;

            }


            return 24;

        }


        /* =====================================================
           MAX INDEX
        ===================================================== */

        function getProductMaxIndex() {

            return Math.max(
                0,
                productCards.length -
                getProductVisible()
            );

        }


        /* =====================================================
           UPDATE
        ===================================================== */

        function updateProductSlider(
            animate = true
        ) {

            if (!productCards.length)
                return;


            const cardWidth =
                productCards[0]
                    .getBoundingClientRect()
                    .width;


            const gap =
                getProductGap();


            const maxIndex =
                getProductMaxIndex();


            if (
                productIndex >
                maxIndex
            ) {

                productIndex = 0;

            }


            if (
                productIndex <
                0
            ) {

                productIndex =
                    maxIndex;

            }


            const moveX =
                productIndex *
                (
                    cardWidth +
                    gap
                );


            productTrack.style.transition =
                animate
                    ? 'transform 0.8s cubic-bezier(.22,.61,.36,1)'
                    : 'none';


            productTrack.style.transform =
                `translate3d(-${moveX}px, 0, 0)`;


            /* Current */

            if (productCurrent) {

                productCurrent.textContent =
                    String(
                        productIndex + 1
                    ).padStart(
                        2,
                        '0'
                    );

            }


            /* Total */

            if (productTotal) {

                productTotal.textContent =
                    String(
                        productCards.length
                    ).padStart(
                        2,
                        '0'
                    );

            }

        }


        /* =====================================================
           NEXT
        ===================================================== */

        function nextProduct() {

            const maxIndex =
                getProductMaxIndex();


            if (
                productIndex <
                maxIndex
            ) {

                productIndex++;

            }
            else {

                productIndex = 0;

            }


            updateProductSlider(
                true
            );

        }


        /* =====================================================
           PREVIOUS
        ===================================================== */

        function prevProduct() {

            const maxIndex =
                getProductMaxIndex();


            if (
                productIndex >
                0
            ) {

                productIndex--;

            }
            else {

                productIndex =
                    maxIndex;

            }


            updateProductSlider(
                true
            );

        }


        /* =====================================================
           AUTO PLAY
        ===================================================== */

        function startProductAutoPlay() {

            clearInterval(
                productTimer
            );


            /*
             * 4 giây chuyển một lần
             */

            productTimer =
                setInterval(
                    nextProduct,
                    4000
                );

        }


        /* =====================================================
           NEXT BUTTON
        ===================================================== */

        if (productNext) {

            productNext.addEventListener(
                'click',
                function () {

                    nextProduct();

                    startProductAutoPlay();

                }
            );

        }


        /* =====================================================
           PREVIOUS BUTTON
        ===================================================== */

        if (productPrev) {

            productPrev.addEventListener(
                'click',
                function () {

                    prevProduct();

                    startProductAutoPlay();

                }
            );

        }


        /* =====================================================
           RESIZE
        ===================================================== */

        let productResizeTimer;


        window.addEventListener(
            'resize',
            function () {

                clearTimeout(
                    productResizeTimer
                );


                productResizeTimer =
                    setTimeout(
                        function () {

                            updateProductSlider(
                                false
                            );

                        },
                        150
                    );

            }
        );


        /* =====================================================
           KHỞI ĐỘNG PRODUCT SLIDER
        ===================================================== */

        updateProductSlider(
            false
        );


        startProductAutoPlay();

    }


});
