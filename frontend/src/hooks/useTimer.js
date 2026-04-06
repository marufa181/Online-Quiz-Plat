import { useEffect, useMemo, useRef, useState } from 'react';

export default function useTimer(durationSeconds, onExpire) {
  const initial = useMemo(() => Math.max(0, durationSeconds), [durationSeconds]);
  const onExpireRef = useRef(onExpire);
  const expiredRef = useRef(false);
  const [remainingSeconds, setRemainingSeconds] = useState(initial);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    expiredRef.current = false;
    setRemainingSeconds(initial);
  }, [initial]);

  useEffect(() => {
    if (remainingSeconds <= 0) {
      if (!expiredRef.current) {
        expiredRef.current = true;
        onExpireRef.current?.();
      }
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setRemainingSeconds((current) => {
        if (current <= 1) {
          window.clearInterval(intervalId);
          if (!expiredRef.current) {
            expiredRef.current = true;
            onExpireRef.current?.();
          }
          return 0;
        }
        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [remainingSeconds, onExpire]);

  return {
    remainingSeconds,
    progress: initial ? (remainingSeconds / initial) * 100 : 0,
    reset: setRemainingSeconds
  };
}
