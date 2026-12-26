const header = document.querySelector(".header");
function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 32);
}
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

// Reuse the available agency and portfolio introductions for the other slides.
const hero = document.querySelector(".hook-home");
const slideBar = document.querySelector(".lines");
const slides = [hero.cloneNode(true)];
for (const id of ["about", "portfolio"]) {
  const source = document.getElementById(id);
  if (!source) continue;
  const slide = hero.cloneNode(true);
  for (const [target, selector] of [
    [".eyebrow", ".eyebrow"],
    ["h1", "h2"],
    [".description-hook", ".lead"],
  ])
    slide.querySelector(target).innerHTML = source.querySelector(selector).innerHTML;
  slide.querySelector("a").href = "#" + id;
  slides.push(slide);
}
slides.forEach((slide, index) => {
  const button = document.createElement("button");
  button.setAttribute("aria-label", "Show " + slide.querySelector(".eyebrow").textContent.trim());
  button.setAttribute("aria-pressed", index === 0);
  button.addEventListener("click", () => {
    hero.innerHTML = slide.innerHTML;
    hero.classList.toggle("alternate", index !== 0);
    for (const item of slideBar.children) item.setAttribute("aria-pressed", item === button);
  });
  slideBar.append(button);
});

const projects = document.querySelectorAll(".project");
for (const project of projects) {
  project.addEventListener("click", () => {
    const expand = project.getAttribute("aria-expanded") === "false";
    for (const tile of projects) tile.setAttribute("aria-expanded", tile === project && expand);
  });
}

const reviews = document.querySelector(".reviews");
const dots = document.querySelector(".dots");
reviews.setAttribute("aria-live", "polite");
const cards = Array.from(reviews.children);
cards.forEach((card, index) => {
  const dot = document.createElement("button");
  dot.setAttribute("aria-label", "Show " + card.querySelector("strong").textContent.trim() + " first");
  dot.setAttribute("aria-pressed", index === 0);
  dot.addEventListener("click", () => {
    reviews.replaceChildren(...cards.slice(index), ...cards.slice(0, index));
    for (const item of dots.children) item.setAttribute("aria-pressed", item === dot);
  });
  dots.append(dot);
});

document.documentElement.classList.add("enhanced");
const menu = document.querySelector(".menu");
function setMenu(open) {
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "Close" : "Menu";
}
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
header.addEventListener("focusout", (event) => {
  if (!header.contains(event.relatedTarget)) setMenu(false);
});

if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    gsap.from(".hook-home, .hook-image", {
      opacity: 0,
      y: 18,
      duration: 0.6,
      stagger: 0.1,
      clearProps: "opacity,transform",
    });
    for (const element of document.querySelectorAll(
      "main h2, .capabilities article, #services article, .benefits article, .posts article, .partners, .reviews",
    )) {
      gsap.from(element, {
        scrollTrigger: { trigger: element, start: "top 95%", once: true },
        opacity: 0,
        y: 20,
        duration: 0.55,
        ease: "power2.out",
        clearProps: "opacity,transform",
      });
    }
  });
}

// Keep keyboard focus on the disclosure when a project is dismissed.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    for (const tile of projects) tile.setAttribute("aria-expanded", "false");
  }
});
