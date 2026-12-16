// Inspired (an euphemism for copy-pasted-from) by:
// https://js-pf5nj4.stackblitz.io

export class ContentResizeHandle extends HTMLElement {
  constructor(...args) {
    const self = super(...args);
    // RegExp to capture the width with the suffix 'px'.
    this.width_re = /^(?<width>(\d+(\.\d+)?))px$/;
    this.root = document.documentElement;
    this.state = {  // Start properties.
      // Get the 3 elements (sidebar, content, toc).
      badge_el: document.getElementById("resizedWidth"),
      sidebar_el: document.querySelector(".nftt-page .nftt-sidebar"),
      content_el: document.querySelector(".nftt-page .nftt-content"),
      toc_el: document.querySelector(".nftt-page .nftt-toc"),
      // Get the min widths of the 3 elements, and
      // the max of the content too.
      sidebar_min_w: this.getWidth(this.root, "--sidebar-min-width"),
      content_min_w: this.getWidth(this.root, "--content-min-width"),
      content_max_w: this.getWidth(this.root, "--content-max-width"),
      toc_min_w: this.getWidth(this.root, "--toc-min-width"),
    };
    this.resizeFn = this.resize.bind(this);
    this.endResizeFn = this.endResize.bind(this);
    this.resetFn = this.reset.bind(this);
    this.isTouchDevice = (
      ('ontouchstart' in globalThis)
      || (navigator.maxTouchPoints > 0)
      || (navigator.msMaxTouchPoints > 0)
    );
    this.initialize();
    return self;
  }

  initialize() {
    const resized_width = localStorage.getItem("resized-width");
    if (resized_width == undefined)
      return;

    // Else check whether the viewport width is >= xxl, and
    // in such case, activate user's width for the content.
    const q = globalThis.matchMedia("(min-width: 1200px)");
    console.log("Checking viewport size:", q);
    if (q.matches && resized_width) {
      this.state.content_el.style.setProperty("max-width", resized_width);
      this.state.badge_el.textContent = resized_width;
      this.state.badge_el.parentElement.classList.remove("d-none");
    }
  }

  reset() {
    this.state.content_el.style.setProperty("max-width", "");
    this.state.badge_el.textContent = "";
    this.state.badge_el.parentElement.classList.add("d-none");
    localStorage.removeItem("resized-width");
  }

  getWidth(el, prop) {
    const property = getComputedStyle(el).getPropertyValue(prop);
    return Number.parseFloat(this.width_re.exec(property).groups.width);
  }

  connectedCallback() {
    this.addEventListener('mousedown', event => {
      this.startResize(event);
      document.body.addEventListener("mousemove", this.resizeFn);
      document.body.addEventListener("mouseup", this.endResizeFn);
      document.body.addEventListener("mouseleave", this.endResizeFn);
    });
    this.addEventListener("touchstart", event => {
      this.startResize(event);
      document.body.addEventListener("touchmove", this.resizeFn);
      document.body.addEventListener("touchend", this.endResizeFn);
    });
    const resetBtn = document.getElementById("resetResizedWidth");
    resetBtn.addEventListener("click", this.resetFn);
  }

  startResize(event) {
    document.body.style.userSelect = 'none';
    document.body.style.cursor = 'col-resize';
    const rbcr = this.state.content_el.getBoundingClientRect();
    const {clientX} = this.isTouchDevice ? event.changedTouches[0] : event;
    this.state.client_x = clientX;
    this.state.content_width = rbcr.width;
    this.state.content_el.classList.add("resizing");
    this.state.badge_el.parentElement.classList.remove("d-none");
  }

  resize(event) {
    const {clientX} = this.isTouchDevice ? event.changedTouches[0] : event;
    const dx = clientX - this.state.client_x;
    const content_w = this.state.content_width - dx;
    let sidebar_w = this.getWidth(this.state.sidebar_el, "width");
    let content_max_w = this.getWidth(this.state.content_el, "max-width");
    let toc_w = this.getWidth(this.state.toc_el, "width");

    const allow_shrink = (dx > 0 && content_w > this.state.content_min_w);
    const allow_grow = (
      dx <  0 && (
        sidebar_w > this.state.sidebar_min_w || toc_w > this.state.toc_min_w
      )
    );
    if (allow_shrink || allow_grow) {
      const content_new_w = `${content_w}px`;
      localStorage.setItem("resized-width", content_new_w);
      this.state.content_el.style.setProperty("max-width", content_new_w);
      this.state.badge_el.textContent = content_new_w;
    }
  }

  endResize(event) {
    // enableBodyScroll(document.body);
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
    this.state.content_el.classList.remove("resizing");
    document.body.removeEventListener("mousemove", this.resizeFn);
    document.body.removeEventListener("mouseup", this.endResizeFn);
    document.body.removeEventListener("mouseleave", this.endResizeFn);
    document.body.removeEventListener("touchmove", this.resizeFn);
    document.body.removeEventListener("touchend", this.endResizeFn);
  }
}
