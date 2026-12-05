export const metadata = {
  title: "Catalogue",
};

const PDF = "/katalog-distributor-sumimasen.pdf";

export default function Page() {
  return (
    <section className="pt-4 lg:pt-12">
      <h3 className="pb-8 text-center text-4xl font-semibold lg:pb-12 lg:text-6xl">
        Catalogue
      </h3>
      <div className="container mx-auto px-6 pb-14 lg:pb-32">
        <iframe
          src={PDF}
          title="Katalog Distributor Sumimasen"
          className="h-[80vh] w-full rounded border"
        />
        <p className="pt-6 text-center">
          <a href={PDF} download className="underline">
            Download Katalog (PDF)
          </a>
        </p>
      </div>
    </section>
  );
}
