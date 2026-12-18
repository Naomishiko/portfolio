import React from "react";

const Stars = ({ value }) => (
  <span className="stars stars--md" aria-label={`${value} out of 5 stars`} role="img">
    {"★".repeat(Math.round(value))}
    <span className="text-line">{"★".repeat(5 - Math.round(value))}</span>
  </span>
);

const reviews = [
  {
    id: 1,
    rating: 5,
    quote:
      "Naomi rebuilt our landing page and the difference was immediate. Clear, fast, and she caught details we would have missed.",
    name: "Priya R.",
    role: "Founder, Skincare Studio",
    badge: "Verified",
  },
  {
    id: 2,
    rating: 5,
    quote:
      "The clearest communication I've had with a developer. She asked the right questions before writing a single line of code.",
    name: "Marcus T.",
    role: "Marketing Lead",
    badge: "Verified",
  },
  {
    id: 3,
    rating: 4,
    quote:
      "Beautiful work on our brand marks. She took a rough brief and came back with something we actually wanted to use.",
    name: "Elena V.",
    role: "Creative Director",
    badge: "Verified",
  },
  {
    id: 4,
    rating: 5,
    quote:
      "Our site feels alive now. The motion and spacing make it feel considered, not templated. Would work with her again.",
    name: "Daniel K.",
    role: "Co-founder",
    badge: "Verified",
  },
  {
    id: 5,
    rating: 5,
    quote:
      "She shipped ahead of schedule and the handover was painless. Everything was documented and easy to pick up.",
    name: "Aisha M.",
    role: "Product Manager",
    badge: "Verified",
  },
  {
    id: 6,
    rating: 5,
    quote:
      "Genuinely fun to work with. She pushed back where it mattered and the final result was better for it.",
    name: "Tom H.",
    role: "Studio Owner",
    badge: "Verified",
  },
];

const Reviews = () => {
  const average = (
    reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
  ).toFixed(1);

  return (
    <div name="reviews" className="w-full bg-white py-16 md:py-24">
      <div className="mx-auto flex max-w-screen-2xl flex-col px-6 md:px-10">
        <h2 className="font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl md:text-6xl">
          Reviews
        </h2>
        <div className="mt-6 h-px w-full bg-ink" />

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
          <Stars value={Number(average)} />
          <span className="font-sans text-sm font-bold uppercase tracking-[0.18em] text-ink">
            {average} out of 5
          </span>
          <span className="font-sans text-sm font-medium uppercase tracking-[0.18em] text-muted">
            Based on {reviews.length} reviews
          </span>
        </div>

        <div className="mt-12 grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map(({ id, rating, quote, name, role, badge }) => (
            <figure
              key={id}
              className="flex h-full flex-col border border-line bg-white p-6"
            >
              <div className="flex items-center justify-between">
                <Stars value={rating} />
                <span className="badge badge--soft">{badge}</span>
              </div>
              <blockquote className="mt-4 flex-1 font-sans text-sm leading-relaxed text-ink/85">
                &ldquo;{quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 border-t border-line pt-4">
                <p className="font-sans text-sm font-bold uppercase tracking-[0.1em] text-ink">
                  {name}
                </p>
                <p className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-muted">
                  {role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reviews;
