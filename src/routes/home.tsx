// Generated from ../index.html — markup kept 1:1 with the static page.
import type React from "react";
import type { LinksFunction, MetaFunction } from "react-router";
import { useEffect } from "react";
import { initInteractions } from "@/lib/interactions";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import stylesheet from "@/styles.css?url";

import { FORMS_URL } from "@/lib/forms";

export const meta: MetaFunction = () => [
  {
    title: "DAV Fintech Solutions | Technology for Brokers, Prop Firms & Fintech",
  },
  {
    name: "description",
    content:
      "DAV Fintech Solutions (Davfin) is a Dubai-based technology company powering brokers, prop firms and fintechs with instant payments, CRM, risk and trading infrastructure.",
  },
  {
    name: "keywords",
    content:
      "broker technology, prop firm technology, fintech solutions, forex CRM, prop challenge platform, risk management software, trading infrastructure, white label brokerage",
  },
  {
    name: "robots",
    content: "index, follow, max-image-preview:large",
  },
  {
    name: "theme-color",
    content: "#0a0a0a",
  },
  {
    name: "color-scheme",
    content: "dark",
  },
  {
    property: "og:type",
    content: "website",
  },
  {
    property: "og:site_name",
    content: "DAV Fintech Solutions",
  },
  {
    property: "og:title",
    content: "DAV Fintech Solutions | Technology for Brokers, Prop Firms & Fintech",
  },
  {
    property: "og:description",
    content:
      "Instant payments, CRM, risk and trading infrastructure engineered for brokers, prop firms and fintech companies.",
  },
  {
    property: "og:url",
    content: "https://davfin.com/",
  },
  {
    property: "og:image",
    content: "https://davfin.com/assets/og-image.jpg",
  },
  {
    property: "og:locale",
    content: "en_AE",
  },
  {
    name: "twitter:card",
    content: "summary_large_image",
  },
  {
    name: "twitter:title",
    content: "DAV Fintech Solutions | Technology for Brokers, Prop Firms & Fintech",
  },
  {
    name: "twitter:description",
    content:
      "Trading infrastructure, CRM, risk and payments technology engineered for brokers, prop firms and fintech companies.",
  },
  {
    name: "twitter:image",
    content: "https://davfin.com/assets/og-image.jpg",
  },
  {
    "script:ld+json": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://davfin.com/#org",
          name: "DAV Fintech Solutions",
          alternateName: "Davfin",
          url: "https://davfin.com/",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Dubai",
            addressCountry: "AE",
          },
          areaServed: "Worldwide",
          logo: "https://davfin.com/assets/favicon.svg",
          description:
            "Technology partner to brokers, proprietary trading firms and fintech companies.",
          email: "davfintech@gmail.com",
          contactPoint: [
            {
              "@type": "ContactPoint",
              contactType: "customer support",
              email: "davfintech@gmail.com",
              hoursAvailable: "Mo-Su 00:00-23:59",
              availableLanguage: ["English"],
            },
          ],
          sameAs: [],
        },
        {
          "@type": "WebSite",
          "@id": "https://davfin.com/#website",
          url: "https://davfin.com/",
          name: "DAV Fintech Solutions",
          publisher: {
            "@id": "https://davfin.com/#org",
          },
        },
        {
          "@type": "ItemList",
          name: "Davfin services",
          itemListElement: [
            {
              "@type": "Service",
              position: 1,
              name: "Instant Deposits &amp; Withdrawals",
              provider: {
                "@id": "https://davfin.com/#org",
              },
            },
            {
              "@type": "Service",
              position: 4,
              name: "Brokerage Technology",
              provider: {
                "@id": "https://davfin.com/#org",
              },
            },
            {
              "@type": "Service",
              position: 2,
              name: "Prop Firm Technology",
              provider: {
                "@id": "https://davfin.com/#org",
              },
            },
            {
              "@type": "Service",
              position: 3,
              name: "Fintech Product Engineering",
              provider: {
                "@id": "https://davfin.com/#org",
              },
            },
          ],
        },
        {
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Who does Davfin work with?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "We partner with forex and CFD brokers, proprietary trading firms, and fintech companies — from new launches to established, regulated businesses.",
              },
            },
            {
              "@type": "Question",
              name: "How fast can a new prop firm or brokerage go live?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Timelines depend on scope and licensing, but our modular stack means a branded, production-ready launch is typically measured in weeks rather than months.",
              },
            },
            {
              "@type": "Question",
              name: "Can Davfin integrate with our existing platforms and providers?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. Our architecture is API-first, so we integrate with your existing trading platforms, liquidity providers, payment service providers and KYC vendors rather than forcing a replacement.",
              },
            },
            {
              "@type": "Question",
              name: "Do you offer ongoing support?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Every engagement includes monitoring, maintenance and a dedicated point of contact, with round-the-clock support options for trading-critical systems.",
              },
            },
          ],
        },
      ],
    },
  },
];

