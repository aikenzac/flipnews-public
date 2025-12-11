import { useEffect, useState } from "react";
import { Theme } from "../types/user";

// Default colors (Light)
const DEFAULT_COLORS = {
    bg: "#f3f4f6",
    bgCard: "#ffffff",
    bgHeader: "#ffffff",
    text: "#111827",
    primary: "#111827",
    primaryContrast: "#ffffff"
};

const PRESETS = [
    {
        name: "Moderne (Dark)",
        colors: {
            bg: "#0f172a",
            bgCard: "#1e293b",
            bgHeader: "#0f172a",
            text: "#f1f5f9",
            primary: "#3b82f6",
            primaryContrast: "#ffffff"
        }
    },
    {
        name: "Années 80 (Synthwave)",
        colors: {
            bg: "#2a0a2e", // Deep purple
            bgCard: "#4c1d95", // Violet
            bgHeader: "#4c1d95",
            text: "#fae8ff", // Pinkish white
            primary: "#e879f9", // Neon pink
            primaryContrast: "#2a0a2e"
        }
    },
    {
        name: "Forêt (Nature)",
        colors: {
            bg: "#14532d",
            bgCard: "#f0fdf4",
            bgHeader: "#166534",
            text: "#064e3b",
            primary: "#15803d",
            primaryContrast: "#ffffff"
        }
    },
    {
        name: "Cyberpunk",
        colors: {
            bg: "#000000",
            bgCard: "#111111",
            bgHeader: "#000000",
            text: "#facc15", // Yellow
            primary: "#06b6d4", // Cyan
            primaryContrast: "#000000"
        }
    }
];

