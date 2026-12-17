"use client";

import { useEffect } from "react";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="road">
      <div className="shell flex min-h-[70svh] flex-col items-start justify-center py-20">
        <h1 className="text-title font-extrabold">This page didn&apos;t load</h1>
        <p className="mt-4 max-w-measure text-lead text-soft">
          Something broke on this side, not yours. Loading it again usually works.
        </p>
        <button type="button" onClick={reset} className="btn btn-solid mt-8">
          Load it again
        </button>
      </div>
    </section>
  );
}
