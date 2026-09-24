 "use client"; 
import { useState} from 'react';
const AMAZON_URL =
  "https://www.amazon.com/dp/B0H269CSG5?ref_=cm_sw_r_ffobk_cp_ud_dp_3TQMVXS8WRIADV38INJY&bestFormat=true";

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSignup(e: React.FormEvent) {
    e.preventDefault();

    if (!email) return;

    // Replace this later with your email service:
    // ConvertKit, Mailchimp, Brevo, etc.
    console.log("New subscriber:", email);

    setSubmitted(true);
    setEmail("");
  }

  return (
    <main className="min-h-screen bg-white text-gray-900">

      {/* HERO */}
      <section className="bg-gray-950 text-white px-6 py-20">
        <div className="mx-auto max-w-5xl text-center">

          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-gray-300">
            Daniel's Divorce Recovery
          </p>

          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            Divorce Changed Everything.
            <br />
            It Doesn't Have to Define What Comes Next.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-300">
            A practical and personal guide for dads trying to rebuild their
            identity, regain their confidence, and stay connected with their
            children after divorce.
          </p>

          <div className="mt-10">
            <a
              href={AMAZON_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-xl bg-white px-8 py-4 text-lg font-bold text-gray-950 shadow-lg transition hover:scale-105"
            >
              Get Daniel's Divorce Recovery on Amazon →
            </a>
          </div>

          <p className="mt-4 text-sm text-gray-400">
            Available on Amazon
          </p>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-4xl">

          <h2 className="text-center text-3xl font-bold md:text-4xl">
            You're Not the Only Dad Starting Over.
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">

            <div className="rounded-2xl border p-6 shadow-sm">
              <h3 className="text-xl font-bold">
                Lost Your Direction?
              </h3>
              <p className="mt-3 text-gray-600">
                Divorce can leave you wondering who you are and what your
                future is supposed to look like.
              </p>
            </div>

            <div className="rounded-2xl border p-6 shadow-sm">
              <h3 className="text-xl font-bold">
                Struggling With Your Kids?
              </h3>
              <p className="mt-3 text-gray-600">
                Learn ways to approach the next chapter while keeping your
                relationship with your children at the center.
              </p>
            </div>

            <div className="rounded-2xl border p-6 shadow-sm">
              <h3 className="text-xl font-bold">
                Ready to Rebuild?
              </h3>
              <p className="mt-3 text-gray-600">
                Your divorce may be part of your story, but it doesn't have to
                be the end of it.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* BOOK */}
      <section className="bg-gray-100 px-6 py-16">
        <div className="mx-auto max-w-5xl">

          <div className="grid items-center gap-12 md:grid-cols-2">

            <div className="flex justify-center">
              <div className="flex h-[420px] w-[280px] items-center justify-center rounded-lg bg-gray-900 p-8 text-center text-white shadow-2xl">

                <div>
                  <p className="text-sm uppercase tracking-widest">
                    Daniel's
                  </p>

                  <h2 className="mt-4 text-4xl font-bold">
                    Divorce
                    <br />
                    Recovery
                  </h2>

                  <div className="mx-auto my-8 h-px w-20 bg-white" />

                  <p className="text-sm">
                    Rebuilding Yourself
                    <br />
                    After Divorce
                  </p>
                </div>

              </div>
            </div>

            <div>

              <p className="text-sm font-bold uppercase tracking-widest text-gray-500">
                The Book
              </p>

              <h2 className="mt-3 text-4xl font-bold">
                Daniel's Divorce Recovery
              </h2>

              <p className="mt-6 text-lg leading-8 text-gray-600">
                If you're a dad trying to figure out what comes after divorce,
                this book was created to help you think differently about your
                next chapter.
              </p>

              <ul className="mt-8 space-y-4">

                <li>✓ Rebuilding your identity</li>
                <li>✓ Working through difficult emotions</li>
                <li>✓ Navigating fatherhood after divorce</li>
                <li>✓ Rebuilding confidence</li>
                <li>✓ Finding purpose again</li>

              </ul>

              <a
                href={AMAZON_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-10 inline-block rounded-xl bg-gray-950 px-8 py-4 font-bold text-white transition hover:bg-gray-800"
              >
                Read More on Amazon →
              </a>

            </div>

          </div>
        </div>
      </section>

      {/* FREE RESOURCE / EMAIL CAPTURE */}
      <section className="px-6 py-20">

        <div className="mx-auto max-w-3xl rounded-3xl bg-gray-950 p-8 text-center text-white md:p-12">

          <p className="text-sm font-bold uppercase tracking-widest text-gray-400">
            Free Resource
          </p>

          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Get the 7-Day Divorce Recovery Guide
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-gray-300">
            Get practical encouragement delivered to your inbox to help you
            begin rebuilding your confidence, purpose, and relationship with
            your children.
          </p>

          {!submitted ? (
            <form
              onSubmit={handleSignup}
              className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
            >

              <label htmlFor="email" className="sr-only">
                Email address
              </label>

              <input
                id="email"
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 rounded-xl px-4 py-4 text-gray-900 outline-none"
              />

              <button
                type="submit"
                className="rounded-xl bg-white px-6 py-4 font-bold text-gray-950 hover:bg-gray-200"
              >
                Get the Guide
              </button>

            </form>
          ) : (
            <div className="mt-8 rounded-xl bg-white p-5 font-semibold text-gray-950">
              You're on the list. Check your email for the guide.
            </div>
          )}

        </div>
      </section>

      {/* SEO CONTENT */}
      <section className="border-t px-6 py-16">

        <div className="mx-auto max-w-4xl">

          <h2 className="text-3xl font-bold">
            Divorce Recovery for Dads
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            Divorce can create a major transition in a man's life. Questions
            about fatherhood, identity, relationships, finances, confidence,
            and the future can all become overwhelming at the same time.
          </p>

          <p className="mt-5 leading-8 text-gray-600">
            Daniel's Divorce Recovery focuses on the process of moving forward
            and rebuilding your life after divorce. The goal isn't to pretend
            the experience didn't happen. It's to begin creating the next
            chapter.
          </p>

          <p className="mt-5 leading-8 text-gray-600">
            If you're searching for divorce recovery books for men, divorce
            recovery for dads, rebuilding after divorce, or ways to reconnect
            with yourself after a marriage ends, Daniel's Divorce Recovery is
            available on Amazon.
          </p>

          <div className="mt-8">
            <a
              href={AMAZON_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline"
            >
              View Daniel's Divorce Recovery on Amazon →
            </a>
          </div>

        </div>

      </section>

      {/* FINAL CTA */}
      <section className="bg-gray-950 px-6 py-16 text-center text-white">

        <h2 className="text-3xl font-bold md:text-4xl">
          Your Next Chapter Starts Here.
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-gray-300">
          Start rebuilding your life one step at a time.
        </p>

        <a
          href={AMAZON_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block rounded-xl bg-white px-8 py-4 font-bold text-gray-950"
        >
          Get the Book on Amazon →
        </a>

      </section>

      {/* FOOTER */}
      <footer className="px-6 py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Daniel's Divorce Recovery. All rights
        reserved.
      </footer>

    </main>
  );
}