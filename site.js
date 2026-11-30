const menu = document.querySelector(".menubtn");
const nav = document.querySelector("#nav");
function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
}
menu.onclick = () => toggleMenu(!nav.classList.contains("open"));
nav.onclick = () => toggleMenu(false);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggleMenu(false);
});
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const art = document.querySelector(".chip-art");
art.onpointermove = (e) => {
  if (motion.matches || e.pointerType !== "mouse") return;
  const r = art.getBoundingClientRect();
  art.style.setProperty(
    "--ry",
    ((e.clientX - r.left) / r.width - 0.5) * 16 + "deg",
  );
  art.style.setProperty(
    "--rx",
    (0.5 - (e.clientY - r.top) / r.height) * 12 + "deg",
  );
};
art.onpointerleave = () => art.removeAttribute("style");
const intro = document.querySelector(".intro");
try {
  if (!location.hash && !motion.matches && !sessionStorage.introduced) {
    intro.hidden = false;
    intro.removeAttribute("aria-hidden");
    const end = () => {
      intro.hidden = true;
    };
    intro.querySelector("button").onclick = end;
    setTimeout(end, 1350);
    sessionStorage.introduced = "1";
  }
} catch {}
const sections = [...nav.querySelectorAll('a[href^="#"]')];
const observer = new IntersectionObserver(
  (entries) => {
    for (const item of entries)
      if (item.isIntersecting)
        sections.forEach((a) =>
          a.classList.toggle("active", a.hash === "#" + item.target.id),
        );
  },
  { rootMargin: "0px 0px -60% 0px" },
);
sections.forEach((a) => {
  const s = document.querySelector(a.hash);
  if (s) observer.observe(s);
});
if (
  matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !motion.matches
) {
  const ink = document.createElement("span");
  ink.className = "cursor-ink";
  ink.setAttribute("aria-hidden", "true");
  document.body.append(ink);
  document.addEventListener(
    "pointermove",
    (event) => {
      ink.hidden = false;
      ink.style.left = event.clientX + "px";
      ink.style.top = event.clientY + "px";
      const project = event.target.closest(".pj-book");
      ink.classList.toggle(
        "hover",
        Boolean(event.target.closest("a,button,summary")),
      );
      ink.classList.toggle("explore", Boolean(project));
      ink.textContent = project ? "Explore" : "";
    },
    { passive: true },
  );
  document.documentElement.addEventListener("pointerleave", () => {
    ink.hidden = true;
  });
}
const heroText = document.querySelector(".hero h1");
if (!motion.matches) {
  heroText.setAttribute("aria-label", "Amarnad M S");
  let order = 0;
  for (const node of [
    heroText.firstChild,
    heroText.querySelector("em").firstChild,
  ]) {
    const letters = document.createDocumentFragment();
    for (const letter of node.textContent) {
      const span = document.createElement("span");
      span.setAttribute("aria-hidden", "true");
      span.className = "name-letter";
      span.style.setProperty("--order", order++);
      span.textContent = letter === " " ? "\u00a0" : letter;
      letters.append(span);
    }
    node.replaceWith(letters);
  }
  const reveal = () => heroText.classList.add("revealed");
  if (intro.hidden) reveal();
  else {
    intro
      .querySelector("button")
      .addEventListener("click", reveal, { once: true });
    setTimeout(reveal, 1150);
  }
}


