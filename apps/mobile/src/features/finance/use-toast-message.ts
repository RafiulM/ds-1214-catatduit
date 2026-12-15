import { useCallback, useEffect, useRef, useState } from "react";

// A short confirmation message shown above the tab bar and cleared after a
// few seconds. The timer is cleaned up when the screen unmounts.
export function useToastMessage(duration = 3200) {
  const [message, setMessage] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const show = useCallback(
    (text: string) => {
      if (timer.current) clearTimeout(timer.current);
      setMessage(text);
      timer.current = setTimeout(() => setMessage(null), duration);
    },
    [duration],
  );

  return { message, show };
}
