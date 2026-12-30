// site.js — site metadata for Nunjucks templates (title, description, repository URL).
import { book } from '@quadriviumpress/eleventy-tools/book.js';

export default {
  title: 'Elementary Differential Equations',
  tagline: 'with Boundary Value Problems (W.F. Trench)',
  description:
    'Elementary Differential Equations with Boundary Value Problems by William F. Trench ' +
    'is a free open textbook covering first order equations, numerical methods, linear ' +
    'second order and higher order equations, series solutions, Laplace transforms, ' +
    'linear systems, Fourier series and boundary value problems.',
  keywords:
    'Differential Equations, Mathematics, Open Textbook, Laplace Transforms, Fourier Series, Boundary Value Problems, Linear Systems',
  themeColor: '#1f4e79',
  // Loaded before math-config.js and precached for offline use.
  mathScripts: ['/assets/js/tex-macros.js'],
  author: 'William F. Trench',
  url: book.origin,
  // Absolute URL of the canonical deployment (origin + path prefix, no trailing
  // slash). Used for absolute links and social metadata.
  baseUrl: book.baseUrl,
  // GitHub repository URL for footer links and metadata.
  repositoryUrl: book.repositoryUrl,
  // The author's own distribution of the free edition (1.01, December 2013),
  // which this web edition renders.
  sourceUrl: 'https://digitalcommons.trinity.edu/mono/9/',
  licenseName: 'Creative Commons Attribution-NonCommercial-ShareAlike 3.0 Unported',
  licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/3.0/',
};
