import { time } from "console";
import { useState, useEffect, useRef } from "react"


type FetchState<T> = {
    data: T | null;
    loading: boolean;
    error: Error | null;
}

type Options = {
    delay?: number;
    immediate?: boolean;
}

export function useDebouncedFetch<T>(url: string | null, options: Options = {}): FetchState<T> {
  const [state , setState ] = useState<FetchState<T>>({
    data: null,
    loading: false,
    error: null
  });

  const controllerRef = useRef<AbortController | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
  if (!url)return
    if (timeoutRef.current) clearTimeout(timeoutRef.current);   
})

   
}