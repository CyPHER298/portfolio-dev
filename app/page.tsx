import { Header } from "./components/Header/Header";
import Welcome from "./components/Welcome/Welcome";

export default function Home() {
  return (
    <main className="bg-(--bg-from) min-h-screen">
      <Header />
      <Welcome />
    </main>
  );
}
