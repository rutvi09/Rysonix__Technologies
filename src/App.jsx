import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import WhyChoose from "./pages/WhyChoose";
import Contact from "./pages/Contact";
import CTA from "./pages/CTA";
import Footer from "./pages/Footer";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100 dark:from-black dark:via-zinc-950 dark:to-black transition-all duration-700">
      <Navbar />

      <Home />
      <About />
      <Services />
      <Portfolio />
  
      <Contact />
      <Footer />
    </div>
  );
}

export default App;