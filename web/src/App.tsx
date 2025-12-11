import { useState } from "react";
import LoginForm from "./components/LoginForm";
import NewsList from "./components/NewsList";
import SearchBar from "./components/SearchBar";
import ThemeToggle from "./components/ThemeToggle";
import AddNewsForm from "./components/AddNewsForm";
import Navbar from "./components/Navbar"; // New Navbar
import SourcesManager from "./components/SourcesManager";
import FavoritesList from "./components/FavoritesList";
import WeatherWidget from "./components/WeatherWidget";
import ClockWidget from "./components/ClockWidget";
import CryptoWidget from "./components/CryptoWidget";
import PomodoroWidget from "./components/PomodoroWidget";
import AdminDashboard from "./components/AdminDashboard";
import ThemeEditor from "./components/ThemeEditor";
import { User } from "./types/user";

interface AuthState {
  token: string | null;
  user: User | null;
}

type ViewMode = "news" | "sources" | "favorites" | "admin" | "themes";

export default function App() {
  const [auth, setAuth] = useState<AuthState>(() => {
    const token = localStorage.getItem("token");
    const userRaw = localStorage.getItem("user");
    const user = userRaw ? (JSON.parse(userRaw) as User) : null;
    return { token, user };
  });

  const [view, setView] = useState<ViewMode>("news");
  const [query, setQuery] = useState<string>("");

  function handleAuth(token: string, user: User) {
    setAuth({ token, user });
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
  }

  function handleLogout() {
    setAuth({ token: null, user: null });
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }

  // Not logged in -> Simple Centered View
  if (!auth.token || !auth.user) {
    return (
      <div className="app" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <div className="login-container">
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <h1 className="brand-title" style={{ fontSize: "2.5rem" }}>FlipNews</h1>
            <p>Votre veille d'information centralisée</p>
          </div>
          <ThemeToggle />
          <div style={{ marginTop: "1rem" }}>
            <LoginForm onAuth={handleAuth} />
          </div>
        </div>
      </div>
    );
  }

  // Logged in -> Dashboard Layout with Navbar
  return (
    <div className="app">
      <Navbar
        user={auth.user}
        onUserChange={(u) => setAuth({ ...auth, user: u })}
        onLogout={handleLogout}
        currentView={view}
        setView={setView}
      />

      <main className="main-content">
        <header className="content-header">
          <h1 className="content-title">
            {view === "news" && "À la une"}
            {view === "favorites" && "Mes Favoris"}
            {view === "sources" && "Gestion des Sources"}
            {view === "themes" && "Personnalisation"}
            {view === "admin" && "Administration"}
          </h1>
          {/* Global Widgets Area could go here or remain in content */}
        </header>

        <div className="widgets-container">
          <WeatherWidget />
          <ClockWidget />
          <CryptoWidget />
          <PomodoroWidget />
        </div>

        <div className="view-content">
          {view === "news" && (
            <>
              <div style={{ marginBottom: "2rem", display: "flex", gap: "1rem" }}>
                <SearchBar onSearch={(q) => setQuery(q)} />
              </div>
              <div style={{ marginBottom: "2rem" }}>
                <AddNewsForm />
              </div>
              <NewsList query={query} />
            </>
          )}

          {view === "favorites" && <FavoritesList />}

          {view === "sources" && <SourcesManager />}

          {view === "themes" && <ThemeEditor />}

          {view === "admin" && auth.user.role === "ADMIN" && <AdminDashboard />}
        </div>
      </main>
    </div>
  );
}
