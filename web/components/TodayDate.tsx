"use client";

import { useEffect, useState } from "react";
import { formatToday } from "@/lib/format";

export function TodayDate() {
  const [label, setLabel] = useState("");
  useEffect(() => setLabel(formatToday()), []);
  return <span>{label || " "}</span>;
}
