"use client";

import { useState } from "react";
import { bio } from "@/lib/data";

export default function BioSwitcher() {
  const [copied, setCopied] = useState(false);

  async function copyBio() {
    try {
      await navigator.clipboard.writeText(bio.long.join("\n\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={`bio${copied ? " is-copied" : ""}`}>
      <div className="bio__text">
        {bio.long.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className="bio__actions">
        <button type="button" className="ghost-btn" onClick={copyBio}>
          {copied ? "Copied" : "Copy bio"}
        </button>
      </div>
    </div>
  );
}
