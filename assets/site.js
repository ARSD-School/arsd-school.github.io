
(() => {
  "use strict";

  /* 1. Mobile Navigation */
  const menu = document.querySelector(".menu-btn");
  const links = document.querySelector(".navlinks");

  if (menu && links) {
    const closeMenu = () => {
      links.classList.remove("open");
      menu.setAttribute("aria-expanded", "false");
      menu.textContent = "☰";
    };

    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Toggle navigation menu");

    menu.addEventListener("click", () => {
      const isOpen = links.classList.toggle("open");

      menu.setAttribute("aria-expanded", String(isOpen));
      menu.textContent = isOpen ? "×" : "☰";
    });

    links.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    document.addEventListener("click", event => {
      if (
        links.classList.contains("open") &&
        !menu.contains(event.target) &&
        !links.contains(event.target)
      ) {
        closeMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 850) {
        closeMenu();
      }
    });
  }

  /* 2. Scroll Reveal Animations */
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    });

    revealElements.forEach(element => {
      observer.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("show");
    });
  }

  /* 3. Scroll Progress Indicator */
  const progress = document.createElement("div");

  progress.setAttribute("aria-hidden", "true");

  Object.assign(progress.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: "0%",
    height: "3px",
    background: "linear-gradient(90deg, #c49a45, #f5d58a)",
    zIndex: "99999",
    pointerEvents: "none",
    transition: "width 0.08s linear"
  });

  document.body.appendChild(progress);

  let ticking = false;

  const updateProgress = () => {
    const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const percentage = scrollableHeight > 0
      ? (window.scrollY / scrollableHeight) * 100
      : 0;

    progress.style.width = `${Math.min(100, Math.max(0, percentage))}%`;
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateProgress);
      ticking = true;
    }
  }, { passive: true });

  window.addEventListener("resize", updateProgress);
  updateProgress();

  /* 4. Page Ready State */
  document.documentElement.classList.add("page-ready");

  /* 5. Footer Year Update */
  const yearElements = document.querySelectorAll("[data-current-year]");

  yearElements.forEach(element => {
    element.textContent = new Date().getFullYear();
  });

})();
