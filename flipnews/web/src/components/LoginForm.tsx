import { useState } from "react";
import { login, register } from "../api";
import { User } from "../types/user";

interface Props {
  onAuth: (token: string, user: User) => void;
}

type Mode = "register" | "login";

export default function LoginForm({ onAuth }: Props) {
  const [mode, setMode] = useState<Mode>("register");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    try {
      let data;
      if (mode === "login") {
        data = await login(email, password);
      } else {
        data = await register(name, email, password);
      }

      if (data.token && data.user) {
        onAuth(data.token, data.user);
      } else if (data.message) {
        setError(data.message);
      } else {
        setError("Erreur inattendue");
      }
    } catch {
      setError("Erreur réseau");
    }
  }

  return (
    <div style={{ maxWidth: 420 }}>
      <div style={{ marginBottom: "0.75rem" }}>
        <button
          type="button"
          onClick={() => setMode("register")}
          style={{
            marginRight: "0.5rem",
            padding: "0.3rem 0.7rem",
            borderRadius: 6,
            border: mode === "register" ? "2px solid #111827" : "1px solid #d1d5db",
            background: mode === "register" ? "#111827" : "white",
            color: mode === "register" ? "white" : "#111827",
            cursor: "pointer",
            fontSize: "0.85rem"
          }}
        >
          Créer un compte
        </button>
        <button
          type="button"
          onClick={() => setMode("login")}
          style={{
            padding: "0.3rem 0.7rem",
            borderRadius: 6,
            border: mode === "login" ? "2px solid #111827" : "1px solid #d1d5db",
            background: mode === "login" ? "#111827" : "white",
            color: mode === "login" ? "white" : "#111827",
            cursor: "pointer",
            fontSize: "0.85rem"
          }}
        >
          Se connecter
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        {mode === "register" && (
          <input
            type="text"
            placeholder="Nom / Pseudo"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}
        <input
          type="email"
          placeholder="Email (doit finir par .com)"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Mot de passe (min. 6 caractères)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">
          {mode === "login" ? "Se connecter" : "Créer mon compte"}
        </button>
      </form>

      {error && (
        <p style={{ color: "crimson", marginTop: "0.5rem", fontSize: "0.85rem" }}>
          {error}
        </p>
      )}
    </div>
  );
}
