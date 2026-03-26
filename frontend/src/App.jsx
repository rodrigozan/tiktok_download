import { Toaster } from "react-hot-toast";
import { useDownloads } from "./hooks/useDownloads";
import DownloadForm from "./components/DownloadForm";
import DownloadList from "./components/DownloadList";
import { RefreshCw } from "lucide-react";

export default function App() {
  const { downloads, loading, addDownload, removeDownload, refresh } = useDownloads();

  const activeCount = downloads.filter(
    (d) => d.status === "pending" || d.status === "downloading"
  ).length;

  return (
    <div style={styles.app}>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#1a1a1a",
            color: "#fff",
            border: "1px solid #2a2a2a",
          },
        }}
      />

      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.logo}>
            <span style={styles.logoIcon}>▶</span>
            <span style={styles.logoText}>TikTok</span>
            <span style={styles.logoBold}>Downloader</span>
          </div>
          {activeCount > 0 && (
            <span style={styles.activeBadge}>
              {activeCount} em andamento
            </span>
          )}
        </div>
      </header>

      <main style={styles.main}>
        <section style={styles.hero}>
          <h1 style={styles.heroTitle}>Baixe vídeos do TikTok</h1>
          <p style={styles.heroSub}>
            Cole o link de qualquer vídeo ou post do TikTok e baixe em MP4 ou MP3
          </p>
        </section>

        <div style={styles.card}>
          <DownloadForm onSubmit={addDownload} />
        </div>

        <div style={styles.section}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>
              Downloads
              {downloads.length > 0 && (
                <span style={styles.count}>{downloads.length}</span>
              )}
            </h2>
            <button onClick={refresh} style={styles.refreshBtn} title="Atualizar">
              <RefreshCw size={15} />
              Atualizar
            </button>
          </div>

          {loading ? (
            <div style={styles.loadingWrapper}>
              <div style={styles.spinner} />
              <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>Carregando...</p>
            </div>
          ) : (
            <DownloadList downloads={downloads} onDelete={removeDownload} />
          )}
        </div>
      </main>

      <footer style={styles.footer}>
        <p>Use apenas para conteúdo com permissão de download.</p>
      </footer>
    </div>
  );
}

const styles = {
  app: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    borderBottom: "1px solid var(--border)",
    background: "var(--bg-secondary)",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  headerInner: {
    maxWidth: "860px",
    margin: "0 auto",
    padding: "16px 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "18px",
    fontWeight: "700",
  },
  logoIcon: {
    background: "var(--accent)",
    color: "#fff",
    width: "30px",
    height: "30px",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "14px",
  },
  logoText: {
    color: "var(--text-secondary)",
  },
  logoBold: {
    color: "var(--text-primary)",
  },
  activeBadge: {
    background: "#69c9d022",
    color: "var(--accent-secondary)",
    border: "1px solid #69c9d044",
    borderRadius: "999px",
    padding: "4px 12px",
    fontSize: "12px",
    fontWeight: "600",
  },
  main: {
    flex: 1,
    maxWidth: "860px",
    margin: "0 auto",
    padding: "40px 24px",
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: "32px",
  },
  hero: {
    textAlign: "center",
  },
  heroTitle: {
    fontSize: "36px",
    fontWeight: "800",
    background: "linear-gradient(135deg, #fff 0%, #fe2c55 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    marginBottom: "12px",
  },
  heroSub: {
    fontSize: "16px",
    color: "var(--text-secondary)",
  },
  card: {
    background: "var(--bg-secondary)",
    border: "1.5px solid var(--border)",
    borderRadius: "var(--radius)",
    padding: "24px",
  },
  section: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  sectionHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontSize: "18px",
    fontWeight: "700",
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  count: {
    background: "var(--bg-card)",
    border: "1px solid var(--border)",
    borderRadius: "999px",
    padding: "1px 8px",
    fontSize: "12px",
    fontWeight: "600",
    color: "var(--text-muted)",
  },
  refreshBtn: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "7px 14px",
    background: "transparent",
    border: "1.5px solid var(--border)",
    borderRadius: "var(--radius-sm)",
    color: "var(--text-secondary)",
    fontSize: "13px",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  loadingWrapper: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "12px",
    padding: "40px",
  },
  spinner: {
    width: "32px",
    height: "32px",
    border: "3px solid var(--border)",
    borderTop: "3px solid var(--accent)",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
  },
  footer: {
    borderTop: "1px solid var(--border)",
    textAlign: "center",
    padding: "20px",
    fontSize: "12px",
    color: "var(--text-muted)",
  },
};
