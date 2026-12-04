// Generated from ../index.html — markup kept 1:1 with the static page.
import type React from "react";
import type { LinksFunction, MetaFunction } from "react-router";
import { useEffect } from "react";
import { initInteractions } from "@/lib/interactions";
import { LogoMark } from "@/components/Logo";
import stylesheet from "@/styles.css?url";

// Shared `forms` Edge Function in the davfin Supabase project (see supabase/README in davfin).
const FORMS_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/forms`;

export const meta: MetaFunction = () => [
  {
    name: "viewport",
    content: "width=device-width, initial-scale=1, viewport-fit=cover",
  },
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
      <div className="cursor" aria-hidden="true"></div>{" "}
      <div className="preloader" aria-hidden="true">
        <p>
          <span className="thin">{"Pioneering"}</span> <span>{"Fintech"}</span>{" "}
          <span className="thin">{"Solutions"}</span>
        </p>
      </div>{" "}
      {/* ===================== HEADER ===================== */}{" "}
      <header className="site-header" id="top">
        <div className="container header-inner">
          <a href="#top" className="brand" aria-label="DAV Fintech Solutions home">
            <LogoMark className="brand-mark" />{" "}
            <span className="brand-word">
              {"DAV"}
              <span className="thin">{"FIN"}</span>
            </span>
          </a>{" "}
          <nav className="nav" aria-label="Primary">
            <ul>
              <li>
                <a href="#solutions">{"Solutions"}</a>
              </li>{" "}
              <li>
                <a href="#services">{"Services"}</a>
              </li>{" "}
              <li>
                <a href="#approach">{"Approach"}</a>
              </li>{" "}
              <li>
                <a href="#careers">{"Careers"}</a>
              </li>{" "}
              <li>
                <a href="#faq">{"FAQ"}</a>
              </li>
            </ul>
          </nav>{" "}
          <a href="#contact" className="btn btn-light btn-sm header-cta magnetic">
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
              <a href="#solutions">{"Solutions"}</a>
            </li>{" "}
            <li>
              <a href="#services">{"Services"}</a>
            </li>{" "}
            <li>
              <a href="#approach">{"Approach"}</a>
            </li>{" "}
            <li>
              <a href="#careers">{"Careers"}</a>
            </li>{" "}
            <li>
              <a href="#faq">{"FAQ"}</a>
            </li>{" "}
            <li>
              <a href="#contact">{"Contact"}</a>
            </li>
          </ul>
        </div>
      </header>{" "}
      <main id="main">
        {/* ===================== HERO ===================== */}{" "}
        <section className="hero" aria-labelledby="hero-title">
          <canvas className="hero-canvas" aria-hidden="true"></canvas>{" "}
          <div className="hero-glow" aria-hidden="true"></div>{" "}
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
              <a href="#contact" className="btn btn-light magnetic">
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
            </div>{" "}
            <a href="#solutions" className="circle-text" aria-label="Scroll to solutions">
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <defs>
                  <path id="circ" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"></path>
                </defs>
                <text>
                  <textPath href="#circ">{"Scroll down · Scroll down · "}</textPath>
                </text>
              </svg>{" "}
              <span className="circle-arrow" aria-hidden="true">
                {"↓"}
              </span>
            </a>
          </div>
        </section>{" "}
        {/* ===================== MARQUEE ===================== */}{" "}
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            <span>{"Instant Deposits & Withdrawals"}</span>
            <i>{"✦"}</i> <span>{"Trading Platform Integration"}</span>
            <i>{"✦"}</i> <span>{"Forex CRM"}</span>
            <i>{"✦"}</i> <span>{"Prop Challenge Engine"}</span>
            <i>{"✦"}</i> <span>{"Risk & Dealing Tools"}</span>
            <i>{"✦"}</i> <span>{"Payments Orchestration"}</span>
            <i>{"✦"}</i> <span>{"KYC / AML"}</span>
            <i>{"✦"}</i> <span>{"Client Portals"}</span>
            <i>{"✦"}</i> <span>{"Data & BI"}</span>
            <i>{"✦"}</i> <span>{"Instant Deposits & Withdrawals"}</span>
            <i>{"✦"}</i> <span>{"Trading Platform Integration"}</span>
            <i>{"✦"}</i> <span>{"Forex CRM"}</span>
            <i>{"✦"}</i> <span>{"Prop Challenge Engine"}</span>
            <i>{"✦"}</i> <span>{"Risk & Dealing Tools"}</span>
            <i>{"✦"}</i> <span>{"Payments Orchestration"}</span>
            <i>{"✦"}</i> <span>{"KYC / AML"}</span>
            <i>{"✦"}</i> <span>{"Client Portals"}</span>
            <i>{"✦"}</i> <span>{"Data & BI"}</span>
            <i>{"✦"}</i>
          </div>
        </div>{" "}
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
                  <canvas className="glyph" data-shape="bars"></canvas>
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
                  <canvas className="glyph" data-shape="star"></canvas>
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
                  <canvas className="glyph" data-shape="ring"></canvas>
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
        <section className="section section-invert" id="services" aria-labelledby="services-title">
          <div className="container">
            <header className="section-head">
              <p className="kicker reveal">{"02 — Services"}</p>{" "}
              <h2 id="services-title" className="section-title reveal">
                {"Capabilities that "}
                <em>{"move markets."}</em>
              </h2>{" "}
              <p className="section-lead reveal">
                {
                  "Take a single module or the full stack. Every component is API-first and plays well with the tools you already use."
                }
              </p>
            </header>{" "}
            <ol className="services">
              <li className="service reveal">
                <span className="service-no">{"01"}</span>
                <div>
                  <h3>{"Trading Platform Integration"}</h3>
                  <p>
                    {
                      "Connect leading trading platforms, bridges and liquidity providers with low-latency, fault-tolerant infrastructure."
                    }
                  </p>
                </div>
                <span className="service-arrow" aria-hidden="true">
                  {"↗"}
                </span>
              </li>{" "}
              <li className="service reveal">
                <span className="service-no">{"02"}</span>
                <div>
                  <h3>{"CRM & Back Office"}</h3>
                  <p>
                    {
                      "Sales, retention, compliance and finance teams working from one source of truth, with automation built in."
                    }
                  </p>
                </div>
                <span className="service-arrow" aria-hidden="true">
                  {"↗"}
                </span>
              </li>{" "}
              <li className="service reveal">
                <span className="service-no">{"03"}</span>
                <div>
                  <h3>{"Risk Management & Dealing"}</h3>
                  <p>
                    {
                      "Real-time exposure, A/B-book routing insight, alerts and reporting that protect your bottom line."
                    }
                  </p>
                </div>
                <span className="service-arrow" aria-hidden="true">
                  {"↗"}
                </span>
              </li>{" "}
              <li className="service reveal">
                <span className="service-no">{"04"}</span>
                <div>
                  <h3>{"Prop Challenge Engine"}</h3>
                  <p>
                    {
                      "Configurable evaluations, rule engines, account provisioning and payout flows — fully white-labelled."
                    }
                  </p>
                </div>
                <span className="service-arrow" aria-hidden="true">
                  {"↗"}
                </span>
              </li>{" "}
              <li className="service reveal">
                <span className="service-no">{"05"}</span>
                <div>
                  <h3>
                    {"Instant Payments & Secure Gateways "}
                    <span className="badge">{"Core"}</span>
                  </h3>
                  <p>
                    {
                      "Our core: instant deposits and withdrawals through clean merchants and vetted gateways, with multi-PSP routing and reconciliation."
                    }
                  </p>
                </div>
                <span className="service-arrow" aria-hidden="true">
                  {"↗"}
                </span>
              </li>{" "}
              <li className="service reveal">
                <span className="service-no">{"06"}</span>
                <div>
                  <h3>{"Compliance & KYC"}</h3>
                  <p>
                    {
                      "Automated onboarding, document verification, screening and audit trails aligned with regulatory expectations."
                    }
                  </p>
                </div>
                <span className="service-arrow" aria-hidden="true">
                  {"↗"}
                </span>
              </li>{" "}
              <li className="service reveal">
                <span className="service-no">{"07"}</span>
                <div>
                  <h3>{"Data, Analytics & BI"}</h3>
                  <p>
                    {
                      "Dashboards and data pipelines that turn trading, marketing and finance data into decisions."
                    }
                  </p>
                </div>
                <span className="service-arrow" aria-hidden="true">
                  {"↗"}
                </span>
              </li>{" "}
              <li className="service reveal">
                <span className="service-no">{"08"}</span>
                <div>
                  <h3>{"Cloud, DevOps & Security"}</h3>
                  <p>
                    {
                      "Hardened, monitored cloud infrastructure with redundancy, encryption and continuous delivery."
                    }
                  </p>
                </div>
                <span className="service-arrow" aria-hidden="true">
                  {"↗"}
                </span>
              </li>
            </ol>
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
              <a href="#contact" className="btn btn-light magnetic reveal">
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
        {/* ===================== CAREERS ===================== */}{" "}
        <section className="section section-invert" id="careers" aria-labelledby="careers-title">
          <div className="container careers">
            <div className="careers-intro">
              <p className="kicker reveal">{"05 — Join our team"}</p>{" "}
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
        </section>{" "}
        {/* ===================== FAQ ===================== */}{" "}
        <section className="section" id="faq" aria-labelledby="faq-title">
          <div className="container">
            <div className="faq" data-corners="">
              <header className="section-head">
                <p className="kicker reveal">{"06 — FAQ"}</p>{" "}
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
              <p className="kicker reveal">{"07 — Contact"}</p>{" "}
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
              <button type="submit" className="btn btn-light btn-block magnetic">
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
      {/* ===================== FOOTER ===================== */}{" "}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-cta">
            <p className="footer-big">
              {"Ready when "}
              <em>{"the market is."}</em>
            </p>{" "}
            <a href="#contact" className="btn btn-light magnetic">
              {"Get in touch "}
              <span className="arrow" aria-hidden="true">
                {"→"}
              </span>
            </a>
          </div>{" "}
          <div className="footer-grid">
            <div>
              <a href="#top" className="brand" aria-label="DAV Fintech Solutions home">
                <LogoMark className="brand-mark" />
                <span className="brand-word">
                  {"DAV"}
                  <span className="thin">{"FIN"}</span>
                </span>
              </a>{" "}
              <p className="footer-note">
                {
                  "DAV Fintech Solutions. Pioneering technology for brokers, prop firms and fintech."
                }
                <br />
                {"Dubai, UAE"}
              </p>
            </div>{" "}
            <nav aria-label="Footer — Solutions">
              <h4>{"Solutions"}</h4>
              <ul>
                <li>
                  <a href="#solutions">{"Brokers"}</a>
                </li>
                <li>
                  <a href="#solutions">{"Prop firms"}</a>
                </li>
                <li>
                  <a href="#solutions">{"Fintech"}</a>
                </li>
              </ul>
            </nav>{" "}
            <nav aria-label="Footer — Company">
              <h4>{"Company"}</h4>
              <ul>
                <li>
                  <a href="#approach">{"Approach"}</a>
                </li>
                <li>
                  <a href="#careers">{"Careers"}</a>
                </li>
                <li>
                  <a href="#contact">{"Contact"}</a>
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
      </footer>{" "}
    </>
  );
}
