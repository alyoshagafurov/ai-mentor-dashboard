"use client";

import * as React from "react";
import { apiFetch } from "@/lib/api";

interface State<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
}

/**
 * Minimal data-fetching hook for authenticated GET endpoints.
 * Re-fetches when `path` changes; exposes a manual `refetch`.
 */
export function useApi<T>(path: string | null) {
  const [state, setState] = React.useState<State<T>>({
    data: null,
    error: null,
    loading: true,
  });

  const fetchData = React.useCallback(async () => {
    if (!path) {
      setState({ data: null, error: null, loading: false });
      return;
    }
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const data = await apiFetch<T>(path);
      setState({ data, error: null, loading: false });
    } catch (err) {
      setState({
        data: null,
        error: err instanceof Error ? err.message : "Failed to load",
        loading: false,
      });
    }
  }, [path]);

  React.useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { ...state, refetch: fetchData };
}
