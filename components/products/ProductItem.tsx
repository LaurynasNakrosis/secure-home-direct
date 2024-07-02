import { Product } from "@/lib/models/ProductModel";
import Image from "next/image";
import Link from "next/link";
import React from "react";
//import { Rating } from './Rating'

export default function ProductItem({ product }: { product: Product }) {
  // Normalize the image URL
  // const normalizedImageUrl = product.image
  //   ? product.image.replace(/\.jpeg$/, ".jpg")
  //   : "";
  // Log the original and normalized image URLs
  // console.log("Original Image URL:", product.image);
  // console.log("Normalized Image URL:", normalizedImageUrl);

  return (
    <div className="card bg-base-300 shadow-xl mb-4">
      <figure>
        <Link href={`/product/${product.slug}`}>
          {product.image ? (
            <Image
              src={product.image}
              alt={product.name}
              width={640}
              height={640}
              sizes="100vw"
              style={{
                width: "100%",
                height: "auto",
              }}
            />
          ) : (
            <div className="w-full h-64 bg-gray-200 flex items-center justify-center">
              <span>No Image</span>
            </div>
          )}
        </Link>
      </figure>
      <div className="card-body">
        <Link href={`/product/${product.slug}`}>
          <h2 className="card-title font-normal">{product.name}</h2>
        </Link>
        {/* <Rating value={product.rating} caption={`(${product.numReviews})`} /> */}
        <p className="mb-2">{product.brand}</p>
        <div className="card-actions flex items-center justify-between">
          <span className="text-2xl">${product.price}</span>
        </div>
      </div>
    </div>
  );
}