export const links: LinksFunction = () => [
  { rel: "canonical", href: "https://davfin.com/" },
  { rel: "icon", href: `${import.meta.env.BASE_URL}assets/favicon.svg`, type: "image/svg+xml" },
  { rel: "apple-touch-icon", href: `${import.meta.env.BASE_URL}assets/favicon.svg` },
  { rel: "manifest", href: `${import.meta.env.BASE_URL}site.webmanifest` },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  {
    href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@200;300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
    rel: "stylesheet",
  },
  { rel: "stylesheet", href: stylesheet },
];

export default function Home() {
  useEffect(() => initInteractions(), []);

  return (
    <>
      <script
        dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
      />
      <a className="skip-link" href="#main">
        {"Skip to content"}
      </a>{" "}
      <div className="progress" aria-hidden="true">
        <span></span>
      </div>{" "}
      {/* ===================== HEADER ===================== */} <SiteHeader home />{" "}
      <main id="main">
        {/* ===================== HERO ===================== */}{" "}
        <section className="hero" aria-labelledby="hero-title">
          <canvas className="hero-canvas" aria-hidden="true"></canvas>{" "}
          <div className="container hero-inner">
            <p className="eyebrow reveal">
              <span className="dot"></span>
              {" Pioneering fintech solutions · Dubai"}
            </p>{" "}
            <h1 id="hero-title" className="hero-title">
              <span className="line">
                <span>{"Infrastructure for"}</span>
              </span>{" "}
              <span className="line">
                <span>
                  {"brokers, "}
                  <em>{"prop firms"}</em>
                </span>
              </span>{" "}
              <span className="line">
                <span>{"& modern fintech."}</span>
              </span>
            </h1>{" "}
            <p className="hero-sub reveal" style={{ "--d": ".5s" } as React.CSSProperties}>
              {
                " DAV Fintech Solutions started by making deposits and withdrawals instant. Today we design, build and run the technology behind trading businesses, from payments and CRM to risk and prop-challenge engines. "
              }
            </p>{" "}
            <div className="hero-actions reveal" style={{ "--d": ".65s" } as React.CSSProperties}>
              <a href="#contact" className="btn btn-light">
                {"Start a project "}
                <span className="arrow" aria-hidden="true">
                  {"→"}
                </span>
              </a>{" "}
              <a href="#solutions" className="btn btn-ghost">
                {"Explore solutions"}
              </a>
            </div>
          </div>{" "}
          <div
            className="container hero-foot reveal"
            style={{ "--d": ".85s" } as React.CSSProperties}
          >
            <div className="hero-meta">
              <span className="mono">{"// Brokerage"}</span>{" "}
              <span className="mono">{"// Prop Trading"}</span>{" "}
              <span className="mono">{"// Fintech"}</span>
            </div>
          </div>
        </section>{" "}
        {/* ===================== INTRO / STATEMENT ===================== */}{" "}
        <section className="section statement" aria-label="About Davfin">
          <div className="container">
            <p className="statement-text split-words">
              {
                " We built our name on instant, secure transfers for trading businesses. Now we bring the same speed, reliability and 24/7 care to the whole stack, giving brokers, prop firms and fintechs technology that is fast, secure and built to grow. "
              }
            </p>{" "}
            <dl className="stats" data-corners="">
              <div className="stat reveal">
                <dt>{"Transfer experts on hand"}</dt>
                <dd>{"24/7"}</dd>
              </div>{" "}
              <div className="stat reveal">
                <dt>{"Deposits & withdrawals"}</dt>
                <dd>{"Instant"}</dd>
              </div>{" "}
              <div className="stat reveal">
                <dt>{"Industries served"}</dt>
                <dd>
                  <span className="count" data-to="3">
                    {"0"}
                  </span>
                </dd>
              </div>{" "}
              <div className="stat reveal">
                <dt>{"Partner for the full stack"}</dt>
                <dd>
                  <span className="count" data-to="1">
                    {"0"}
                  </span>
                </dd>
              </div>
            </dl>
          </div>
        </section>{" "}
        {/* ===================== SOLUTIONS ===================== */}{" "}
        <section className="section" id="solutions" aria-labelledby="solutions-title">
          <div className="container">
            <header className="section-head">
              <p className="kicker reveal">{"01 — Solutions"}</p>{" "}
              <h2 id="solutions-title" className="section-title reveal">
                {"One partner. "}
                <em>{"Three industries."}</em>
              </h2>{" "}
              <p className="section-lead reveal">
                {
                  "Purpose-built technology for each business model, sharing one secure, modular core."
                }
              </p>
            </header>{" "}
            <div className="solutions">
              <article className="solution card card-spot reveal">
                <header className="card-head">
                  <h3>{"For Brokers"}</h3>
                  <span className="mono card-no">{"S/01"}</span>
                </header>{" "}
                <div className="card-art" aria-hidden="true">
                  <canvas className="card-canvas" data-art="candles"></canvas>
                </div>{" "}
                <p>
                  {
                    "Everything a forex or CFD brokerage needs to acquire, onboard, serve and retain clients, integrated end to end."
                  }
                </p>{" "}
                <ul className="ticks">
                  <li>{"Broker CRM & back office"}</li> <li>{"Trader’s room & client portal"}</li>{" "}
                  <li>{"IB & affiliate management"}</li>{" "}
                  <li>{"Instant client deposits & payouts"}</li>
                </ul>{" "}
                <a href="#contact" className="card-foot" data-enquiry="Broker">
                  <span>{"Brokerage · CRM & Payments"}</span>
                  <span className="chip-arrow" aria-hidden="true">
                    {"→"}
                  </span>
                  <span className="sr-only">{"Discuss broker technology"}</span>
                </a>
              </article>{" "}
              <article className="solution card card-spot reveal">
                <header className="card-head">
                  <h3>{"For Prop Firms"}</h3>
                  <span className="mono card-no">{"S/02"}</span>
                </header>{" "}
                <div className="card-art" aria-hidden="true">
                  <canvas className="card-canvas" data-art="challenge"></canvas>
                </div>{" "}
                <p>
                  {
                    "Launch and scale a funded-trader programme with automated challenges, real-time rule enforcement and payouts."
                  }
                </p>{" "}
                <ul className="ticks">
                  <li>{"Challenge & evaluation engine"}</li>{" "}
                  <li>{"Real-time drawdown monitoring"}</li>{" "}
                  <li>{"Trader dashboards & leaderboards"}</li>{" "}
                  <li>{"Automated payouts & certificates"}</li>
                </ul>{" "}
                <a href="#contact" className="card-foot" data-enquiry="Prop Firm">
                  <span>{"Prop trading · Challenge Engine"}</span>
                  <span className="chip-arrow" aria-hidden="true">
                    {"→"}
                  </span>
                  <span className="sr-only">{"Discuss prop firm technology"}</span>
                </a>
              </article>{" "}
              <article className="solution card card-spot reveal is-featured">
                <header className="card-head">
                  <h3>
                    {"For Fintech "}
                    <span className="badge">{"Our core"}</span>
                  </h3>
                  <span className="mono card-no">{"S/03"}</span>
                </header>{" "}
                <div className="card-art" aria-hidden="true">
                  <canvas className="card-canvas" data-art="routing"></canvas>
                </div>{" "}
                <p>
                  {
                    "Product engineering for payments, wallets, investment apps and regtech, designed with compliance at the core."
                  }
                </p>{" "}
                <ul className="ticks">
                  <li>{"Web & mobile product builds"}</li>{" "}
                  <li>{"Instant deposit & withdrawal rails"}</li> <li>{"KYC / AML workflows"}</li>{" "}
                  <li>{"APIs, data & cloud platforms"}</li>
                </ul>{" "}
                <a href="#contact" className="card-foot" data-enquiry="Fintech">
                  <span>{"Fintech · Payments Core"}</span>
                  <span className="chip-arrow" aria-hidden="true">
                    {"→"}
                  </span>
                  <span className="sr-only">{"Discuss fintech product engineering"}</span>
                </a>
              </article>
            </div>
          </div>
        </section>{" "}
        {/* ===================== SERVICES ===================== */}{" "}
        <section className="section" id="services" aria-labelledby="services-title">
          <div className="container">
            <header className="section-head">
              <p className="kicker reveal">{"02 — Services"}</p>{" "}
              <h2 id="services-title" className="section-title reveal">
                {"Capabilities that "}
                <em>{"move markets."}</em>
              </h2>{" "}
              <p className="section-lead reveal">
                {
                  "One payments core, seven supporting modules. Take a single module or the full stack — everything is API-first and works with the tools you already use."
                }
              </p>
            </header>{" "}
            <article
              className="svc-core card card-spot is-featured reveal"
              aria-labelledby="svc-core-title"
            >
              <div className="svc-core-body">
                <p className="mono svc-label">{"Where we start"}</p>
                <h3 id="svc-core-title">
                  {"Instant Payments & Secure Gateways "}
                  <span className="badge">{"Core"}</span>
                </h3>
                <p>
                  {
                    "Instant deposits and withdrawals through clean merchants and vetted gateways, so your clients are funded in seconds and paid out without friction."
                  }
                </p>
              </div>{" "}
              <ul className="ticks svc-core-ticks">
                <li>{"Multi-PSP routing & failover"}</li>{" "}
                <li>{"Instant deposits & withdrawals"}</li> <li>{"Automated reconciliation"}</li>
              </ul>{" "}
              <a href="#contact" className="card-foot svc-core-foot" data-enquiry="Fintech">
                <span>{"Talk to us about payments"}</span>
                <span className="chip-arrow" aria-hidden="true">
                  {"→"}
                </span>
              </a>
            </article>{" "}
            <div className="svc-groups">
              <div className="svc-group reveal">
                <h3 className="mono svc-label">{"Trade & operate"}</h3>
                <ul>
                  <li className="svc-item">
                    <svg className="svc-icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4 7h12m0 0-3-3m3 3-3 3M20 17H8m0 0 3-3m-3 3 3 3" />
                    </svg>
                    <div>
                      <h4>{"Trading Platform Integration"}</h4>
                      <p>
                        {
                          "Connect trading platforms, bridges and liquidity providers on low-latency, fault-tolerant infrastructure."
                        }
                      </p>
                    </div>
                  </li>
                  <li className="svc-item">
                    <svg className="svc-icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4 5h16v14H4zM4 10h16M9 10v9" />
                    </svg>
                    <div>
                      <h4>{"CRM & Back Office"}</h4>
                      <p>
                        {
                          "Sales, retention, compliance and finance working from one source of truth, with automation built in."
                        }
                      </p>
                    </div>
                  </li>
                  <li className="svc-item">
                    <svg className="svc-icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M3 17l5-5 4 4 8-8M15 8h5v5" />
                    </svg>
                    <div>
                      <h4>{"Risk Management & Dealing"}</h4>
                      <p>
                        {
                          "Real-time exposure, A/B-book routing insight, alerts and reporting that protect your bottom line."
                        }
                      </p>
                    </div>
                  </li>
                  <li className="svc-item">
                    <svg className="svc-icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v3M8 20h8" />
                    </svg>
                    <div>
                      <h4>{"Prop Challenge Engine"}</h4>
                      <p>
                        {
                          "Configurable evaluations, rule engines, account provisioning and payouts — fully white-labelled."
                        }
                      </p>
                    </div>
                  </li>
                </ul>
              </div>{" "}
              <div className="svc-group-stack">
                <div className="svc-group reveal">
                  <h3 className="mono svc-label">{"Comply & verify"}</h3>
                  <ul>
                    <li className="svc-item">
                      <svg className="svc-icon" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6zM9 12l2 2 4-4" />
                      </svg>
                      <div>
                        <h4>{"Compliance & KYC"}</h4>
                        <p>
                          {
                            "Automated onboarding, document verification, screening and audit trails aligned with regulators."
                          }
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>{" "}
                <div className="svc-group reveal">
                  <h3 className="mono svc-label">{"Data & infrastructure"}</h3>
                  <ul>
                    <li className="svc-item">
                      <svg className="svc-icon" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 20V12M12 20V5M19 20v-6" />
                      </svg>
                      <div>
                        <h4>{"Data, Analytics & BI"}</h4>
                        <p>
                          {
                            "Dashboards and pipelines that turn trading, marketing and finance data into decisions."
                          }
                        </p>
                      </div>
                    </li>
                    <li className="svc-item">
                      <svg className="svc-icon" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M7 18a4 4 0 0 1-.6-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-1 9zM10 14h4" />
                      </svg>
                      <div>
                        <h4>{"Cloud, DevOps & Security"}</h4>
                        <p>
                          {
                            "Hardened, monitored cloud with redundancy, encryption and continuous delivery."
                          }
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>{" "}
            <p className="svc-more reveal">
              {"Not sure which modules you need? "}
              <a href="#contact" className="link-arrow">
                {"Book a scoping call "}
                <span aria-hidden="true">{"→"}</span>
              </a>
            </p>
          </div>
        </section>{" "}
        {/* ===================== APPROACH ===================== */}{" "}
        <section className="section" id="approach" aria-labelledby="approach-title">
          <div className="container approach">
            <div className="approach-sticky">
              <p className="kicker reveal">{"03 — Approach"}</p>{" "}
              <h2 id="approach-title" className="section-title reveal">
                {"From idea to "}
                <em>{"live market"}</em>
                {" — without the chaos."}
              </h2>{" "}
              <p className="section-lead reveal">
                {"A proven delivery model that keeps you informed and in control at every stage."}
              </p>{" "}
              <a href="#contact" className="btn btn-light reveal">
                {"Plan your launch "}
                <span className="arrow" aria-hidden="true">
                  {"→"}
                </span>
              </a>
            </div>{" "}
            <ol className="steps">
              <li className="step reveal">
                <span className="step-no mono">{"01"}</span>
                <h3>{"Discover"}</h3>
                <p>
                  {
                    "We map your business model, regulatory context, target markets and existing systems to define what success looks like."
                  }
                </p>
              </li>{" "}
              <li className="step reveal">
                <span className="step-no mono">{"02"}</span>
                <h3>{"Architect"}</h3>
                <p>
                  {
                    "A modular blueprint: which components to deploy, integrate or build — with clear milestones and costs."
                  }
                </p>
              </li>{" "}
              <li className="step reveal">
                <span className="step-no mono">{"03"}</span>
                <h3>{"Build & Integrate"}</h3>
                <p>
                  {
                    "Agile sprints, weekly demos and rigorous QA, connecting platforms, payments, KYC and data from day one."
                  }
                </p>
              </li>{" "}
              <li className="step reveal">
                <span className="step-no mono">{"04"}</span>
                <h3>{"Launch"}</h3>
                <p>
                  {
                    "Staged go-live with load testing, monitoring and a hyper-care window so your first clients have a flawless experience."
                  }
                </p>
              </li>{" "}
              <li className="step reveal">
                <span className="step-no mono">{"05"}</span>
                <h3>{"Scale"}</h3>
                <p>
                  {
                    "Ongoing optimisation, new features and round-the-clock support as your volumes and ambitions grow."
                  }
                </p>
              </li>
            </ol>
          </div>
        </section>{" "}
        {/* ===================== WHY ===================== */}{" "}
        <section className="section why" aria-labelledby="why-title">
          <div className="container">
            <header className="section-head center">
              <p className="kicker reveal">{"04 — Why Davfin"}</p>{" "}
              <h2 id="why-title" className="section-title reveal">
                {"Expert hands "}
                <em>{"for your business."}</em>
              </h2>{" "}
              <p
                className="section-lead reveal"
                style={{ marginInline: "auto" } as React.CSSProperties}
              >
                {"Professionals focused on giving your clients a smooth trading experience."}
              </p>
            </header>{" "}
            <div className="why-grid">
              <div className="why-item card card-spot reveal">
                <h3>{"Safe & secure gateways"}</h3>
                <p>
                  {
                    "A long track record with clean merchants and vetted gateways, plus encryption, access controls and audit trails as standard."
                  }
                </p>
              </div>{" "}
              <div className="why-item card card-spot reveal">
                <h3>{"Transfer experts, 24/7"}</h3>
                <p>
                  {
                    "Our team is on hand whenever your clients need us, day or night, every day of the year."
                  }
                </p>
              </div>{" "}
              <div className="why-item card card-spot reveal">
                <h3>{"Dedicated support team"}</h3>
                <p>
                  {
                    "A named team that knows your business and helps your clients enjoy a smooth trading experience."
                  }
                </p>
              </div>{" "}
              <div className="why-item card card-spot reveal">
                <h3>{"Fully white-label"}</h3>
                <p>
                  {
                    "Your brand, your domain, your client experience — we stay invisible behind your product."
                  }
                </p>
              </div>{" "}
              <div className="why-item card card-spot reveal">
                <h3>{"Transparent delivery"}</h3>
                <p>{"Fixed milestones, weekly demos and a single accountable point of contact."}</p>
              </div>{" "}
              <div className="why-item card card-spot reveal">
                <h3>{"Always improving"}</h3>
                <p>
                  {"We own our game and keep improving our services based on what clients tell us."}
                </p>
              </div>
            </div>
          </div>
        </section>{" "}
        {/* ===================== FAQ ===================== */}{" "}
        <section className="section" id="faq" aria-labelledby="faq-title">
          <div className="container">
            <div className="faq" data-corners="">
              <header className="section-head">
                <p className="kicker reveal">{"05 — FAQ"}</p>{" "}
                <h2 id="faq-title" className="section-title reveal">
                  {"Questions, "}
                  <em>{"answered."}</em>
                </h2>
              </header>{" "}
              <div className="faq-list">
                <details className="reveal">
                  <summary>{"Who does Davfin work with?"}</summary>
                  <p>
                    {
                      "We partner with forex and CFD brokers, proprietary trading firms, and fintech companies — from new launches to established, regulated businesses."
                    }
                  </p>
                </details>{" "}
                <details className="reveal">
                  <summary>{"How fast can a new prop firm or brokerage go live?"}</summary>
                  <p>
                    {
                      "Timelines depend on scope and licensing, but our modular stack means a branded, production-ready launch is typically measured in weeks rather than months."
                    }
                  </p>
                </details>{" "}
                <details className="reveal">
                  <summary>
                    {"Can you integrate with our existing platforms and providers?"}
                  </summary>
                  <p>
                    {
                      "Yes. Our architecture is API-first, so we integrate with your existing trading platforms, liquidity providers, payment service providers and KYC vendors rather than forcing a replacement."
                    }
                  </p>
                </details>{" "}
                <details className="reveal">
                  <summary>{"Do you offer ongoing support?"}</summary>
                  <p>
                    {
                      "Every engagement includes monitoring, maintenance and a dedicated point of contact, with round-the-clock support options for trading-critical systems."
                    }
                  </p>
                </details>
              </div>
            </div>
          </div>
        </section>{" "}
        {/* ===================== CONTACT ===================== */}{" "}
        <section className="section contact" id="contact" aria-labelledby="contact-title">
          <div className="container contact-inner">
            <div className="contact-intro">
              <p className="kicker reveal">{"06 — Contact"}</p>{" "}
              <h2 id="contact-title" className="section-title big reveal">
                {"Let’s build "}
                <em>{"something great."}</em>
              </h2>{" "}
              <p className="section-lead reveal">
                {
                  "Whether you’re a business looking for a technology partner or a vendor exploring collaboration, tell us a little about you and we’ll respond within one business day."
                }
              </p>{" "}
              {/* TIP: switch to a domain email (e.g. hello@davfin.com) once mailboxes exist */}{" "}
              <ul className="contact-list reveal">
                <li>
                  <span className="mono">{"Email"}</span>
                  <a href="mailto:davfintech@gmail.com">{"davfintech@gmail.com"}</a>
                </li>{" "}
                <li>
                  <span className="mono">{"Located"}</span>
                  <span>{"Dubai, United Arab Emirates"}</span>
                </li>{" "}
                <li>
                  <span className="mono">{"Support"}</span>
                  <span>{"24/7 transfer experts"}</span>
                </li>
              </ul>
            </div>{" "}
            <form
              className="form card reveal"
              id="contact-form"
              noValidate
              data-type="contact"
              data-endpoint={`${FORMS_URL}/contact`}
              aria-labelledby="contact-form-title"
            >
              <h3 id="contact-form-title" className="form-title">
                {"Tell us about your project"}
              </h3>{" "}
              <div className="hp" aria-hidden="true">
                <label>
                  {"Leave this field empty"}
                  <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
                </label>
              </div>{" "}
              <fieldset className="segmented">
                <legend>{"I am a…"}</legend>{" "}
                <label>
                  <input type="radio" name="enquiry" value="Broker" defaultChecked />
                  <span>{"Broker"}</span>
                </label>{" "}
                <label>
                  <input type="radio" name="enquiry" value="Prop Firm" />
                  <span>{"Prop firm"}</span>
                </label>{" "}
                <label>
                  <input type="radio" name="enquiry" value="Fintech" />
                  <span>{"Fintech"}</span>
                </label>{" "}
                <label>
                  <input type="radio" name="enquiry" value="Vendor / Partner" />
                  <span>{"Vendor / Partner"}</span>
                </label>{" "}
                <label>
                  <input type="radio" name="enquiry" value="Other" />
                  <span>{"Other"}</span>
                </label>
              </fieldset>{" "}
              <div className="form-row">
                <div className="field">
                  <input
                    id="f-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder=" "
                  />
                  <label htmlFor="f-name">{"Full name *"}</label>
                  <span className="err" aria-live="polite"></span>
                </div>{" "}
                <div className="field">
                  <input
                    id="f-company"
                    name="company"
                    type="text"
                    required
                    autoComplete="organization"
                    placeholder=" "
                  />
                  <label htmlFor="f-company">{"Company *"}</label>
                  <span className="err" aria-live="polite"></span>
                </div>
              </div>{" "}
              <div className="form-row">
                <div className="field">
                  <input
                    id="f-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder=" "
                  />
                  <label htmlFor="f-email">{"Work email *"}</label>
                  <span className="err" aria-live="polite"></span>
                </div>{" "}
                <div className="field">
                  <input id="f-phone" name="phone" type="tel" autoComplete="tel" placeholder=" " />
                  <label htmlFor="f-phone">{"Phone / WhatsApp"}</label>
                  <span className="err"></span>
                </div>
              </div>{" "}
              <div className="form-row">
                <div className="field">
                  <input id="f-site" name="website" type="url" autoComplete="url" placeholder=" " />
                  <label htmlFor="f-site">{"Company website"}</label>
                  <span className="err" aria-live="polite"></span>
                </div>{" "}
                <div className="field select">
                  <select id="f-interest" name="interest" defaultValue="">
                    <option value="" disabled hidden></option>{" "}
                    <option>{"Full technology stack"}</option>
                    <option>{"CRM & back office"}</option>
                    <option>{"Prop challenge engine"}</option> <option>{"Risk management"}</option>
                    <option>{"Payments"}</option>
                    <option>{"Custom development"}</option>
                    <option>{"Partnership / integration"}</option>
                  </select>
                  <label htmlFor="f-interest">{"Interested in"}</label>
                  <span className="err"></span>
                </div>
              </div>{" "}
              <div className="field">
                <textarea id="f-msg" name="message" rows={4} required placeholder=" " />
                <label htmlFor="f-msg">{"How can we help? *"}</label>
                <span className="err" aria-live="polite"></span>
              </div>{" "}
              <label className="check">
                <input type="checkbox" name="consent" required />
                <span>
                  {
                    "I agree to DAV Fintech Solutions processing my details to respond to this enquiry, per the "
                  }
                  <a href="privacy.html">{"privacy policy"}</a>
                  {". *"}
                </span>
              </label>{" "}
              <span className="err consent-err" aria-live="polite"></span>{" "}
              <button type="submit" className="btn btn-light btn-block">
                {"Send enquiry "}
                <span className="arrow" aria-hidden="true">
                  {"→"}
                </span>
              </button>{" "}
              <p className="form-status" role="status" aria-live="polite"></p>
            </form>
          </div>
        </section>
      </main>{" "}
      <SiteFooter home /> {/* ===================== FOOTER ===================== */}{" "}
    </>
  );
}
