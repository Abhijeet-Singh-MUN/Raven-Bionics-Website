export function installDesignPreview() {
  const panel = document.querySelector<HTMLDetailsElement>("[data-design-preview]");
  const summary = panel?.querySelector("summary");
  const layout = panel?.querySelector<HTMLSelectElement>("[data-layout-choice]");
  const seams = panel?.querySelector<HTMLSelectElement>("[data-seam-choice]");
  if (!panel || !summary || !layout || !seams) return;

  const root = document.documentElement;
  const sections = [...document.querySelectorAll<HTMLElement>("main > .editorial-flow > section, main > #contact")];
  const selectedBoundaries = new Set(["technology", "about"]);

  const paintSeams = () => {
    if (seams.value === "crisp") {
      sections.forEach(section => {
        section.removeAttribute("data-design-seam");
        section.style.removeProperty("--seam-from");
        section.style.removeProperty("--seam-to");
      });
      return;
    }

    // The editorial gradient and the cinematic hero already have their own treatment.
    const surfaces = sections.map(section => getComputedStyle(section).backgroundColor);
    sections.slice(1).forEach((section, index) => {
      const from = surfaces[index];
      const to = surfaces[index + 1];
      const active = from !== to && from !== "rgba(0, 0, 0, 0)" && to !== "rgba(0, 0, 0, 0)"
        && (seams.value !== "selective" || selectedBoundaries.has(section.id));
      section.toggleAttribute("data-design-seam", active);
      if (active) {
        section.style.setProperty("--seam-from", from);
        section.style.setProperty("--seam-to", to);
      } else {
        section.style.removeProperty("--seam-from");
        section.style.removeProperty("--seam-to");
      }
    });
  };

  const syncFromUrl = () => {
    const params = new URLSearchParams(location.search);
    for (const [key, field] of [["layout", layout], ["seams", seams]] as const) {
      const requested = params.get(key);
      field.value = [...field.options].find(option => option.value === requested)?.value ?? field.options[0].value;
    }
    root.dataset.designLayout = layout.value;
    root.dataset.designTransitions = seams.value;
    paintSeams();
    window.dispatchEvent(new Event("raven-layout-change"));
  };

  const updateUrl = (key: string, value: string, fallback: string) => {
    const url = new URL(location.href);
    if (value === fallback) url.searchParams.delete(key);
    else url.searchParams.set(key, value);
    history.replaceState(history.state, "", url);
  };

  layout.addEventListener("change", () => {
    // Keep the section under review in place when its preceding layout changes.
    const reviewLine = innerHeight / 3;
    const section = sections.find(node => {
      const rect = node.getBoundingClientRect();
      return rect.top <= reviewLine && rect.bottom > reviewLine;
    });
    const top = section?.getBoundingClientRect().top;
    root.dataset.designLayout = layout.value;
    if (section && top !== undefined) {
      scrollBy({ top: section.getBoundingClientRect().top - top, behavior: "instant" });
    }
    updateUrl("layout", layout.value, "current");
    paintSeams();
    window.dispatchEvent(new Event("raven-layout-change"));
  });
  seams.addEventListener("change", () => {
    root.dataset.designTransitions = seams.value;
    updateUrl("seams", seams.value, "crisp");
    paintSeams();
  });
  window.addEventListener("popstate", syncFromUrl);
  window.addEventListener("raven-theme-change", paintSeams);
  panel.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !panel.open) return;
    event.stopPropagation();
    panel.open = false;
    summary.focus({ preventScroll: true });
  });
  document.addEventListener("pointerdown", event => {
    if (event.target instanceof Node && !panel.contains(event.target)) panel.open = false;
  });

  syncFromUrl();
  panel.hidden = false;
}
