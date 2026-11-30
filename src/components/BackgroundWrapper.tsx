"use client";
import { useEffect, useState } from "react";

export function BackgroundWrapper({ children }: { children: React.ReactNode }) {
  const [bgImage, setBgImage] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/user/background")
      .then((r) => r.json())
      .then((d) => {
        if (d.backgroundImage) setBgImage(d.backgroundImage);
      })
      .catch(() => {});
  }, []);

  const style = bgImage
    ? `background-image: url(${bgImage}); background-size: cover; background-position: center; background-attachment: fixed;`
    : "";

  return (
    <div className="min-h-screen bg-background text-foreground" style={style} suppressHydrationWarning>
      <div className={bgImage ? "" : "bg-animated"}>
        {children}
      </div>
    </div>
  );
}