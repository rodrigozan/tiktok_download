import { useState, useEffect, useCallback } from "react";
import { downloadService } from "../services/api";
import toast from "react-hot-toast";

export function useDownloads() {
  const [downloads, setDownloads] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDownloads = useCallback(async () => {
    try {
      const data = await downloadService.list();
      setDownloads(data);
    } catch (err) {
      console.error("Erro ao carregar downloads:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDownloads();
  }, [fetchDownloads]);

  // Poll for active downloads
  useEffect(() => {
    const hasActive = downloads.some(
      (d) => d.status === "pending" || d.status === "downloading"
    );
    if (!hasActive) return;

    const interval = setInterval(fetchDownloads, 2000);
    return () => clearInterval(interval);
  }, [downloads, fetchDownloads]);

  const addDownload = async (url, format) => {
    try {
      const download = await downloadService.create(url, format);
      setDownloads((prev) => [download, ...prev]);
      toast.success("Download iniciado!");
      return download;
    } catch (err) {
      const msg = err.response?.data?.detail || "Erro ao iniciar download";
      toast.error(msg);
      throw err;
    }
  };

  const removeDownload = async (id) => {
    try {
      await downloadService.delete(id);
      setDownloads((prev) => prev.filter((d) => d.id !== id));
      toast.success("Download removido");
    } catch (err) {
      toast.error("Erro ao remover download");
    }
  };

  return { downloads, loading, addDownload, removeDownload, refresh: fetchDownloads };
}
