import React, { useState } from "react";
import { CONTACT_EMAIL, EMAIL } from "../lib/site";

const ENDPOINT = "https://getform.io/f/1d7a354f-ff32-4f8d-862f-83bcc0789a1a";

const inquiries = [
  "Business inquiry",
  "Strategic partnership",
  "Publishing opportunity",
  "Creative collaboration",
  "Research & development",
  "Press & media",
  "Something else",
];

const details = [
  { id: 1, k: "Response time", v: "Within 1 business day" },
  { id: 2, k: "Availability", v: "Open to new projects" },
  { id: 3, k: "General", v: EMAIL, href: `mailto:${EMAIL}` },
  { id: 4, k: "New business", v: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
];

const labelClass =
  "font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-muted";
const fieldClass =
  "mt-2 w-full border-0 border-b border-line bg-transparent px-0 py-2 font-sans text-base text-ink placeholder-muted transition-colors focus:border-burgundy focus:outline-none";

const Contact = () => {
  const [state, setState] = useState("idle");

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error(`inquiry failed: ${res.status}`);
      form.reset();
      setState("done");
    } catch {
      setState("error");
    }
  };

  return (
    <div name="contact" className="w-full bg-white py-20 md:py-28">
      <div className="mx-auto grid w-full max-w-screen-2xl grid-cols-1 gap-14 px-6 md:px-10 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col justify-between">
          <div>
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.32em] text-gold-600">
              Connect with the studio
            </p>
            <h2 className="mt-5 max-w-md font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl md:text-6xl">
              Great ideas begin with a conversation.
            </h2>
            <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-muted md:text-lg">
              For business inquiries, strategic partnerships, publishing
              opportunities and creative collaborations.
            </p>
          </div>

          <dl className="mt-12 max-w-md border-t border-line">
            {details.map(({ id, k, v, href }) => (
              <div
                key={id}
                className="flex items-baseline justify-between gap-6 border-b border-line py-4"
              >
                <dt className={labelClass}>{k}</dt>
                <dd className="font-sans text-sm font-medium text-ink">
                  {href ? (
                    <a
                      href={href}
                      className="underline-offset-4 hover:text-burgundy hover:underline"
                    >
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

        <form
          action={ENDPOINT}
          method="POST"
          onSubmit={submit}
          className="flex w-full flex-col gap-7"
        >
          <input type="hidden" name="form" value="Studio inquiry" />

          <div>
            <label htmlFor="c-name" className={labelClass}>
              Full name
            </label>
            <input
              id="c-name"
              type="text"
              name="name"
              required
              placeholder="Your name"
              className={fieldClass}
            />
          </div>

          <div>
            <label htmlFor="c-email" className={labelClass}>
              Email address
            </label>
            <input
              id="c-email"
              type="email"
              name="email"
              required
              placeholder="Your email"
              className={fieldClass}
            />
          </div>

          <div>
            <label htmlFor="c-inquiry" className={labelClass}>
              Nature of inquiry
            </label>
            <select
              id="c-inquiry"
              name="inquiry"
              defaultValue=""
              required
              className={`${fieldClass} cursor-pointer`}
            >
              <option value="" disabled>
                Select an inquiry type
              </option>
              {inquiries.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="c-message" className={labelClass}>
              Your message
            </label>
            <textarea
              id="c-message"
              name="message"
              rows="4"
              required
              placeholder="Tell us about your idea..."
              className={`${fieldClass} resize-none`}
            />
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="submit"
              disabled={state === "sending"}
              className="book-cta disabled:opacity-60"
            >
              {state === "sending" ? "Sending" : "Submit inquiry"}
              <span aria-hidden="true" className="ml-2">
                &#8599;
              </span>
            </button>
            <p
              role="status"
              aria-live="polite"
              className="font-sans text-xs text-muted"
            >
              {state === "done" && "Thank you. Your inquiry is with the studio."}
              {state === "error" &&
                "That did not go through. Please try again in a moment."}
            </p>
          </div>

          <p className="font-sans text-xs leading-relaxed text-muted">
            By sending an inquiry you agree to the{" "}
            <a
              href="privacy.html"
              className="text-ink underline-offset-4 hover:text-burgundy hover:underline"
            >
              privacy policy
            </a>
            . Details are used to reply to you and nothing else.
          </p>
        </form>
      </div>
    </div>
  );
};

export default Contact;
