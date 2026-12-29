import { usePlayer } from "../context/PlayerContext";
import Sleeve from "./Sleeve";
import Icon from "./Icon";

export default function TrackList({ tracks }) {
  const { track, playing, play } = usePlayer();

  return (
    <ul className="tracks">
      {tracks.map((t, i) => {
        const current = track?._id === t._id;
        return (
          <li key={t._id}>
            <button
              className={`track ${current ? "current" : ""}`}
              onClick={() => play(tracks, i)}
              aria-label={`${current && playing ? "Pause" : "Play"} ${t.title} by ${t.artist?.username ?? "unknown artist"}`}
            >
              <Sleeve id={t._id} />
              <span className="track-text">
                <strong>{t.title}</strong>
                <span>{t.artist?.username ?? "Unknown artist"}</span>
              </span>
              <span className="track-icon">
                <Icon name={current && playing ? "pause" : "play"} />
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