export default function ThemeEditor() {
    const [themes, setThemes] = useState<Theme[]>([]);
    const [name, setName] = useState("Mon Thème");
    const [colors, setColors] = useState(DEFAULT_COLORS);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadThemes();
    }, []);

    async function loadThemes() {
        const token = localStorage.getItem("token");
        const r = await fetch("http://localhost:4000/api/themes", {
            headers: { Authorization: `Bearer ${token}` }
        });
        if (r.ok) {
            setThemes(await r.json());
        }
    }

    async function saveTheme() {
        if (!name) return alert("Donnez un nom au thème.");
        setLoading(true);
        const token = localStorage.getItem("token");
        const r = await fetch("http://localhost:4000/api/themes", {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({ name, colors })
        });
        setLoading(false);
        if (r.ok) {
            alert("Thème sauvegardé !");
            loadThemes();
        } else {
            alert("Erreur sauvegarde.");
        }
    }

    async function deleteTheme(id: number) {
        if (!confirm("Supprimer ce thème ?")) return;
        const token = localStorage.getItem("token");
        await fetch(`http://localhost:4000/api/themes/${id}`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` }
        });
        loadThemes();
    }

    function applyTheme(c: any) {
        const root = document.documentElement;
        // Reset data-theme to avoid conflict with defaults
        root.removeAttribute("data-theme");

        root.style.setProperty("--bg", c.bg);
        root.style.setProperty("--bg-card", c.bgCard);
        root.style.setProperty("--bg-header", c.bgHeader);
        root.style.setProperty("--text", c.text);
        root.style.setProperty("--primary", c.primary);
        root.style.setProperty("--primary-contrast", c.primaryContrast);

        // Auto-generate border and muted based on text/bg roughly (simplified)
        root.style.setProperty("--border", c.primary + "40"); // 25% opacity
        root.style.setProperty("--text-muted", c.text + "99"); // 60% opacity
    }

    function loadPreset(p: any) {
        setColors(p.colors);
        setName(p.name);
        applyTheme(p.colors);
    }

    return (
        <div style={{ padding: '1.5rem', background: 'var(--bg-card)', borderRadius: '12px', border: '1px solid var(--border)', boxShadow: 'var(--shadow-soft)' }}>
            <h3 style={{ marginTop: 0 }}>Personnaliser le Thème</h3>

            <div style={{ marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>Thèmes Prédéfinis :</span>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {PRESETS.map((p, i) => (
                        <button key={i} className="secondary" onClick={() => loadPreset(p)}>
                            {p.name}
                        </button>
                    ))}
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
                <div>
                    <label style={{ fontSize: '0.8rem', display: 'block', marginBottom: '0.3rem' }}>Fond Page</label>
                    <input type="color" value={colors.bg} onChange={e => setColors({ ...colors, bg: e.target.value })} style={{ width: '100%', height: '40px', cursor: 'pointer' }} />
                </div>
                <div>
                    <label style={{ fontSize: '0.8rem', display: 'block', marginBottom: '0.3rem' }}>Fond Carte</label>
                    <input type="color" value={colors.bgCard} onChange={e => setColors({ ...colors, bgCard: e.target.value })} style={{ width: '100%', height: '40px', cursor: 'pointer' }} />
                </div>
                <div>
                    <label style={{ fontSize: '0.8rem', display: 'block', marginBottom: '0.3rem' }}>Fond Header</label>
                    <input type="color" value={colors.bgHeader} onChange={e => setColors({ ...colors, bgHeader: e.target.value })} style={{ width: '100%', height: '40px', cursor: 'pointer' }} />
                </div>
                <div>
                    <label style={{ fontSize: '0.8rem', display: 'block', marginBottom: '0.3rem' }}>Texte Principal</label>
                    <input type="color" value={colors.text} onChange={e => setColors({ ...colors, text: e.target.value })} style={{ width: '100%', height: '40px', cursor: 'pointer' }} />
                </div>
                <div>
                    <label style={{ fontSize: '0.8rem', display: 'block', marginBottom: '0.3rem' }}>Couleur Primaire</label>
                    <input type="color" value={colors.primary} onChange={e => setColors({ ...colors, primary: e.target.value })} style={{ width: '100%', height: '40px', cursor: 'pointer' }} />
                </div>
                <div>
                    <label style={{ fontSize: '0.8rem', display: 'block', marginBottom: '0.3rem' }}>Texte sur Primaire</label>
                    <input type="color" value={colors.primaryContrast} onChange={e => setColors({ ...colors, primaryContrast: e.target.value })} style={{ width: '100%', height: '40px', cursor: 'pointer' }} />
                </div>
            </div>

            <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem', alignItems: 'flex-end' }}>
                <div style={{ flex: 1 }}>
                    <label style={{ fontSize: '0.8rem', display: 'block', marginBottom: '0.3rem' }}>Nom de votre configuration</label>
                    <input
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        style={{ width: '100%' }}
                    />
                </div>
                <button onClick={saveTheme} disabled={loading} style={{ height: '38px', minWidth: '100px' }}>
                    Sauvegarder
                </button>
            </div>

            <button onClick={() => applyTheme(colors)} className="secondary" style={{ width: '100%', padding: '0.75rem', fontWeight: 600 }}>
                Appliquer et Tester maintenant
            </button>

            {themes.length > 0 && (
                <>
                    <h4 style={{ marginTop: '2rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>Mes Thèmes Sauvegardés</h4>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        {themes.map(t => {
                            let c;
                            try { c = typeof t.colors === 'string' ? JSON.parse(t.colors) : t.colors; } catch { return null; }

                            return (
                                <li key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', borderBottom: '1px solid var(--border)', background: 'rgba(0,0,0,0.02)', marginBottom: '0.5rem', borderRadius: '6px' }}>
                                    <span style={{ fontWeight: 500 }}>{t.name}</span>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button className="secondary" onClick={() => { setColors(c); applyTheme(c); setName(t.name); }}>Charger</button>
                                        <button style={{ background: '#ef4444', color: 'white', border: 'none', width: '30px', padding: 0, display: 'grid', placeContent: 'center' }} onClick={() => deleteTheme(t.id)}>×</button>
                                    </div>

                                </li>
                            );
                        })}
                    </ul>
                </>
            )}
        </div>
    );
}
