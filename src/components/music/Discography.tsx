import Image from "next/image";
import hob from "@/assets/images/albums/hob-ep.webp";

export default function Discography() {
  return (
    <div className="flex flex-col items-center justify-center">
      <h1 className="text-2xl font-bold text-white mb-4">Discography</h1>
      <div className="flex flex-wrap justify-center">
        <Image src={hob} alt="Discography" width={500} height={500} />
      </div>
    </div>
  );
}
