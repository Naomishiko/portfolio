const NAV_OFFSET = 64;

export const scrollToSection = (target) => {
  const el =
    document.getElementById(target) ||
    document.getElementsByName(target)[0] ||
    document.getElementsByClassName(target)[0];
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
  window.scrollTo({ top, behavior: "smooth" });
  window.history.replaceState(null, "", `#${target}`);
};
