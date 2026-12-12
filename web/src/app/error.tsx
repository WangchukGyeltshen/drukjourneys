"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl leading-tight text-balance sm:text-5xl">
        We could not load this page
      </h1>
      <p className="mt-3 max-w-prose text-lg text-muted">
        Something went wrong while loading it. Try again, and if it keeps happening, the home page still has every journey.
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="pill pill-primary mt-8"
      >
        Try again
      </button>
    </div>
  );
}
