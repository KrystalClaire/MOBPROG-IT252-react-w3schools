
import { useCallback, useEffect, useState } from "react";
import heroImage from "./assets/hero.png";
import Preloader from "./components/Preloader";
import ContactForm from "./components/ContactForm";
import CursorTrail from "./components/CursorTrail";
import "./App.css";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Interests", href: "#interests" },
  { label: "Dreams", href: "#goals" },
  { label: "Guestbook", href: "#guestbook" }
];

const interests = [
  {
    number: "01",
    title: "Little escapes",
    description:
      "Finding comfort in music, stories, quiet moments, and the things that help me recharge.",
    detail: "MY KIND OF RESET",
    icon: "♫"
  },
  {
    number: "02",
    title: "Creating things",
    description:
      "Exploring ideas, designing, learning, and turning a little inspiration into something real.",
    detail: "ALWAYS CURIOUS",
    icon: "✳"
  },
  {
    number: "03",
    title: "People & memories",
    description:
      "Making memories with the people I love and appreciating the small moments along the way.",
    detail: "THE GOOD STUFF",
    icon: "♡"
  }
];

const milestones = [
  {
    year: "01",
    title: "A curious beginner",
    text:
      "Every new topic is a chance to ask questions, try something unfamiliar, and learn by doing."
  },
  {
    year: "02",
    title: "Finding my direction",
    text:
      "Building confidence through school, projects, collaboration, and the experiences in between."
  },
  {
    year: "03",
    title: "Still becoming",
    text:
      "Taking things one step at a time and working toward a future I can be proud of."
  }
];

