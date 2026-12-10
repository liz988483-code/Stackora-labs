const reasons = [
  {
    title: "One developer, the whole product",
    text: "I build the screens people see and the backend that powers them, so there are no hand-offs and no gaps between design and server.",
  },
  {
    title: "Work you can review",
    text: "The portfolio links to a live business website and public source repositories, so you can explore the work directly.",
  },
  {
    title: "A modern, dependable stack",
    text: "Next.js, React, TypeScript, Node.js and Express keep what I build fast, easy to maintain and ready to grow with your business.",
  },
  {
    title: "Design that looks as good as it works",
    text: "Clean, responsive interfaces that feel sharp on a phone or a laptop and help your brand look as serious as you are.",
  },
];

export default function WhyWorkWithMePage() {
  return (
    <div>
      <h1 className="font-display text-4xl font-bold">Why work with me</h1>
      <p className="mt-3 max-w-xl text-lg leading-relaxed text-mist">
        Startups, businesses and entrepreneurs need software that works and looks the part. Here is what you get.
      </p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {reasons.map((r, i) => (
          <article key={r.title} className="flex flex-col gap-3 rounded-xl border border-line bg-panel p-7 transition hover:-translate-y-1 hover:border-cyan">
            <span className="font-display text-sm text-cyan">{String(i + 1).padStart(2, "0")}</span>
            <h2 className="font-display text-xl font-bold">{r.title}</h2>
            <p className="text-[15px] leading-relaxed text-mist">{r.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
