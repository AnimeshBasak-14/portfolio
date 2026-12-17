import Link from "next/link";
import { breadcrumbJsonLd } from "@/lib/site";
import { JsonLd } from "./JsonLd";

interface Props {
  section?: { name: string; path: string };
  current: string;
  path: string;
}

export const Breadcrumbs = ({ section, current, path }: Props) => {
  const trail = [{ name: "Home", path: "/" }, ...(section ? [section] : [])];
  return (
    <nav aria-label="Breadcrumb">
      <JsonLd data={breadcrumbJsonLd([...trail, { name: current, path }])} />
      <ol className="flex flex-wrap items-center gap-x-2 text-base text-mute">
        {trail.map((item) => (
          <li key={item.path} className="flex items-center gap-2">
            <Link href={item.path} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
              {item.name}
            </Link>
            <span aria-hidden="true">/</span>
          </li>
        ))}
        <li aria-current="page" className="max-w-[60vw] truncate text-ink">
          {current}
        </li>
      </ol>
    </nav>
  );
};
