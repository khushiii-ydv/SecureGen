import { Lock } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SecurityFeatures } from './components/SecurityFeatures';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-main text-text-primary">
      <Navbar />

      <main className="flex-1">
        <Hero />

        <section
          aria-label="Password generator workspace"
          className="mx-auto w-full max-w-2xl px-4 pb-6 sm:px-6"
        >
          <div className="rounded-[20px] border border-panel-surface bg-panel-dark p-6 text-center text-white shadow-xl sm:p-8">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-panel-surface text-accent-light">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-lg font-semibold tracking-tight">
              Password Generator Panel
            </h2>
            <p className="mt-1.5 text-sm text-slate-300">
              UI foundation ready. Generator controls arrive in Phase 3.
            </p>
          </div>
        </section>

        <SecurityFeatures />
      </main>

      <Footer />
    </div>
  );
}

export default App;
