import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PasswordGenerator } from './components/PasswordGenerator';
import { SecurityFeatures } from './components/SecurityFeatures';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-bg-main text-text-primary">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white shadow-md focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Hero />
        <PasswordGenerator />
        <SecurityFeatures />
      </main>

      <Footer />
    </div>
  );
}

export default App;
