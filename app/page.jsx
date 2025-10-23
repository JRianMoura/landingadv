import Hero from "./components/Hero";
import Section1 from "./components/Section1";

export default function Home() {
  return (
    <main className="flex flex-col">
      <Hero />
      <Section1 />
    </main>
  );
}
