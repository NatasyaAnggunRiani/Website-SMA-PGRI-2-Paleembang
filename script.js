// ============ AOS INIT ============
// Inisialisasi AOS setelah halaman dimuat
document.addEventListener("DOMContentLoaded", () => {
  if (window.AOS) {
    AOS.init({
      once: true,
      duration: 800,
      offset: 80,
      easing: "ease-out",
    });
  }
});

// ============ HERO SLIDER ============

const heroSlides = document.querySelectorAll(".hero-slide");
const prevSlideBtn = document.getElementById("prevSlide");
const nextSlideBtn = document.getElementById("nextSlide");
const heroDotsContainer = document.getElementById("heroDots");

let currentSlide = 0;
let slideInterval;

// Buat dot indikator berdasarkan jumlah slide
heroSlides.forEach((_, index) => {
  const dot = document.createElement("div");
  dot.classList.add("hero-dot");
  if (index === 0) dot.classList.add("active");
  dot.dataset.index = index;
  dot.addEventListener("click", () => goToSlide(index));
  heroDotsContainer.appendChild(dot);
});

const heroDots = document.querySelectorAll(".hero-dot");

function goToSlide(index) {
  heroSlides[currentSlide].classList.remove("active");
  heroDots[currentSlide].classList.remove("active");

  currentSlide = (index + heroSlides.length) % heroSlides.length;

  heroSlides[currentSlide].classList.add("active");
  heroDots[currentSlide].classList.add("active");
}

function nextSlide() {
  goToSlide(currentSlide + 1);
}

function prevSlideFn() {
  goToSlide(currentSlide - 1);
}

function startSlider() {
  slideInterval = setInterval(nextSlide, 8000);
}

function stopSlider() {
  clearInterval(slideInterval);
}

// Kontrol manual
if (nextSlideBtn && prevSlideBtn) {
  nextSlideBtn.addEventListener("click", () => {
    stopSlider();
    nextSlide();
    startSlider();
  });

  prevSlideBtn.addEventListener("click", () => {
    stopSlider();
    prevSlideFn();
    startSlider();
  });
}

// Jalankan slider otomatis
if (heroSlides.length > 0) {
  startSlider();
}

// ============ ANIMATED COUNTERS ============

const counters = document.querySelectorAll(".counter");

if ("IntersectionObserver" in window && counters.length) {
  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = parseInt(counter.dataset.target, 10);
          let current = 0;
          const duration = 1400;
          const startTime = performance.now();

          function updateCounter(timestamp) {
            const elapsed = timestamp - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // easeOut
            const value = Math.floor(eased * target);

            counter.textContent = value;

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            }
          }

          requestAnimationFrame(updateCounter);
          observer.unobserve(counter);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((counter) => counterObserver.observe(counter));
}

// ============ NAVBAR HAMBURGER ============

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });

  // Tutup menu setelah klik link
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
    });
  });
}

// ============ SCROLL TO TOP BUTTON ============

const scrollToTopBtn = document.getElementById("scrollToTop");

window.addEventListener("scroll", () => {
  if (!scrollToTopBtn) return;

  if (window.scrollY > 400) {
    scrollToTopBtn.classList.add("visible");
  } else {
    scrollToTopBtn.classList.remove("visible");
  }
});

if (scrollToTopBtn) {
  scrollToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// ============ DARK/LIGHT MODE SWITCH ============

const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// Cek preferensi di localStorage
const savedTheme = localStorage.getItem("smaTheme");

if (savedTheme === "light") {
  body.classList.add("light-theme");
  if (themeToggle) {
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  }
} else if (themeToggle) {
  themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    body.classList.toggle("light-theme");
    const isLight = body.classList.contains("light-theme");
    localStorage.setItem("smaTheme", isLight ? "light" : "dark");
    themeToggle.innerHTML = isLight
      ? '<i class="fas fa-sun"></i>'
      : '<i class="fas fa-moon"></i>';
  });
}

// ============ GALLERY MODAL & FILTER ============

const galleryItems = document.querySelectorAll(".gallery-item");
const galleryModal = document.getElementById("galleryModal");
const modalImage = document.getElementById("modalImage");
const modalCaption = document.getElementById("modalCaption");
const modalClose = document.querySelector(".modal-close");

