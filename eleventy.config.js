import { addReader } from '@quadriviumpress/eleventy-reader';
import { configureBook } from '@quadriviumpress/eleventy-tools/config.js';

export default function (eleventyConfig) {
  addReader(eleventyConfig, 'latex');
  return configureBook(eleventyConfig, {
    // _data/book.js reads the LaTeX source.
    watch: ['./trench-distro/', './lib/'],
    passthrough: {
      // scripts/convert-figures.js writes these before the build.
      'generated/figures': 'figures',
    },
  });
}
