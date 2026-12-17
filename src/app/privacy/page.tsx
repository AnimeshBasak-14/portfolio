import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What this site collects, why, how long it is kept and how to have it deleted.",
  alternates: { canonical: "/privacy" },
};

const sections = [
  {
    heading: "What is collected",
    text: "Only what you type into the contact form: your name, email address and message. Your IP address is included with the message and is used to limit repeated submissions. There are no analytics, advertising or tracking cookies on this site.",
  },
  {
    heading: "What it is used for",
    text: "Replying to you. Your details are not sold, shared or added to a mailing list.",
  },
  {
    heading: "Who handles it",
    text: "The site is hosted by Netlify, and contact messages are delivered by Resend, an email service. Both process the data only to run the service.",
  },
  {
    heading: "What stays on your device",
    text: "An unfinished message is kept in your browser's session storage so a reload doesn't lose it. It is cleared when you send the message or close the tab.",
  },
  {
    heading: "YouTube",
    text: "The simulation recordings load from YouTube only after you press play. From then on, Google's privacy policy applies to the player.",
  },
];

export default function PrivacyPage() {
  return (
    <article className="paper pb-24 pt-10">
      <div className="shell">
        <Breadcrumbs current="Privacy" path="/privacy" />
        <h1 className="mt-8 text-title font-extrabold">Privacy</h1>
        <p className="mt-3 text-mute">Last updated 17 December 2026</p>
        <div className="mt-10 grid max-w-measure gap-10">
          {sections.map(({ heading, text }) => (
            <section key={heading}>
              <h2 className="text-heading font-bold">{heading}</h2>
              <p className="mt-3 text-soft">{text}</p>
            </section>
          ))}
          <section>
            <h2 className="text-heading font-bold">Seeing or deleting your data</h2>
            <p className="mt-3 text-soft">
              Animesh Basak runs this site and is responsible for the data.{" "}
              <Link href="/#contact" className="link text-ink">
                Send a message
              </Link>{" "}
              from the address you used, and it will be shown to you or deleted.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
