import { useState } from "react";
import { Download, Link, Music, Video } from "lucide-react";

export default function DownloadForm({ onSubmit, disabled }) {
  const [url, setUrl] = useState("");
  const [format, setFormat] = useState("mp4");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = url.trim();
    if (!trimmed) return;

    try {
      await onSubmit(trimmed, format);
      setUrl("");
    } catch {
      // Error handled by hook
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <div style={styles.inputRow}>
        <div style={styles.inputWrapper}>
          <Link size={18} style={styles.inputIcon} />
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Cole o link do TikTok aqui..."
            style={styles.input}
            disabled={disabled}
            required
          />
        </div>

        <div style={styles.formatToggle}>
          <button
            type="button"
            onClick={() => setFormat("mp4")}
            style={{
              ...styles.formatBtn,
              ...(format === "mp4" ? styles.formatBtnActive : {}),
            }}
          >
            <Video size={14} />
            MP4
          </button>
          <button
            type="button"
            onClick={() => setFormat("mp3")}
            style={{
              ...styles.formatBtn,
              ...(format === "mp3" ? styles.formatBtnActive : {}),
            }}
          >
            <Music size={14} />
            MP3
          </button>
        </div>

        <button type="submit" style={styles.submitBtn} disabled={disabled || !url.trim()}>
          <Download size={18} />
          Baixar
        </button>
      </div>
    </form>
  );
}

const styles = {
  form: {
    width: "100%",
  },
  inputRow: {
    display: "flex",
    gap: "12px",
    alignItems: "center",
    flexWrap: "wrap",
  },
  inputWrapper: {
    flex: 1,
    minWidth: "280px",
    position: "relative",
    display: "flex",
    alignItems: "center",
  },
  inputIcon: {
    position: "absolute",
    left: "14px",
    color: "var(--text-muted)",
    pointerEvents: "none",
  },
  input: {
    width: "100%",
    padding: "14px 14px 14px 44px",
    background: "var(--bg-card)",
    border: "1.5px solid var(--border)",
    borderRadius: "var(--radius)",
    color: "var(--text-primary)",
    fontSize: "15px",
    outline: "none",
    transition: "border-color 0.2s",
  },
  formatToggle: {
    display: "flex",
    gap: "4px",
    background: "var(--bg-card)",
    border: "1.5px solid var(--border)",
    borderRadius: "var(--radius)",
    padding: "4px",
  },
  formatBtn: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    padding: "8px 14px",
    background: "transparent",
    border: "none",
    borderRadius: "var(--radius-sm)",
    color: "var(--text-secondary)",
    fontSize: "13px",
    fontWeight: "500",
    transition: "all 0.2s",
    cursor: "pointer",
  },
  formatBtnActive: {
    background: "var(--accent)",
    color: "#fff",
  },
  submitBtn: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "14px 28px",
    background: "var(--accent)",
    border: "none",
    borderRadius: "var(--radius)",
    color: "#fff",
    fontSize: "15px",
    fontWeight: "600",
    transition: "all 0.2s",
    whiteSpace: "nowrap",
  },
};
