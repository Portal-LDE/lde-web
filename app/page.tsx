import FeaturedCourses from "@/components/landingPage/featuredCourses";
import FeaturedNews from "@/components/landingPage/featuredNews";
import Footer from "@/components/landingPage/footer";
import Header from "@/components/landingPage/header";
import Hero from "@/components/landingPage/hero";
import StartFromHere from "@/components/landingPage/startFromHere";



export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <StartFromHere />
      <FeaturedCourses />
      <FeaturedNews />
      <Footer />
    </>
  );
}
