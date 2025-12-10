import { useEffect, useState } from "react";
import { User } from "../types/user";

interface Stats {
    userCount: number;
    favCount: number;
    sourceCount: number;
    lastRegistered?: string;
    lastRegisteredName?: string;
}

interface Source {
    id: number;
    name: string;
    url: string;
    owner?: {
        name: string;
        email: string;
    };
    enabled: boolean;
}

export default function AdminDashboard() {
    const [users, setUsers] = useState<User[]>([]);
    const [sources, setSources] = useState<Source[]>([]);
    const [stats, setStats] = useState<Stats | null>(null);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState<'users' | 'sources'>('users');

    useEffect(() => {
        loadData();
    }, []);

    async function loadData() {
        setLoading(true);
        try {
            const token = localStorage.getItem("token");
            const headers = { Authorization: `Bearer ${token}` };

            const rUsers = await fetch("http://localhost:4000/api/admin/users", { headers });
            const rStats = await fetch("http://localhost:4000/api/admin/stats", { headers });
            const rSources = await fetch("http://localhost:4000/api/admin/sources", { headers });

            if (rUsers.ok && rStats.ok && rSources.ok) {
                setUsers(await rUsers.json());
                setStats(await rStats.json());
                setSources(await rSources.json());
            } else {
                alert("Accès refusé ou erreur serveur");
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    }

    async function handleDeleteUser(id: number) {
        if (!confirm("Voulez-vous vraiment supprimer cet utilisateur et toutes ses données ?")) return;

        const token = localStorage.getItem("token");
        const r = await fetch(`http://localhost:4000/api/admin/users/${id}`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` }
        });

        if (r.ok) {
            alert("Utilisateur supprimé");
            loadData();
        } else {
            const body = await r.json().catch(() => ({}));
            alert(body.message || "Erreur");
        }
    }

    async function handleDeleteSource(id: number) {
        if (!confirm("Supprimer cette source ?")) return;
        const token = localStorage.getItem("token");
        const r = await fetch(`http://localhost:4000/api/admin/sources/${id}`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` }
        });

        if (r.ok) {
            loadData();
        } else {
            alert("Erreur lors de la suppression de la source");
        }
    }

    if (loading) return <div>Chargement de l'administration...</div>;

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '1rem' }}>
            <h2>Tableau de bord Administration</h2>

            {stats && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
                    <div className="card" style={{ padding: '1rem', textAlign: 'center', background: 'var(--bg-card)' }}>
                        <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.userCount}</div>
                        <div>Utilisateurs</div>
                    </div>
                    <div className="card" style={{ padding: '1rem', textAlign: 'center', background: 'var(--bg-card)' }}>
                        <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.favCount}</div>
                        <div>Favoris</div>
                    </div>
                    <div className="card" style={{ padding: '1rem', textAlign: 'center', background: 'var(--bg-card)' }}>
                        <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.sourceCount}</div>
                        <div>Sources</div>
                    </div>
                    <div className="card" style={{ padding: '1rem', textAlign: 'center', background: 'var(--bg-card)' }}>
                        <div style={{ fontSize: '0.9rem', fontWeight: 'bold', marginTop: '0.5rem' }}>
                            {stats.lastRegisteredName || '-'}
                        </div>
                        <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>
                            {stats.lastRegistered ? new Date(stats.lastRegistered).toLocaleDateString() : 'Aucun'}
                        </div>
                        <div style={{ fontSize: '0.8rem' }}>Dernier inscrit</div>
                    </div>
                </div>
            )}

            <div style={{ marginBottom: '1rem', display: 'flex', gap: '0.5rem' }}>
                <button
                    onClick={() => setTab('users')}
                    className={tab === 'users' ? '' : 'secondary'}
                >
                    Utilisateurs
                </button>
                <button
                    onClick={() => setTab('sources')}
                    className={tab === 'sources' ? '' : 'secondary'}
                >
                    Sources RSS
                </button>
            </div>

            {tab === 'users' && (
                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
                            <th style={{ padding: '0.5rem' }}>ID</th>
                            <th style={{ padding: '0.5rem' }}>Nom</th>
                            <th style={{ padding: '0.5rem' }}>Email</th>
                            <th style={{ padding: '0.5rem' }}>Rôle</th>
                            <th style={{ padding: '0.5rem' }}>Inscrit le</th>
                            <th style={{ padding: '0.5rem' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(u => (
                            <tr key={u.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '0.5rem' }}>{u.id}</td>
                                <td style={{ padding: '0.5rem' }}>{u.name}</td>
                                <td style={{ padding: '0.5rem' }}>{u.email}</td>
                                <td style={{ padding: '0.5rem' }}>
                                    <span style={{
                                        padding: '0.2rem 0.5rem',
                                        borderRadius: '4px',
                                        background: u.role === 'ADMIN' ? '#e11d48' : '#22c55e',
                                        color: 'white',
                                        fontSize: '0.8rem'
                                    }}>
                                        {u.role || 'USER'}
                                    </span>
                                </td>
                                <td style={{ padding: '0.5rem' }}>
                                    {(u as any).createdAt ? new Date((u as any).createdAt).toLocaleDateString() : '-'}
                                </td>
                                <td style={{ padding: '0.5rem' }}>
                                    {u.role !== 'ADMIN' && (
                                        <button
                                            onClick={() => handleDeleteUser(u.id)}
                                            style={{ background: '#ef4444', color: 'white', border: 'none', padding: '0.3rem 0.6rem', borderRadius: '4px', cursor: 'pointer' }}
                                        >
                                            Supprimer
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}

            {tab === 'sources' && (
                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
                            <th style={{ padding: '0.5rem' }}>Nom</th>
                            <th style={{ padding: '0.5rem' }}>URL</th>
                            <th style={{ padding: '0.5rem' }}>Propriétaire</th>
                            <th style={{ padding: '0.5rem' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sources.map(s => (
                            <tr key={s.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                <td style={{ padding: '0.5rem' }}>{s.name}</td>
                                <td style={{ padding: '0.5rem', maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                    <a href={s.url} target="_blank" rel="noreferrer" style={{ color: 'var(--color-text)' }}>{s.url}</a>
                                </td>
                                <td style={{ padding: '0.5rem' }}>
                                    {s.owner ? `${s.owner.name} (${s.owner.email})` : <i>Système</i>}
                                </td>
                                <td style={{ padding: '0.5rem' }}>
                                    <button
                                        onClick={() => handleDeleteSource(s.id)}
                                        style={{ background: '#ef4444', color: 'white', border: 'none', padding: '0.3rem 0.6rem', borderRadius: '4px', cursor: 'pointer' }}
                                    >
                                        Supprimer
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {sources.length === 0 && (
                            <tr><td colSpan={4} style={{ padding: '1rem', textAlign: 'center' }}>Aucune source trouvée.</td></tr>
                        )}
                    </tbody>
                </table>
            )}
        </div>
    );
}
