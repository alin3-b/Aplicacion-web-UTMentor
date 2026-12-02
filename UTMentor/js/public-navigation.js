const toggle = document.querySelector(".nav-wrap .burger");
const menu = toggle && document.getElementById(toggle.getAttribute("aria-controls"));

if (toggle && menu) {
  const label = toggle.querySelector(".burger-label");
  document.documentElement.classList.remove("no-js");

  function setMenuOpen(open) {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    label.textContent = open ? "Cerrar" : "Menú";
  }

  toggle.addEventListener("click", () => setMenuOpen(!menu.classList.contains("open")));
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });
  document.addEventListener("click", (event) => {
    if (!toggle.contains(event.target) && !menu.contains(event.target)) setMenuOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("open")) {
      setMenuOpen(false);
      toggle.focus();
    }
  });
}
