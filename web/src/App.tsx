import { useState } from "react";
import LoginForm from "./components/LoginForm";
import NewsList from "./components/NewsList";
import SearchBar from "./components/SearchBar";
import ThemeToggle from "./components/ThemeToggle";
import AddNewsForm from "./components/AddNewsForm";
import ProfileBar from "./components/ProfileBar";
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

  if (!auth.token || !auth.user) {
    return (
      <div className="app">
        <div className="app-inner">
          <div className="app-header">
            <div className="app-title">FlipNews</div>
            <ThemeToggle />
          </div>
          <LoginForm onAuth={handleAuth} />
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="app-inner">
        <div className="app-header">
          <div className="app-title">FlipNews</div>
          <div className="header-right">
            <ThemeToggle />
            <ProfileBar
              user={auth.user}
              onUserChange={(u) => setAuth({ ...auth, user: u })}
              onLogout={handleLogout}
            />
          </div>
        </div>

        <div className="widgets-container">
          <WeatherWidget />
          <ClockWidget />
          <CryptoWidget />
          <PomodoroWidget />
        </div>

        <div className="app-tabs">
          <button
            type="button"
            className={
              "app-tab " +
              (view === "news" ? "app-tab--active" : "")
            }
            onClick={() => setView("news")}
          >
            News
          </button>
          <button
            type="button"
            className={
              "app-tab " +
              (view === "favorites" ? "app-tab--active" : "")
            }
            onClick={() => setView("favorites")}
          >
            Favoris
          </button>
          <button
            type="button"
            className={
              "app-tab " +
              (view === "sources" ? "app-tab--active" : "")
            }
            onClick={() => setView("sources")}
          >
            Sources
          </button>
          <button
            type="button"
            className={"app-tab " + (view === "themes" ? "app-tab--active" : "")}
            onClick={() => setView("themes")}
          >
            Thèmes
          </button>
          {auth.user.role === "ADMIN" && (
            <button
              type="button"
              className={
                "app-tab " +
                (view === "admin" ? "app-tab--active" : "")
              }
              onClick={() => setView("admin")}
              style={{ background: "#e11d48", color: "white", borderColor: "#e11d48" }}
            >
              Admin
            </button>
          )}
        </div>

        {view === "news" && (
          <>
            <SearchBar onSearch={(q) => setQuery(q)} />
            <AddNewsForm />
            <h2>Actualités</h2>
            <NewsList query={query} />
          </>
        )}

        {view === "favorites" && (
          <>
            <h2>Mes Favoris</h2>
            <FavoritesList />
          </>
        )}

        {view === "sources" && <SourcesManager />}

        {view === "themes" && <ThemeEditor />}

        {view === "admin" && auth.user.role === "ADMIN" && <AdminDashboard />}
      </div>
    </div>
  );
}
