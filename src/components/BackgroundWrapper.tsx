"use client";

export function BackgroundWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground" suppressHydrationWarning>
      {children}
    </div>
  );
}