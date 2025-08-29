document.addEventListener("DOMContentLoaded", function () {
  const body = document.body;
  const burger = document.querySelector(".burger");
  const nav = document.querySelector(".nav");
  const navLinks = document.querySelectorAll(".nav a");

  burger.addEventListener("click", () => {
    body.classList.add("nav-open");
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId.startsWith("#")) {
        e.preventDefault();
        const targetEl = document.querySelector(targetId);
        body.classList.remove("nav-open");
        setTimeout(() => {
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: "smooth" });
          }
        }, 300);
      } else {
        body.classList.remove("nav-open");
      }
    });
  });

  document.addEventListener("click", function (e) {
    const clickToOverlay = !nav.contains(e.target) && !burger.contains(e.target);
    if (body.classList.contains("nav-open") && clickToOverlay) {
      body.classList.remove("nav-open");
    }
  });
});
