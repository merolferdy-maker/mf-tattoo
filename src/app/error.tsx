"use client";
export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="p-6">
      <div className="font-medium">Something went wrong.</div>
      <div className="text-xs text-muted mt-2">Your data is safe. Please try again.</div>
      <button onClick={reset} className="mt-3 px-3 py-1 border border-border text-sm">Try again</button>
    </div>
  );
}
