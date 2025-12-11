import { useState, useRef } from "react";
import { User } from "../types/user";
import { updateProfile, uploadAvatar, deleteAccount } from "../api";

interface Props {
  user: User;
  onUserChange: (user: User) => void;
  onLogout: () => void;
}

export default function ProfileBar({
  user,
  onUserChange,
  onLogout
}: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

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
      const res = await updateProfile(user.id, payload);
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

  async function handleAvatarChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    try {
      const res = await uploadAvatar(user.id, file);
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
      await deleteAccount(user.id);
    } catch (err) {
      console.error(err);
    } finally {
      onLogout();
    }
  }

  const initials = user.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="profile-bar">
      <div
        className="profile-avatar"
        onClick={() => fileInputRef.current?.click()}
        style={{ cursor: "pointer", overflow: "hidden" }}
        title="Changer d'avatar"
      >
        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={user.name}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover"
            }}
          />
        ) : (
          <span>{initials}</span>
        )}
      </div>

      <div>
        <div>{user.name}</div>
        <div style={{ fontSize: "0.75rem", opacity: 0.8 }}>
          {user.email}
        </div>
      </div>

      <button
        type="button"
        className="secondary"
        onClick={() => setIsEditing((v) => !v)}
        disabled={loading}
      >
        {isEditing ? "Annuler" : "Modifier"}
      </button>

      <button type="button" onClick={onLogout} disabled={loading}>
        Déconnexion
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={handleAvatarChange}
      />

      {isEditing && (
        <form
          onSubmit={handleSave}
          className="profile-dropdown-form"
          style={{
            position: "absolute",
            right: "1rem",
            top: "4.5rem",
            background: "var(--bg-card)",
            borderRadius: "0.75rem",
            padding: "0.75rem",
            border: "1px solid var(--border)",
            boxShadow: "var(--shadow-soft)",
            minWidth: "260px",
            zIndex: 100
          }}
        >
          <div
            style={{
              fontSize: "0.85rem",
              fontWeight: 600,
              marginBottom: "0.5rem"
            }}
          >
            Profil
          </div>

          <div style={{ marginBottom: "0.5rem" }}>
            <label style={{ fontSize: "0.75rem" }}>Nom</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ width: "100%" }}
            />
          </div>

          <div style={{ marginBottom: "0.5rem" }}>
            <label style={{ fontSize: "0.75rem" }}>
              Email (.com obligatoire)
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: "100%" }}
            />
          </div>

          <div
            style={{
              fontSize: "0.75rem",
              marginBottom: "0.25rem",
              opacity: 0.8
            }}
          >
            Changer le mot de passe (optionnel)
          </div>

          <div style={{ marginBottom: "0.5rem" }}>
            <label style={{ fontSize: "0.75rem" }}>
              Mot de passe actuel
            </label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              style={{ width: "100%" }}
            />
          </div>

          <div style={{ marginBottom: "0.75rem" }}>
            <label style={{ fontSize: "0.75rem" }}>
              Nouveau mot de passe
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              style={{ width: "100%" }}
            />
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: "0.5rem"
            }}
          >
            <button type="submit" disabled={loading}>
              Enregistrer
            </button>
            <button
              type="button"
              className="secondary"
              onClick={handleDeleteAccount}
              disabled={loading}
            >
              Supprimer le compte
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
