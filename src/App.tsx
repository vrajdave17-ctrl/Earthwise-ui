import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { Dashboard } from '@/components/Dashboard';
import { CaseStudies } from '@/components/CaseStudies';
import { Community } from '@/components/Community';
import { Pledge } from '@/components/Pledge';
import { Footer } from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-surface-950 font-body text-slate-200 antialiased selection:bg-leaf-400/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Dashboard />
        <CaseStudies />
        <Community />
        <Pledge />
      </main>
      <Footer />
    </div>
  );
}

export default App;
