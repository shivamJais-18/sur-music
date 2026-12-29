import { useParams } from "react-router-dom";
import { useFetch } from "../useFetch";
import { usePlayer } from "../context/PlayerContext";
import Sleeve from "../components/Sleeve";
import TrackList from "../components/TrackList";

export default function Album() {
  const { id } = useParams();
  const { data, error } = useFetch(`/music/albums/${id}`);
  const { play } = usePlayer();

  if (error) return <p className="notice error">{error}</p>;
  if (!data) return <p className="notice">Loading album…</p>;

  const { album } = data;
  return (
    <>
      <header className="album-head">
        <Sleeve id={album._id} />
        <div>
          <h1>{album.title}</h1>
          <p>{album.artist?.username}, {album.musics.length} {album.musics.length === 1 ? "song" : "songs"}</p>
          {album.musics.length > 0 && (
            <button className="button" onClick={() => play(album.musics, 0)}>Play album</button>
          )}
        </div>
      </header>
      <TrackList tracks={album.musics} />
    </>
  );
}
