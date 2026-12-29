import { useEffect, useState } from "react";
import { api } from "./api";

export function useFetch(path) {
  const [state, setState] = useState({ path: null, data: null, error: "" });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    api(path, { signal: controller.signal })
      .then((data) => setState({ path, data, error: "" }))
      .catch((err) => {
        if (err.name !== "AbortError") setState({ path, data: null, error: err.message });
      });
    return () => controller.abort();
  }, [path, version]);

  const stale = state.path !== path;
  return {
    data: stale ? null : state.data,
    error: stale ? "" : state.error,
    reload: () => setVersion((v) => v + 1),
  };
}
