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

export function updateScrollPaddingTop() {
  let scroll_padding_top = -1;
  const element = document.querySelector("html");
  const header_h = element.querySelector("header")?.offsetHeight;
  if (header_h != undefined) {
    // 24 is aprox. amount of pixels in margin-top of nftt-page.
    scroll_padding_top = header_h + 24;
    element.setAttribute(
      "style", `scroll-padding-top: ${scroll_padding_top}px`
    );
  }
  return scroll_padding_top;
}
