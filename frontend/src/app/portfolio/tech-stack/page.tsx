const groups = [
  {
    title: "Frontend",
    description: "Building responsive interfaces and web applications.",
    technologies: [
      { name: "Next.js", icon: "nextjs/nextjs-original.svg", invert: true },
      { name: "React", icon: "react/react-original.svg" },
      { name: "TypeScript", icon: "typescript/typescript-original.svg" },
      { name: "Tailwind CSS", icon: "tailwindcss/tailwindcss-original.svg" },
    ],
  },
  {
    title: "Backend",
    description: "Creating server-side applications and APIs.",
    technologies: [
      { name: "Node.js", icon: "nodejs/nodejs-original.svg" },
      { name: "Express", icon: "express/express-original.svg", invert: true },
    ],
  },
  {
    title: "Database",
    description: "Working with relational data storage.",
    technologies: [
      { name: "PostgreSQL", icon: "postgresql/postgresql-original.svg" },
    ],
  },
];

const devicon = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

export default function TechStackPage() {
  return (
    <section className="py-10 sm:py-14">
      <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">Tools I use</p>
      <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Technology</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-mist">The technologies I use to build and maintain websites, applications, and business systems.</p>
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {groups.map((group) => (
          <section key={group.title} className="rounded-xl border border-line bg-panel p-5 sm:p-6">
            <h2 className="font-display text-xl font-bold">{group.title}</h2>
            <p className="mt-2 min-h-10 text-sm leading-relaxed text-mist">{group.description}</p>
            <ul className="mt-5 grid gap-2">
              {group.technologies.map((technology) => (
                <li key={technology.name} className="flex min-h-16 items-center gap-4 rounded-lg border border-line/70 bg-night/50 px-4 py-3">
                  <img
                    src={`${devicon}/${technology.icon}`}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    className={`h-9 w-9 object-contain ${"invert" in technology && technology.invert ? "brightness-0 invert" : ""}`}
                  />
                  <span className="font-medium">{technology.name}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
