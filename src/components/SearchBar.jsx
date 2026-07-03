import { useState } from "react";
import { FiSearch, FiMapPin } from "react-icons/fi";

const SUGGESTIONS = ["Karachi", "London", "New York", "Dubai", "Tokyo", "Paris"];

export const SearchBar = ({ onSearch, onLocation, loading }) => {
  const [input, setInput] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filtered = SUGGESTIONS.filter((s) =>
    s.toLowerCase().startsWith(input.toLowerCase()) && input.length > 0
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) { onSearch(input.trim()); setShowSuggestions(false); }
  };

  const pick = (city) => {
    setInput(city);
    onSearch(city);
    setShowSuggestions(false);
  };

  return (
    <div style={{ position: "relative", width: "100%", maxWidth: 540 }}>
      <form onSubmit={handleSubmit} style={{ display: "flex", gap: 10 }}>
        <div style={{ flex: 1, position: "relative" }}>
          <FiSearch style={{
            position: "absolute", left: 14, top: "50%",
            transform: "translateY(-50%)", color: "var(--muted)", fontSize: 16
          }} />
          <input
            value={input}
            onChange={(e) => { setInput(e.target.value); setShowSuggestions(true); }}
            onFocus={() => setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
            placeholder="Search city… e.g. Karachi"
            style={{
              width: "100%",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid var(--border)",
              borderRadius: 12,
              padding: "13px 16px 13px 42px",
              color: "#fff",
              fontSize: "0.9rem",
              fontFamily: "Inter, sans-serif",
              outline: "none",
              transition: "border-color 0.2s",
            }}
            onFocusCapture={(e) => (e.target.style.borderColor = "rgba(112,66,248,0.5)")}
            onBlurCapture={(e) => (e.target.style.borderColor = "rgba(112,66,248,0.2)")}
          />
          {showSuggestions && filtered.length > 0 && (
            <div style={{
              position: "absolute", top: "calc(100% + 6px)", left: 0, right: 0,
              background: "#1a2035", border: "1px solid var(--border)",
              borderRadius: 10, overflow: "hidden", zIndex: 10,
            }}>
              {filtered.map((s) => (
                <button key={s} onMouseDown={() => pick(s)} style={{
                  display: "block", width: "100%", textAlign: "left",
                  padding: "10px 16px", background: "transparent",
                  color: "var(--muted)", fontSize: "0.85rem",
                  border: "none", cursor: "pointer", fontFamily: "Inter, sans-serif",
                  transition: "background 0.15s",
                }}
                  onMouseEnter={(e) => (e.target.style.background = "rgba(112,66,248,0.15)")}
                  onMouseLeave={(e) => (e.target.style.background = "transparent")}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
        <button
          type="submit"
          disabled={loading}
          style={{
            background: "linear-gradient(135deg,#7042f8,#8b5cf6)",
            color: "#fff", border: "none", borderRadius: 12,
            padding: "0 22px", fontWeight: 600, fontSize: "0.88rem",
            cursor: "pointer", fontFamily: "Inter, sans-serif",
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? "..." : "Search"}
        </button>
        <button
          type="button"
          onClick={onLocation}
          disabled={loading}
          title="Use my location"
          style={{
            background: "rgba(56,189,248,0.1)",
            border: "1px solid rgba(56,189,248,0.3)",
            color: "#38bdf8", borderRadius: 12,
            padding: "0 14px", cursor: "pointer",
            display: "flex", alignItems: "center",
          }}
        >
          <FiMapPin size={17} />
        </button>
      </form>
    </div>
  );
};
