
import AboutSection from "../components/home/AboutSection";
import ContactSection from "../components/home/ContactSection";
import CoursesSection from "../components/home/CoursesSection";
import FacilitiesSection from "../components/home/FacilitiesSection";
import GallerySection from "../components/home/GallerySection";
import Hero from "../components/home/Hero";
import WhyChooseUs from "../components/home/WhyChooseUs";

export default function Home() {
  return (
    <main>
      <Hero />
      <AboutSection />
      <CoursesSection />
      <WhyChooseUs />
      <FacilitiesSection />
      <GallerySection />
      <ContactSection />
    </main>
  );
}
