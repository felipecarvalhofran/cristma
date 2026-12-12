const menuLinks = document.querySelectorAll("nav a");
function markCurrentSection() {
  const current = window.location.hash || "#inicio";
  for (const link of menuLinks) {
    if (link.hash === current) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}
window.addEventListener("hashchange", markCurrentSection);
markCurrentSection();
