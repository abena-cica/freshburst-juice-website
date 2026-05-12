import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import HeroSection from "@/components/sections/HeroSection";
import ProductsSection from "@/components/sections/ProductsSection";
import AboutSection from "@/components/sections/AboutSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FAQSection from "@/components/sections/FAQSection";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0F172A]">
      <Navbar />
      <CartDrawer />
      <FloatingWhatsApp />

      <HeroSection />
      <ProductsSection />
      <AboutSection />
      <TestimonialsSection />
      <FAQSection />

      <Footer />
    </main>
  );
}
