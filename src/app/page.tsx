import Hero from "@/components/home/Hero";
import Navbar from "@/components/layout/Navbar";
import Info from "@/components/home/Info";
import Overlay from "@/components/Overlay";
import Discography from "@/components/music/Discography";

export default function Home() {
  return (
    <>
      <Overlay />
      <Navbar />
      <Hero />
      <Info />
      <Discography />
    </>
  );
}
