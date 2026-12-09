import { useState, useEffect } from 'react';
import withLoggers from '../hoc/withLoggers';

const INITIAL_ENTRIES = [
  {
    id: 1,
    name: 'Akeem',
    stamp: '✦',
    message: 'Cleanest layout in the class. Loving the cursor details!',
    date: 'DEC 08, 2026',
  },
  {
    id: 2,
    name: 'Sophia',
    stamp: '❀',
    message: 'The preloader transition feels super smooth.',
    date: 'DEC 09, 2026',
  },
];

const STAMPS = ['✦', '☾', '❀', '☕'];

function Home() {
  const [entries, setEntries] = useState(() => {
    const saved = localStorage.getItem('minimal_guestbook_v1');
    return saved ? JSON.parse(saved) : INITIAL_ENTRIES;
  });
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [stamp, setStamp] = useState('✦');

  useEffect(() => {
    localStorage.setItem('minimal_guestbook_v1', JSON.stringify(entries));
  }, [entries]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newEntry = {
      id: Date.now(),
      name: name.trim(),
      stamp,
      message: message.trim(),
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric',
      }).toUpperCase(),
    };

    setEntries([newEntry, ...entries]);
    setName('');
    setMessage('');
  };

  return (
    <main id="top" className="container">
      {/* HERO */}
      <section className="hero">
        <p className="eyebrow">DIGITAL ARCHIVE &amp; PERSONAL SPACE</p>
        <h1 className="hero-title">
          Designing quiet, intentional interfaces &amp; thoughtful web systems.
        </h1>
        <div className="hero-meta">
          <span>BSIT — MAKATI CITY</span>
          <a href="#guestbook" className="hero-cta" data-cursor="SIGN">
            Leave a note in the guestbook ↓
          </a>
        </div>
      </section>

      {/* ABOUT & CURRENTLY */}
      <section id="about" className="section grid-2">
        <div>
          <span className="section-label">01 / ABOUT</span>
          <h2 className="section-heading">Clarity over clutter.</h2>
          <p className="body-text">
            Building responsive front-end experiences, human-centered UI systems,
            and structured automation workflows with a focus on typography,
            whitespace, and tactile micro-interactions.
          </p>
        </div>

        <div className="currently-card" data-cursor="NOW">
          <span className="section-label">CURRENTLY</span>
          <ul className="currently-list">
            <li>
              <span>Building</span>
              <strong>React &amp; Vite Web Systems</strong>
            </li>
            <li>
              <span>Exploring</span>
              <strong>Minimalist Editorial UI</strong>
            </li>
            <li>
              <span>Fuel</span>
              <strong>Matcha &amp; Late-Night Playlists</strong>
            </li>
          </ul>
        </div>
      </section>

      {/* SELECTED WORKS */}
      <section id="works" className="section">
        <span className="section-label">02 / SELECTED WORKS</span>
        <div className="works-list">
          {[
            { num: '01', title: 'Study Buddy UI', tag: 'Mobile Wireframe & System' },
            { num: '02', title: 'OpenCV Photobooth', tag: 'Python & Desktop GUI' },
            { num: '03', title: 'RPA Market Tracker', tag: 'Power Automate Workflow' },
          ].map((work) => (
            <article key={work.num} className="work-row" data-cursor="VIEW">
              <span className="work-num">{work.num}</span>
              <h3 className="work-title">{work.title}</h3>
              <span className="work-tag">{work.tag}</span>
            </article>
          ))}
        </div>
      </section>

      {/* GUESTBOOK */}
      <section id="guestbook" className="section guestbook-section">
        <div className="guestbook-header">
          <span className="section-label">03 / GUESTBOOK</span>
          <h2 className="section-heading">Sign the wall.</h2>
        </div>

        <div className="guestbook-grid">
          <form onSubmit={handleSubmit} className="guestbook-form">
            <label className="field-label">
              NAME
              <input
                type="text"
                placeholder="Your name or alias"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={32}
                required
              />
            </label>

            <div className="field-label">
              STAMP
              <div className="stamp-row">
                {STAMPS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={`stamp-btn ${stamp === s ? 'is-selected' : ''}`}
                    onClick={() => setStamp(s)}
                    data-cursor="PICK"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <label className="field-label">
              MESSAGE
              <textarea
                rows="3"
                placeholder="Write a short note..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={180}
                required
              />
            </label>

            <button type="submit" className="submit-btn" data-cursor="POST">
              Post Entry →
            </button>
          </form>

          <div className="guestbook-wall">
            {entries.map((item) => (
              <div key={item.id} className="guest-card" data-cursor="NOTE">
                <div className="guest-card-top">
                  <span className="guest-name">
                    <span className="guest-stamp">{item.stamp}</span> {item.name}
                  </span>
                  <span className="guest-date">{item.date}</span>
                </div>
                <p className="guest-msg">{item.message}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default withLoggers(Home);