"use client";

import { UserRound } from "lucide-react";
import { useState } from "react";

export function Portrait({ name, initials, photo }: { name: string; initials: string; photo?: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="portrait">
      {photo && !failed ? (
        /* Demo portraits are served locally. */
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photo} alt={name} loading="lazy" decoding="async" onError={() => setFailed(true)} />
      ) : (
        <div className="portrait-fallback" aria-hidden="true"><UserRound size={25} strokeWidth={1.2} /><span>{initials}</span></div>
      )}
    </div>
  );
}
