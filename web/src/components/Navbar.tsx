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

export default function Navbar({
    user,
    onUserChange,
    onLogout,
    currentView,
    setView
}: Props) {
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    // Profile form state
    const [name, setName] = useState(user.name);
    const [email, setEmail] = useState(user.email);
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement | null>(null);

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
            if (res.message) alert(res.message);
            if (res.user) {
                onUserChange(res.user);
                setCurrentPassword("");
                setNewPassword("");
                setIsEditing(false);
            }
        } catch (err) {
            console.error(err);
            alert("Erreur maj profil");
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
            if (res.message) alert(res.message);
            if (res.user) onUserChange(res.user);
        } catch (err) {
            console.error(err);
            alert("Erreur avatar");
        } finally {
            setLoading(false);
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
    }

    async function handleDeleteAccount() {
        if (!window.confirm("Supprimer le compte ?")) return;
        try {
            await deleteAccount(String(user.id));
        } finally {
            onLogout();
        }
    }

    return (
        <nav className="navbar">
            <div className="navbar-container">
                {/* Left: Brand */}
                <div className="navbar-brand" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    FlipNews
                    <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <rect width="32" height="32" rx="4" fill="#FF0000" />
                        <rect x="13" y="6" width="6" height="20" fill="white" />
                        <rect x="6" y="13" width="20" height="6" fill="white" />
                    </svg>
                </div>

                {/* Center: Navigation */}
                <div className="navbar-menu">
                    <button
                        className={`nav-link ${currentView === "news" ? "active" : ""}`}
                        onClick={() => setView("news")}
                    >
                        📰 Actualités
                    </button>
                    <button
                        className={`nav-link ${currentView === "favorites" ? "active" : ""}`}
                        onClick={() => setView("favorites")}
                    >
                        ❤️ Favoris
                    </button>
                    <button
                        className={`nav-link ${currentView === "sources" ? "active" : ""}`}
                        onClick={() => setView("sources")}
                    >
                        📡 Sources
                    </button>
                    <button
                        className={`nav-link ${currentView === "themes" ? "active" : ""}`}
                        onClick={() => setView("themes")}
                    >
                        🎨 Thèmes
                    </button>
                    {user.role === "ADMIN" && (
                        <button
                            className={`nav-link ${currentView === "admin" ? "active" : ""}`}
                            onClick={() => setView("admin")}
                            style={{ color: "#f43f5e" }}
                        >
                            🛡️ Admin
                        </button>
                    )}
                </div>

                {/* Right: Actions & Profile */}
                <div className="navbar-actions">
                    <ThemeToggle />

                    <div className="profile-dropdown-container">
                        <button
                            className="profile-btn"
                            onClick={() => setIsProfileOpen(!isProfileOpen)}
                        >
                            <div className="avatar-circle">
                                {user.avatarUrl ? <img src={user.avatarUrl} alt="avatar" /> : initials}
                            </div>
                            <span className="profile-name-short">{user.name.split(' ')[0]}</span>
                        </button>

                        {isProfileOpen && (
                            <div className="profile-dropdown">
                                <div className="dropdown-header">
                                    <div className="avatar-large" onClick={() => fileInputRef.current?.click()}>
                                        {user.avatarUrl ? <img src={user.avatarUrl} alt="avatar" /> : initials}
                                        <div className="avatar-overlay">📷</div>
                                    </div>
                                    <input ref={fileInputRef} type="file" hidden accept="image/*" onChange={handleAvatarChange} />
                                    <div className="user-info">
                                        <strong>{user.name}</strong>
                                        <small>{user.email}</small>
                                    </div>
                                </div>

                                {isEditing ? (
                                    <form onSubmit={handleSave} className="edit-form">
                                        <input value={name} onChange={e => setName(e.target.value)} placeholder="Nom" />
                                        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" />
                                        <input type="password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} placeholder="Mot de passe actuel" />
                                        <input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} placeholder="Nouveau mot de passe" />
                                        <div className="form-actions">
                                            <button type="submit" disabled={loading}>Enregistrer</button>
                                            <button type="button" className="secondary" onClick={() => setIsEditing(false)}>Annuler</button>
                                        </div>
                                    </form>
                                ) : (
                                    <div className="dropdown-actions">
                                        <button className="dropdown-item" onClick={() => setIsEditing(true)}>
                                            ✏️ Modifier le profil
                                        </button>
                                        <button className="dropdown-item delete" onClick={handleDeleteAccount}>
                                            🗑️ Supprimer le compte
                                        </button>
                                        <div className="divider"></div>
                                        <button className="dropdown-item logout" onClick={onLogout}>
                                            🚪 Déconnexion
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
