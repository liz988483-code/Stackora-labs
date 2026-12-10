export default async function SiteFooter() {
  "use cache";

  return (
    <footer className="mx-auto mt-12 max-w-6xl rounded-t-[2rem] bg-cyan px-7 py-9 text-night sm:px-10 sm:py-11">
      <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] opacity-70">Stackora Labs | Nairobi</p>
          <h2 className="mt-3 font-display text-2xl font-bold">Elizabeth Maina</h2>
          <p className="mt-2 text-sm opacity-75">Full-stack developer</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <a href="mailto:elizamaina4447@gmail.com" className="min-w-0"><span className="block text-xs font-semibold uppercase tracking-wider opacity-70">Email</span><span className="mt-2 block break-all text-sm font-semibold">elizamaina4447@gmail.com</span></a>
          <a href="https://wa.me/254741500380" target="_blank" rel="noreferrer" className="min-w-0"><span className="block text-xs font-semibold uppercase tracking-wider opacity-70">WhatsApp / Phone</span><span className="mt-2 block text-sm font-semibold">0741 500 380</span></a>
        </div>
      </div>
      <div className="mt-8 border-t border-night/20 pt-4 text-xs opacity-70">Copyright {new Date().getFullYear()} Elizabeth Maina | Nairobi, Kenya</div>
    </footer>
  );
}
