(() => {
  const body = document.body;
  const nav = document.getElementById("site-nav");
  const hamburger = document.getElementById("hamburger");
  const backdrop = document.getElementById("nav-backdrop");

  const closeNav = () => {
    body.classList.remove("nav-open");
    if (hamburger) hamburger.setAttribute("aria-expanded", "false");
  };

  if (hamburger && nav) {
    hamburger.addEventListener("click", () => {
      const opening = !body.classList.contains("nav-open");
      body.classList.toggle("nav-open", opening);
      hamburger.setAttribute("aria-expanded", String(opening));
    });
  }

  if (backdrop) {
    backdrop.addEventListener("click", closeNav);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeNav();
      closeModal();
    }
  });

  document.querySelectorAll("#site-nav a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("#site-nav a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPath) {
      link.setAttribute("aria-current", "page");
    }
  });

  document.querySelectorAll("[data-carousel]").forEach((carousel) => {
    const slides = Array.from(carousel.querySelectorAll(".carousel-image"));
    const dots = Array.from(carousel.querySelectorAll(".dot"));
    if (!slides.length) return;

    let current = slides.findIndex((slide) => slide.classList.contains("active"));
    if (current < 0) current = 0;

    const showSlide = (index) => {
      slides[current]?.classList.remove("active");
      dots[current]?.classList.remove("active");
      current = (index + slides.length) % slides.length;
      slides[current]?.classList.add("active");
      dots[current]?.classList.add("active");
    };

    let timer = setInterval(() => {
      showSlide(current + 1);
    }, 5500);

    const restartTimer = () => {
      clearInterval(timer);
      timer = setInterval(() => {
        showSlide(current + 1);
      }, 5500);
    };

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        showSlide(index);
        restartTimer();
      });
    });

    carousel.addEventListener("mouseenter", () => clearInterval(timer));
    carousel.addEventListener("mouseleave", restartTimer);
  });

  const modal = document.getElementById("photo-modal");
  const modalImage = document.getElementById("modal-image");
  const modalClose = document.getElementById("modal-close");

  function openModal(src, alt) {
    if (!modal || !modalImage) return;
    modalImage.src = src;
    modalImage.alt = alt || "Foto ampliada";
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    body.classList.add("modal-open");
  }

  function closeModal() {
    if (!modal || !modalImage) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    body.classList.remove("modal-open");
    // Delay para evitar flash durante o fade-out.
    setTimeout(() => {
      if (!modal.classList.contains("open")) {
        modalImage.src = "";
      }
    }, 180);
  }

  document.querySelectorAll("[data-gallery-item]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const src = trigger.getAttribute("data-full") || "";
      const alt = trigger.getAttribute("data-alt") || "Foto";
      if (src) openModal(src, alt);
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });
  }
})();
