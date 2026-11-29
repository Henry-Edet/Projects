"use client";

import { useState } from "react";

export function DownloadCvButton({
  variant = "link",
}: {
  variant?: "link" | "button";
}) {
  const [isLoading, setIsLoading] = useState(false);

  const handleDownload = () => {
    setIsLoading(true);
    const link = document.createElement("a");
    link.href = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/files/Henry_Edet_Senior_TPM.pdf`;
    link.download = "Henry_Edet_Senior_TPM.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setIsLoading(false);
  };

  if (variant === "button") {
    return (
      <button
        onClick={handleDownload}
        disabled={isLoading}
        className="px-6 py-3 rounded-md border border-(--border)] hover:bg-(--bg-raised)] transition disabled:opacity-50"
      >
        {isLoading ? "Preparing…" : "Download CV"}
      </button>
    );
  }

  return (
    <button
      onClick={handleDownload}
      disabled={isLoading}
      className="text-sm underline text-(--ink-muted)] hover:text-(--ink)] transition disabled:opacity-50"
    >
      {isLoading ? "Preparing…" : "Download CV"}
    </button>
  );
}
