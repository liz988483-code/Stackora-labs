const school = "Murang'a Technical Training Institute";

const entries = [
  {
    title: "Diploma in Information Communication Technology",
    place: school,
    note: "The foundation for my work in software and web development.",
    current: false,
  },
  {
    title: "Professional certifications",
    place: "In progress",
    note: "New certifications will be added here as I complete them.",
    current: true,
  },
];

export default function EducationPage() {
  return (
    <div>
      <h1 className="font-display text-4xl font-bold">Education</h1>
      <ol className="mt-10 border-l border-line pl-8">
        {entries.map((e) => (
          <li key={e.title} className="relative pb-10 last:pb-0">
            <span
              className={`absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-2 border-cyan ${
                e.current ? "bg-cyan shadow-[0_0_14px_rgba(53,235,221,0.7)]" : "bg-night"
              }`}
            />
            <p className="text-[13px] text-cyan">{e.place}</p>
            <h2 className="mt-1 font-display text-2xl font-bold">{e.title}</h2>
            <p className="mt-2 max-w-lg leading-relaxed text-mist">{e.note}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
