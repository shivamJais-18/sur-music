import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import Sleeve from "../components/Sleeve";

export default function AuthPage() {
  const { authenticate } = useAuth();
  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const signup = mode === "register";

  async function onSubmit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await authenticate(mode, Object.fromEntries(new FormData(event.currentTarget)));
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <main className="auth">
      <section className="auth-art">
        <p className="brand">Sur</p>
        <h1>Hear the artists. Or be one.</h1>
        <div className="crate" aria-hidden="true">
          {["first", "monsoon", "night"].map((id) => <Sleeve key={id} id={id} />)}
        </div>
      </section>

      <form className="auth-form" onSubmit={onSubmit} key={mode}>
        <h2>{signup ? "Create your account" : "Log in"}</h2>
        <label>
          {signup ? "Username" : "Username or email"}
          <input name="username" autoComplete="username" required />
        </label>
        {signup && <label>Email<input name="email" type="email" autoComplete="email" required /></label>}
        <label>
          Password
          <input name="password" type="password" required minLength={signup ? 6 : undefined}
            autoComplete={signup ? "new-password" : "current-password"} />
        </label>
        {signup && (
          <fieldset className="roles">
            <legend>I want to</legend>
            <label className="check"><input type="radio" name="role" value="user" defaultChecked />Listen to music</label>
            <label className="check"><input type="radio" name="role" value="artist" />Upload my music</label>
          </fieldset>
        )}
        {error && <p role="alert" className="notice error">{error}</p>}
        <button className="button" disabled={busy}>{signup ? "Create account" : "Log in"}</button>
        <button type="button" className="link" onClick={() => { setMode(signup ? "login" : "register"); setError(""); }}>
          {signup ? "I already have an account" : "Create a new account"}
        </button>
      </form>
    </main>
  );
}
