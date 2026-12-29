import { Link } from "react-router-dom";
import { useFetch } from "../useFetch";
import Sleeve from "../components/Sleeve";

export default function Albums() {
  const { data, error } = useFetch("/music/albums");

  return (
    <>
      <header className="page-head"><h1>Albums</h1></header>
      {error && <p className="notice error">{error}</p>}
      {!data && !error && <p className="notice">Loading albums…</p>}
      {data?.albums.length === 0 && <p className="notice">No albums yet. Artists can create one from the studio.</p>}
      <ul className="albums">
        {data?.albums.map((album) => (
          <li key={album._id}>
            <Link to={`/albums/${album._id}`}>
              <Sleeve id={album._id} />
              <strong>{album.title}</strong>
              <span>{album.artist?.username}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
