"use client";

import { Header } from "./components/Header/Header";
import Welcome from "./components/Welcome/Welcome";

export default function Home() {
  return (
    <main>
      <section title="welcome">
        <Welcome />
        <Header />
      </section>
    </main>
  );
}
