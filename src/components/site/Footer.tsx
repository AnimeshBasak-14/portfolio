import Link from "next/link";
import { personalData } from "@/data/personal";

const profiles = [
  { href: personalData.github, label: "GitHub" },
  { href: personalData.linkedin, label: "LinkedIn" },
  { href: personalData.x, label: "X" },
  { href: personalData.huggingface, label: "Hugging Face" },
  { href: personalData.medium, label: "Medium" },
];

export const Footer = () => (
  <footer className="road border-t border-line">
    <div className="shell flex flex-col gap-6 py-10 text-base sm:flex-row sm:items-center sm:justify-between">
      <p className="text-mute">© {new Date().getFullYear()} Animesh Basak, IIT Roorkee</p>
      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        {profiles.map(({ href, label }) => (
          <li key={label}>
            <a href={href} target="_blank" rel="me noopener noreferrer" className="inline-flex min-h-11 items-center text-soft transition-colors duration-150 hover:text-ink">
              {label}
            </a>
          </li>
        ))}
        <li>
          <Link href="/privacy" className="inline-flex min-h-11 items-center text-soft transition-colors duration-150 hover:text-ink">
            Privacy
          </Link>
        </li>
      </ul>
    </div>
  </footer>
);
