import shortLinks from "../../data/ShortLinks.js";

export const prerender = false;

export function GET({ params, rewrite }) {
  const { slug } = params;
  const destination = Object.hasOwn(shortLinks, slug) ? shortLinks[slug] : null;

  if (!destination) {
    return rewrite("/404");
  }

  return Response.redirect(destination, 307);
}
