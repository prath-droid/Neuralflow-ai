"use client";

interface AccordionItem {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  openIndex: number | null;
  onToggle: (index: number) => void;
}

export default function Accordion({ items, openIndex, onToggle }: AccordionProps) {
  return (
    <div
      role="list"
      aria-label="Platform features"
      style={{ display: "flex", flexDirection: "column", gap: "8px" }}
    >
      {items.map((item, index) => {
        const isOpen = openIndex === index;

        return (
          <article
            key={item.id}
            role="listitem"
            style={{
              background: "rgba(17, 76, 90, 0.3)",
              border: `1px solid ${isOpen ? "rgba(255, 153, 50, 0.4)" : "rgba(217, 232, 226, 0.1)"}`,
              borderRadius: "12px",
              overflow: "hidden",
              transition: "border-color 200ms cubic-bezier(0.0, 0.0, 0.2, 1)",
            }}
          >
            {/* Trigger */}
            <button
              aria-expanded={isOpen}
              aria-controls={`accordion-panel-${item.id}`}
              id={`accordion-trigger-${item.id}`}
              onClick={() => onToggle(index)}
              style={{
                width: "100%",
                minHeight: "56px",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "16px 20px",
                display: "flex",
                alignItems: "center",
                gap: "14px",
                textAlign: "left",
              }}
            >
              {/* Icon */}
              <div
                aria-hidden="true"
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "10px",
                  background: isOpen
                    ? "rgba(255, 153, 50, 0.2)"
                    : "rgba(255, 153, 50, 0.08)",
                  border: `1px solid ${isOpen ? "rgba(255, 153, 50, 0.4)" : "rgba(255, 153, 50, 0.15)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  transition: "background 200ms ease-out, border-color 200ms ease-out",
                }}
              >
                {item.icon}
              </div>

              <span
                style={{
                  flex: 1,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  color: isOpen ? "#FFC801" : "#F1F6F4",
                  lineHeight: 1.3,
                  transition: "color 200ms ease-out",
                }}
              >
                {item.title}
              </span>

              {/* Chevron */}
              <svg
                className={`accordion-chevron ${isOpen ? "open" : ""}`}
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
                style={{ flexShrink: 0 }}
              >
                <path
                  d="M4.5 6.75L9 11.25L13.5 6.75"
                  stroke={isOpen ? "#FF9932" : "#D9E8E2"}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ transition: "stroke 200ms ease-out" }}
                />
              </svg>
            </button>

            {/* Panel */}
            <div
              id={`accordion-panel-${item.id}`}
              role="region"
              aria-labelledby={`accordion-trigger-${item.id}`}
              className={`accordion-content ${isOpen ? "open" : ""}`}
            >
              <div
                style={{
                  padding: "0 20px 20px 74px",
                  fontFamily: "'Inter', sans-serif",
                  fontWeight: 400,
                  fontSize: "0.875rem",
                  color: "#D9E8E2",
                  opacity: 0.8,
                  lineHeight: 1.7,
                }}
              >
                {item.description}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
