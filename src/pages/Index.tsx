import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Products from "@/components/Products";
import Catalog from "@/components/Catalog";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollBottle from "@/components/ScrollBottle";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <Products />
        <Catalog />
        <Contact />
      </main>
      <Footer />
      <ScrollBottle />
    </div>
  );
};

export default Index;