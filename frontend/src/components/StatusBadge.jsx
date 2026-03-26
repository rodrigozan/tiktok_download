import { Clock, Download, CheckCircle, XCircle } from "lucide-react";

const STATUS_CONFIG = {
  pending: { label: "Aguardando", color: "#f59e0b", Icon: Clock },
  downloading: { label: "Baixando", color: "#69c9d0", Icon: Download },
  completed: { label: "Concluído", color: "#22c55e", Icon: CheckCircle },
  failed: { label: "Falhou", color: "#ef4444", Icon: XCircle },
};

export default function StatusBadge({ status }) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.pending;
  const { label, color, Icon } = config;

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "5px",
        padding: "3px 10px",
        borderRadius: "999px",
        fontSize: "12px",
        fontWeight: "600",
        background: `${color}22`,
        color: color,
        border: `1px solid ${color}44`,
      }}
    >
      {status === "downloading" ? (
        <span style={spinStyle}>
          <Icon size={12} />
        </span>
      ) : (
        <Icon size={12} />
      )}
      {label}
    </span>
  );
}

const spinStyle = {
  display: "inline-flex",
  animation: "spin 1s linear infinite",
};

// Inject keyframes once
if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = `@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`;
  document.head.appendChild(style);
}
