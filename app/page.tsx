const AMAZON_URL = "https://www.amazon.com/dp/B0HMK5QZB7";

const INSIDE = [
  {
    title: "Rebuilding your identity",
    text: "Who you are when the roles you lived in are gone.",
  },
  {
    title: "Working through difficult emotions",
    text: "Facing what happened, instead of burying it.",
  },
  {
    title: "Navigating fatherhood after divorce",
    text: "Staying close to your children while everything changes.",
  },
  {
    title: "Rebuilding confidence",
    text: "Small, steady steps back to trusting yourself.",
  },
  {
    title: "Finding purpose again",
    text: "A next chapter that is yours, not just a reaction to the last one.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-900">
      {/* TOP BAR */}
      <header className="sticky top-0 z-10 border-b border-stone-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <p className="text-sm font-extrabold uppercase tracking-widest">
            Daniel&apos;s <span className="text-amber-600">Divorce Recovery</span>
          </p>
          <a
            href={AMAZON_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-amber-600 px-4 py-2 text-sm font-bold text-white shadow hover:bg-amber-700"
          >
            Get the Book — $9.99
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="bg-stone-950 px-6 py-20 text-white md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="inline-block rounded-full bg-amber-500/20 px-4 py-1 text-xs font-bold uppercase tracking-widest text-amber-400 ring-1 ring-amber-500/40">
              A true story • Dad of four
            </p>
            <h1 className="mt-6 text-4xl font-black leading-tight md:text-6xl">
              Divorce Changed Everything.
              <span className="mt-2 block text-amber-500">
                It Doesn&apos;t Have to Define What Comes Next.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-stone-300">
              This isn&apos;t a book about divorce. It&apos;s about identity,
              fatherhood, resilience, and rebuilding your life from the ground
              up — while four children are watching.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={AMAZON_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-amber-500 px-8 py-4 text-lg font-extrabold text-stone-950 shadow-xl transition hover:scale-105 hover:bg-amber-400"
              >
                Get the Book on Amazon →
              </a>
              <p className="text-sm font-semibold text-stone-300">
                $9.99 Kindle
                <span className="block text-stone-400">
                  Free with Kindle+ • 45 pages
                </span>
              </p>
            </div>
          </div>

          {/* BOOK MOCKUP */}
          <div className="flex justify-center">
            <a
              href={AMAZON_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block w-[280px] rotate-2 transition hover:rotate-0"
              aria-label="Daniel's Divorce Recovery on Amazon"
            >
              <div className="overflow-hidden rounded-r-2xl rounded-l-md bg-stone-900 shadow-2xl ring-1 ring-white/20">
                <div className="bg-amber-600 px-6 py-4 text-center">
                  <p className="text-lg font-black uppercase tracking-widest text-white">
                    Daniel Dillard
                  </p>
                </div>
                <div
                  className="px-6 py-10 text-center"
                  style={{
                    background:
                      "repeating-linear-gradient(115deg, #1c1917 0 14px, #292524 14px 22px, #451a03 22px 26px)",
                  }}
                >
                  <p className="font-serif text-5xl font-bold italic leading-tight text-amber-100">
                    Daniel&apos;s
                    <br />
                    Divorce
                    <br />
                    Recovery
                  </p>
                  <div className="mx-auto my-6 h-px w-20 bg-amber-500" />
                  <p className="text-sm font-semibold uppercase tracking-widest text-stone-300">
                    Rebuilding Yourself
                    <br />
                    After Divorce
                  </p>
                </div>
                <div className="bg-white px-6 py-3 text-center text-xs font-bold uppercase tracking-widest text-stone-500">
                  A true story
                </div>
              </div>
              <p className="mt-4 text-center text-sm text-stone-400 group-hover:text-amber-400">
                Tap the cover to read it on Amazon →
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="border-b border-amber-200 bg-amber-50 px-6 py-12">
        <blockquote className="mx-auto max-w-3xl text-center">
          <p className="text-2xl font-bold leading-snug md:text-3xl">
            &ldquo;I felt lost. Divorce had stripped away my direction, my
            pride, my stability.&rdquo;
          </p>
          <cite className="mt-4 block text-sm font-semibold uppercase tracking-widest text-amber-700 not-italic">
            — Daniel Dillard
          </cite>
        </blockquote>
      </section>

      {/* PROBLEM */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-black md:text-4xl">
            You&apos;re Not the Only Dad Starting Over.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-stone-600">
            If any of this sounds familiar, this book was written for you.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Lost Your Direction?",
                text: "Divorce can leave you wondering who you are and what your future is supposed to look like.",
              },
              {
                title: "Struggling With Your Kids?",
                text: "Learn ways to approach the next chapter while keeping your relationship with your children at the center.",
              },
              {
                title: "Ready to Rebuild?",
                text: "Your divorce may be part of your story, but it doesn't have to be the end of it.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="h-1 w-12 rounded-full bg-amber-500" />
                <h3 className="mt-4 text-xl font-bold">{card.title}</h3>
                <p className="mt-3 leading-7 text-stone-600">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSIDE THE BOOK */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-bold uppercase tracking-widest text-amber-600">
            The Book
          </p>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            What You&apos;ll Find Inside
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {INSIDE.map((item) => (
              <div
                key={item.title}
                className="flex gap-4 rounded-2xl bg-stone-50 p-5 ring-1 ring-stone-200"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-500 font-black text-white">
                  ✓
                </span>
                <div>
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="mt-1 text-stone-600">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a
              href={AMAZON_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-xl bg-stone-950 px-8 py-4 font-bold text-white transition hover:bg-stone-800"
            >
              Read More on Amazon →
            </a>
          </div>
        </div>
      </section>

      {/* AUTHOR */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-4xl rounded-3xl bg-stone-950 p-8 text-white md:p-12">
          <p className="text-sm font-bold uppercase tracking-widest text-amber-500">
            About the Author
          </p>
          <h2 className="mt-3 text-3xl font-black">Daniel Dillard</h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-stone-300">
            A dad of four, rebuilding his identity, his confidence, and his
            life after divorce — in real time, with his children watching.
            This is his true story, not a lecture from the sidelines.
          </p>
        </div>
      </section>

      {/* FREE RESOURCE */}
      <section className="px-6 pb-16">
        <div className="mx-auto max-w-3xl rounded-3xl border-2 border-dashed border-amber-500 bg-amber-50 p-8 text-center md:p-12">
          <p className="text-sm font-bold uppercase tracking-widest text-amber-700">
            Free Resource
          </p>
          <h2 className="mt-4 text-3xl font-black">
            7-Day Divorce Recovery Guide Coming Soon
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-stone-600">
            The free guide is not available yet. Check back for updates — and
            start with the book in the meantime.
          </p>
          <a
            href={AMAZON_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-xl bg-amber-600 px-8 py-4 font-bold text-white hover:bg-amber-700"
          >
            Get the Book on Amazon →
          </a>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-amber-600 px-6 py-16 text-center text-white">
        <h2 className="text-3xl font-black md:text-4xl">
          Your Next Chapter Starts Here.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-amber-100">
          Start rebuilding your life one step at a time.
        </p>
        <a
          href={AMAZON_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block rounded-xl bg-white px-8 py-4 text-lg font-extrabold text-stone-950 shadow-xl transition hover:scale-105"
        >
          Get Daniel&apos;s Divorce Recovery — $9.99 →
        </a>
        <p className="mt-4 text-sm text-amber-100">
          Kindle Edition • Free with Kindle+
        </p>
      </section>

      <footer className="px-6 py-8 text-center text-sm text-stone-500">
        © {new Date().getFullYear()} Daniel&apos;s Divorce Recovery. All rights
        reserved.
      </footer>
    </main>
  );
}
