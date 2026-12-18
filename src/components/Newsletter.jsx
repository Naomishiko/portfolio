import React, { useState } from "react";

const ENDPOINT =
  process.env.REACT_APP_NEWSLETTER_ENDPOINT ||
  "https://getform.io/f/1d7a354f-ff32-4f8d-862f-83bcc0789a1a";

const Newsletter = () => {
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
      if (!res.ok) throw new Error(`subscribe failed: ${res.status}`);
      form.reset();
      setState("done");
    } catch {
      setState("error");
    }
  };

  return (
    <section name="newsletter" className="w-full bg-cream py-16 md:py-20">
      <div className="mx-auto flex max-w-screen-2xl flex-col gap-8 px-6 md:px-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.32em] text-gold-600">
            The Studio Edit
          </p>
          <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-ink md:text-5xl">
            Notes from the studio, now and then.
          </h2>
          <p className="mt-4 font-sans text-base leading-relaxed text-muted">
            New books, work in progress and the occasional thought on beauty and
            technology. No noise, and you can leave whenever you like.
          </p>
        </div>

        <form onSubmit={submit} className="w-full max-w-md">
          <input type="hidden" name="form" value="The Studio Edit" />
          <label htmlFor="nl-email" className="sr-only">
            Email address
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="nl-email"
              type="email"
              name="email"
              required
              placeholder="you@example.com"
              className="w-full border border-line bg-white px-4 py-3 font-sans text-sm text-ink placeholder-muted focus:border-gold-400 focus:outline-none"
            />
            <button
              type="submit"
              disabled={state === "sending"}
              className="book-cta whitespace-nowrap disabled:opacity-60"
            >
              {state === "sending" ? "Sending" : "Subscribe"}
            </button>
          </div>
          <p
            role="status"
            aria-live="polite"
            className="mt-3 min-h-[1.25rem] font-sans text-xs text-muted"
          >
            {state === "done" && "You're on the list. Thank you."}
            {state === "error" &&
              "That did not go through. Please try again, or use the contact form."}
          </p>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
