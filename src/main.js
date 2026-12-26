const header = document.querySelector(".header");
function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 32);
}
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });
