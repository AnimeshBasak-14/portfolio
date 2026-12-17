import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="road">
      <div className="shell flex min-h-[70svh] flex-col items-start justify-center py-20">
        <h1 className="text-title font-extrabold">This road doesn&apos;t go anywhere</h1>
        <p className="mt-4 max-w-measure text-lead text-soft">The page may have moved, or the link may be mistyped.</p>
        <Link href="/" className="btn btn-solid mt-8">
          Go to the home page
        </Link>
      </div>
    </section>
  );
}
