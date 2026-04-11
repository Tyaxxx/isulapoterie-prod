document.addEventListener("DOMContentLoaded", () => {
    const slideshow = document.querySelector(".slideshow");
    if (!slideshow) return;
    const BASE_PATH = "images/diaporama/";
    const MAX_IMAGES = 50;
    const SLIDE_DURATION = 6000;
    const slides = [];
    let currentIndex = 0;
    function loadImage(src) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.src = src;
            img.onload = () => resolve(img);
            img.onerror = reject;
        });
    }

    function addSlide(img) {
        img.classList.add("slide");
        slideshow.appendChild(img);
        slides.push(img);
        if (slides.length === 1) {
            img.classList.add("active");
        }
    }

    async function loadSeries(baseNumber) {
        let variant = 1;
        while (true) {
            try {
                const img = await loadImage(`${BASE_PATH}${baseNumber}.${variant}.jpeg`);
                addSlide(img);
                variant++;
            } catch {
                break;
            }
        }
    }

    async function loadSlides() {
        for (let i = 1; i <= MAX_IMAGES; i++) {
            try {
                const img = await loadImage(`${BASE_PATH}${i}.jpeg`);
                addSlide(img);
            } catch {
                await loadSeries(i);
            }
        }
    }

    function startSlideshow() {
        if (slides.length < 2) return;
        setInterval(() => {
            slides[currentIndex].classList.remove("active");
            currentIndex = (currentIndex + 1) % slides.length;
            slides[currentIndex].classList.add("active");
        }, SLIDE_DURATION);
    }

    async function init() {
        await loadSlides();
        startSlideshow();
    }
    init();
});

    // ===== Lightbox =====
    const images = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption'); // nouveau
    const closeBtn = document.querySelector('.close');
    const leftArrow = document.querySelector('.left');
    const rightArrow = document.querySelector('.right');
    let currentIndex = 0;

    function showImage(index) {
        const img = images[index];
        lightboxImg.src = img.src;
        lightboxCaption.textContent = img.getAttribute('data-caption') || ''; // affiche la légende
        currentIndex = index;
    }

    images.forEach((img, index) => {
        img.addEventListener('click', () => {
            lightbox.style.display = 'flex';
            showImage(index);
        });
    });

    closeBtn.addEventListener('click', () => {
        lightbox.style.display = 'none';
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') lightbox.style.display = 'none';
    });

    rightArrow.addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % images.length;
        showImage(currentIndex);
    });

    leftArrow.addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        showImage(currentIndex);
    });