// Generated from ../privacy.html — markup kept 1:1 with the static page.
import type React from "react";
import type { LinksFunction, MetaFunction } from "react-router";
import { LogoMark } from "@/components/Logo";
import stylesheet from "@/styles.css?url";

export const meta: MetaFunction = () => [
  {
    name: "viewport",
    content: "width=device-width, initial-scale=1",
  },
  {
    title: "Privacy Policy | DAV Fintech Solutions",
  },
  {
    name: "description",
    content:
      "How DAV Fintech Solutions collects, uses and protects personal information submitted through our website, contact and careers forms.",
  },
  {
    name: "theme-color",
    content: "#0a0a0a",
  },
];

export const links: LinksFunction = () => [
  { rel: "canonical", href: "https://davfin.com/privacy.html" },
  { rel: "icon", href: `${import.meta.env.BASE_URL}assets/favicon.svg`, type: "image/svg+xml" },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  {
    href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@200;300;400;500;600&family=JetBrains+Mono:wght@400&display=swap",
    rel: "stylesheet",
  },
  { rel: "stylesheet", href: stylesheet },
];

export default function Privacy() {
  return (
    <>
      <header className="site-header is-scrolled">
        <div className="container header-inner">
          <a href="index.html" className="brand" aria-label="Davfin home">
            <LogoMark className="brand-mark" />
            <span className="brand-word">
              {"DAV"}
              <span className="thin">{"FIN"}</span>
            </span>
          </a>{" "}
          <a
            href="index.html#contact"
            className="btn btn-light btn-sm"
            style={{ marginLeft: "auto" } as React.CSSProperties}
          >
            {"Contact"}
          </a>
        </div>
      </header>{" "}
      <main className="legal">
        <div className="container">
          <p className="kicker">{"Legal"}</p>{" "}
          <h1>
            {"Privacy "}
            <em>{"policy"}</em>
          </h1>{" "}
          {/* NOTE: Template only — have this reviewed by your legal advisor before publishing. */}{" "}
          <p>{"Last updated: 3 December 2026"}</p> <h2>{"What we collect"}</h2>{" "}
          <p>
            {
              "When you use our contact form we collect your name, company, email, phone number, website and message. When you submit a profile through our careers form we collect your contact details, location, experience, links you provide and your CV."
            }
          </p>{" "}
          <h2>{"How we use it"}</h2>{" "}
          <ul>
            <li>{"To respond to business, partnership and vendor enquiries."}</li>{" "}
            <li>{"To assess candidates for current and future roles at DAV Fintech Solutions."}</li>{" "}
            <li>{"To keep records required by law."}</li>
          </ul>{" "}
          <h2>{"Retention"}</h2>{" "}
          <p>
            {
              "Enquiry data is kept for as long as needed to handle your request. Candidate profiles are kept for up to 24 months unless you ask us to delete them sooner."
            }
          </p>{" "}
          <h2>{"Your rights"}</h2>{" "}
          <p>
            {
              "You may request access to, correction of, or deletion of your personal data at any time by emailing "
            }
            <a href="mailto:davfintech@gmail.com">{"davfintech@gmail.com"}</a>
            {"."}
          </p>{" "}
          <h2 id="cookies">{"Cookies"}</h2>{" "}
          <p>
            {
              "This website does not set marketing cookies. If analytics are introduced, we will update this policy and request consent where required."
            }
          </p>{" "}
          <p style={{ marginTop: "48px" } as React.CSSProperties}>
            <a href="index.html">{"← Back to home"}</a>
          </p>
        </div>
      </main>
    </>
  );
}
