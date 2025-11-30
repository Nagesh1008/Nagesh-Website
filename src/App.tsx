import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Opportunities from './components/Opportunities';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <About />
      <Services />
      <Opportunities />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
