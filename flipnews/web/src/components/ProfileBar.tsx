import { useState } from "react";
import { User } from "../types/user";
import { updateAvatar } from "../api";

interface Props {
  user: User;
  onUserChange: (user: User) => void;
  onLogout: () => void;
}

export default function ProfileBar({ user, onUserChange, onLogout }: Props) {
  const [editing, setEditing] = useState(false);
  const [avatarInput, setAvatarInput] = useState(user.avatarUrl || "");
  const initials = user.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  async function handleSaveAvatar(e: React.FormEvent) {
    e.preventDefault();
    if (!avatarInput) return;

    const res = await updateAvatar(user.email, avatarInput);
    if (res.user) {
      onUserChange(res.user);
      localStorage.setItem("user", JSON.stringify(res.user));
      setEditing(false);
    }
  }

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: "9999px",
          overflow: "hidden",
          background: "#111827",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "0.8rem"
        }}
      >
        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={user.name}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <span>{initials}</span>
        )}
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: "0.9rem", fontWeight: 600 }}>{user.name}</span>
        <span style={{ fontSize: "0.8rem", opacity: 0.8 }}>{user.email}</span>
      </div>

      <button
        type="button"
        onClick={() => setEditing((e) => !e)}
        style={{ fontSize: "0.8rem" }}
      >
        {editing ? "Annuler" : "Changer avatar"}
      </button>

      <button type="button" onClick={onLogout} style={{ fontSize: "0.8rem" }}>
        Déconnexion
      </button>

      {editing && (
        <form onSubmit={handleSaveAvatar} style={{ display: "flex", gap: "0.4rem" }}>
          <input
            type="text"
            placeholder="URL de l'image"
            value={avatarInput}
            onChange={(e) => setAvatarInput(e.target.value)}
          />
          <button type="submit">OK</button>
        </form>
      )}
    </div>
  );
}
