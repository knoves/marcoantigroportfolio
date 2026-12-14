document.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("carouselTrack");
  const slides = Array.from(document.querySelectorAll(".gallery-slide"));
  const dotsContainer = document.getElementById("carouselDots");
  const slideNumber = document.getElementById("slideNumber");
  const carousel = document.getElementById("carousel");
  const previousButton = document.getElementById("prevSlide");
  const nextButton = document.getElementById("nextSlide");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  
  if (!track || slides.length === 0) return;

  let currentSlide = 0;
  let autoplayTimer = null;
  const dots = slides.map((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", Go to gallery image ${index + 1});
    dot.addEventListener("click", () => {
      showSlide(index);
      restartAutoplay();
    });
    dotsContainer.appendChild(dot);
    return dot;
  });

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    track.style.transform = translateX(-${currentSlide * 100}%);
    slideNumber.textContent =
      ${String(currentSlide + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")};

    dots.forEach((dot, dotIndex) => {
      const active = dotIndex === currentSlide;
      dot.classList.toggle("active", active);
      dot.setAttribute("aria-current", active ? "true" : "false");
    });
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = window.setInterval(() => showSlide(currentSlide + 1), 4500);
  }

  function stopAutoplay() {
    if (autoplayTimer !== null) {
      window.clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function restartAutoplay() {
    startAutoplay();
  }

  previousButton.addEventListener("click", () => {
    showSlide(currentSlide - 1);
    restartAutoplay();
  });

  nextButton.addEventListener("click", () => {
    showSlide(currentSlide + 1);
    restartAutoplay();
  });

  carousel.addEventListener("mouseenter", stopAutoplay);
  carousel.addEventListener("mouseleave", startAutoplay);
  carousel.addEventListener("focusin", stopAutoplay);
  carousel.addEventListener("focusout", startAutoplay);

  
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAutoplay();
    else startAutoplay();
  });

  showSlide(0);
  startAutoplay();

  
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = mainNav.querySelectorAll('a[href^="#"]');
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.toggle("active", link.getAttribute("href") === #${entry.target.id});
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => observer.observe(section));
  }
});