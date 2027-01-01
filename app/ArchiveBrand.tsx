export default function ArchiveBrand({ compact = false, label = "ARCHIVE" }: {
  compact?: boolean;
  label?: "ARCHIVE" | "MOUNTAINS";
}) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: compact ? 8 : 12, color: "#c4a882" }}>
      <svg viewBox="0 0 48 38" width={compact ? 32 : 44} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="28" cy="7" r="3.4" fill="currentColor" stroke="none" />
        <path d="M2 33 15 8l14 25M8 33l7-14 8 14M18 33l14-19 13 19M24 33l8-10 7 10" />
      </svg>
      <div style={{ fontSize: compact ? 15 : 18, fontWeight: 600, color: "#f0ece4", letterSpacing: "0.17em", lineHeight: 1.2 }}>
        MATT
        <div style={{ fontSize: 9, color: "#c4a882", letterSpacing: "0.23em", marginTop: 3 }}>{label}</div>
      </div>
    </div>
  );
}