function App() {
  const [loaded, setLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const finishLoading = useCallback(() => {
    setLoaded(true);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    if (!loaded) return undefined;

    const sections = navigation
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          )[0];

        if (visible) {
          setActiveSection(visible.target.id);
        }
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: [0, 0.15, 0.35]
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [loaded]);

  useEffect(() => {
    document.body.classList.toggle("page-loaded", loaded);

    return () => {
      document.body.classList.remove("page-loaded");
    };
  }, [loaded]);

  if (!loaded) {
    return <Preloader onComplete={finishLoading} />;
  }

  return (
    <main className="portfolio">
      <CursorTrail />

      <div className="announcement-bar">
        <span>AN ONLINE CORNER OF MY WORLD</span>
        <span>
          MADE WITH CARE, JUST FOR YOU <b>♡</b>
        </span>
      </div>

      <header className="navbar">
        <a href="#home" className="brand-logo">
          k<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "×" : "☰"}
        </button>

        <nav
          className={
            menuOpen
              ? "nav-links nav-links--open"
              : "nav-links"
          }
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={
                activeSection === item.href.slice(1)
                  ? "active"
                  : ""
              }
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <span className="nav-note">
          A DIGITAL DIARY · 2026
        </span>
      </header>

      <section className="home-section page-section" id="home">
        <div className="home-copy">
          <div className="eyebrow">
            <span className="eyebrow-line"></span>
            A LITTLE INTRODUCTION
          </div>

          <p className="home-overline">
            HELLO THERE, I'M
          </p>

          <h1>
            Krystal<span className="title-period">.</span>
            <br />
            <em>Nice to meet you.</em>
          </h1>

          <p className="home-description">
            A little world filled with my memories,
            passions, dreams, and everything that makes
            me who I am. Come in, take a look around,
            and stay a little while.
          </p>

          <div className="home-actions">
            <a href="#about" className="button button--dark">
              GET TO KNOW ME <span>↗</span>
            </a>

            <a href="#guestbook" className="text-link">
              LEAVE A LITTLE NOTE <span>♡</span>
            </a>
          </div>

          <div className="home-index">
            <span>01 — 06</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </div>

        <div className="home-visual">
          <div className="photo-frame">
            <img
              src={heroImage}
              alt="A personal visual representing Krystal's little space"
            />

            <span className="photo-stamp">
              A MOMENT
              <br />
              TO KEEP
            </span>
          </div>

          <div className="floating-note floating-note--top">
            collecting
            <br />
            little moments <span>✳</span>
          </div>

          <div className="floating-note floating-note--bottom">
            this is my
            <br />
            <em>happy place.</em>
          </div>

          <span className="visual-caption">
            FIG. 01 &nbsp; A GLIMPSE INTO MY WORLD
          </span>
        </div>

        <span className="hero-side-label">
          PERSONAL WEBSITE / EST. 2026
        </span>
      </section>

      <section
        className="section about-section page-section"
        id="about"
      >
        <div className="section-aside">
          <span className="section-number">01</span>
          <span className="section-label">
            THE PERSON BEHIND THE PAGE
          </span>
        </div>

        <div className="section-main">
          <div className="eyebrow">
            <span className="eyebrow-line"></span>
            A LITTLE ABOUT ME
          </div>

          <h2>
            More than just
            <br />
            a <em>name</em> on a screen.
          </h2>

          <div className="about-columns">
            <p>
              Hello! My name is Krystal Claire Alvarez.
              Welcome to my personal website, a little
              corner of the internet where I share my
              story, experiences, interests, and dreams.
            </p>

            <p>
              I believe every person has a unique story
              worth sharing. This space is my way of
              expressing who I am and keeping the little
              things that make life meaningful. I am still
              learning, growing, and figuring things out,
              one day at a time.
            </p>
          </div>

          <div className="about-signature">
            with love, <span>Krystal ♡</span>
          </div>
        </div>

        <span className="section-watermark">ABOUT</span>
      </section>

      <section
        className="section journey-section page-section"
        id="journey"
      >
        <div className="section-aside">
          <span className="section-number">02</span>
          <span className="section-label">
            LEARNING AS I GO
          </span>
        </div>

        <div className="section-main">
          <div className="eyebrow">
            <span className="eyebrow-line"></span>
            THE CHAPTERS SO FAR
          </div>

          <h2>
            My little <em>journey.</em>
          </h2>

          <p className="section-intro">
            There is no perfect roadmap. Just new
            experiences, lessons, and little wins
            worth remembering.
          </p>

          <div className="timeline">
            {milestones.map((item) => (
              <article className="timeline-item" key={item.year}>
                <span className="timeline-number">
                  {item.year}
                </span>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>

                <span className="timeline-star">✳</span>
              </article>
            ))}
          </div>

          <div className="journey-footnote">
            EVERY CHAPTER COUNTS, EVEN THE QUIET ONES.
          </div>
        </div>
      </section>

      <section
        className="section interests-section page-section"
        id="interests"
      >
        <div className="section-aside">
          <span className="section-number">03</span>
          <span className="section-label">
            THINGS THAT FEEL LIKE ME
          </span>
        </div>

        <div className="section-main">
          <div className="eyebrow">
            <span className="eyebrow-line"></span>
            THE LITTLE THINGS
          </div>

          <h2>
            Things I <em>love.</em>
          </h2>

          <p className="section-intro">
            A few little pieces of my personality,
            the things that make ordinary days
            feel special.
          </p>

          <div className="interest-grid">
            {interests.map((item) => (
              <article
                className="interest-card"
                key={item.number}
                tabIndex="0"
              >
                <div className="interest-card-top">
                  <span>{item.number} / 03</span>
                  <span className="interest-icon">
                    {item.icon}
                  </span>
                </div>

                <div className="interest-card-copy">
                  <span className="card-kicker">
                    {item.detail}
                  </span>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <span className="card-arrow">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section goals-section page-section"
        id="goals"
      >
        <div className="section-aside">
          <span className="section-number">04</span>
          <span className="section-label">
            A NOTE TO MY FUTURE SELF
          </span>
        </div>

        <div className="section-main goals-main">
          <div className="eyebrow">
            <span className="eyebrow-line"></span>
            LOOKING AHEAD
          </div>

          <p className="goals-pretitle">
            A REMINDER TO KEEP GOING
          </p>

          <h2>
            Still dreaming,
            <br />
            <em>still becoming.</em>
          </h2>

          <p className="goals-copy">
            I want to keep learning, make my loved ones
            proud, explore new opportunities, and build
            a life that feels meaningful to me. I know
            there will be challenges, but I hope I never
            lose the curiosity to try again.
          </p>

          <div className="quote-card">
            <span>“</span>
            <p>Little by little, one travels far.</p>
            <small>— J.R.R. TOLKIEN</small>
            <i>✳</i>
          </div>
        </div>
      </section>

      <section
        className="section guestbook-section page-section"
        id="guestbook"
      >
        <div className="section-aside">
          <span className="section-number">05</span>
          <span className="section-label">
            YOU WERE HERE
          </span>
        </div>

        <div className="section-main">
          <div className="eyebrow">
            <span className="eyebrow-line"></span>
            BEFORE YOU GO
          </div>

          <h2>
            Leave a little <em>love note.</em>
          </h2>

          <p className="section-intro">
            I'd love to know you stopped by. Leave
            a little message in my guestbook before
            you go.
          </p>

          <ContactForm />
        </div>
      </section>

      <section className="credits-section" id="credits">
        <div>
          <span className="eyebrow">
            A LITTLE NOTE ABOUT THIS SITE
          </span>

          <h2>
            Made of memories
            <br />
            and a little <em>code.</em>
          </h2>
        </div>

        <div className="credits-copy">
          <p>
            This personal website was created as a
            space to introduce myself and share a
            few things that matter to me.
          </p>

          <p>
            Built with React, JavaScript, HTML, and CSS.
            Typography via Google Fonts. Design and
            content by Krystal Claire Alvarez.
          </p>

          <a href="#home" className="text-link">
            BACK TO THE BEGINNING ↑
          </a>
        </div>
      </section>

      <footer className="portfolio-footer">
        <a href="#home" className="footer-brand">
          k<span>.</span>
        </a>

        <p>
          THANK YOU FOR VISITING MY LITTLE SPACE <span>♡</span>
        </p>

        <span>© 2026 KRYSTAL CLAIRE ALVAREZ</span>
      </footer>
    </main>
  );
}

export default App;
