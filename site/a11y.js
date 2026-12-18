(() => {
  const root = document.documentElement, size = () => Number(localStorage.getItem("site-size") || 0);
  const apply = () => { root.style.fontSize = [87.5, 100, 115, 130][size() + 1] + "%"; const hc = localStorage.getItem("site-hc") === "1"; root.classList.toggle("hc", hc); document.querySelectorAll("[data-contrast]").forEach((b) => b.setAttribute("aria-pressed", String(hc))); };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b && b.dataset.size !== undefined) { const n = Number(b.dataset.size); localStorage.setItem("site-size", String(n === 0 ? 0 : Math.max(-1, Math.min(2, size() + n)))); apply(); }
    if (b && b.hasAttribute("data-contrast")) { localStorage.setItem("site-hc", localStorage.getItem("site-hc") === "1" ? "0" : "1"); apply(); }
    document.querySelectorAll("ul.menu details[open]").forEach((d) => { if (!d.contains(e.target)) d.open = false; });
  });
  document.addEventListener("toggle", (e) => { const d = e.target; if (d.open && d.closest && d.closest("ul.menu")) document.querySelectorAll("ul.menu details[open]").forEach((x) => { if (x !== d) x.open = false; }); }, true);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") document.querySelectorAll("ul.menu details[open]").forEach((d) => { d.open = false; d.querySelector("summary").focus(); }); });
  apply();
})();