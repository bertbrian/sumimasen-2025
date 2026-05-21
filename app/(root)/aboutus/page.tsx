import Image from "next/image";

import mascotStrong from "@/public/mascot-strong.png";
import mascotHi from "@/public/mascot-hi.png";
import { EnvelopeIcon, PhoneIcon, MapPinIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

export const metadata = {
  title: "About Us",
};

export default function Page() {
  return (
    <section id="aboutus" className="pt-4 lg:pt-12">
      <div className="container mx-auto px-6 pb-8 lg:space-y-0">
        <div className="flex flex-col items-center space-y-4 pt-6 lg:flex-row lg:space-y-0 lg:space-x-4">
          <div>
            <h3 className="pb-4 text-center text-3xl font-semibold lg:text-left lg:text-4xl">
              About Us
            </h3>
            <p className="w-full text-center text-lg leading-relaxed lg:w-full lg:px-0 lg:text-justify lg:text-xl">
              <b>PT SUMIMASEN TETRAJAYA INDONESIA</b> is a importer and
              distributor of high-quality condoms dedicated to provide
              individuals with reliable protection and peace of mind.
            </p>
          </div>
          <div className="size-1/2 h-full lg:size-1/4">
            <Image
              unoptimized
              src={mascotHi}
              alt="mascott-hi"
              placeholder="blur"
              width={300}
              height={700}
            />
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-8 lg:space-y-0">
        <div className="flex flex-col-reverse items-end space-y-4 space-y-reverse space-x-0 pt-6 leading-relaxed lg:flex-row lg:space-y-0 lg:space-x-4">
          <div className="hidden size-3/4 h-full px-8 lg:block">
            <Image
              unoptimized
              src={mascotStrong}
              alt="mascott-strong"
              placeholder="blur"
              width={300}
              height={700}
            />
          </div>

          <div>
            <h3 className="pb-4 text-center text-3xl font-semibold lg:text-right lg:text-4xl">
              Mission
            </h3>
            <p className="w-full px-4 text-center text-lg lg:m-0 lg:w-full lg:px-0 lg:text-justify lg:text-xl lg:leading-normal">
              to empower individuals to make informed choices about their sexual
              health by offering a wide range of high-quality condoms that are
              effective, comfortable, and affordable. We believe that everyone
              deserves access to reliable protection to enjoy healthy and
              fulfilling relationships. <br /> we prioritize quality and safety
              in all our products. Our condoms undergo rigorous testing to meet
              international standards for strength, durability, and
              effectiveness. We use premium materials and advanced manufacturing
              processes to ensure that each condom provides reliable protection
              against sexually transmitted infections and unintended
              pregnancies.
            </p>
          </div>
        </div>
        <div className="w-full px-4 text-center text-lg lg:w-full lg:px-0 lg:text-justify lg:text-xl lg:leading-normal"></div>
      </div>

      <div className="container mx-auto flex flex-col-reverse items-center space-y-8 space-y-reverse px-8 py-20 text-center text-lg lg:flex-col lg:items-start lg:space-y-4 lg:text-left lg:text-2xl">
        <div className="flex flex-col items-center justify-center space-y-4 lg:flex-row lg:space-y-0 lg:space-x-3">
          <MapPinIcon className="w-[30px]" />
          <p>Jakarta, Indonesia</p>
        </div>

        <div className="flex flex-col items-center justify-center space-y-4 lg:flex-row lg:space-y-0 lg:space-x-3">
          <PhoneIcon className="w-[30px]" />
          <p>+62-851-7968-6686</p>
        </div>

        <div className="flex flex-col items-center justify-center space-y-4 lg:flex-row lg:space-y-0 lg:space-x-3">
          <Link href="mailto:sumimasentetrajayaid@gmail.com">
            <EnvelopeIcon className="w-[30px]" />
          </Link>
          <p>
            <Link href="mailto:sumimasentetrajayaid@gmail.com">
              sumimasentetrajayaid@gmail.com
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
