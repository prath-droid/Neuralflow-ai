"use client";

import { useState, useEffect } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Testimonials", href: "#social-proof" },
    { label: "Docs", href: "#" },
  ];

  return (
    <header
      role="banner"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "background-color 300ms ease-in-out, box-shadow 300ms ease-in-out",
        backgroundColor: scrolled ? "rgba(23, 43, 54, 0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        boxShadow: scrolled ? "0 1px 0 rgba(217, 232, 226, 0.08)" : "none",
      }}
    >
      <nav
        aria-label="Main navigation"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          height: "72px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <a
          href="#"
          aria-label="NeuralFlow AI — Home"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none",
          }}
        >
          {/* Inline SVG logo mark */}
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="#FF9932" />
            <path
              d="M8 16C8 11.582 11.582 8 16 8C20.418 8 24 11.582 24 16"
              stroke="#172B36"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M24 16C24 20.418 20.418 24 16 24C11.582 24 8 20.418 8 16"
              stroke="#FFC801"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="16" cy="16" r="3" fill="#172B36" />
          </svg>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 700,
              fontSize: "1.125rem",
              color: "#F1F6F4",
              letterSpacing: "-0.02em",
            }}
          >
            Neural<span style={{ color: "#FF9932" }}>Flow</span>
          </span>
        </a>

        {/* Desktop nav links */}
        <ul
          role="list"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "32px",
            listStyle: "none",
          }}
          className="hidden md:flex"
        >
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="nav-link"
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 500,
                  fontSize: "0.9rem",
                  color: "#D9E8E2",
                  textDecoration: "none",
                  letterSpacing: "0.01em",
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:flex" style={{ alignItems: "center", gap: "12px" }}>
          <a
            href="#pricing"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 500,
              fontSize: "0.875rem",
              color: "#D9E8E2",
              textDecoration: "none",
              padding: "8px 16px",
            }}
          >
            Sign in
          </a>
          <a
            href="#pricing"
            className="btn-primary"
            style={{
              padding: "10px 22px",
              borderRadius: "8px",
              fontSize: "0.875rem",
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            Get Started →
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "8px",
            display: "flex",
            flexDirection: "column",
            gap: "5px",
          }}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                display: "block",
                width: "22px",
                height: "2px",
                background: "#F1F6F4",
                borderRadius: "2px",
                transition: "transform 200ms ease-out, opacity 200ms ease-out",
                transform:
                  menuOpen
                    ? i === 0
                      ? "translateY(7px) rotate(45deg)"
                      : i === 2
                      ? "translateY(-7px) rotate(-45deg)"
                      : "scaleX(0)"
                    : "none",
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        aria-hidden={!menuOpen}
        style={{
          maxHeight: menuOpen ? "320px" : "0",
          overflow: "hidden",
          transition: "max-height 350ms cubic-bezier(0.4, 0.0, 0.2, 1)",
          backgroundColor: "rgba(23, 43, 54, 0.98)",
          borderTop: menuOpen ? "1px solid rgba(217, 232, 226, 0.1)" : "none",
        }}
      >
        <nav aria-label="Mobile navigation" style={{ padding: "16px 24px 24px" }}>
          <ul role="list" style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "4px" }}>
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: "block",
                    padding: "12px 0",
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    fontSize: "1rem",
                    color: "#D9E8E2",
                    textDecoration: "none",
                    borderBottom: "1px solid rgba(217, 232, 226, 0.08)",
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li style={{ marginTop: "16px" }}>
              <a
                href="#pricing"
                className="btn-primary"
                onClick={() => setMenuOpen(false)}
                style={{
                  display: "block",
                  padding: "12px 24px",
                  borderRadius: "8px",
                  fontSize: "0.9rem",
                  textDecoration: "none",
                  textAlign: "center",
                }}
              >
                Get Started →
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
