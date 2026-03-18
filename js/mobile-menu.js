(() => {
  const refs = {
    openMenuBtn: document.querySelector(".js-open-menu"),
    closeMenuBtn: document.querySelector(".js-close-menu"),
    menu: document.querySelector(".js-menu-container"),
    body: document.body,
  };

  if (!refs.openMenuBtn || !refs.closeMenuBtn || !refs.menu) {
    return;
  }

  const toggleMenu = () => {
    const isOpen = refs.menu.classList.toggle("is-open");
    refs.openMenuBtn.setAttribute("aria-expanded", isOpen);
    refs.body.classList.toggle("no-scroll", isOpen);
  };

  refs.openMenuBtn.addEventListener("click", toggleMenu);
  refs.closeMenuBtn.addEventListener("click", toggleMenu);

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (!refs.menu.classList.contains("is-open")) return;
    toggleMenu();
  });

  refs.menu.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link) return;
    if (!refs.menu.classList.contains("is-open")) return;
    toggleMenu();
  });
})();

