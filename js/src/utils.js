export function formatNumber(num) {
  const def_locale = document.documentElement.lang || "en";
  return num.toLocaleString(def_locale, {
    maximumFractionDigits: 2,
    notation: 'compact',
    compactDisplay: 'short'
  });
}

export function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (
      globalThis.innerHeight || document.documentElement.clientHeight
    ) &&
    rect.right <= (
      globalThis.innerWidth || document.documentElement.clientWidth
    )
  );
}
