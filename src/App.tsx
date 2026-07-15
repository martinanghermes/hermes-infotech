import { Analytics } from '@vercel/analytics/react';
import { ThemeProvider } from './hooks/useTheme';
import { Navbar } from './components/Navbar';
import { BackToTop } from './components/BackToTop';
import { Hero } from './sections/Hero';
import { WhyChooseUs } from './sections/WhyChooseUs';
import { Pricing } from './sections/Pricing';
import { Process } from './sections/Process';
import { Services } from './sections/Services';
import { Solutions } from './sections/Solutions';
import { Technology } from './sections/Technology';
import { Portfolio } from './sections/Portfolio';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen relative">
        <Navbar />
        <main>
          <Hero />
          <WhyChooseUs />
          <Pricing />
          <Process />
          <Services />
          <Solutions />
          <Technology />
          <Portfolio />
          <Contact />
        </main>
        <Footer />
        <BackToTop />
      </div>
      <Analytics />
    </ThemeProvider>
  );
}

export default App;
