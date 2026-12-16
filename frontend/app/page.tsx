import Link from "next/link";

const sections = [
  { title: "LIVE TV", href: "/live", description: "Watch authorized live matches." },
  { title: "REPLAY", href: "/replay", description: "Catch up on completed matches." },
  { title: "UPCOMING", href: "/upcoming", description: "See the next fixtures." },
  { title: "RESULTS", href: "/results", description: "Check match results." },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-takraw-black text-white">
      <header className="border-b border-white/10 px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link href="/" className="text-xl font-black tracking-wide">
            <span className="text-takraw-gold">MYANMAR</span> TAKRAW TV
          </Link>
          <nav className="flex gap-5 text-sm text-white/75">
            <Link href="/live">Live</Link>
            <Link href="/replay">Replay</Link>
            <Link href="/upcoming">Upcoming</Link>
            <Link href="/results">Results</Link>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <p className="mb-3 text-sm font-bold tracking-[0.3em] text-takraw-gold">
          MYANMAR SEPAK TAKRAW
        </p>
        <h1 className="max-w-3xl text-4xl font-black md:text-6xl">
          The home of <span className="text-takraw-gold">Takraw</span> action.
        </h1>
        <p className="mt-5 max-w-xl text-white/60">
          Live matches, replays, upcoming fixtures and results — all in one place.
        </p>
        <Link
          href="/live"
          className="mt-8 inline-flex rounded-md bg-takraw-gold px-6 py-3 font-bold text-black"
        >
          Watch Live
        </Link>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-6 pb-20 md:grid-cols-4">
        {sections.map((item) => (
          <Link key={item.href} href={item.href}
            className="rounded-xl border border-white/10 bg-takraw-card p-5 transition hover:border-takraw-gold">
            <h2 className="font-bold text-takraw-gold">{item.title}</h2>
            <p className="mt-2 text-sm text-white/60">{item.description}</p>
          </Link>
        ))}
      </section>
      <footer className="border-t border-white/10 px-6 py-6 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Myanmar Takraw TV
      </footer>
    </main>
  );
}
