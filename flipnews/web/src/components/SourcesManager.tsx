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
  const [category, setCategory] = useState("");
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

    await createSource({ name, rssUrl, category: category || "Général", enabled: true });
    setName("");
    setRssUrl("");
    setCategory("");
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

  function handleExportCsv() {
    const header = "name,url\n";
    const rows = sources.map(s => `"${s.name.replace(/"/g, '""')}","${s.rssUrl.replace(/"/g, '""')}"`).join("\n");
    const csvContent = "data:text/csv;charset=utf-8," + encodeURIComponent(header + rows);
    const link = document.createElement("a");
    link.setAttribute("href", csvContent);
    link.setAttribute("download", "sources.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function handleImportCsv(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const text = event.target?.result as string;
      const lines = text.split('\n').filter(l => l.trim().length > 0);
      let count = 0;
      // Skip header if present
      const start = lines[0].toLowerCase().startsWith("name,url") ? 1 : 0;

      for (let i = start; i < lines.length; i++) {
        // Very basic CSV parsing (handle quotes ?)
        // Assuming "Name","URL" or Name,URL
        /* Regex simple pour CSV: 
           Soit "...", soit non-virgule
        */
        const match = lines[i].match(/(?:^|,)("(?:[^"]|"")*"|[^,]*)/g);
        if (match && match.length >= 2) {
          let name = match[0].replace(/^,/, '').trim();
          let url = match[1].replace(/^,/, '').trim();

          // Unquote
          if (name.startsWith('"') && name.endsWith('"')) name = name.slice(1, -1).replace(/""/g, '"');
          if (url.startsWith('"') && url.endsWith('"')) url = url.slice(1, -1).replace(/""/g, '"');

          if (name && url) {
            await createSource({ name, rssUrl: url, enabled: true });
            count++;
          }
        }
      }
      alert(`${count} sources importées !`);
      load();
    };
    reader.readAsText(file);
  }

  // Sort by category then name
  const grouped: Record<string, Source[]> = {};
  sources.forEach(s => {
    const cat = (s as any).category || "Général";
    if (!grouped[cat]) grouped[cat] = [];
    grouped[cat].push(s);
  });

  const sortedCategories = Object.keys(grouped).sort();

  return (
    <div>
      <h2>Sources</h2>
      <div style={{ marginBottom: "1rem", display: "flex", gap: "1rem" }}>
        <button onClick={handleExportCsv}>Exporter CSV</button>
        <button onClick={() => document.getElementById('import-src-csv')?.click()}>Importer CSV</button>
        <input type="file" id="import-src-csv" style={{ display: 'none' }} accept=".csv" onChange={handleImportCsv} />
      </div>

      <form onSubmit={handleAdd} style={{ marginBottom: "1rem", display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Nom de la source"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="URL du flux RSS"
          value={rssUrl}
          onChange={(e) => setRssUrl(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Catégorie (ex: Tech, Sport)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          list="categories-list"
        />
        <datalist id="categories-list">
          {sortedCategories.map(c => <option key={c} value={c} />)}
        </datalist>
        <button type="submit">Ajouter</button>
      </form>

      {loading ? (
        <p>Chargement des sources…</p>
      ) : sources.length === 0 ? (
        <p>Aucune source configurée.</p>
      ) : (
        <div>
          {sortedCategories.map(cat => (
            <div key={cat} style={{ marginBottom: '2rem' }}>
              <h3 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginBottom: '0.5rem' }}>{cat}</h3>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.9rem" }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: "left", width: '30%' }}>Nom</th>
                    <th style={{ textAlign: "left", width: '40%' }}>Flux RSS</th>
                    <th style={{ textAlign: "left", width: '10%' }}>Activé</th>
                    <th style={{ textAlign: "left", width: '20%' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {grouped[cat].map(s => (
                    <tr key={s.id} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '0.5rem' }}>{s.name}</td>
                      <td style={{ padding: '0.5rem', maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {s.rssUrl}
                      </td>
                      <td style={{ padding: '0.5rem' }}>{s.enabled ? "Oui" : "Non"}</td>
                      <td style={{ padding: '0.5rem' }}>
                        <button
                          type="button"
                          onClick={() => toggleEnabled(s)}
                          style={{ marginRight: "0.5rem" }}
                          className="secondary"
                        >
                          {s.enabled ? "Désactiver" : "Activer"}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(s.id)}
                          style={{ background: '#ef4444', color: 'white', border: 'none' }}
                        >
                          ×
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
