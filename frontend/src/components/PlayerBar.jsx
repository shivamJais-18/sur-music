import { usePlayer } from "../context/PlayerContext";
import Sleeve from "./Sleeve";
import Icon from "./Icon";

const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export default function PlayerBar() {
  const p = usePlayer();
  if (!p.track) return null;

  return (
    <section className="player" aria-label="Player">
      <div className="now">
        <Sleeve id={p.track._id} className={p.playing ? "spinning" : "resting"} />
        <span className="track-text">
          <strong>{p.track.title}</strong>
          <span role="status">{p.error || p.track.artist?.username}</span>
        </span>
      </div>

      <div className="controls">
        <button onClick={p.previous} aria-label="Previous track"><Icon name="previous" /></button>
        <button className="main" onClick={p.toggle} aria-label={p.playing ? "Pause" : "Play"}>
          <Icon name={p.playing ? "pause" : "play"} />
        </button>
        <button onClick={p.next} disabled={!p.hasNext} aria-label="Next track"><Icon name="next" /></button>
      </div>

      <div className="seek">
        <span>{clock(p.time)}</span>
        <input
          type="range" min="0" max={p.duration || 0} step="0.1" value={p.time}
          onChange={(e) => p.seek(Number(e.target.value))} aria-label="Seek"
          style={{ "--fill": `${p.duration ? (p.time / p.duration) * 100 : 0}%` }}
        />
        <span>{clock(p.duration)}</span>
      </div>

      <label className="volume">
        <Icon name="volume" />
        <input
          type="range" min="0" max="1" step="0.05" value={p.volume}
          onChange={(e) => p.setVolume(Number(e.target.value))} aria-label="Volume"
          style={{ "--fill": `${p.volume * 100}%` }}
        />
      </label>
    </section>
  );
}
