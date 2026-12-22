import Image from "next/image";
import { NewUp } from "./icons";
import allLinks from "../data/LinksData";
import bioData from "../data/BioData";

const SECTIONS = ["web", "tools for friends", "social", "other"];

export default function WebLinks() {
  const {
    name,
    url,
    username,
    avatar,
    description,
    subdesc,
    footerText,
    author,
    authorURL,
  } = bioData;

  const linksByType = allLinks.reduce((acc, link) => {
    if (link.on !== false) {
      if (!acc[link.type]) acc[link.type] = [];
      acc[link.type].push(link);
    }
    return acc;
  }, {});

  const topLinks = linksByType.top || [];

  return (
    <div className="page-container">
      <div>
        <header className="profile-header">
          <div className="avatar-wrap">
            <Image
              src={avatar}
              alt={`${name}'s avatar`}
              width={90}
              height={90}
              className="avatar-img"
              fetchPriority="high"
            />
          </div>
          <h1 className="profile-name">{name}</h1>
          {username && (
            <p className="profile-username">
              <a href={url}>{username}</a>
            </p>
          )}
        </header>

        {(description || subdesc) && (
          <div className="profile-bio">
            {description && <p className="bio-desc">{description}</p>}
            {subdesc && <p className="bio-subdesc">{subdesc}</p>}
          </div>
        )}

        <div className="links-wrap">
          {topLinks.length > 0 && (
            <section className="link-section" aria-label="Primary links">
              <div className="icons-only">
                {topLinks.map((item) => (
                  <a
                    href={item.url}
                    key={item.title}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.title}
                    className="social-link"
                  >
                    <span className="link-box link-box--social">
                      <Image
                        width={24}
                        height={24}
                        src={item.icon}
                        alt=""
                        aria-hidden="true"
                        className={`social-icon${item.noInvert ? " icon-no-invert" : ""}`}
                      />
                    </span>
                  </a>
                ))}
              </div>
            </section>
          )}

          {SECTIONS.map((type) => {
            const links = linksByType[type];
            if (!links || links.length === 0) return null;

            return (
              <section className="link-section" key={type}>
                <h2 className="section-heading">{type}</h2>
                {links.map((item) => (
                  <a
                    href={item.url}
                    key={item.title}
                    target="_blank"
                    rel="noreferrer"
                    className="link-card"
                  >
                    <span className="link-box">
                      <span className="link-title">
                        <Image
                          width={20}
                          height={20}
                          src={item.icon}
                          alt=""
                          aria-hidden="true"
                          className={`link-icon${item.noInvert ? " icon-no-invert" : ""}`}
                        />
                        {item.title}
                      </span>
                      <NewUp />
                    </span>
                  </a>
                ))}
              </section>
            );
          })}
        </div>
      </div>

      <footer className="page-footer">
        <p>
          {footerText} <a href={authorURL}>{author}</a>
        </p>
      </footer>
    </div>
  );
}
