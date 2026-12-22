// Last updated: 5 Aug, 2024
import avatar from "../src/assets/avatar.png";

/** @type {Array<{ title: string, url: string, type: string, icon: string | import("astro").ImageMetadata, noInvert?: boolean, on?: boolean }>} */
const webLinks = [
  // All social profile
  {
    title: "Email",
    url: "mailto:hello@jarema.me",
    type: "top",
    icon: "/email.svg",
  },
  {
    title: "Signal",
    url: "/sn",
    type: "top",
    icon: "/signal.svg",
  },
  {
    title: "Matrix",
    url: "/mx",
    type: "top",
    icon: "/matrix.svg",
  },
  // Links section
  {
    title: "See my main website",
    url: "/w",
    type: "web",
    icon: "/web.svg",
  },
  {
    title: "Read my blog",
    url: "/b",
    type: "web",
    icon: "/blog.svg",
  },
  {
    title: "Book a meeting with me",
    url: "/mt",
    type: "web",
    icon: "/meeting.svg",
  },
  // Social media section

  {
    title: "Contact me",
    url: "/c",
    type: "social",
    icon: "/moon.svg",
  },
  {
    title: "Discord",
    url: "/ds",
    type: "social",
    icon: "/discord.svg",
  },
  {
    title: "Mastodon",
    url: "/ms",
    type: "social",
    icon: "/mastodon.svg",
  },
  // Code section
  {
    title: "Codeberg",
    url: "/cd",
    type: "code",
    icon: "/codeberg.svg",
  },
  {
    title: "GitHub",
    url: "/gh",
    type: "code",
    icon: "/github.svg",
  },
  {
    title: "GitLab",
    url: "/gl",
    type: "code",
    icon: "/gitlab.svg",
  },
  // Other section
  {
    title: "IndieWeb",
    url: "/iw",
    type: "other",
    icon: "/indieweb.svg",
  },
  {
    title: "Pronouns.page",
    url: "/pp",
    type: "other",
    icon: "/pronounspage.svg",
  },
  {
    title: "My website",
    url: "/w",
    type: "other",
    icon: avatar,
    noInvert: true,
  },
];

export default webLinks;
