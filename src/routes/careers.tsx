import type { LinksFunction, MetaFunction } from "react-router";
import { useEffect } from "react";
import { initInteractions } from "@/lib/interactions";
import { FORMS_URL } from "@/lib/forms";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import stylesheet from "@/styles.css?url";

export const meta: MetaFunction = () => [
  { title: "Careers | DAV Fintech Solutions" },
  {
    name: "description",
    content:
      "Join DAV Fintech Solutions. We build trading, payments and risk technology for brokers, prop firms and fintech.",
  },
];

export const links: LinksFunction = () => [
  { rel: "canonical", href: "https://davfin.com/careers.html" },
  { rel: "icon", href: `${import.meta.env.BASE_URL}assets/favicon.svg`, type: "image/svg+xml" },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  {
    href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@200;300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
    rel: "stylesheet",
  },
  { rel: "stylesheet", href: stylesheet },
];

export default function Careers() {
  useEffect(() => initInteractions(), []);

  return (
    <>
      <a className="skip-link" href="#main">
        {"Skip to content"}
      </a>{" "}
      <SiteHeader />{" "}
      <main id="main" className="page-careers">
        <section className="section section-invert" id="careers" aria-labelledby="careers-title">
          <div className="container careers">
            <div className="careers-intro">
              <p className="kicker reveal">{"Careers — Join our team"}</p>{" "}
              <h2 id="careers-title" className="section-title reveal">
                {"Build the future of "}
                <em>{"trading technology."}</em>
              </h2>{" "}
              <p className="section-lead reveal">
                {
                  "We’re always looking for curious engineers, designers and finance specialists who care about craft. Share your profile and we’ll reach out when the right role opens."
                }
              </p>{" "}
              <ul className="roles reveal" aria-label="Areas we hire for">
                <li>
                  <span>{"Engineering"}</span>
                  <small>{"Backend · Frontend · Mobile"}</small>
                </li>{" "}
                <li>
                  <span>{"Platform & DevOps"}</span>
                  <small>{"Cloud · SRE · Security"}</small>
                </li>{" "}
                <li>
                  <span>{"Product & Design"}</span>
                  <small>{"PM · UX · UI"}</small>
                </li>{" "}
                <li>
                  <span>{"Trading & Risk"}</span>
                  <small>{"Dealing · Quant · Analytics"}</small>
                </li>{" "}
                <li>
                  <span>{"Client Success"}</span>
                  <small>{"Onboarding · Support"}</small>
                </li>{" "}
                <li>
                  <span>{"Sales & Partnerships"}</span>
                  <small>{"BD · Account Management"}</small>
                </li>
              </ul>{" "}
              <ul className="perks reveal">
                <li>{"Remote-friendly culture"}</li> <li>{"Learning & certification budget"}</li>{" "}
                <li>{"Ownership from day one"}</li> <li>{"Real impact on live markets"}</li>
              </ul>
            </div>{" "}
            <form
              className="form form-light card reveal"
              id="careers-form"
              noValidate
              data-type="careers"
              data-endpoint={`${FORMS_URL}/careers`}
              aria-labelledby="careers-form-title"
            >
              <h3 id="careers-form-title" className="form-title">
                {"Share your profile"}
              </h3>{" "}
              <div className="hp" aria-hidden="true">
                <label>
                  {"Leave this field empty"}
                  <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
                </label>
              </div>{" "}
              <div className="form-row">
                <div className="field">
                  <input
                    id="c-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder=" "
                  />
                  <label htmlFor="c-name">{"Full name *"}</label>
                  <span className="err" aria-live="polite"></span>
                </div>{" "}
                <div className="field">
                  <input
                    id="c-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder=" "
                  />
                  <label htmlFor="c-email">{"Email *"}</label>
                  <span className="err" aria-live="polite"></span>
                </div>
              </div>{" "}
              <div className="form-row">
                <div className="field">
                  <input id="c-phone" name="phone" type="tel" autoComplete="tel" placeholder=" " />
                  <label htmlFor="c-phone">{"Phone"}</label>
                  <span className="err"></span>
                </div>{" "}
                <div className="field">
                  <input
                    id="c-location"
                    name="location"
                    type="text"
                    autoComplete="address-level2"
                    placeholder=" "
                  />
                  <label htmlFor="c-location">{"City / Country"}</label>
                  <span className="err"></span>
                </div>
              </div>{" "}
              <div className="form-row">
                <div className="field select">
                  <select id="c-area" name="area" required defaultValue="">
                    <option value="" disabled hidden></option> <option>{"Engineering"}</option>
                    <option>{"Platform & DevOps"}</option>
                    <option>{"Product & Design"}</option> <option>{"Trading & Risk"}</option>
                    <option>{"Client Success"}</option>
                    <option>{"Sales & Partnerships"}</option>
                    <option>{"Other"}</option>
                  </select>
                  <label htmlFor="c-area">{"Area of interest *"}</label>
                  <span className="err" aria-live="polite"></span>
                </div>{" "}
                <div className="field select">
                  <select id="c-exp" name="experience" required defaultValue="">
                    <option value="" disabled hidden></option> <option>{"0–2 years"}</option>
                    <option>{"3–5 years"}</option>
                    <option>{"6–9 years"}</option>
                    <option>{"10+ years"}</option>
                  </select>
                  <label htmlFor="c-exp">{"Experience *"}</label>
                  <span className="err" aria-live="polite"></span>
                </div>
              </div>{" "}
              <div className="field">
                <input id="c-link" name="linkedin" type="url" placeholder=" " />
                <label htmlFor="c-link">{"LinkedIn or portfolio URL"}</label>
                <span className="err" aria-live="polite"></span>
              </div>{" "}
              <div className="field file">
                <label htmlFor="c-cv" className="file-label">
                  <span className="file-icon" aria-hidden="true">
                    {"↑"}
                  </span>{" "}
                  <span className="file-text">
                    <strong>{"Upload CV"}</strong> <small>{"PDF, DOC or DOCX · max 5 MB"}</small>
                  </span>
                </label>{" "}
                <input
                  id="c-cv"
                  name="cv"
                  type="file"
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                />{" "}
                <span className="err" aria-live="polite"></span>
              </div>{" "}
              <div className="field">
                <textarea id="c-msg" name="message" rows={3} placeholder=" " />
                <label htmlFor="c-msg">{"Tell us about yourself"}</label>
                <span className="err"></span>
              </div>{" "}
              <label className="check">
                <input type="checkbox" name="consent" required />
                <span>
                  {
                    "I agree that DAV Fintech Solutions may store my profile for recruitment purposes, as described in the "
                  }
                  <a href="privacy.html">{"privacy policy"}</a>
                  {". *"}
                </span>
              </label>{" "}
              <span className="err consent-err" aria-live="polite"></span>{" "}
              <button type="submit" className="btn btn-dark btn-block">
                {"Submit profile "}
                <span className="arrow" aria-hidden="true">
                  {"→"}
                </span>
              </button>{" "}
              <p className="form-status" role="status" aria-live="polite"></p>
            </form>
          </div>
        </section>
      </main>{" "}
      <SiteFooter />
    </>
  );
}
