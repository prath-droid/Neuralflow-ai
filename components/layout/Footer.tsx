"use client";

const footerLinks = {
  Product: ["Features", "Pricing", "Changelog", "Roadmap", "Status"],
  Developers: ["Documentation", "API Reference", "SDKs", "Integrations", "CLI"],
  Company: ["About", "Blog", "Careers", "Press", "Contact"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "DPA"],
};

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      style={{
        borderTop: "1px solid rgba(217, 232, 226, 0.08)",
        padding: "64px 24px 40px",
        background: "rgba(17, 43, 54, 0.5)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Top row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr repeat(4, auto)",
            gap: "48px",
            marginBottom: "56px",
            flexWrap: "wrap",
          }}
          className="footer-grid"
        >
          {/* Brand col */}
          <div>
            <a
              href="#"
              aria-label="NeuralFlow AI — Home"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                textDecoration: "none",
                marginBottom: "16px",
              }}
            >
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect width="32" height="32" rx="8" fill="#FF9932" />
                <path d="M8 16C8 11.582 11.582 8 16 8C20.418 8 24 11.582 24 16" stroke="#172B36" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M24 16C24 20.418 20.418 24 16 24C11.582 24 8 20.418 8 16" stroke="#FFC801" strokeWidth="2.5" strokeLinecap="round" />
                <circle cx="16" cy="16" r="3" fill="#172B36" />
              </svg>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: 700,
                  fontSize: "1rem",
                  color: "#F1F6F4",
                }}
              >
                Neural<span style={{ color: "#FF9932" }}>Flow</span>
              </span>
            </a>

            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.85rem",
                color: "#D9E8E2",
                opacity: 0.55,
                lineHeight: 1.7,
                maxWidth: "240px",
              }}
            >
              Intelligent data automation for teams that move at the speed of AI.
            </p>
          </div>

          {/* Link cols */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <nav key={category} aria-label={`${category} links`}>
              <h3
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: 700,
                  fontSize: "0.7rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#D9E8E2",
                  opacity: 0.5,
                  marginBottom: "16px",
                }}
              >
                {category}
              </h3>
              <ul
                role="list"
                style={{
                  listStyle: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "0.875rem",
                        color: "#D9E8E2",
                        opacity: 0.65,
                        textDecoration: "none",
                        transition: "opacity 150ms ease-out, color 150ms ease-out",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLAnchorElement).style.opacity = "1";
                        (e.currentTarget as HTMLAnchorElement).style.color = "#FF9932";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLAnchorElement).style.opacity = "0.65";
                        (e.currentTarget as HTMLAnchorElement).style.color = "#D9E8E2";
                      }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "24px",
            borderTop: "1px solid rgba(217, 232, 226, 0.06)",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.8rem",
              color: "#D9E8E2",
              opacity: 0.4,
            }}
          >
            © {new Date().getFullYear()} NeuralFlow AI, Inc. All rights reserved.
          </p>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.7rem",
              color: "#D9E8E2",
              opacity: 0.35,
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#22c55e",
                display: "inline-block",
                marginRight: "4px",
              }}
              aria-hidden="true"
            />
            All systems operational
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 32px !important;
          }
          .footer-grid > div:first-child {
            grid-column: 1 / -1;
          }
        }
      `}</style>
    </footer>
  );
}
