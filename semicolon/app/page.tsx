import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Roles from "@/components/Roles";
import Workflow from "@/components/Workflow";
import Languages from "@/components/Languages";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Roles />
        <Workflow />
        <Languages />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
