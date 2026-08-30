import Image from "next/image";
import Carousel from "@/components/Carousel";

import crowdPhoto from "@/assets/images/bfmv-download-2025.webp";
import fullBand from "@/assets/images/bfmv-full-band.webp";
import carousel1 from "@/assets/images/carousel/carousel-1.webp";
import carousel2 from "@/assets/images/carousel/carousel-2.webp";
import carousel3 from "@/assets/images/carousel/carousel-3.webp";
import carousel4 from "@/assets/images/carousel/carousel-4.webp";
import carousel5 from "@/assets/images/carousel/carousel-5.webp";
import carousel6 from "@/assets/images/carousel/carousel-6.webp";
import carousel7 from "@/assets/images/carousel/carousel-7.webp";
import carousel8 from "@/assets/images/carousel/carousel-8.webp";
import carousel9 from "@/assets/images/carousel/carousel-9.webp";
import carousel10 from "@/assets/images/carousel/carousel-10.webp";

const slides = [
  carousel1,
  carousel2,
  carousel3,
  carousel4,
  carousel5,
  carousel6,
  carousel7,
  carousel8,
  carousel9,
  carousel10,
];

export default function Hero() {
  return (
    <div
      className="grid grid-cols-6 grid-rows-5 gap-2 max-w-8xl mx-auto p-4 pt-24 h-screen animate-fade-in-up"
      id="home">
      <div
        className="col-span-4 row-span-3 relative group overflow-hidden bg-accent rounded-lg"
        id="bento 1">
        <Carousel
          slides={slides}
          autoSlide={true}
          autoSlideInterval={3000}
          imageClassName="object-cover transition-transform duration-700"
          placeholder="blur"
        />
      </div>
      <div
        className="col-span-2 row-span-2 col-start-5 relative group overflow-hidden bg-accent rounded-lg"
        id="bento 2">
        <Image
          src={fullBand}
          alt="Bullet For My Valentine live photo on Download Festival 2025"
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          placeholder="blur"
        />
      </div>
      <div
        className="col-span-4 row-span-2 col-start-1 row-start-4 relative group overflow-hidden bg-accent rounded-lg"
        id="bento 3">
        <Image
          src={crowdPhoto}
          alt="Bullet For My Valentine live photo on Download Festival 2025"
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          placeholder="blur"
        />
      </div>
      <div
        className="col-span-2 row-span-3 col-start-5 row-start-3  bg-accent rounded-lg"
        id="bento 4">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/video-overlay.webp"
          className="w-full h-full object-cover rounded-lg">
          <source src="/media/bfmv-video.webm" type="video/webm" />
          <source src="/media/bfmv-video.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  );
}
