import { useState } from "react";
import DownloadCard from "./DownloadCard";
import { Filter } from "lucide-react";

const FILTERS = [
  { value: "all", label: "Todos" },
  { value: "downloading", label: "Baixando" },
  { value: "completed", label: "Concluídos" },
  { value: "failed", label: "Falhos" },
];

export default function DownloadList({ downloads, onDelete }) {
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all"
    ? downloads
    : downloads.filter((d) => d.status === filter);

  if (downloads.length === 0) {
    return (
      <div style={styles.empty}>
        <div style={styles.emptyIcon}>📥</div>
        <p style={styles.emptyTitle}>Nenhum download ainda</p>
        <p style={styles.emptyText}>Cole um link do TikTok acima para começar</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.toolbar}>
        <div style={styles.filterGroup}>
          <Filter size={14} style={{ color: "var(--text-muted)" }} />
          {FILTERS.map((f) => {
            const count = f.value === "all"
              ? downloads.length
              : downloads.filter((d) => d.status === f.value).length;
            if (count === 0 && f.value !== "all") return null;
            return (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                style={{
                  ...styles.filterBtn,
                  ...(filter === f.value ? styles.filterBtnActive : {}),
                }}
              >
                {f.label}
                <span style={styles.filterCount}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div style={styles.list}>
        {filtered.map((d) => (
          <DownloadCard key={d.id} download={d} onDelete={onDelete} />
        ))}
        {filtered.length === 0 && (
          <p style={styles.noResults}>Nenhum item nessa categoria</p>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  toolbar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  filterGroup: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  filterBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "6px 12px",
    background: "var(--bg-card)",
    border: "1.5px solid var(--border)",
    borderRadius: "999px",
    color: "var(--text-secondary)",
    fontSize: "13px",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  filterBtnActive: {
    background: "var(--accent)",
    borderColor: "var(--accent)",
    color: "#fff",
  },
  filterCount: {
    fontSize: "11px",
    opacity: 0.75,
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  empty: {
    textAlign: "center",
    padding: "60px 20px",
    color: "var(--text-muted)",
  },
  emptyIcon: {
    fontSize: "48px",
    marginBottom: "16px",
  },
  emptyTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "var(--text-secondary)",
    marginBottom: "8px",
  },
  emptyText: {
    fontSize: "14px",
  },
  noResults: {
    textAlign: "center",
    padding: "30px",
    color: "var(--text-muted)",
    fontSize: "14px",
  },
};
