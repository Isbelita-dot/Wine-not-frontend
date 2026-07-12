document.addEventListener("DOMContentLoaded", () => {
  setActiveNavigation();
  observeSections();
  enableSmoothScroll();
  secureExternalLinks();
});

function setActiveNavigation() {
  const currentPage = window.location.pathname.split("/").pop();

  document.querySelectorAll(".nav-links a").forEach((link) => {
    const href = link.getAttribute("href");

    if (href === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });
}

function observeSections() {
  const sections = document.querySelectorAll(
    ".api-overview, .api-tech, .api-endpoints, .api-example, .api-cta"
  );

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.15,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

function enableSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  });
}

function secureExternalLinks() {
  document
    .querySelectorAll('a[target="_blank"]')
    .forEach((link) => link.setAttribute("rel", "noopener noreferrer"));
}