// --------------------------------------------------------
// Selector to use with document.querySelector(SELECTOR),
// that represents the HTML template element containing the
// button to expand/fold the toc tree.
//
const FIGURE_IMG_SELECTOR = "#doc-body figure";

export function fixFigureStyle() {
  const figures = document.querySelectorAll(FIGURE_IMG_SELECTOR);
  for(const figure of figures) {
    const img = figure.querySelector("img");
    if (img && img.style && img.style.width) {
      figure.style.width = img.style.width;
      img.style.removeProperty("width");
    }
  }
}
