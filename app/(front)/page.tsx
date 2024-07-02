import ProductItem from "@/components/products/ProductItem";
import { Metadata } from "next";
import productServices from "@/lib/services/productService";
import { convertDocToObj } from "@/lib/utils";
import HeroCarousel from "@/components/body/HeroCarousel";
import Link from "next/link";

export const metadata: Metadata = {
  title: process.env.NEXT_PUBLIC_APP_NAME || "Secure Home Direct",
  description:
    process.env.NEXT_PUBLIC_APP_DESC ||
    "Nextjs, Server components, Next auth, daisyui, zustand",
};

export default async function Home() {
  const featuredProducts = await productServices.getFeatured();
  const latestProducts = await productServices.getLatest();

  //console.log("Featured Products:", featuredProducts); // Log the featured products
  //console.log("ALL Products:", latestProducts); // Log the latest products

  return (
    <>
      <HeroCarousel latestProducts={latestProducts} />
      <h2 className="text-2xl py-2">Latest Proucts</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {latestProducts.map((product) => (
          <ProductItem
            product={convertDocToObj(product)}
            key={product.slug}
          ></ProductItem>
        ))}
      </div>
    </>
  );
}
