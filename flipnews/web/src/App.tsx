import { useState } from "react";
import LoginForm from "./components/LoginForm";
import NewsList from "./components/NewsList";
import SearchBar from "./components/SearchBar";
import ThemeToggle from "./components/ThemeToggle";
import AddNewsForm from "./components/AddNewsForm";
import ProfileBar from "./components/ProfileBar";
import SourcesManager from "./components/SourcesManager";
import { User } from "./types/user";

interface AuthState {
  token: string | null;
  user: User | null;
}

type ViewMode = "news" | "sources";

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
              (view === "sources" ? "app-tab--active" : "")
            }
            onClick={() => setView("sources")}
          >
            Sources
          </button>
        </div>

        {view === "news" ? (
          <>
            <SearchBar onSearch={(q) => setQuery(q)} />
            <AddNewsForm />
            <h2>Actualités</h2>
            <NewsList query={query} />
          </>
        ) : (
          <SourcesManager />
        )}
      </div>
    </div>
  );
}
