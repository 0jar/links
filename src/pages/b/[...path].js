// Handles /b/* blog permashortlinks
// Formats:
//   /b/YYMMDDHHMM -> <blogUrl>/20YY/MM/DD/hh/mm/
//   /b/AAATTT     -> <blogUrl>/20YY/MM/DD/hh/mm/
//   /b/YYMM/slug  -> <blogUrl>/20YY/MM/slug/
//   /b/slug       -> <blogUrl>/slug/
//
// Algorithmic permashortlink (base36, case-insensitive):
//   AAA = base36 dAys since 2000-01-01, covers 2000-2099
//   TTT = base36 minuTes since midnight, covers 0-1439

import siteConfig from "../../../data/SiteConfig.js";

export const prerender = false;

const epoch = 10957; // 2000-01-01, in days since Unix epoch
const blogBase = siteConfig.blogUrl.replace(/\/+$/, "");
const safeSlug = /^[a-z0-9][a-z0-9._-]*$/i;

export function GET({ params, rewrite }) {
  const raw = params.path || "";
  const p = raw.endsWith("/") ? raw.slice(0, -1) : raw;
  if (!p) return Response.redirect(`${blogBase}/`, 302);

  let dest;
  let match;

  // /b/YYMMDDhhmm
  if ((match = /^(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})$/.exec(p))) {
    const year = 2000 + +match[1];
    const month = +match[2];
    const day = +match[3];
    const hour = +match[4];
    const minute = +match[5];
    const date = new Date(Date.UTC(year, month - 1, day, hour, minute));

    if (
      month < 1 ||
      month > 12 ||
      day < 1 ||
      day > 31 ||
      hour > 23 ||
      minute > 59 ||
      date.getUTCFullYear() !== year ||
      date.getUTCMonth() !== month - 1 ||
      date.getUTCDate() !== day
    ) {
      return rewrite("/404");
    }
    dest = `${blogBase}/${year}/${match[2]}/${match[3]}/${match[4]}/${match[5]}/`;

    // /b/AAATTT
  } else if ((match = /^([0-9a-z]{3})([0-9a-z]{3})$/i.exec(p))) {
    const a = parseInt(match[1], 36);
    const t = parseInt(match[2], 36);
    if (a > 36524 || t >= 1440) {
      return rewrite("/404");
    }
    const iso = new Date((epoch + a) * 86400000 + t * 60000).toISOString();
    dest = `${blogBase}/${iso.slice(0, 4)}/${iso.slice(5, 7)}/${iso.slice(8, 10)}/${iso.slice(11, 13)}/${iso.slice(14, 16)}/`;

    // /b/YYMM/slug
  } else if ((match = /^(\d{2})(\d{2})\/([^/]+)$/.exec(p))) {
    if (+match[2] < 1 || +match[2] > 12 || !safeSlug.test(match[3])) {
      return rewrite("/404");
    }
    dest = `${blogBase}/20${match[1]}/${match[2]}/${match[3]}/`;

    // /b/slug
  } else if (safeSlug.test(p)) {
    dest = `${blogBase}/${p}/`;
  } else {
    return rewrite("/404");
  }

  return Response.redirect(dest, 302);
}
