"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks, profile } from "@/lib/data";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const first = profile.shortName.split(" ")[0];
  const rest = profile.shortName.split(" ").slice(1).join(" ");

  return (
    <nav className="site-navbar" role="navigation" aria-label="Main Navigation">
      <div className="navbar-inner">
        <Link href="/" className="navbar-brand" onClick={() => setOpen(false)}>
          <Image
            src="/profile.jpg"
            alt=""
            width={36}
            height={36}
            className="navbar-avatar"
            priority
          />
          <span className="navbar-brand-text">
            {first}
            {rest ? (
              <>
                {" "}
                <span>{rest}</span>
              </>
            ) : null}
          </span>
        </Link>

        <button
          type="button"
          className="navbar-toggler"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label="Toggle navigation"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="navbar-toggler-icon" aria-hidden="true" />
        </button>

        <div
          id="primary-nav"
          className={`navbar-collapse${open ? " is-open" : ""}`}
        >
          <ul className="navbar-nav">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href} className="nav-item">
                  <Link
                    href={link.href}
                    className={`nav-link${active ? " active" : ""}`}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li className="nav-item">
              <a
                href={profile.cvPath}
                className="nav-link nav-link-cta"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                CV PDF
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
