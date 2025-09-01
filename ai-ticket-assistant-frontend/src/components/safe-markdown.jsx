// src/components/SafeMarkdown.jsx
import React from "react";
import ReactMarkdown from "react-markdown";

/**
 * SafeMarkdown ensures react-markdown always receives a plain string.
 * It also strips leading commas/whitespace and normalizes newlines.
 */
export default function SafeMarkdown({ children }) {
  // Accept children prop or nested children
  const raw = children ?? "";

  // Normalize types into a plain string
  let md = "";

  if (Array.isArray(raw)) {
    // join arrays safely, remove falsy items
    md = raw.filter(Boolean).join("\n");
  } else if (raw && typeof raw === "object") {
    // object -> stringify fallback
    try {
      md = JSON.stringify(raw, null, 2);
    } catch {
      md = String(raw);
    }
  } else {
    md = String(raw ?? "");
  }

  // Sanitize: remove leading commas/spaces/newlines that could break react-markdown
  md = md.replace(/^[\s,]+/, "").replace(/\r\n/g, "\n");

  // If empty, render nothing or a placeholder
  if (!md) return <div className="text-muted">No description</div>;

  // Pass the string explicitly as children prop to avoid JSX child array issues
  return <ReactMarkdown children={md} />;
}
