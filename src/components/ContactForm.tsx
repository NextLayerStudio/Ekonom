"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError(null);

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? "Odoslanie zlyhalo.");
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Odoslanie zlyhalo.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-line bg-white p-8">
        <h3 className="text-2xl">Ďakujeme za správu!</h3>
        <p className="mt-2 text-muted">
          Ozveme sa Vám čo najskôr, zvyčajne do 24 hodín.
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Napísať ďalšiu správu
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-line bg-white p-6 md:p-8"
    >
      <div className="grid gap-4">
        <Field label="Meno a priezvisko" name="name" required />
        <Field label="E-mail" name="email" type="email" required />
        <Field label="Telefón" name="phone" />
        <div className="flex flex-col gap-1.5">
          <label htmlFor="message" className="text-sm text-muted">
            Vaša správa
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            className="rounded-lg border border-line bg-white px-4 py-3 text-ink outline-none transition-colors focus:border-ink"
          />
        </div>

        <label className="mt-2 flex cursor-pointer items-start gap-3 text-sm leading-snug text-muted">
          <input
            type="checkbox"
            name="gdprConsent"
            required
            value="true"
            className="mt-1 h-4 w-4 shrink-0 rounded border-line text-ink accent-[#111]"
          />
          <span>
            Súhlasím so spracovaním osobných údajov podľa{" "}
            <Link
              href="/ochrana-osobnych-udajov"
              className="text-ink underline underline-offset-2 hover:text-muted"
              target="_blank"
            >
              zásad ochrany osobných údajov
            </Link>
            . <span className="text-ink">*</span>
          </span>
        </label>
      </div>

      {status === "error" && (
        <p className="mt-4 text-sm text-red-600">{error}</p>
      )}

      <Button type="submit" className="mt-6 w-full" disabled={status === "loading"}>
        {status === "loading" ? "Odosiela sa…" : "Odoslať"}
      </Button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm text-muted">
        {label}
        {required && <span className="text-ink"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="rounded-lg border border-line bg-white px-4 py-3 text-ink outline-none transition-colors focus:border-ink"
      />
    </div>
  );
}
