import Link from "next/link";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-10 md:px-8">
        <header className="rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-5 shadow-xl backdrop-blur-xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-3xl font-semibold">Contact Us</h1>
              <p className="mt-1 text-sm text-zinc-400">
                Reach out for support, feature requests, or collaboration.
              </p>
            </div>
            <Link
              href="/"
              className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-100 transition hover:border-indigo-400"
            >
              Back to Optimizer
            </Link>
          </div>
        </header>

        <section className="rounded-2xl border border-zinc-800/80 bg-zinc-900/60 p-5 shadow-xl backdrop-blur-xl">
          <div className="space-y-3 text-sm text-zinc-300">
            <p>
              Email: <span className="text-zinc-100">contact@cutoptimizer.app</span>
            </p>
            <p>
              We usually respond within 1-2 business days.
            </p>
          </div>
        </section>

      </main>

      <footer className="h-24 w-full border-t border-zinc-800/80 bg-zinc-900/70 shadow-xl backdrop-blur-xl">
        <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between text-xs text-zinc-300">
          <p>© {new Date().getFullYear()} Cut Optimizer</p>
          <p>Developed by Girum Berhanu</p>
          <div className="flex items-center gap-3">
            <Link href="/" className="hover:text-indigo-300">
              Optimizer
            </Link>
            <span>Thanks for visiting.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
