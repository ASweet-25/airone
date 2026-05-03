import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const Route = createFileRoute("/account/login")({
  component: () => (
    <div className="bg-bone min-h-screen">
      <Header />
      <section className="mx-auto max-w-[420px] px-6 py-32">
        <p className="eyebrow mb-6">Account</p>
        <h1 className="font-display text-ink mb-12" style={{ fontSize: 56, lineHeight: 1 }}>Sign in.</h1>
        <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="eyebrow block mb-2">Email</label>
            <input type="email" className="w-full bg-transparent border-b border-ink/40 focus:border-champagne outline-none py-2" />
          </div>
          <div>
            <label className="eyebrow block mb-2">Password</label>
            <input type="password" className="w-full bg-transparent border-b border-ink/40 focus:border-champagne outline-none py-2" />
          </div>
          <button className="w-full h-14 bg-ink text-bone hover:bg-ember uppercase" style={{ fontSize: 12, letterSpacing: "0.2em" }}>
            Continue
          </button>
        </form>
      </section>
      <Footer />
    </div>
  ),
});
