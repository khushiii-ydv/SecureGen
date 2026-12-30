import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PasswordGenerator } from './components/PasswordGenerator';
import { SecurityFeatures } from './components/SecurityFeatures';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-main text-text-primary">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <PasswordGenerator />
        <SecurityFeatures />
      </main>

      <Footer />
    </div>
  );
}

export default App;
