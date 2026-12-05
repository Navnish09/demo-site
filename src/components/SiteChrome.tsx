// Site header and footer shared by the home and careers pages. Off the home page, section
// links point back to index.html#section.
import { LogoMark } from "@/components/Logo";

type Props = { home?: boolean };

const anchor = (home: boolean | undefined) => (hash: string) => (home ? hash : `index.html${hash}`);

export function SiteHeader({ home }: Props) {
  const to = anchor(home);
  return (
    <header className={home ? "site-header" : "site-header is-solid"} id="top">
      <div className="container header-inner">
        <a
          href={home ? "#top" : "index.html"}
          className="brand"
          aria-label="DAV Fintech Solutions home"
        >
          <LogoMark className="brand-mark" />{" "}
          <span className="brand-word">
            {"DAV"}
            <span className="thin">{"FIN"}</span>
          </span>
        </a>{" "}
        <nav className="nav" aria-label="Primary">
          <ul>
            <li>
              <a href={to("#solutions")}>{"Solutions"}</a>
            </li>{" "}
            <li>
              <a href={to("#services")}>{"Services"}</a>
            </li>{" "}
            <li>
              <a href={to("#approach")}>{"Approach"}</a>
            </li>{" "}
            <li>
              <a href={to("#faq")}>{"FAQ"}</a>
            </li>
          </ul>
        </nav>{" "}
        <a href={to("#contact")} className="btn btn-light btn-sm header-cta">
          {"Let’s talk"}
        </a>{" "}
        <button
          className="menu-toggle"
          aria-expanded="false"
          aria-controls="mobile-menu"
          aria-label="Open menu"
        >
          <span></span>
          <span></span>
        </button>
      </div>{" "}
      <div className="mobile-menu" id="mobile-menu" hidden>
        <ul>
          <li>
            <a href={to("#solutions")}>{"Solutions"}</a>
          </li>{" "}
          <li>
            <a href={to("#services")}>{"Services"}</a>
          </li>{" "}
          <li>
            <a href={to("#approach")}>{"Approach"}</a>
          </li>{" "}
          <li>
            <a href="careers.html">{"Careers"}</a>
          </li>{" "}
          <li>
            <a href={to("#faq")}>{"FAQ"}</a>
          </li>{" "}
          <li>
            <a href={to("#contact")}>{"Contact"}</a>
          </li>
        </ul>
      </div>
    </header>
  );
}

export function SiteFooter({ home }: Props) {
  const to = anchor(home);
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-cta">
          <p className="footer-big">
            {"Ready when "}
            <em>{"the market is."}</em>
          </p>{" "}
          <a href={to("#contact")} className="btn btn-light">
            {"Get in touch "}
            <span className="arrow" aria-hidden="true">
              {"→"}
            </span>
          </a>
        </div>{" "}
        <div className="footer-grid">
          <div>
            <a
              href={home ? "#top" : "index.html"}
              className="brand"
              aria-label="DAV Fintech Solutions home"
            >
              <LogoMark className="brand-mark" />
              <span className="brand-word">
                {"DAV"}
                <span className="thin">{"FIN"}</span>
              </span>
            </a>{" "}
            <p className="footer-note">
              {"DAV Fintech Solutions. Pioneering technology for brokers, prop firms and fintech."}
              <br />
              {"Dubai, UAE"}
            </p>
          </div>{" "}
          <nav aria-label="Footer — Solutions">
            <h4>{"Solutions"}</h4>
            <ul>
              <li>
                <a href={to("#solutions")}>{"Brokers"}</a>
              </li>
              <li>
                <a href={to("#solutions")}>{"Prop firms"}</a>
              </li>
              <li>
                <a href={to("#solutions")}>{"Fintech"}</a>
              </li>
            </ul>
          </nav>{" "}
          <nav aria-label="Footer — Company">
            <h4>{"Company"}</h4>
            <ul>
              <li>
                <a href={to("#approach")}>{"Approach"}</a>
              </li>
              <li>
                <a href="careers.html">{"Careers"}</a>
              </li>
              <li>
                <a href={to("#contact")}>{"Contact"}</a>
              </li>
            </ul>
          </nav>{" "}
          <nav aria-label="Footer — Legal">
            <h4>{"Legal"}</h4>
            <ul>
              <li>
                <a href="privacy.html">{"Privacy policy"}</a>
              </li>
              <li>
                <a href="privacy.html#cookies">{"Cookies"}</a>
              </li>
            </ul>
          </nav>
        </div>{" "}
        <div className="footer-bottom">
          <p>
            {"© "}
            <span id="year">{"2026"}</span>
            {" DAV Fintech Solutions. All rights reserved."}
          </p>{" "}
          <a href="#top" className="mono back-top">
            {"Back to top ↑"}
          </a>
        </div>
      </div>{" "}
      <div className="footer-wordmark" aria-hidden="true">
        {"DAVFIN"}
      </div>
    </footer>
  );
}
