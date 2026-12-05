"use client";

import { useState } from "react";
import { postJson } from "@/lib/post-json";

export function useCheckSubmit<T>(options: {
  path: string;
  body: unknown;
  failed: string;
  unreachable: string;
  unexpected: string;
  accept: (data: unknown) => data is T;
}) {
  const [result, setResult] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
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
    } finally {
      setPending(false);
    }
  }

  return { result, error, pending, onSubmit };
}
