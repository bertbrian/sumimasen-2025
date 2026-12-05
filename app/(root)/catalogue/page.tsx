import Image from "next/image";

export const metadata = {
  title: "Catalogue",
};

const PDF = "/katalog-distributor-sumimasen.pdf";
// Page images rendered from the PDF; re-render them when the PDF changes.
const PAGES = Array.from({ length: 8 }, (_, i) => `/catalogue/page-${i + 1}.jpg`);

export default function Page() {
  return (
    <section className="pt-4 lg:pt-12">
      <h3 className="pb-6 text-center text-4xl font-semibold lg:text-6xl">
        Catalogue
      </h3>
      <div className="flex flex-col items-center gap-3 px-4 pb-8 lg:pb-16">
        <a
          href={PDF}
          download
          className="rounded-full bg-gradient-to-r from-green-400 via-green-500 to-green-600 px-6 py-2.5 text-center text-sm font-medium text-white shadow-lg shadow-green-500/50 hover:bg-gradient-to-l focus:ring-4 focus:ring-green-300 focus:outline-none"
        >
          Download Katalog (PDF)
        </a>
        <p className="text-sm text-white/60 md:hidden">
          Ketuk halaman untuk memperbesar
        </p>
      </div>
      <div className="mx-auto flex max-w-3xl flex-col gap-3 pb-14 sm:gap-6 sm:px-4 lg:gap-10 lg:pb-32">
        {PAGES.map((src, i) => (
          // Full-size image in a new tab lets phones pinch-zoom the small catalogue text.
          <a key={src} href={src} target="_blank" rel="noopener noreferrer">
            <Image
              src={src}
              alt={`Katalog Distributor Sumimasen halaman ${i + 1}`}
              width={1200}
              height={1697}
              priority={i === 0}
              sizes="(max-width: 768px) 100vw, 768px"
              className="h-auto w-full shadow-2xl shadow-violet-950/60 sm:rounded-xl sm:ring-1 sm:ring-white/10"
            />
          </a>
        ))}
      </div>
    </section>
  );
}
