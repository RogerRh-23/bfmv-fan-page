import Image from "next/image";
import jkj1 from "@/assets/images/history/jkj-era (3).webp";
import jkj2 from "@/assets/images/history/jkj-era (1).webp";
import jkj3 from "@/assets/images/history/jkj-era (6).webp";
import tp1 from "@/assets/images/history/tp-era (5).webp";
import tp2 from "@/assets/images/history/tp-era (6).webp";
import tp3 from "@/assets/images/history/tp-era (1).webp";
import tp4 from "@/assets/images/history/tp-era (4).webp";
import saf1 from "@/assets/images/history/saf-era (1).webp";
import saf2 from "@/assets/images/history/saf-era (2).webp";
import saf3 from "@/assets/images/history/saf-era (3).webp";
import saf4 from "@/assets/images/history/saf-era (4).webp";
import saf5 from "@/assets/images/history/saf-era (5).webp";
import fever1 from "@/assets/images/history/fever-era (2).webp";
import fever2 from "@/assets/images/history/fever-era (6).webp";
import fever3 from "@/assets/images/history/fever-era (3).webp";
import fever4 from "@/assets/images/history/fever-era (5).webp";
import fever5 from "@/assets/images/history/fever-era (7).webp";
import tt1 from "@/assets/images/history/tt-era (1).webp";
import tt2 from "@/assets/images/history/tt-era (2).webp";
import tt3 from "@/assets/images/history/tt-era (3).webp";
import tt4 from "@/assets/images/history/tt-era (4).webp";
import tt5 from "@/assets/images/history/tt-era (6).webp";
import venom1 from "@/assets/images/history/venom-era (1).webp";
import venom2 from "@/assets/images/history/venom-era (2).webp";
import venom3 from "@/assets/images/history/venom-era (3).webp";
import venom4 from "@/assets/images/history/venom-era (4).webp";
import venom5 from "@/assets/images/history/venom-era (5).webp";
import gravity1 from "@/assets/images/history/gravity-era (1).webp";
import gravity2 from "@/assets/images/history/gravity-era (2).webp";
import gravity3 from "@/assets/images/history/gravity-era (3).webp";
import gravity4 from "@/assets/images/history/gravity-era (4).webp";
import gravity5 from "@/assets/images/history/gravity-era (5).webp";
import bfmv1 from "@/assets/images/history/bfmv-era (1).webp";
import bfmv2 from "@/assets/images/history/bfmv-era (2).webp";
import bfmv3 from "@/assets/images/history/bfmv-era (3).webp";
import bfmv4 from "@/assets/images/history/bfmv-era (4).webp";

