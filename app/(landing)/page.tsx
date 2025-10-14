import Hero from "@/components/hero";
import Services from "@/components/services";
import Testimonials from "@/components/testimonials";
import Insights from "@/components/insights";
import SuccessStories from "@/components/success_stories";
import Contact from "@/components/contact";
import ScrollSphere from "@/components/animations/sphere-animation";
import Pyramid from "@/components/animations/pyramid-animation";
export default function Home() {
  return (
    <>
    <ScrollSphere />
    <Pyramid />
    <Hero />
    <Services />
    <Testimonials />
    <Insights />
    <SuccessStories />
    <Contact />
    </>
  );
}
