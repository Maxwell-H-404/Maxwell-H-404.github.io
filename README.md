makesite.py
===========

Take full control of your static website/blog generation by writing your
own simple, lightweight, and magic-free static site generator in
Python. That's right! Reinvent the wheel!

[![View Source][SOURCE-BADGE]](makesite.py)
[![View Demo][DEMO-BADGE]](https://tmug.github.io/makesite-demo)
[![MIT License][LICENSE-BADGE]](LICENSE.md)

[SOURCE-BADGE]: https://img.shields.io/badge/view-source-brightgreen.svg
[DEMO-BADGE]: https://img.shields.io/badge/view-demo-brightgreen.svg
[LICENSE-BADGE]: https://img.shields.io/badge/license-MIT-blue.svg

Maxwell Heroux's Website
===========

Added Features
  - Shortcodes for Organizations I am affiliated with, to display their logo in-line of text
  - Creation of a sitemap.xml into the workflow, compatible with Google Search Console for additional SEO
  - Enhanced navigation, including detection of current page and a lightweight hover animation
  - Split "Articles" and "Blog" sections allowing this to be multi-purpose as a blog and an archive of past works published elsewhere
  - Added image carousel through Javascript and CSS, for usage anywhere on the website with ease in HTML.
  - Added navigation CSS to make easy theme-integrated tables of contents for larger pages.

Accessibility Improvements and Considerations
  - Usage of the "Atkinson Hyperlegible" Font from the Braille Institute for improved readability
  - Keyboard navigation improvements to comply with WCAG SC 2.4.1
  - Language header added throughout for automatic recognition including those of screen-readers and complying with WCAG SC 3.1.1
  - Persistent link distinction to comply with WCAG SC 1.4.1
  - Compliance with WCAG SC 2.1, 1.4.3, 1.4.4, 1.4.6, and more considered in the theme color choices
  - Site map and SEO improvements offer multiple ways to find pages, working toward WCAG SC 2.4.5 compliance.
  - Navigation improvements utilize aria-current to provide further information to screen-reader software and comply with WCAG SC 1.3.1
  - Regular testing with automated testing sites, as well as with a screen reader on my own system to test all of the above and more in multiple varying conditions.

Credits
-------

Thanks to:

  - [Susam Pal](https://github.com/susam) for the initial documentation
    and the initial unit tests.
  - [Keith Gaughan](https://github.com/kgaughan) for an improved
    single-pass rendering of templates.

License
-------

Please read the full [License File](LICENSE.md). This involves multiple licenses for the original code of makesite.py, the font used on the website, and my original content.

This software is provided "AS IS", WITHOUT WARRANTY OF ANY KIND,
express or implied. See the [License](LICENSE.md) for details.
