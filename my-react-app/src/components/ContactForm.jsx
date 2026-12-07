
import { useState } from "react";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    message: ""
  });

  const [entries, setEntries] = useState([]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.name.trim() || !formData.message.trim()) {
      return;
    }

    setEntries((current) => [
      {
        ...formData,
        id: Date.now()
      },
      ...current
    ]);

    setFormData({
      name: "",
      message: ""
    });
  };

  return (
    <div className="guestbook-layout">
      <form className="guestbook-form" onSubmit={handleSubmit}>
        <label htmlFor="guest-name">YOUR NAME</label>

        <input
          id="guest-name"
          value={formData.name}
          onChange={(event) =>
            setFormData({
              ...formData,
              name: event.target.value
            })
          }
          placeholder="What should I call you?"
          maxLength={50}
          required
        />

        <label htmlFor="guest-message">
          LEAVE A LITTLE NOTE
        </label>

        <textarea
          id="guest-message"
          value={formData.message}
          onChange={(event) =>
            setFormData({
              ...formData,
              message: event.target.value
            })
          }
          placeholder="Write something kind..."
          rows="4"
          maxLength={240}
          required
        />

        <div className="guestbook-submit-row">
          <span>{formData.message.length}/240</span>

          <button className="button button--dark" type="submit">
            SIGN THE GUESTBOOK <span>↗</span>
          </button>
        </div>

        <p className="form-note">
          Notes appear here during your current visit.
          They are not stored on a server.
        </p>
      </form>

      <div className="guestbook-entries">
        <div className="guestbook-entry guestbook-entry--sample">
          <span className="entry-pin">✳</span>

          <p>
            “Thank you for stopping by this little corner
            of the internet.”
          </p>

          <small>KRYSTAL · THE HOST</small>
        </div>

        {entries.map((entry) => (
          <article className="guestbook-entry" key={entry.id}>
            <span className="entry-pin">♡</span>

            <p>“{entry.message}”</p>

            <small>{entry.name.toUpperCase()}</small>
          </article>
        ))}
      </div>
    </div>
  );
};

export default ContactForm;
