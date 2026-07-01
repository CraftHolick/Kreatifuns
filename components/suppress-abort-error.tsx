"use client";

import { useEffect } from "react";

/**
 * Global component that suppresses AbortError from native <video> elements.
 * This error occurs when a video element is removed from the DOM while play() is pending.
 * It's harmless and only shows up during development.
 */
export function SuppressAbortError() {
  useEffect(() => {
    const handler = (event: PromiseRejectionEvent) => {
      if (
        event.reason instanceof DOMException &&
        event.reason.name === "AbortError"
      ) {
        event.preventDefault();
      }
    };
    window.addEventListener("unhandledrejection", handler);
    return () => window.removeEventListener("unhandledrejection", handler);
  }, []);

  return null;
}
