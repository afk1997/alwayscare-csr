import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { SevaInAction } from './components/sections/SevaInAction';
import { WhyUs } from './components/sections/WhyUs';
import { ImpactStats } from './components/sections/ImpactStats';
import { Partnerships } from './components/sections/Partnerships';
import { Trust } from './components/sections/Trust';
import { Benefits } from './components/sections/Benefits';
import { CTA } from './components/sections/CTA';
import { FAQ } from './components/sections/FAQ';
import { Footer } from './components/layout/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background font-sans text-text antialiased">
      <Navbar />
      <main>
        <Hero />
        <SevaInAction />
        <WhyUs />
        <ImpactStats />
        <Partnerships />
        <Trust />
        <Benefits />
        <CTA />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}

export default App
