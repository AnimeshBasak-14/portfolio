"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { contactSchema, type ContactField } from "@/lib/contact";

const DRAFT_KEY = "contact-draft";
const empty = { name: "", email: "", message: "" };
type Status = "idle" | "sending" | "sent" | "failed";

const fields: { name: ContactField; label: string; type?: string; autoComplete?: string }[] = [
  { name: "name", label: "Name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "message", label: "Message" },
];

export const ContactForm = () => {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [problem, setProblem] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const sending = useRef(false);

  // A reload or a wrong tap on "back" shouldn't cost someone their message.
  useEffect(() => {
    try {
      const draft = sessionStorage.getItem(DRAFT_KEY);
      if (draft) setValues({ ...empty, ...JSON.parse(draft) });
    } catch {
      /* Storage can be blocked; the form still works without drafts. */
    }
  }, []);

  const update = (field: ContactField, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    setErrors((current) => ({ ...current, [field]: undefined }));
    if (status !== "sending") setStatus("idle");
    try {
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(next));
    } catch {
      /* See above. */
    }
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending.current) return;

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const found = parsed.error.flatten().fieldErrors;
      setErrors({ name: found.name?.[0], email: found.email?.[0], message: found.message?.[0] });
      const first = fields.find(({ name }) => found[name]);
      if (first) form.current?.querySelector<HTMLElement>(`[name="${first.name}"]`)?.focus();
      return;
    }

    sending.current = true;
    setStatus("sending");
    try {
      const website_hp = new FormData(event.currentTarget).get("website_hp") ?? "";
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...parsed.data, website_hp }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) {
        setProblem(result?.error ?? "The message didn't go through. Try again in a minute.");
        setStatus("failed");
        return;
      }
      setValues(empty);
      setStatus("sent");
      sessionStorage.removeItem(DRAFT_KEY);
    } catch {
      setProblem("You seem to be offline. Your message is saved here, so you can send it once you reconnect.");
      setStatus("failed");
    } finally {
      sending.current = false;
    }
  };

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-5">
      {fields.map(({ name, label, type, autoComplete }) => {
        const shared = {
          id: name,
          name,
          value: values[name],
          required: true,
          "aria-invalid": Boolean(errors[name]),
          "aria-describedby": errors[name] ? `${name}-error` : undefined,
          className: "field",
          onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
            update(name, event.target.value),
        };
        return (
          <div key={name}>
            <label htmlFor={name} className="mb-2 block font-semibold">
              {label}
            </label>
            {name === "message" ? (
              <textarea {...shared} rows={6} maxLength={3000} />
            ) : (
              <input {...shared} type={type ?? "text"} autoComplete={autoComplete} />
            )}
            {errors[name] && (
              <p id={`${name}-error`} className="mt-2 text-base font-semibold text-lane">
                {errors[name]}
              </p>
            )}
          </div>
        );
      })}
      <div className="hidden" aria-hidden="true">
        <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="submit" className="btn btn-solid" disabled={status === "sending"}>
          {status === "sending" ? "Sending" : "Send message"}
        </button>
        <p className="text-base text-mute">
          Used only to reply to you. <Link href="/privacy" className="link text-soft">Privacy</Link>
        </p>
      </div>
      <p role="status" className="min-h-6 font-semibold">
        {status === "sent" && "Message sent. I'll reply to the email address you gave."}
        {status === "failed" && <span className="text-lane">{problem}</span>}
      </p>
    </form>
  );
};
