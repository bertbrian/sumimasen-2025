import Image from "next/image";
import { Suspense } from "react";
// import ProductList from "../_components/ProductList";
// import Spinner from "../_components/Spinner";

export const metadata = {
  title: "Products",
};

export default function Page() {
  return (
    <>
      <span className="flex justify-center text-center">deksripsi</span>
      <span className="flex justify-center text-center">
        <Image
          src={
            "https://csggrbzsvonmdnfyvcmv.supabase.co/storage/v1/object/public/product_images/Cool.png"
          }
          width={100}
          height={100}
          unoptimized
          alt="test image"
        />
      </span>
      {/* <Suspense fallback={<Spinner />}>
        <ProductList />;
      </Suspense> */}
    </>
  );
}
