import AboutSidebar from "@/components/AboutSidebar";

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-8 py-10 md:flex-row md:gap-10 md:py-12">
      <AboutSidebar />
      <section className="min-w-0 flex-1">{children}</section>
    </div>
  );
}
