"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// The old site was one page. Links to its sections still exist, and the part
// after "#" never reaches the server, so it can only be handled here.
const moved: Record<string, string> = {
  "#overview": "/about", "#focus": "/about", "#leadership": "/about", "#vision": "/about", "#partnerships": "/about",
  "#services": "/services", "#platforms": "/platforms", "#akili-os": "/platforms/akili-os", "#labs": "/labs",
  "#client-work": "/work", "#contact": "/contact",
};

export default function LegacyHashRedirect() {
  const router = useRouter();
  useEffect(() => {
    const to = moved[window.location.hash];
    if (to) router.replace(to);
  }, [router]);
  return null;
}
