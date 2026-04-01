import { Header } from "./components/Header/Header";

export default function Home() {
  return (
    <main className="bg-linear-to-b from-(--bg-from) to-(--bg-to) min-h-screen">
      <Header />
    </main>
  );
}
