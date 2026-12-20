"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";

const InteractiveBackground = dynamic(() => import("@/components/InteractiveBackground"), { ssr: false });
const TransitionBackground = dynamic(() => import("@/components/TransitionBackground"), { ssr: false });

export default function BackgroundWrapper() {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  if (isHomePage) {
    return null;
  }

  return (
    <div className="fixed inset-0 -z-10">
      <InteractiveBackground size={60} />
      <TransitionBackground />
    </div>
  );
}