export default function Info() {
  return (
    <div
      id="about"
      className="max-w-8xl mx-auto p-4 h-screen animate-fade-in-up">
      <div className="relative mt-8 text-lg text-accent">
        <h1 className="flex rounded-lg h-full font-playfair-medium text-6xl text-accent items-center justify-center">
          Bullet For My Valentine
        </h1>

        <div className="h-240 w-full grid grid-cols-5 grid-rows-7 gap-2 pt-4 relative">
          <div className="col-span-3 row-span-4">
            <Image
              src={jkj1}
              alt="jeff kill john matt"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-2 row-span-7 col-start-4">
            <Image
              src={jkj2}
              alt="jeff kill john matt"
              className="object-cover h-full w-full transition-transform duration-700 grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-3 row-span-3 row-start-5">
            <Image
              src={jkj3}
              alt="jeff kill john full band"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
        </div>
        <div className="absolute w-4xl top-60 left-30 right-0 z-10 mt-8 justify-left text-accent font-poppins-bold text-lg leading-relaxed bg-black/50 backdrop-blur-sm p-4 rounded-lg">
          <h2 className="font-playfair-medium text-4xl">
            <strong>The Genesis: Jeff Killed John (1998 – 2003)</strong>
          </h2>
          <p>
            The story began in the valleys of Bridgend, Wales. Matthew Tuck,
            Michael "Padge" Paget, Michael "Moose" Thomas, and Nick Crandle
            formed Jeff Killed John. During this formative period, the band cut
            their teeth in local pubs, channelling a sound heavily influenced by
            the Nu-Metal and Grunge movements.
          </p>
          <p className="mt-4">
            The Turning Point: After recording a six-track EP that remained
            largely unreleased, bassist Nick Crandle departed. With the arrival
            of Jason "Jay" James, the band underwent a creative epiphany. They
            ditched the trend-hopping sound of the late 90s for a faster, more
            melodic approach to metal, rechristening themselves as Bullet For My
            Valentine.
          </p>
        </div>
        <div className="h-240 w-full grid grid-cols-5 grid-rows-7 gap-2 pt-2">
          <div className="col-span-2 row-span-3">
            <Image
              src={tp1}
              alt="the poison era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="row-span-3 col-start-3">
            <Image
              src={tp4}
              alt="the poison era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-2 row-span-7 col-start-4">
            <Image
              src={tp2}
              alt="the poison era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-3 row-span-4 row-start-4">
            <Image
              src={tp3}
              alt="the poison era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
        </div>
        <div className="h-240 w-full grid grid-cols-6 grid-rows-5 gap-2 pt-2">
          <div className="col-span-2 row-span-5">
            <Image
              src={saf2}
              alt="scream aim fire era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-2 row-span-3 col-start-3">
            <Image
              src={saf3}
              alt="scream aim fire era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-2 row-span-3 col-start-5 row-start-3">
            <Image
              src={saf5}
              alt="scream aim fire era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-2 row-span-2 col-start-5 row-start-1">
            <Image
              src={saf1}
              alt="scream aim fire era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-2 row-span-2 col-start-3 row-start-4">
            <Image
              src={saf4}
              alt="scream aim fire era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
        </div>
        <div className="h-240 w-full grid grid-cols-5 grid-rows-5 gap-2 pt-2">
          <div className="col-span-2 row-span-3">
            <Image
              src={fever1}
              alt="fever era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-3 row-span-2 col-start-1 row-start-4">
            <Image
              src={fever2}
              alt="fever era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="row-span-3 col-start-3 row-start-1">
            <Image
              src={fever3}
              alt="fever era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-2 row-span-2 col-start-4 row-start-1">
            <Image
              src={fever4}
              alt="fever era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-2 row-span-3 col-start-4 row-start-3">
            <Image
              src={fever5}
              alt="fever era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
        </div>

        <div className="h-240 w-full grid grid-cols-6 grid-rows-5 gap-2 pt-2">
          <div className="col-span-2 row-span-3">
            <Image
              src={tt5}
              alt="temper temper era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-2 row-span-5 col-start-5 row-start-1">
            <Image
              src={tt2}
              alt="temper temper era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-2 row-span-3 col-start-3 row-start-3">
            <Image
              src={tt3}
              alt="temper temper era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-2 row-span-2 col-start-3 row-start-1">
            <Image
              src={tt4}
              alt="temper temper era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-2 row-span-2 row-start-4">
            <Image
              src={tt1}
              alt="temper temper era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
        </div>

        <div className="h-240 w-full grid grid-cols-6 grid-rows-5 gap-2 pt-2">
          <div className="col-span-2 row-span-5 col-start-3 row-start-1">
            <Image
              src={venom4}
              alt="venom era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-2 row-span-2 col-start-1 row-start-1">
            <Image
              src={venom3}
              alt="venom era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-2 row-span-3 col-start-5">
            <Image
              src={venom2}
              alt="venom era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-2 row-span-3 row-start-3">
            <Image
              src={venom1}
              alt="venom era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-2 row-span-2 col-start-5 row-start-4">
            <Image
              src={venom5}
              alt="venom era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
        </div>

        <div className="h-240 w-full grid grid-cols-5 grid-rows-7 gap-2 pt-2">
          <div className="col-span-3 row-span-4">
            <Image
              src={gravity1}
              alt="gravity era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-2 row-span-2 col-start-4">
            <Image
              src={gravity2}
              alt="gravity era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-2 row-span-2 col-start-4 row-start-3">
            <Image
              src={gravity3}
              alt="gravity era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-2 row-span-3 row-start-5">
            <Image
              src={gravity4}
              alt="gravity era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-3 row-span-3 col-start-3 row-start-5">
            <Image
              src={gravity5}
              alt="gravity era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
        </div>

        <div className="h-240 w-full grid grid-cols-5 grid-rows-6 gap-2 pt-2">
          <div className="col-span-2 row-span-3">
            <Image
              src={bfmv1}
              alt="self-titled era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-3 row-span-3 col-start-3">
            <Image
              src={bfmv2}
              alt="self-titled era"
              className="object-cover h-full w-full transition-transform duration-700 grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-3 row-span-3 row-start-4">
            <Image
              src={bfmv3}
              alt="self-titled era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
          <div className="col-span-2 row-span-3 col-start-4 row-start-4">
            <Image
              src={bfmv4}
              alt="self-titled era"
              className="object-cover h-full w-full transition-transform duration-700 object-top grayscale backdrop-blur-xs rounded-lg hover:grayscale-0"
              placeholder="blur"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
