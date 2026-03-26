import { useState } from "react";
import { Trash2, ExternalLink, FileDown, Clock, User, FileText } from "lucide-react";
import StatusBadge from "./StatusBadge";
import { downloadService } from "../services/api";

function formatBytes(bytes) {
  if (!bytes) return null;
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 ** 3) return `${(bytes / 1024 ** 2).toFixed(1)} MB`;
  return `${(bytes / 1024 ** 3).toFixed(2)} GB`;
}

function formatDuration(secs) {
  if (!secs) return null;
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function formatDate(iso) {
  if (!iso) return "";
  return new Date(iso).toLocaleString("pt-BR");
}

export default function DownloadCard({ download, onDelete }) {
  const [hovered, setHovered] = useState(false);

  const fileSize = formatBytes(download.file_size);
  const duration = formatDuration(download.duration);
  const isReady = download.status === "completed";
  const isFailed = download.status === "failed";

  return (
    <div
      style={{ ...styles.card, ...(hovered ? styles.cardHover : {}) }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {download.thumbnail && (
        <div style={styles.thumbWrapper}>
          <img
            src={download.thumbnail}
            alt={download.title || "Thumbnail"}
            style={styles.thumb}
            onError={(e) => (e.target.style.display = "none")}
          />
          {duration && <span style={styles.duration}>{duration}</span>}
        </div>
      )}

      <div style={styles.content}>
        <div style={styles.header}>
          <StatusBadge status={download.status} />
          <span style={styles.format}>.{download.format || "mp4"}</span>
        </div>

        {download.title && (
          <h3 style={styles.title}>{download.title}</h3>
        )}

        <div style={styles.meta}>
          {download.author && (
            <span style={styles.metaItem}>
              <User size={12} />
              {download.author}
            </span>
          )}
          {fileSize && (
            <span style={styles.metaItem}>
              <FileText size={12} />
              {fileSize}
            </span>
          )}
          <span style={styles.metaItem}>
            <Clock size={12} />
            {formatDate(download.created_at)}
          </span>
        </div>

        {isFailed && download.error_message && (
          <p style={styles.error}>{download.error_message}</p>
        )}

        <div style={styles.urlRow}>
          <a
            href={download.url}
            target="_blank"
            rel="noopener noreferrer"
            style={styles.urlLink}
          >
            <ExternalLink size={12} />
            Ver original
          </a>
        </div>

        <div style={styles.actions}>
          {isReady && (
            <a
              href={downloadService.getFileUrl(download.id)}
              download
              style={styles.downloadBtn}
            >
              <FileDown size={16} />
              Baixar arquivo
            </a>
          )}
          <button
            onClick={() => onDelete(download.id)}
            style={styles.deleteBtn}
            title="Remover"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    display: "flex",
    gap: "16px",
    background: "var(--bg-card)",
    border: "1.5px solid var(--border)",
    borderRadius: "var(--radius)",
    padding: "16px",
    transition: "all 0.2s",
  },
  cardHover: {
    borderColor: "#333",
    background: "var(--bg-card-hover)",
  },
  thumbWrapper: {
    position: "relative",
    flexShrink: 0,
  },
  thumb: {
    width: "120px",
    height: "90px",
    objectFit: "cover",
    borderRadius: "var(--radius-sm)",
    display: "block",
  },
  duration: {
    position: "absolute",
    bottom: "4px",
    right: "4px",
    background: "rgba(0,0,0,0.85)",
    color: "#fff",
    fontSize: "11px",
    fontWeight: "600",
    padding: "1px 5px",
    borderRadius: "4px",
  },
  content: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    minWidth: 0,
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  format: {
    fontSize: "11px",
    color: "var(--text-muted)",
    background: "var(--bg-secondary)",
    padding: "2px 6px",
    borderRadius: "4px",
    fontFamily: "monospace",
  },
  title: {
    fontSize: "15px",
    fontWeight: "600",
    color: "var(--text-primary)",
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  meta: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
  },
  metaItem: {
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
    fontSize: "12px",
    color: "var(--text-muted)",
  },
  error: {
    fontSize: "13px",
    color: "var(--error)",
    background: "#ef444415",
    padding: "6px 10px",
    borderRadius: "var(--radius-sm)",
    border: "1px solid #ef444430",
  },
  urlRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  urlLink: {
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
    fontSize: "12px",
    color: "var(--text-muted)",
  },
  actions: {
    display: "flex",
    gap: "8px",
    marginTop: "auto",
    paddingTop: "4px",
  },
  downloadBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "8px 16px",
    background: "var(--accent)",
    color: "#fff",
    borderRadius: "var(--radius-sm)",
    fontSize: "13px",
    fontWeight: "600",
    textDecoration: "none",
    transition: "background 0.2s",
  },
  deleteBtn: {
    display: "inline-flex",
    alignItems: "center",
    padding: "8px",
    background: "transparent",
    border: "1.5px solid var(--border)",
    borderRadius: "var(--radius-sm)",
    color: "var(--text-muted)",
    transition: "all 0.2s",
  },
};