galleryItems.forEach((item) => {
  const thumb = item.querySelector(".gallery-thumb");
  if (!thumb) return;

  thumb.addEventListener("click", () => {
    const fullSrc = thumb.dataset.full;
    const caption = thumb.dataset.caption || "";

    if (galleryModal && modalImage && modalCaption) {
      modalImage.src = fullSrc;
      modalCaption.textContent = caption;
      galleryModal.classList.add("open");
    }
  });
});

if (modalClose && galleryModal) {
  modalClose.addEventListener("click", () => {
    galleryModal.classList.remove("open");
  });

  galleryModal.addEventListener("click", (e) => {
    if (e.target === galleryModal || e.target.classList.contains("modal-backdrop")) {
      galleryModal.classList.remove("open");
    }
  });
}

// Filter tombol
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;

    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    galleryItems.forEach((item) => {
      const category = item.dataset.category;
      if (filter === "all" || filter === category) {
        item.style.display = "";
        requestAnimationFrame(() => {
          item.style.opacity = "1";
          item.style.transform = "scale(1)";
        });
      } else {
        item.style.opacity = "0";
        item.style.transform = "scale(0.95)";
        setTimeout(() => {
          item.style.display = "none";
        }, 200);
      }
    });
  });
});

// ============ EKSKUL CAROUSEL ============

const ekskulTrack = document.querySelector(".ekskul-track");
const ekskulSlides = document.querySelectorAll(".ekskul-slide");
const ekskulPrev = document.querySelector(".ekskul-control.prev");
const ekskulNext = document.querySelector(".ekskul-control.next");

let ekskulIndex = 0;

function updateEkskulCarousel() {
  if (!ekskulTrack) return;
  const offset = -ekskulIndex * 100;
  ekskulTrack.style.transform = `translateX(${offset}%)`;
}

if (ekskulPrev && ekskulNext && ekskulSlides.length > 0) {
  ekskulPrev.addEventListener("click", () => {
    ekskulIndex = (ekskulIndex - 1 + ekskulSlides.length) % ekskulSlides.length;
    updateEkskulCarousel();
  });

  ekskulNext.addEventListener("click", () => {
    ekskulIndex = (ekskulIndex + 1) % ekskulSlides.length;
    updateEkskulCarousel();
  });
}

// ============ CONTACT FORM VALIDATION (FRONT-END) ============

const contactForm = document.getElementById("contactForm");

function showError(input, message) {
  const formGroup = input.closest(".form-group");
  if (!formGroup) return;
  const errorEl = formGroup.querySelector(".form-error");
  if (errorEl) {
    errorEl.textContent = message;
  }
  input.classList.add("has-error");
}

function clearError(input) {
  const formGroup = input.closest(".form-group");
  if (!formGroup) return;
  const errorEl = formGroup.querySelector(".form-error");
  if (errorEl) {
    errorEl.textContent = "";
  }
  input.classList.remove("has-error");
}

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nama = contactForm.querySelector("#nama");
    const email = contactForm.querySelector("#email");
    const subjek = contactForm.querySelector("#subjek");
    const pesan = contactForm.querySelector("#pesan");
    const successEl = document.getElementById("formSuccess");

    let isValid = true;

    [nama, email, subjek, pesan].forEach((input) => clearError(input));

    if (!nama.value.trim()) {
      showError(nama, "Nama wajib diisi.");
      isValid = false;
    }

    if (!email.value.trim()) {
      showError(email, "Email wajib diisi.");
      isValid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(email.value.trim())) {
      showError(email, "Format email tidak valid.");
      isValid = false;
    }

    if (!subjek.value.trim()) {
      showError(subjek, "Subjek wajib diisi.");
      isValid = false;
    }

    if (!pesan.value.trim()) {
      showError(pesan, "Pesan wajib diisi.");
      isValid = false;
    }

    if (isValid) {
      if (successEl) {
        successEl.textContent = "Terima kasih, pesan Anda telah terkirim (simulasi).";
      }
      contactForm.reset();

      setTimeout(() => {
        if (successEl) successEl.textContent = "";
      }, 5000);
    }
  });
}

// ============ PARALLAX BACKGROUND (RINGAN) ============

const parallaxElements = document.querySelectorAll("[data-parallax]");

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY || window.pageYOffset;
  parallaxElements.forEach((el) => {
    const speed = 0.25;
    const offset = scrollY * speed;
    el.style.backgroundPosition = `center ${-offset}px`;
  });
});

// ============ CURRENT YEAR FOOTER ============

const yearEl = document.getElementById("currentYear");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
