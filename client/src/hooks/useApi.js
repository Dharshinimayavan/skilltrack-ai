import { useCallback, useEffect, useState } from 'react';
import { api } from '../services/api.js';
export function useApi(path) {
  const [state, setState] = useState({ data: null, error: '', loading: true });
  const reload = useCallback(() => api(path)
    .then((data) => setState({ data, error: '', loading: false }))
    .catch((e) => setState((s) => ({ ...s, error: e.message, loading: false }))), [path]);
  useEffect(() => { reload(); }, [reload]);
  return { ...state, reload };
}
