import { useState, useRef } from "react";
import { User } from "../types/user";
import { updateProfile, uploadAvatar, deleteAccount } from "../api";
import ThemeToggle from "./ThemeToggle";

interface Props {
    user: User;
    onUserChange: (user: User) => void;
    onLogout: () => void;
    currentView: string;
    setView: (view: any) => void;
}

export default function Sidebar({
    user,
    onUserChange,
    onLogout,
    currentView,
    setView
}: Props) {
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState(user.name);
    const [email, setEmail] = useState(user.email);
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    // Initials for avatar fallback
    const initials = user.name
        .split(" ")
        .map((p) => p[0])
        .join("")
        .slice(0, 2)
        .toUpperCase();

    async function handleSave(e: React.FormEvent) {
        e.preventDefault();
        setLoading(true);

        const payload: {
            name?: string;
            email?: string;
            currentPassword?: string;
            newPassword?: string;
        } = {};

        if (name !== user.name) payload.name = name;
        if (email !== user.email) payload.email = email;
        if (newPassword) {
            payload.currentPassword = currentPassword;
            payload.newPassword = newPassword;
        }

        try {
            const res = await updateProfile(String(user.id), payload);
            if (res.message) {
                alert(res.message);
            }
            if (res.user) {
                onUserChange(res.user);
                setCurrentPassword("");
                setNewPassword("");
                setIsEditing(false);
            }
        } catch (err) {
            console.error(err);
            alert("Erreur lors de la mise à jour du profil");
        } finally {
            setLoading(false);
        }
    }

    async function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;

        setLoading(true);
        try {
            const res = await uploadAvatar(String(user.id), file);
            if (res.message) {
                alert(res.message);
            }
            if (res.user) {
                onUserChange(res.user);
            }
        } catch (err) {
            console.error(err);
            alert("Erreur lors du changement d'avatar");
        } finally {
            setLoading(false);
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
    }

    async function handleDeleteAccount() {
        const ok = window.confirm(
            "Supprimer définitivement ce compte ? Cette action est irréversible."
        );
        if (!ok) return;

        try {
            await deleteAccount(String(user.id));
        } catch (err) {
            console.error(err);
        } finally {
            onLogout();
        }
    }

    return (
        <aside className="sidebar">
            {/* Brand Header */}
            <div className="sidebar-header">
                <div className="brand-title">FlipNews</div>
            </div>

            {/* Profile Section */}
            <div className="sidebar-profile">
                <div
                    className="profile-avatar-large"
                    onClick={() => fileInputRef.current?.click()}
                    title="Cliquez pour changer l'avatar"
                >
                    {user.avatarUrl ? (
                        <img src={user.avatarUrl} alt={user.name} />
                    ) : (
                        <span>{initials}</span>
                    )}
                </div>

                {isEditing ? (
                    <div className="profile-edit-form" style={{ width: '100%', textAlign: 'left' }}>
                        <form onSubmit={handleSave}>
                            <div style={{ marginBottom: "0.5rem" }}>
                                <input
                                    type="text"
                                    placeholder="Nom"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    style={{ fontSize: "0.9rem", padding: "0.4rem" }}
                                />
                            </div>
                            <div style={{ marginBottom: "0.5rem" }}>
                                <input
                                    type="email"
                                    placeholder="Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    style={{ fontSize: "0.9rem", padding: "0.4rem" }}
                                />
                            </div>
                            <div style={{ marginBottom: "0.5rem" }}>
                                <input
                                    type="password"
                                    placeholder="Mot de passe actuel"
                                    value={currentPassword}
                                    onChange={(e) => setCurrentPassword(e.target.value)}
                                    style={{ fontSize: "0.9rem", padding: "0.4rem" }}
                                />
                            </div>
                            <div style={{ marginBottom: "0.5rem" }}>
                                <input
                                    type="password"
                                    placeholder="Nouveau mot de passe"
                                    value={newPassword}
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    style={{ fontSize: "0.9rem", padding: "0.4rem" }}
                                />
                            </div>
                            <div style={{ display: "flex", gap: "0.5rem" }}>
                                <button type="submit" className="btn-small" disabled={loading}>OK</button>
                                <button type="button" className="btn-small secondary" onClick={() => setIsEditing(false)}>X</button>
                            </div>
                            <button
                                type="button"
                                onClick={handleDeleteAccount}
                                style={{ fontSize: "0.7rem", color: "red", background: "none", padding: 0, marginTop: "0.5rem", textDecoration: "underline" }}
                            >
                                Supprimer compte
                            </button>
                        </form>
                    </div>
                ) : (
                    <>
                        <div className="profile-name">{user.name}</div>
                        <div className="profile-email">{user.email}</div>
                        <button
                            className="btn-small secondary"
                            onClick={() => setIsEditing(true)}
                        >
                            Modifier Profil
                        </button>
                    </>
                )}

                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={handleAvatarChange}
                />
            </div>

            {/* Navigation */}
            <nav className="sidebar-nav">
                <button
                    className={`nav-item ${currentView === "news" ? "active" : ""}`}
                    onClick={() => setView("news")}
                >
                    <span className="nav-item-icon">📰</span>
                    Actualités
                </button>

                <button
                    className={`nav-item ${currentView === "favorites" ? "active" : ""}`}
                    onClick={() => setView("favorites")}
                >
                    <span className="nav-item-icon">❤️</span>
                    Mes Favoris
                </button>

                <button
                    className={`nav-item ${currentView === "sources" ? "active" : ""}`}
                    onClick={() => setView("sources")}
                >
                    <span className="nav-item-icon">📡</span>
                    Gérer Sources
                </button>

                <button
                    className={`nav-item ${currentView === "themes" ? "active" : ""}`}
                    onClick={() => setView("themes")}
                >
                    <span className="nav-item-icon">🎨</span>
                    Thèmes
                </button>

                {user.role === "ADMIN" && (
                    <button
                        className={`nav-item ${currentView === "admin" ? "active" : ""}`}
                        onClick={() => setView("admin")}
                        style={{ color: currentView === "admin" ? "white" : "#e11d48" }}
                    >
                        <span className="nav-item-icon">🛡️</span>
                        Admin
                    </button>
                )}
            </nav>

            {/* Footer */}
            <div className="sidebar-footer">
                <ThemeToggle />
                <button
                    onClick={onLogout}
                    className="btn-small secondary"
                    style={{ background: "transparent", border: "1px solid var(--border)" }}
                >
                    Déconnexion
                </button>
            </div>
        </aside>
    );
}
