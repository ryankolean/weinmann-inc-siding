import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Materials from './components/Materials';
import Portfolio from './components/Portfolio';
import WhyChooseUs from './components/WhyChooseUs';
import About from './components/About';
import ServiceArea from './components/ServiceArea';
import Testimonials from './components/Testimonials';
import Financing from './components/Financing';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Services />
      <Materials />
      <Portfolio />
      <WhyChooseUs />
      <About />
      <ServiceArea />
      <Testimonials />
      <Financing />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
