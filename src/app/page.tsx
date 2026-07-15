import { Navbar } from "@/components/Navbar";

const PLACEHOLDER_SECTIONS = [
  { id: "home", label: "Home / Hero" },
  { id: "solution", label: "Solution" },
  { id: "process", label: "Process" },
  { id: "industries", label: "Industries — Who It's For" },
  { id: "platform", label: "Platform Preview" },
  { id: "contact", label: "Contact / Footer" },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {PLACEHOLDER_SECTIONS.map((s) => (
          <section
            key={s.id}
            id={s.id}
            className="flex min-h-screen items-center justify-center border-b border-black/5"
          >
            <h2 className="font-serif text-3xl text-[var(--color-navy)]">
              {s.label}
            </h2>
          </section>
        ))}
      </main>
    </>
  );
}
