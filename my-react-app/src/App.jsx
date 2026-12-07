
import heroImage from "./assets/hero.png";
import { useState } from "react";
import "./App.css";

function App() {
  const [entered, setEntered] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigation = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Journey", link: "#journey" },
    { name: "Interests", link: "#interests" },
    { name: "Goals", link: "#goals" },
    { name: "Contact", link: "#contact" },
  ];

  const enterWebsite = () => {
    setEntered(true);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  if (!entered) {
    return (
      <main className="landing">
        <header className="landing-header">
          <a href="#" className="brand-logo">KCA.</a>
          <span>PERSONAL WEBSITE · 2026</span>
        </header>

        <section className="landing-content">
          <div className="monogram">
            <span>KCA</span>
            <div className="monogram-line"></div>
            <small>KRYSTAL CLAIRE ALVAREZ</small>
          </div>

          <p className="eyebrow">A PERSONAL COLLECTION OF STORIES</p>

          <h1>
            A little space,
            <br />
            <em>just for me.</em>
          </h1>

          <p className="landing-description">
            Every little detail tells a story.
            <br />
            Welcome to mine.
          </p>

          <button
            className="enter-button"
            onClick={enterWebsite}
          >
            ENTER MY WORLD <span>↗</span>
          </button>

          <p className="landing-note">
            MADE WITH LOVE, BY KRYSTAL ♡
          </p>
        </section>

        <footer className="landing-footer">
          <span>© 2026 KRYSTAL CLAIRE ALVAREZ</span>
          <span>ALL RIGHTS RESERVED</span>
        </footer>
      </main>
    );
  }

  return (
    <main className="portfolio">

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="brand-logo">KCA.</a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.link}
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}
        </nav>
      </header>

      {/* HOME */}
      <section className="home-section" id="home">
        <div className="home-text">
          <p className="eyebrow">WELCOME TO MY LITTLE SPACE</p>

          <h1>
            Hello, I'm
            <br />
            <em>Krystal.</em>
          </h1>

          <p className="home-description">
            A little world filled with my memories,
            passions, dreams, and everything
            that makes me who I am.
          </p>

          <a href="#about" className="outline-button">
            GET TO KNOW ME ↓
          </a>
        </div>

        <div className="home-image">
          <img
            src={heroImage}
            alt="Krystal's personal portfolio cover"
          />
          <span className="image-caption">
            A MOMENT IN MY LITTLE WORLD
          </span>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section about-section" id="about">
        <div className="section-number">01 / ABOUT ME</div>

        <div className="section-content">
          <p className="eyebrow">GET TO KNOW ME</p>
          <h2>A little about <em>myself.</em></h2>

          <p>
            Hello! My name is Krystal Claire Alvarez.
            Welcome to my personal website! This is a
            little corner of the internet where I share
            my story, experiences, interests, and dreams.
          </p>

          <p>
            I believe that every person has a unique
            story worth sharing. This website is my
            way of expressing who I am and documenting
            the little things that make life meaningful.
          </p>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="section journey-section" id="journey">
        <div className="section-number">02 / MY JOURNEY</div>

        <div className="section-content">
          <p className="eyebrow">GROWING AND LEARNING</p>
          <h2>My academic <em>journey.</em></h2>

          <div className="journey-card">
            <span>MY EDUCATION</span>
            <h3>College Student</h3>
            <p>
              Currently pursuing my academic journey
              and continuously learning new skills
              and discovering new opportunities.
            </p>
            <small>COURSE: [ADD YOUR COURSE]</small>
          </div>
        </div>
      </section>

      {/* INTERESTS */}
      <section className="section interests-section" id="interests">
        <div className="section-number">03 / MY INTERESTS</div>

        <div className="section-content">
          <p className="eyebrow">THE LITTLE THINGS</p>
          <h2>Things I <em>love.</em></h2>

          <div className="interest-grid">
            <article className="interest-card">
              <span>01</span>
              <h3>My Hobbies</h3>
              <p>Things I enjoy doing during my free time.</p>
            </article>

            <article className="interest-card">
              <span>02</span>
              <h3>My Favorites</h3>
              <p>The little things that make me happy.</p>
            </article>

            <article className="interest-card">
              <span>03</span>
              <h3>My Inspirations</h3>
              <p>People and experiences that inspire me.</p>
            </article>
          </div>
        </div>
      </section>

      {/* GOALS */}
      <section className="section goals-section" id="goals">
        <div className="section-number">04 / MY DREAMS</div>

        <div className="section-content">
          <p className="eyebrow">LOOKING FORWARD</p>
          <h2>Dreams and <em>aspirations.</em></h2>

          <p>
            I want to continue growing, learning,
            and becoming a better version of myself.
            Every small step brings me closer to
            the future I hope to create.
          </p>

          <div className="quote">
            "Little by little, one travels far."
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section contact-section" id="contact">
        <div className="section-number">05 / GET IN TOUCH</div>

        <div className="section-content">
          <p className="eyebrow">LET'S CONNECT</p>
          <h2>Say <em>hello.</em></h2>

          <p>
            Thank you for taking the time to explore
            my little space. I hope you enjoyed
            getting to know me!
          </p>

          <a
            href="mailto:your-email@example.com"
            className="outline-button"
          >
            SEND ME AN EMAIL ↗
          </a>
        </div>
      </section>

      {/* RESOURCES */}
      <section className="resources-section" id="resources">
        <p className="eyebrow">CREDITS & ACKNOWLEDGMENTS</p>
        <h2>Resources & documentation</h2>
        <p>
          Website developed using React, JavaScript,
          HTML, and CSS. Typography provided by Google Fonts.
        </p>
        <p>
          Design inspiration: Personal portfolio and
          editorial minimalist website references.
        </p>
        <p>
          AI assistance: ChatGPT by OpenAI.
        </p>
      </section>

      <footer className="portfolio-footer">
        <a href="#home" className="brand-logo">KCA</a>
        <p>Made with love by Krystal Claire Alvarez ♡</p>
        <a href="#resources">Resources & Credits</a>
        <span>© 2026</span>
      </footer>

    </main>
  );
}

export default App;
