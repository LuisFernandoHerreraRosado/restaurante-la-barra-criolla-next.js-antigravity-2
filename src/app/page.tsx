import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ExecutiveMenu from "@/components/ExecutiveMenu";
import AlaCarteMenu from "@/components/AlaCarteMenu";
import DeliveryInfo from "@/components/DeliveryInfo";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <ExecutiveMenu />
        <AlaCarteMenu />
        <DeliveryInfo />
        <BookingForm />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}


