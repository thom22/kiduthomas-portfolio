// The site can be served from a sub-folder (e.g. thom22.github.io/kiduthomas-portfolio/)
// or from the root of a domain (kiduthomas.com). Wrap every internal path in url().
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Internal path -> path with the base folder. External links, mailto: and #anchors pass through. */
export const url = (path: string) => (/^([a-z]+:|#)/i.test(path) ? path : `${base}${path.startsWith('/') ? path : `/${path}`}`);

/** The current page path without the base folder, e.g. "/works/foo". */
export const pagePath = (pathname: string) => (pathname.startsWith(base) ? pathname.slice(base.length) : pathname) || '/';
