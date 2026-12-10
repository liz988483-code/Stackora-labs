import ContactInquiryForm from "@/components/ContactInquiryForm";

export default function ContactPage() {
  return (
    <section className="py-10 sm:py-16">
      <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan">Contact</p>
      <h1 className="mt-3 font-display text-4xl font-bold sm:text-5xl">Send an inquiry</h1>
      <p className="mt-4 max-w-xl leading-relaxed text-mist">Tell me what you are looking for, then choose email or WhatsApp. Your details will be added to a draft for you to review and send.</p>
      <ContactInquiryForm />
    </section>
  );
}
