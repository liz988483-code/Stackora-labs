"use client";

const tech = ["Next.js", "TypeScript", "React", "Node.js", "PostgreSQL", "Tailwind"];

export default function TechConstellation() {
  return (
    <div className="constellation relative mx-auto aspect-square w-full max-w-lg" aria-label="Technology constellation">
      <div className="constellation-core absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cyan/60 bg-panel text-center font-mono text-xs uppercase tracking-[0.18em] text-cyan shadow-[0_0_60px_rgba(168,201,111,0.18)]">build<br />system</div>
      <div className="absolute inset-[12%] rounded-full border border-line" />
      <div className="absolute inset-[25%] rounded-full border border-dashed border-violet" />
      {tech.map((item, index) => {
        const angle = (index / tech.length) * Math.PI * 2 - Math.PI / 2;
        const x = 50 + Math.cos(angle) * 42;
        const y = 50 + Math.sin(angle) * 42;
        return <span key={item} className="constellation-node absolute rounded-full border border-violet bg-night px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-mist" style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)", animationDelay: `${index * -0.7}s` }}>{item}</span>;
      })}
    </div>
  );
}
