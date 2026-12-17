import { updateScrollPaddingTop } from "../../src/utils.js";
import { getFixture, clearFixture } from '../helpers/fixture.js';

const header_height = 30;
const html_header = [
  `<header style="height: ${header_height}px">`,
  '  <nav><h1>This is the header</h1></nav>',
  '</header>',
];

describe('resize', () => {
  let fixtureEl;

  beforeAll(() => {
    fixtureEl = getFixture();
  });

  afterEach(() => {
    clearFixture();
  });

  it('checks that karma page does not have a header', () => {
    const scroll_padding_top = updateScrollPaddingTop();
    expect(scroll_padding_top).toEqual(-1);
  });

  it('checks updateScrollPaddingTop', () => {
    fixtureEl.innerHTML = html_header.join('');

    const scroll_padding_top = updateScrollPaddingTop();
    // 24 is aprox. amount of pixels in margin-top of nftt-page.
    expect(scroll_padding_top).toEqual(24 + header_height);

    const html = document.querySelector('html');
    const html_style = html.getAttribute('style');
    expect(html_style).toEqual('scroll-padding-top: 54px');
  });
});
