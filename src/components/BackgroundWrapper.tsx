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

  return (
    <div className="min-h-screen bg-background text-foreground" style={bgImage ? { backgroundImage: `url(${bgImage})`, backgroundSize: "cover", backgroundPosition: "center", backgroundAttachment: "fixed" } : {}}>
      <div className={bgImage ? "" : "bg-animated"}>
        {children}
      </div>
    </div>
  );
}