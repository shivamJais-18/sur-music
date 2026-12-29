import { useSearchParams } from "react-router-dom";
import { useFetch } from "../useFetch";
import TrackList from "../components/TrackList";

export default function Songs() {
  const [params, setParams] = useSearchParams();
  const search = params.get("search") || "";
  const page = Number(params.get("page")) || 1;
  const { data, error } = useFetch(`/music?page=${page}&limit=20&search=${encodeURIComponent(search)}`);

  const goTo = (n) => setParams({ ...(search && { search }), page: String(n) });

  return (
    <>
      <header className="page-head">
        <h1>Songs</h1>
        <input
          type="search" placeholder="Search by title" aria-label="Search songs by title" value={search}
          onChange={(e) => setParams(e.target.value ? { search: e.target.value } : {}, { replace: true })}
        />
      </header>

      {error && <p className="notice error">{error}</p>}
      {!data && !error && <p className="notice">Loading songs…</p>}
      {data?.musics.length === 0 && (
        <p className="notice">{search ? `No song title matches “${search}”.` : "No songs yet. An artist account can upload the first one."}</p>
      )}
      {data?.musics.length > 0 && <TrackList tracks={data.musics} />}

      {data?.totalPages > 1 && (
        <nav className="pager" aria-label="Pages">
          <button className="button quiet" disabled={page <= 1} onClick={() => goTo(page - 1)}>Previous page</button>
          <span>Page {page} of {data.totalPages}</span>
          <button className="button quiet" disabled={page >= data.totalPages} onClick={() => goTo(page + 1)}>Next page</button>
        </nav>
      )}
    </>
  );
}
