"use client";
import { useState, useEffect } from "react";
import { StatCard } from "@/components/ui/kit";

interface ExpiringCountProps {
  inks: any[];
}

export function ExpiringCount({ inks }: ExpiringCountProps) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const threshold = new Date(Date.now() + 30 * 86400000);
    const c = inks.filter((i) => i.expirationDate && new Date(i.expirationDate) < threshold).length;
    setCount(c);
  }, [inks]);
  return <StatCard label="Expiring soon" value={count} hint={count > 0 ? "Within 30 days" : "None"} />;
}