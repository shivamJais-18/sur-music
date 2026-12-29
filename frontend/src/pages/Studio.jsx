import { useState } from "react";
import { api } from "../api";
import { useFetch } from "../useFetch";
import TrackList from "../components/TrackList";

// Shared submit logic: busy state and a success or error message.
function useSubmit(action) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState(null);

  async function onSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    setMessage(null);
    try {
      setMessage({ text: await action(form) });
    } catch (err) {
      setMessage({ text: err.message, error: true });
    } finally {
      setBusy(false);
    }
  }
  return { busy, message, onSubmit };
}

const Message = ({ value }) =>
  value && <p role="status" className={`notice ${value.error ? "error" : "success"}`}>{value.text}</p>;

export default function Studio() {
  const { data, error, reload } = useFetch("/music?mine=true&limit=100");
  const [picked, setPicked] = useState([]);
  const tracks = data?.musics ?? [];

  const upload = useSubmit(async (form) => {
    await api("/music/upload", { method: "POST", body: new FormData(form) });
    form.reset();
    reload();
    return "Track uploaded.";
  });

  const album = useSubmit(async (form) => {
    const title = new FormData(form).get("title");
    await api("/music/album", { method: "POST", body: { title, musics: picked } });
    form.reset();
    setPicked([]);
    return "Album created.";
  });

  const togglePick = (id) =>
    setPicked((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));

  return (
    <>
      <header className="page-head"><h1>Artist studio</h1></header>

      <div className="studio">
        <form className="panel" onSubmit={upload.onSubmit}>
          <h2>Upload a track</h2>
          <label>Title<input name="title" required maxLength={100} /></label>
          <label>Audio file, up to 15 MB<input name="music" type="file" accept="audio/*" required /></label>
          <button className="button" disabled={upload.busy}>{upload.busy ? "Uploading…" : "Upload track"}</button>
          <Message value={upload.message} />
        </form>

        <form className="panel" onSubmit={album.onSubmit}>
          <h2>Create an album</h2>
          <label>Album title<input name="title" required maxLength={100} /></label>
          <fieldset>
            <legend>Tracks ({picked.length} selected)</legend>
            {tracks.length === 0 && <p>Upload a track first.</p>}
            {tracks.map((t) => (
              <label className="check" key={t._id}>
                <input type="checkbox" checked={picked.includes(t._id)} onChange={() => togglePick(t._id)} />
                {t.title}
              </label>
            ))}
          </fieldset>
          <button className="button" disabled={album.busy || picked.length === 0}>Create album</button>
          <Message value={album.message} />
        </form>
      </div>

      <h2>Your tracks</h2>
      {error && <p className="notice error">{error}</p>}
      {data && tracks.length === 0 && <p className="notice">Nothing uploaded yet.</p>}
      <TrackList tracks={tracks} />
    </>
  );
}
