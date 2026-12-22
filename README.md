# Jarema's link-in-bio page

A fast and highly customizable Linktree alternative, built with Astro. Originally forked from [vijay verma](https://github.com/realvjy)'s [nxtlnk](https://github.com/realvjy/nxt-lnk), it's now rewritten to Astro.

This repository is hosted on [Codeberg](https://codeberg.org/0jar/links) and mirrored on [GitHub](https://github.com/0jar/links), [GitLab](https://gitlab.com/0jar/links) and [Tangled](https://tangled.org/jarema.me/links).

See the site in action: [https://jar.tf](https://jar.tf)

## Features

- Group your links by categories
- Manage everything directly from data objects in [data/](./data/)
- Dark/light mode, of course lol
- Temporary shortlinks and algorithmic blog permashortlinks
- Open Graph and JSON-LD metadata via [data/SiteConfig.js](./data/SiteConfig.js)
- Strict Content-Security-Policy!

## Stack

- **Framework**: [Astro](https://astro.build/)
- **Fonts**: Self-hosted Lexend
- **Adapters**: Astro adapter for Vercel (default) and Netlify (when building on Netlify)

## Why migrate to Astro?

This site started out on Next.js (thanks Vijay!), the older version is still on the "old-nextjs" branch if you want to look at that museum piece. I already moved my main website off Next.js back to Astro in April 2026 (wrote about that in ["I'm back on Astro, and I don't think I'll be leaving again"](https://jarema.me/blog/2026/04/welcome-home-astro/) btw). By late December I finally touched this repo again, and I got so mad at it that I migrated it too. Using Next.js to ship a full React runtime just to render a dozen links and a theme button just doesn't make any sense.

The breaking point was how much pure ceremony Next.js demanded for the simplest possible site. Its dev server hated strict CSP without "unsafe-eval", to keep a strict production CSP I had to maintain a two-pass build script JUST to chase Turbopack's rotating chunk hashes on every edit, oh and next/image forced unsafe-inline styling just to slap "color:transparent" onto image tags. I love being tortured. On top of that, Next.js's dev environment started [adding an AGENTS.md file into the repo root](https://nextjs.org/docs/app/api-reference/config/next-config-js/agentRules) and an ["experimental" flag](https://nextjs.org/docs/app/api-reference/config/next-config-js/agentUpgrade) (it's turned on by default too?). I don't use or need it, thank you very much. Thus, I had to force two (2!) opt-out flags in the config file just to keep it out of my way.

Too much headache, I'd rather not, so I migrated to Astro. The homepage is now good old HTML and CSS, there's only 35 something lines of JS for the theme toggle. Redirects also don't drag React along anymore, and my beloved strict CSP can now stay scoped only to self, no more hashes to calculate.

## Development

### Quick deployment

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/0jar/links)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/0jar/links)

### Prerequisites

Ensure you have Node.js and pnpm (preferred, though npm or any other is fine) installed.

### Installation

1. Clone this repository, or yours if you've already deployed it:

   ```bash
   git clone https://codeberg.org/0jar/links.git
   cd links
   ```

2. Install the dependencies:

   ```bash
   pnpm install
   ```

3. Start the development server:

   ```bash
   pnpm dev
   ```

4. Open [http://localhost:4321](http://localhost:4321) or whatever URL is displayed in the terminal.

## Customization

All configurations live in [data/](./data/). If you're only changing the profile info, metadata and links, these are the only files you'll ever need to touch :D

- **Site details**: [data/SiteConfig.js](./data/SiteConfig.js) contains the site URL, blog base URL, meta tags and OpenGraph configuration.
- **Profile**: [data/BioData.js](./data/BioData.js) contains the site's name, avatar and bio text.
- **Links**: [data/LinksData.js](./data/LinksData.js) contains displayed links organized into sections ("top" group is the icon bar below the bio).
- **Shortlinks**: [data/ShortLinks.js](./data/ShortLinks.js) contains URL redirects to other sites and allows the site to double as a custom link shortener.

## Implementation details

### Layout

- [src/layouts/Layout.astro](./src/layouts/Layout.astro) is the layout for all pages.
- [src/components/WebLinks.astro](./src/components/WebLinks.astro) parses BioData.js and LinksData.js and optimises the avatar via Astro.
- [src/pages/index.astro](./src/pages/index.astro) and [src/pages/404.astro](./src/pages/404.astro) are prerendered as pure static HTML.
- [src/styles/globals.css](./src/styles/globals.css), the CSS, of course.

### Shortlinks

There are two types of shortlinks:

- A **"temporary" shortlink** is configured in [data/ShortLinks.js](./data/ShortLinks.js) and handled by the server endpoint [src/pages/[slug].js](./src/pages/[slug].js).
- A **"permanent" shortlink** (aka a [permashortlink](https://indieweb.org/permashortlink)) is handled by [src/pages/b/[...path].js](./src/pages/b/[...path].js). It uses "blogUrl" from [data/SiteConfig.js](./data/SiteConfig.js) and supports 4 URL patterns in order:
  - `/b/YYMMDDHHMM`: Checks for a valid calendar datetime and redirects to `<blogUrl>/20YY/MM/DD/hh/mm/`.
  - `/b/AAATTT`: This is an algorithmic permashortlink with 6 characters encoded in [Base36](https://en.wikipedia.org/wiki/Base36) and points to a blog datetime.
    - `AAA` = Base36 days since 2000-01-01, covers dates from 2000-01-01 to 2099-12-31.
    - `TTT` = Base36 minutes since midnight, from 0 to 1439.
    - You can generate codes with [scripts/permashortlink.js](./scripts/permashortlink.js).
    - **Example**: [https://jar.tf/b/7eb0nr](https://jar.tf/b/7eb0nr) decodes to [https://jarema.me/blog/2026/04/01/14/15/](https://jarema.me/blog/2026/04/01/14/15/) (case-insensitive). Try it out, I've hyperlinked that one shortlink :3
  - `/b/YYMM/slug`: Extracts the date and slug, and redirects to `<blogUrl>/20YY/MM/slug/`.
  - `/b/slug`: Redirects to `<blogUrl>/slug/`.

More about the algorithmic shortlink format in this blog post: ["I made an algorithmic permashortlink for my blog"](https://jar.tf/b/7fj0hx) :D

### Security

Both [vercel.json](./vercel.json) and [netlify.toml](./netlify.toml) have strict HTTP security headers:

- **Content-Security-Policy**: Default is nothing running with "default-src 'none'", with self attributes to script, styling, font and images.
- **Permissions-Policy**: Disables FLoC/topics tracking, camera, microphone, geolocation, and USB.
- **Strict-Transport-Security**: 1-year max age with subdomains included.
- **Cross-origin policies**: Implements require-corp embedder policy, same-origin-allow-popups opener policy, and same-site resource policy.
- Other protections:
  - `Referrer-Policy` is set to `strict-origin`
  - `X-Frame-Options` is `DENY`
  - `X-Content-Type-Options` is `nosniff`
  - `X-XSS-Protection` is `0`, not `1; mode=block` because browsers have deprecated the header and now prefer to rely on Content-Security-Policy for XSS protection, and [the old header can cause issues](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-XSS-Protection#security_considerations).
  - `Origin-Agent-Cluster` is set to `?1` to enable origin isolation and mitigate memory attacks.

## Contributing

Issues, feature requests, pull requests, or even just comments are all welcome! Feel free to check the [issues page on Codeberg](https://codeberg.org/0jar/links/issues).

### Contributors

Thanks to [vijay verma (@realvjy)](https://github.com/realvjy) for creating the original [nxt-lnk](https://github.com/realvjy/nxt-lnk).

## License

This project is licensed under the [MIT License](LICENSE).
