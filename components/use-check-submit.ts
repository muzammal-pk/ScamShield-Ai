"use client";

import { useEffect, useRef, useState } from "react";
import { postJson } from "@/lib/post-json";

export function useCheckSubmit<T>(options: {
  path: string;
  body: unknown;
  failed: string;
  unreachable: string;
  unexpected: string;
  accept: (data: unknown) => data is T;
  clearSignal?: number;
  onStart?: () => void;
  onAccepted?: (data: T) => void;
}) {
  const [result, setResult] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const seenSignal = useRef(options.clearSignal ?? 0);

  useEffect(() => {
    const signal = options.clearSignal ?? 0;
    if (seenSignal.current === signal) {
      return;
    }
    seenSignal.current = signal;
    setError(null);
  }, [options.clearSignal]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    options.onStart?.();
    setPending(true);
    setError(null);
    setResult(null);

    try {
      const posted = await postJson(options.path, options.body, {
        failed: options.failed,
        unreachable: options.unreachable,
      });
      if ("error" in posted) {
        setError(posted.error);
        return;
      }
      if (!options.accept(posted.data)) {
        setError(options.unexpected);
        return;
      }
      setResult(posted.data);
      options.onAccepted?.(posted.data);
    } finally {
      setPending(false);
    }
  }

  return { result, error, pending, onSubmit };
}
