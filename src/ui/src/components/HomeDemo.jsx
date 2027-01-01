"use client";

import Image from "next/image";
import { useState } from "react";

export default function HomeDemo() {
  const [count, setCount] = useState(0);
  const [health, setHealth] = useState("not checked");

  async function checkApi() {
    try {
      const response = await fetch("/api/v1/health");
      setHealth((await response.json()).status);
    } catch {
      setHealth("backend not reachable");
    }
  }

  return (
    <main className="page">
      <Image src="/logo.svg" className="logo" alt="logo" width={96} height={96} priority />
      <h1>Next.js template</h1>
      <p>Edit src/app/page.jsx and save to see hot reload.</p>
      <button onClick={() => setCount((c) => c + 1)}>count is {count}</button>
      <button onClick={checkApi}>API health: {health}</button>
    </main>
  );
}
