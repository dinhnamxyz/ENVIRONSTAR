/* HEADER */
const header = document.getElementById('header');
const navLinks = document.getElementById('navLinks');
const menuBtn = document.getElementById('menuBtn');

window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 25);
}, { passive: true });

/* MENU MOBILE
   Có thể tắt menu trong index.html.
   Vì vậy phải kiểm tra phần tử tồn tại trước khi addEventListener.
*/
if (menuBtn && navLinks) {

    menuBtn.addEventListener('click', () => {

        navLinks.classList.toggle('mobile-open');

        document.body.classList.toggle(
            'no-scroll',
            navLinks.classList.contains('mobile-open')
        );

    });

    navLinks.querySelectorAll('a').forEach(a => {

        a.addEventListener('click', () => {

            navLinks.classList.remove('mobile-open');

            document.body.classList.remove('no-scroll');

        });

    });

}


/* =========================================================
   REVEAL
========================================================= */

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('visible');

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.1
});

document
    .querySelectorAll('.reveal')
    .forEach(el => revealObserver.observe(el));


/* =========================================================
   ACTIVE NAV
========================================================= */

const sections = document.querySelectorAll('main section[id]');
const navItems = document.querySelectorAll('.nav-links a');

const navObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navItems.forEach(a => {

                a.classList.toggle(
                    'active',
                    a.getAttribute('href') === '#' + entry.target.id
                );

            });

        }

    });

}, {
    rootMargin: '-35% 0px -55% 0px'
});

sections.forEach(section => {
    navObserver.observe(section);
});


/* =========================================================
   HERO SLIDESHOW
   16:9
   AUTO PLAY: 3 GIÂY
========================================================= */

const slides = [
    ...document.querySelectorAll('.hero-slide')
];

const dots = [
    ...document.querySelectorAll('.hero-dot')
];

const progress = document.getElementById('heroProgress');

let heroIndex = 0;
let heroTimer = null;

const HERO_DELAY = 5000;


/* RESET PROGRESS */

function resetProgress() {

    if (!progress) return;

    progress.style.animation = 'none';

    /*
       Ép trình duyệt render lại
       để animation có thể chạy lại
    */
    void progress.offsetWidth;

    progress.style.animation =
        'progress 3s linear infinite';
}


/* HIỂN THỊ HERO */

function showHero(index) {

    if (!slides.length) return;

    heroIndex =
        (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {

        slide.classList.toggle(
            'active',
            i === heroIndex
        );

    });

    dots.forEach((dot, i) => {

        dot.classList.toggle(
            'active',
            i === heroIndex
        );

    });

    resetProgress();
}


/* NEXT */

function nextHero() {

    showHero(heroIndex + 1);

}


/* PREVIOUS */

function prevHero() {

    showHero(heroIndex - 1);

}


/* START */

function startHero() {

    clearInterval(heroTimer);

    heroTimer = setInterval(
        nextHero,
        HERO_DELAY
    );

}


/* NÚT NEXT */

const heroNext = document.getElementById('heroNext');

if (heroNext) {

    heroNext.addEventListener('click', () => {

        nextHero();

        startHero();

    });

}


/* NÚT PREVIOUS */

const heroPrev = document.getElementById('heroPrev');

if (heroPrev) {

    heroPrev.addEventListener('click', () => {

        prevHero();

        startHero();

    });

}


/* DOTS */

dots.forEach(dot => {

    dot.addEventListener('click', () => {

        showHero(
            Number(dot.dataset.slide)
        );

        startHero();

    });

});


/* =========================================================
   SWIPE HERO - MOBILE
========================================================= */

let touchStartX = 0;
let touchStartY = 0;

const heroSlider =
    document.getElementById('heroSlider');

