import { Header}  from './components/Header';
import { Hero }   from './components/Hero';
import { Services } from './components/Services';
import { WhyChoose } from './components/WhyChoose';
import { HowItWorks } from './components/HowItWorks';
import { Testimonials } from './components/Testimonials';
import { Contact }  from './components/Contact';
import { Footer }  from './components/Footer';

function App() {
  return (
    <div id="top" className="min-h-screen bg-white">
      <Header />
      <main className="pt-16">
        <Hero />
        <Services />
        <WhyChoose />
        <HowItWorks />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
