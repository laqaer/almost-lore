"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
    googlefc?: { callbackQueue?: { CONSENT_DATA_READY: () => void }[] };
  }
}

type AdUnitProps = {
  client: string;
  slot: string;
};

/**
 * One AdSense unit. The fill request runs after mount, so it also fires on
 * client-side navigation where an inline <script> would not. Config arrives as
 * props from the server component that read it; this file never reads env.
 */
export function AdUnit({ client, slot }: AdUnitProps) {
  const insRef = useRef<HTMLModElement>(null);
  const requested = useRef(false);

  useEffect(() => {
    const ins = insRef.current;
    if (!ins || requested.current) return;
    const fc = (window.googlefc ??= {});
    const queue = (fc.callbackQueue ??= []);
    let mounted = true;

    // Readiness is not a grant. AdSense applies Google's published CMP choices.
    queue.push({
      CONSENT_DATA_READY() {
        if (!mounted || requested.current || ins.hasAttribute("data-adsbygoogle-status")) return;
        requested.current = true;
        try {
          (window.adsbygoogle ??= []).push({});
        } catch {
          requested.current = false;
        }
      },
    });
    return () => { mounted = false; };
  }, [client, slot]);

  return (
    <ins
      ref={insRef}
      className="adsbygoogle"
      style={{ display: "block" }}
      data-ad-client={client}
      data-ad-slot={slot}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  );
}
