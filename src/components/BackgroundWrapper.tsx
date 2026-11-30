"use client";
import { useEffect, useState } from "react";

export function BackgroundWrapper({ children }: { children: React.ReactNode }) {
  const [bgImage, setBgImage] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    fetch("/api/user/background")
      .then((r) => r.json())
      .then((d) => {
        if (mounted && d.backgroundImage) setBgImage(d.backgroundImage);
      })
      .catch(() => {});
    return () => { mounted = false; };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground relative" suppressHydrationWarning>
      {bgImage && (
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${bgImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
          }}
          aria-hidden="true"
        />
      )}
      <div className="relative z-1 bg-animated">
        {children}
      </div>
    </div>
  );
}