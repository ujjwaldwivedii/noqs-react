import { useEffect, useReducer } from "react";

const initialHealth = { status: "checking", checkedAt: null };

function healthReducer(state, action) {
  switch (action.type) {
    case "ONLINE":
      return { status: "online", checkedAt: action.time };
    case "OFFLINE":
      return { status: "offline", checkedAt: action.time };
    default:
      return state;
  }
}

export function useServerHealth(intervalMs = 30000) {
  const [health, dispatch] = useReducer(healthReducer, initialHealth);

  useEffect(() => {
    console.log("[health] component mounted, starting checks");
    let controller;
    let timeoutId;

    async function check() {
      controller = new AbortController();
      const current = controller;
      let timedOut = false;

      timeoutId = setTimeout(() => {
        timedOut = true;
        current.abort();
      }, 5000);

      try {
        const response = await fetch(`${import.meta.env.BASE_URL}health.json`, {
          signal: current.signal,
          cache: "no-store",
        });
        const data = await response.json();
        const healthy = response.ok && data.status === "ok";
        dispatch({ type: healthy ? "ONLINE" : "OFFLINE", time: Date.now() });
      } catch (error) {
        // Aborted by cleanup: the component is gone, so do nothing.
        if (error.name === "AbortError" && !timedOut) return;
        dispatch({ type: "OFFLINE", time: Date.now() });
      } finally {
        clearTimeout(timeoutId);
      }
    }

    check(); 
    const intervalId = setInterval(check, intervalMs); // then every 30 seconds

    return () => {
      console.log("[health] cleanup: stopping timers and cancelling request");
      clearInterval(intervalId);
      clearTimeout(timeoutId);
      if (controller) controller.abort();
    };
  }, [intervalMs]);

  return health;
}