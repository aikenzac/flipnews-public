import { useEffect, useState } from "react";
import { getFavorites, deleteFavorite, addFavorite } from "../api";

interface Favorite {
    id: number;
    title: string;
    url: string;
    imageUrl?: string;
    sourceName?: string;
    publishedAt?: string;
}

export default function FavoritesList() {
    const [favorites, setFavorites] = useState<Favorite[]>([]);
    const [loading, setLoading] = useState(false);

    async function load() {
        setLoading(true);
        try {
            const data = await getFavorites();
            setFavorites(data || []);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        load();
    }, []);

    async function remove(id: number) {
        if (!confirm("Supprimer ce favori ?")) return;
        await deleteFavorite(id);
        load();
    }

    function handleExport() {
        const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(favorites, null, 2));
        const downloadAnchorNode = document.createElement('a');
        downloadAnchorNode.setAttribute("href", dataStr);
        downloadAnchorNode.setAttribute("download", "favorites.json");
        document.body.appendChild(downloadAnchorNode);
        downloadAnchorNode.click();
        downloadAnchorNode.remove();
    }

    function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = async (event) => {
            try {
                const json = JSON.parse(event.target?.result as string);
                if (Array.isArray(json)) {
                    let count = 0;
                    // The original instruction had a dynamic import here, but addFavorite is already imported above.
                    // Keeping it consistent with the provided snippet, but noting the redundancy.
                    // const { addFavorite } = await import("../api"); 
                    for (const item of json) {
                        if (item.title && item.url) {
                            await addFavorite({
                                title: item.title,
                                url: item.url,
                                imageUrl: item.imageUrl,
                                sourceName: item.sourceName,
                                publishedAt: item.publishedAt
                            });
                            count++;
                        }
                    }
                    alert(`${count} favoris importés !`);
                    load();
                } else {
                    alert("Format JSON invalide (doit être un tableau)");
                }
            } catch (err) {
                console.error(err);
                alert("Erreur lors de l'import");
            }
        };
        reader.readAsText(file);
    }

    if (loading) return <p>Chargement des favoris...</p>;

    if (favorites.length === 0) {
        return (
            <div>
                <p>Aucun favori pour le moment.</p>
                <div style={{ marginTop: "1rem" }}>
                    <button onClick={() => document.getElementById('import-fav')?.click()}>Importer JSON</button>
                    <input type="file" id="import-fav" style={{ display: 'none' }} accept=".json" onChange={handleImport} />
                </div>
            </div>
        );
    }

    return (
        <div>
            <div style={{ marginBottom: "1rem", display: "flex", gap: "1rem" }}>
                <button onClick={handleExport}>Exporter JSON</button>
                <button onClick={() => document.getElementById('import-fav')?.click()}>Importer JSON</button>
                <input type="file" id="import-fav" style={{ display: 'none' }} accept=".json" onChange={handleImport} />
            </div>
            <div className="news-list">
                {favorites.map((fav) => (
                    <article key={fav.id} className="news-card">
                        {fav.imageUrl && (
                            <img src={fav.imageUrl} alt={fav.title} loading="lazy" />
                        )}
                        <h3>{fav.title}</h3>
                        <div className="news-meta">
                            <span>{fav.sourceName}</span>
                            {fav.publishedAt && (
                                <>
                                    {" · "}
                                    <span>
                                        {new Date(fav.publishedAt).toLocaleString("fr-FR")}
                                    </span>
                                </>
                            )}
                        </div>
                        <div style={{ marginTop: "0.5rem", display: "flex", gap: "0.5rem" }}>
                            <a href={fav.url} target="_blank" rel="noreferrer" className="read-more">
                                Lire l'article
                            </a>
                            <button
                                onClick={() => remove(fav.id)}
                                style={{ background: "#ef4444", color: "white", border: "none", padding: "0.25rem 0.5rem", borderRadius: "4px", cursor: "pointer" }}
                            >
                                Supprimer
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}
