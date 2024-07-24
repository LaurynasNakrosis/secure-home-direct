"use client";
import React, { useEffect } from "react";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from "react-responsive-carousel";
import { Product } from "@/lib/models/ProductModel";
import Image from "next/image";
import Link from "next/link";

type Props = {
  latestProducts: Product[];
};

export default function HeroCarousel({ latestProducts }: Props) {
  return (
    <div className="w-full carousel rounded-box mt-4">
      {/* Add a static message for verification */}
      <Carousel
        autoPlay
        infiniteLoop
        showStatus={false}
        showIndicators={false}
        showThumbs={false}
        interval={5000}
        className="carousel-item relative w-full"
      >
        {latestProducts.map((product) => (
          <Link key={product._id} href={`/product/${product.slug}`}>
            <div key={product._id}>
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  width={800}
                  height={800}
                  className="  h-[300px] sm:h-[200px] sm:px-[240px] lg:px-[380px] xl:px-[580px]"
                />
              ) : (
                <div className="w-full h-64 bg-gray-200 flex items-center justify-center">
                  <span>No Image</span>
                </div>
              )}
            </div>
          </Link>
        ))}
      </Carousel>
    </div>
  );
}
