"use client";

import { useState } from "react";
import { bio } from "@/lib/data";

export default function BioSwitcher() {
  const [longBio, setLongBio] = useState(false);
  const [copied, setCopied] = useState(false);
  const paragraphs = longBio ? bio.long : bio.short;

  async function copyBio() {
    const text = paragraphs.join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="bio-switcher">
      <div>
        {paragraphs.map((p) => (
          <p key={p.slice(0, 40)}>{p}</p>
        ))}
      </div>
      <div className="bio-controls">
        <button
          type="button"
          className="bio-control-btn"
          aria-expanded={longBio}
          onClick={() => setLongBio((v) => !v)}
        >
          {longBio ? "Show short bio ↑" : "Show long bio ↓"}
        </button>
        <button type="button" className="bio-control-btn" onClick={copyBio}>
          {copied ? "Copied!" : "Copy bio"}
        </button>
      </div>
    </div>
  );
}
