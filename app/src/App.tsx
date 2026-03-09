import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import About from './sections/About';
import SelectedWork from './sections/SelectedWork';
import Services from './sections/Services';
import Process from './sections/Process';
import Journal from './sections/Journal';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="relative bg-white min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <About />
        <SelectedWork />
        <Services />
        <Process />
        <Journal />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
