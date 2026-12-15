import { useState } from "react";

const INFO = [
  // { icon: '📧', label: 'Email', value: 'aswins.dev6477@gmail.com', href: 'mailto:aswins.dev6477@gmail.com' },
  {
    icon: "📱",
    label: "Phone",
    value: "+91 95263 74812",
    href: "tel:+919526374812",
  },
  { icon: "📍", label: "Location", value: "Kochi, Kerala, India", href: null },
];

export default function Contact() {
  const [f, setF] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState({ type: "", message: "" });

  const onChange = (e) =>
    setF((p) => ({ ...p, [e.target.name]: e.target.value }));
  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: "sending", message: "Sending your message..." });

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/aswins.dev6477@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            ...f,
            _subject: `Portfolio enquiry: ${f.subject || "New message"}`,
            _template: "table",
          }),
        },
      );
      const result = await response.json();

      if (
        !response.ok ||
        (result.success !== true && result.success !== "true")
      ) {
        throw new Error(
          result.message || "The message could not be sent. Please try again.",
        );
      }

      setF({ name: "", email: "", subject: "", message: "" });
      setStatus({
        type: "success",
        message: "Message sent successfully. I’ll be in touch soon!",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "The message could not be sent. Please try again.",
      });
    }
  };

  return (
    <section id="contact" className="ct-sec" aria-labelledby="ct-h">
      <div className="wrap">
        <div className="ct-grid">
          {/* Info */}
          <div>
            <p className="ct-pre">Get In Touch</p>
            <h2 id="ct-h" className="ct-title rev">
              Let&apos;s Build Something
              <br />
              <span>Amazing Together</span>
            </h2>
            <p className="ct-desc rev d1">
              Open to senior full stack roles, architecture consulting, and
              collaborations. Based in Kerala, India and working remotely
              worldwide.
            </p>

            <address
              className="ct-items rev d2"
              style={{ fontStyle: "normal" }}
            >
              {INFO.map((item) => (
                <div key={item.label} className="ct-item">
                  <div className="ct-ico" aria-hidden="true">
                    {item.icon}
                  </div>
                  <div>
                    <div className="ct-lbl">{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className="ct-val">
                        {item.value}
                      </a>
                    ) : (
                      <span className="ct-val">{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </address>

            <div className="ct-socs rev d3" aria-label="Social links">
              <a
                href="https://www.linkedin.com/in/aswin-s-697922427/"
                target="_blank"
                rel="noopener noreferrer"
                className="ct-soc"
                aria-label="LinkedIn"
              >
                in
              </a>
              {/* TODO: replace with Aswin's actual GitHub profile URL */}
              <a
                href="https://github.com/Aswin-S-Thampalakadd"
                target="_blank"
                rel="noopener noreferrer"
                className="ct-soc"
                aria-label="GitHub"
              >
                gh
              </a>
              {/* <a href="mailto:aswins.dev6477@gmail.com" className="ct-soc" aria-label="Email">@</a> */}
            </div>
          </div>

          {/* Form */}
          <form className="ct-form rev-r d2" onSubmit={onSubmit}>
            <div className="ct-form-row">
              <div className="ct-grp">
                <label htmlFor="ct-name" className="ct-lbl2">
                  Name
                </label>
                <input
                  id="ct-name"
                  name="name"
                  type="text"
                  required
                  placeholder="John Doe"
                  className="ct-inp"
                  value={f.name}
                  onChange={onChange}
                />
              </div>
              <div className="ct-grp">
                <label htmlFor="ct-email" className="ct-lbl2">
                  Email
                </label>
                <input
                  id="ct-email"
                  name="email"
                  type="email"
                  required
                  placeholder="john@company.com"
                  className="ct-inp"
                  value={f.email}
                  onChange={onChange}
                />
              </div>
            </div>
            <div className="ct-grp">
              <label htmlFor="ct-subject" className="ct-lbl2">
                Subject
              </label>
              <input
                id="ct-subject"
                name="subject"
                type="text"
                placeholder="Full Stack Role / Project Collab"
                className="ct-inp"
                value={f.subject}
                onChange={onChange}
              />
            </div>
            <div className="ct-grp">
              <label htmlFor="ct-msg" className="ct-lbl2">
                Message
              </label>
              <textarea
                id="ct-msg"
                name="message"
                required
                placeholder="Tell me about your project or opportunity..."
                className="ct-txt"
                value={f.message}
                onChange={onChange}
              />
            </div>
            <button
              type="submit"
              className="ct-sbtn"
              disabled={status.type === "sending"}
            >
              {status.type === "sending" ? "Sending..." : "Send Message →"}
            </button>
            {status.message && (
              <p
                className={`ct-form-status ${status.type}`}
                role={status.type === "error" ? "alert" : "status"}
              >
                {status.message}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
