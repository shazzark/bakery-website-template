import { Navbar } from "@/components/Navbar";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/sections/HeroSection";
import { ProductsSection } from "@/sections/ProductsSection";
import { DeliverySection } from "@/sections/DeliverySection";
import { TestimonialsSection } from "@/sections/TestimonialsSection";
import { FAQSection } from "@/sections/FAQSection";

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <ProductsSection />
      <DeliverySection />
      <TestimonialsSection />
      <FAQSection />
      <Footer />
      <WhatsAppButton variant="floating" />
    </main>
  );
}