if (heroSlider) {

    heroSlider.addEventListener(
        'touchstart',
        e => {

            touchStartX =
                e.changedTouches[0].screenX;

            touchStartY =
                e.changedTouches[0].screenY;

        },
        {
            passive: true
        }
    );


    heroSlider.addEventListener(
        'touchend',
        e => {

            const dx =
                e.changedTouches[0].screenX
                - touchStartX;

            const dy =
                e.changedTouches[0].screenY
                - touchStartY;


            /*
               Chỉ nhận thao tác vuốt ngang
            */

            if (
                Math.abs(dx) > 45 &&
                Math.abs(dx) > Math.abs(dy)
            ) {

                if (dx < 0) {

                    nextHero();

                } else {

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


/* KHỞI ĐỘNG HERO */

if (slides.length) {

    showHero(0);

    startHero();

}


/* =========================================================
   GALLERY
   AUTO PLAY: 3 GIÂY
========================================================= */

const carousel =
    document.getElementById('galleryCarousel');

const galleryNext =
    document.getElementById('galleryNext');

const galleryPrev =
    document.getElementById('galleryPrev');

const galleryStep = 438;

let galleryTimer = null;


/* NEXT GALLERY */

if (galleryNext && carousel) {

    galleryNext.onclick = () => {

        carousel.scrollBy({
            left: galleryStep,
            behavior: 'smooth'
        });

        restartGallery();

    };

}


/* PREVIOUS GALLERY */

if (galleryPrev && carousel) {

    galleryPrev.onclick = () => {

        carousel.scrollBy({
            left: -galleryStep,
            behavior: 'smooth'
        });

        restartGallery();

    };

}


/* CHẠY GALLERY */

function startGallery() {

    if (!carousel) return;

    clearInterval(galleryTimer);

    galleryTimer = setInterval(() => {

        if (
            carousel.scrollLeft
            + carousel.clientWidth
            >= carousel.scrollWidth - 8
        ) {

            carousel.scrollTo({
                left: 0,
                behavior: 'smooth'
            });

        } else {

            carousel.scrollBy({
                left: galleryStep,
                behavior: 'smooth'
            });

        }

    }, 3000);

}


/* RESET GALLERY TIMER */

function restartGallery() {

    startGallery();

}


/* PAUSE KHI DI CHUỘT */

if (carousel) {

    carousel.addEventListener(
        'mouseenter',
        () => clearInterval(galleryTimer)
    );


    carousel.addEventListener(
        'mouseleave',
        startGallery
    );

}


/* START GALLERY */

startGallery();


/* =========================================================
   LIGHTBOX
========================================================= */

const lightbox =
    document.getElementById('lightbox');

const lightboxContent =
    document.getElementById('lightboxContent');


document
    .querySelectorAll('.gallery-item')
    .forEach(item => {

        item.addEventListener('click', () => {

            if (!lightboxContent) return;


            /*
               Xóa nội dung cũ
            */

            lightboxContent
                .querySelectorAll('img,video')
                .forEach(x => x.remove());


            const src =
                item.dataset.src;


            /* VIDEO */

            if (item.dataset.type === 'video') {

                const video =
                    document.createElement('video');

                video.src = src;

                video.controls = true;

                video.autoplay = true;

                video.playsInline = true;

                lightboxContent.appendChild(video);


            }

            /* IMAGE */

            else {

                const img =
                    document.createElement('img');

                img.src = src;

                img.alt =
                    'ENVIRONSTAR';

                lightboxContent.appendChild(img);

            }


            lightbox.classList.add('open');

        });

    });


/* CLOSE LIGHTBOX */

function closeLightbox() {

    if (!lightbox) return;

    lightbox.classList.remove('open');


    if (lightboxContent) {

        lightboxContent
            .querySelectorAll('video')
            .forEach(video => {

                video.pause();

                video.removeAttribute('src');

                video.load();

            });

    }

}


/* CLOSE BUTTON */

const lightboxClose =
    document.getElementById('lightboxClose');

if (lightboxClose) {

    lightboxClose.onclick =
        closeLightbox;

}


/* CLICK RA NGOÀI */

if (lightbox) {

    lightbox.addEventListener(
        'click',
        e => {

            if (e.target === lightbox) {

                closeLightbox();

            }

        }
    );

}


/* ESC */

document.addEventListener(
    'keydown',
    e => {

        if (e.key === 'Escape') {

            closeLightbox();

        }

    }
);


/* =========================================================
   COUNTERS
========================================================= */

const counters =
    document.querySelectorAll('.stat-number');


const counterObserver =
    new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;


            const el =
                entry.target;

            const target =
                Number(el.dataset.target);

            const suffix =
                el.dataset.suffix || '';


            const start =
                performance.now();

            const duration =
                1500;


            function tick(now) {

                const progress =
                    Math.min(
                        (now - start) / duration,
                        1
                    );


                /*
                   Ease Out
                */

                const eased =
                    1 -
                    Math.pow(
                        1 - progress,
                        3
                    );


                el.textContent =
                    Math.floor(
                        target * eased
                    ).toLocaleString('vi-VN')
                    + suffix;


                if (progress < 1) {

                    requestAnimationFrame(
                        tick
                    );

                }

            }


            requestAnimationFrame(tick);


            counterObserver.unobserve(el);

        });

    }, {
        threshold: 0.65
    });


counters.forEach(counter => {

    counterObserver.observe(counter);

});


/* =========================================================
   CONTACT FORM DEMO
========================================================= */

const form =
    document.getElementById('contactForm');

const toast =
    document.getElementById('toast');


if (form) {

    form.addEventListener(
        'submit',
        e => {

            e.preventDefault();


            if (toast) {

                toast.classList.add('show');

            }


            form.reset();


            setTimeout(() => {

                if (toast) {

                    toast.classList.remove('show');

                }

            }, 3000);

        }
    );
    document.addEventListener("DOMContentLoaded", function () {

    const track = document.querySelector(".product-track");
    const cards = document.querySelectorAll(".product-card");

    const prevBtn = document.querySelector(".product-prev");
    const nextBtn = document.querySelector(".product-next");

    const currentEl = document.querySelector(".product-progress-current");
    const totalEl = document.querySelector(".product-progress-total");

    if (!track || !cards.length) return;


    let currentIndex = 0;


    function getVisibleCards() {

        if (window.innerWidth <= 700) {
            return 1;
        }

        if (window.innerWidth <= 1000) {
            return 2;
        }

        return 3;
    }


    function getMaxIndex() {

        return Math.max(
            0,
            cards.length - getVisibleCards()
        );

    }


    function updateSlider() {

        const visible = getVisibleCards();

        const cardWidth = cards[0].getBoundingClientRect().width;

        const gap = window.innerWidth <= 700
            ? 16
            : 24;


        currentIndex = Math.min(
            currentIndex,
            getMaxIndex()
        );


        const moveX =
            currentIndex * (cardWidth + gap);


        track.style.transform =
            `translateX(-${moveX}px)`;


        currentEl.textContent =
            String(currentIndex + 1).padStart(2, "0");


        totalEl.textContent =
            String(cards.length).padStart(2, "0");

    }


    nextBtn.addEventListener("click", function () {

        if (currentIndex < getMaxIndex()) {

            currentIndex++;

        } else {

            currentIndex = 0;

        }

        updateSlider();

    });


    prevBtn.addEventListener("click", function () {

        if (currentIndex > 0) {

            currentIndex--;

        } else {

            currentIndex = getMaxIndex();

        }

        updateSlider();

    });


    window.addEventListener(
        "resize",
        updateSlider
    );


    updateSlider();

});

}