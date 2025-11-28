import { useEffect, useState } from "react";
import {
  getSources,
  createSource,
  updateSourceApi,
  deleteSourceApi
} from "../api";

interface Source {
  id: string;
  name: string;
  rssUrl: string;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function SourcesManager() {
  const [sources, setSources] = useState<Source[]>([]);
  const [name, setName] = useState("");
  const [rssUrl, setRssUrl] = useState("");
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    const data = await getSources();
    setSources(data.sources || []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !rssUrl) return;

    await createSource({ name, rssUrl, enabled: true });
    setName("");
    setRssUrl("");
    load();
  }

  async function toggleEnabled(src: Source) {
    await updateSourceApi(src.id, { enabled: !src.enabled });
    load();
  }

  async function handleDelete(id: string) {
    await deleteSourceApi(id);
    load();
  }

  return (
    <div>
      <h2>Sources</h2>
      <form onSubmit={handleAdd} style={{ marginBottom: "1rem" }}>
        <input
          type="text"
          placeholder="Nom de la source"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="URL du flux RSS"
          value={rssUrl}
          onChange={(e) => setRssUrl(e.target.value)}
        />
        <button type="submit">Ajouter</button>
      </form>

      {loading ? (
        <p>Chargement des sources…</p>
      ) : sources.length === 0 ? (
        <p>Aucune source configurée.</p>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            fontSize: "0.9rem"
          }}
        >
          <thead>
            <tr>
              <th style={{ textAlign: "left" }}>Nom</th>
              <th style={{ textAlign: "left" }}>Flux RSS</th>
              <th style={{ textAlign: "left" }}>Activé</th>
              <th style={{ textAlign: "left" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {sources.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.rssUrl}</td>
                <td>{s.enabled ? "Oui" : "Non"}</td>
                <td>
                  <button
                    type="button"
                    onClick={() => toggleEnabled(s)}
                    style={{ marginRight: "0.5rem" }}
                  >
                    {s.enabled ? "Désactiver" : "Activer"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(s.id)}
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
