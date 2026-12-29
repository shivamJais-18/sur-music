import { NavLink, Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import { PlayerProvider } from "./context/PlayerContext";
import PlayerBar from "./components/PlayerBar";
import AuthPage from "./pages/AuthPage";
import Songs from "./pages/Songs";
import Albums from "./pages/Albums";
import Album from "./pages/Album";
import Studio from "./pages/Studio";

export default function App() {
  const { user, loading, logout } = useAuth();

  if (loading) return <p className="notice boot">Loading…</p>;
  if (!user) return <AuthPage />;

  return (
    <PlayerProvider>
      <div className="shell">
        <aside className="sidebar">
          <p className="brand">Sur</p>
          <nav>
            <NavLink to="/" end>Songs</NavLink>
            <NavLink to="/albums">Albums</NavLink>
            {user.role === "artist" && <NavLink to="/studio">Studio</NavLink>}
          </nav>
          <div className="account">
            <span>{user.username}</span>
            <button className="link" onClick={logout}>Log out</button>
          </div>
        </aside>

        <main className="content">
          <Routes>
            <Route path="/" element={<Songs />} />
            <Route path="/albums" element={<Albums />} />
            <Route path="/albums/:id" element={<Album />} />
            <Route path="/studio" element={user.role === "artist" ? <Studio /> : <Navigate to="/" replace />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <PlayerBar />
      </div>
    </PlayerProvider>
  );
}
