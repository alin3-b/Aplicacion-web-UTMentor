export function showDashboardView(button) {
  const id = button.dataset.view;
  const selectedView = document.getElementById(`view-${id}`);

  for (const link of document.querySelectorAll(".side-link[data-view]")) {
    link.classList.toggle("is-active", link === button);
    link.removeAttribute("aria-current");
  }
  button.setAttribute("aria-current", "true");

  for (const view of document.querySelectorAll(".view")) {
    const selected = view === selectedView;
    view.classList.toggle("is-visible", selected);
    view.hidden = !selected;
  }
  document.getElementById("dashboardTitle").textContent = button.textContent.trim();
  document.getElementById("dashboardDescription").textContent = selectedView.dataset.description;
  return id;
}
