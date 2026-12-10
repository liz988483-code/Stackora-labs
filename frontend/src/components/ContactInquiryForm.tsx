"use client";

import type { FormEvent } from "react";

export default function ContactInquiryForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    if (!name) {
      const nameField = event.currentTarget.elements.namedItem("name") as HTMLInputElement;
      nameField.setCustomValidity("Please enter your name.");
      nameField.reportValidity();
      nameField.setCustomValidity("");
      return;
    }
    if (message.length < 10) {
      const messageField = event.currentTarget.elements.namedItem("message") as HTMLTextAreaElement;
      messageField.setCustomValidity("Please add at least 10 characters describing your inquiry.");
      messageField.reportValidity();
      messageField.setCustomValidity("");
      return;
    }
    const body = `Hello Elizabeth,\n\nMy name is ${name} and my email is ${email}.\n\n${message}`;

    if (submitter?.value === "whatsapp") {
      window.location.href = `https://wa.me/254741500380?text=${encodeURIComponent(body)}`;
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    window.location.href = `mailto:elizamaina4447@gmail.com?subject=${subject}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 max-w-3xl rounded-2xl border border-line bg-panel p-5 sm:p-7">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium" htmlFor="inquiry-name">Your name
          <input id="inquiry-name" name="name" autoComplete="name" maxLength={100} required className="min-h-12 rounded-lg border border-line bg-night px-4 text-ink outline-none transition placeholder:text-mist/70 focus:border-cyan focus:ring-2 focus:ring-cyan/20" placeholder="Name" />
        </label>
        <label className="grid gap-2 text-sm font-medium" htmlFor="inquiry-email">Your email
          <input id="inquiry-email" name="email" type="email" autoComplete="email" maxLength={254} required className="min-h-12 rounded-lg border border-line bg-night px-4 text-ink outline-none transition placeholder:text-mist/70 focus:border-cyan focus:ring-2 focus:ring-cyan/20" placeholder="you@example.com" />
        </label>
      </div>
      <label className="mt-5 grid gap-2 text-sm font-medium" htmlFor="inquiry-message">Project or inquiry details
        <textarea id="inquiry-message" name="message" required minLength={10} maxLength={3000} rows={6} className="resize-y rounded-lg border border-line bg-night px-4 py-3 text-ink outline-none transition placeholder:text-mist/70 focus:border-cyan focus:ring-2 focus:ring-cyan/20" placeholder="What would you like help with? Include any goals, timing, or useful context (at least 10 characters)." />
      </label>
      <div className="mt-5 flex flex-col items-start gap-3">
        <p className="max-w-xl text-sm leading-relaxed text-mist">Choose where to continue. This website prepares your message but does not send or store it. Review and send it in your email app or WhatsApp.</p>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <button type="submit" name="method" value="email" className="min-h-12 rounded-lg bg-cyan px-5 font-semibold text-night transition hover:brightness-110">Open email draft</button>
          <button type="submit" name="method" value="whatsapp" className="min-h-12 rounded-lg border border-line px-5 font-semibold text-ink transition hover:border-cyan hover:text-cyan">Open WhatsApp draft</button>
        </div>
      </div>
    </form>
  );
}
