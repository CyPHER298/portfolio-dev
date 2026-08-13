import { Header } from "./components/Header/Header";
import Welcome from "./components/Welcome/Welcome";

export default function Home() {
  return (
    <main>
      <Header />
      <section title="welcome">
        <Welcome />
      </section>
    </main>
  );
}
