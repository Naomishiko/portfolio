import React from "react";

const fieldClass =
  "rounded-xl border-2 border-clay bg-white p-4 font-sans text-sm text-ink placeholder-muted shadow-[0_12px_28px_-12px_rgba(95,69,15,0.7)] transition-colors duration-200 focus:border-cocoa focus:outline-none focus:ring-2 focus:ring-clay/30";

const details = [
  { id: 1, k: "Response time", v: "Within 1 business day" },
  { id: 2, k: "Availability", v: "Open to new projects" },
];

const Contact = () => {
  return (
    <div name="contact" className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto flex w-full max-w-screen-2xl flex-col px-6 md:px-10">
        <p className="font-sans text-[11px] font-bold uppercase tracking-[0.24em] text-clay">
          Inquiries
        </p>
        <h2 className="mt-3 font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-6xl">
          Let&apos;s Connect
        </h2>
        <div className="mt-6 h-px w-full bg-ink" />
        <p className="mt-6 font-sans text-sm font-bold uppercase tracking-[0.18em] text-clay">
          Have a project?
        </p>

        <div className="mt-12 grid w-full grid-cols-1 gap-12 lg:grid-cols-3">
          <form
            action="https://getform.io/f/1d7a354f-ff32-4f8d-862f-83bcc0789a1a"
            method="POST"
            className="flex w-full flex-col lg:col-span-2"
          >
            <label htmlFor="c-name" className="sr-only">
              Name
            </label>
            <input
              id="c-name"
              type="text"
              name="name"
              placeholder="Enter your name"
              className={fieldClass}
            />
            <label htmlFor="c-email" className="sr-only">
              Email
            </label>
            <input
              id="c-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              className={`my-5 ${fieldClass}`}
            />
            <label htmlFor="c-message" className="sr-only">
              Message
            </label>
            <textarea
              id="c-message"
              name="message"
              placeholder="Enter your message"
              rows="8"
              className={fieldClass}
            />

            <button type="submit" className="gold-shine-btn">
              <span>Get In Touch</span>
            </button>
          </form>

          <dl className="h-fit rounded-xl border-2 border-clay bg-cream p-6 shadow-[0_12px_28px_-12px_rgba(95,69,15,0.7)]">
            {details.map(({ id, k, v, href }, i) => (
              <div
                key={id}
                className={`py-3 ${i > 0 ? "border-t border-clay/30" : ""}`}
              >
                <dt className="font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                  {k}
                </dt>
                <dd className="mt-1 font-sans text-sm font-bold uppercase tracking-[0.08em] text-ink">
                  {href ? (
                    <a href={href} className="transition-colors hover:text-clay">
                      {v}
                    </a>
                  ) : (
                    v
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
};

export default Contact;
