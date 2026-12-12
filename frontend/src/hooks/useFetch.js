import { useCallback, useEffect, useState } from 'react';

/** Loads data and exposes loading, error and reload. Stale responses are ignored. */
export function useFetch(loader, deps = []) {
  const [state, setState] = useState({ data: null, error: '', loading: true });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let active = true;
    setState((previous) => ({ ...previous, error: '', loading: true }));
    loader()
      .then((data) => active && setState({ data, error: '', loading: false }))
      .catch((error) => active && setState({ data: null, error: error.message, loading: false }));
    return () => {
      active = false;
    };
  }, [...deps, version]); // eslint-disable-line react-hooks/exhaustive-deps

  const reload = useCallback(() => setVersion((value) => value + 1), []);
  const setData = useCallback((data) => setState({ data, error: '', loading: false }), []);
  return { ...state, reload, setData };
}
