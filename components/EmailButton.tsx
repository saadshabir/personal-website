"use client";

import { useState, useEffect, useRef } from "react";

const COPY_RESET_DELAY_MS = 2000;

export default function EmailButton({
  email,
}: {
  email: string;
}): React.JSX.Element {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleEmailClick = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");

      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(
        () => setStatus("idle"),
        COPY_RESET_DELAY_MS,
      );
    } catch {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setStatus("failed");
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleEmailClick}
        aria-label="Copy email address"
        className="portfolio-action email-copy"
        data-copied={status === "copied"}
      >
        Email <span className="action-mark" aria-hidden="true">{status === "copied" ? "[COPIED]" : "[+]"}</span>
      </button>
      <span role="status" className="sr-only">
        {status === "copied" ? "Email address copied." : ""}
      </span>
      {status === "failed" && (
        <span role="status" className="email-copy-error">
          Couldn&apos;t copy. Email{" "}
          <a
            href={`mailto:${email}`}
            className="text-link"
          >
            {email}
          </a>
          .
        </span>
      )}
      <noscript>
        <a href={`mailto:${email}`} className="text-link">
          {email}
        </a>
      </noscript>
    </>
  );
}
