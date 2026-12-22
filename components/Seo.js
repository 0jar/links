import Head from "next/head";
import siteConfig from "../data/SiteConfig";

export default function Seo({ title = siteConfig.title } = {}) {
  const { description, keywords, locale, ogImage, siteName, twitter, url } =
    siteConfig;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url,
    name: title,
    description,
    mainEntity: {
      "@type": "Person",
      name: siteName,
      url,
      image: ogImage.url,
    },
  };

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />

      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:locale" content={locale} />
      <meta property="og:image" content={ogImage.url} />
      <meta property="og:image:width" content={String(ogImage.width)} />
      <meta property="og:image:height" content={String(ogImage.height)} />
      <meta property="og:site_name" content={siteName} />

      <meta name="twitter:card" content={twitter.cardType} />
      <meta name="twitter:site" content={twitter.site} />
      <meta name="twitter:creator" content={twitter.handle} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage.url} />

      <script type="application/ld+json">
        {JSON.stringify(jsonLd).replace(/</g, "\\u003c")}
      </script>
    </Head>
  );
}
