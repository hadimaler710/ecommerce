"use client";

import Link from "next/link";
import { ShoppingCart, Star } from "lucide-react";
import { useCart } from "@/store/cart";
import { formatPrice } from "@/lib/utils";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    comparePrice?: number | null;
    images: string;
    stock: number;
    category: { name: string; slug: string };
    reviews: { rating: number }[];
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const cart = useCart();
  const images = JSON.parse(product.images) as string[];
  const mainImage = images[0] || "/placeholder.svg";
  const avgRating =
    product.reviews.length > 0
      ? product.reviews.reduce((sum, r) => sum + r.rating, 0) /
        product.reviews.length
      : 0;

  const discount = product.comparePrice
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0;

  return (
    <div className="group bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300">
      <Link href={`/products/${product.slug}`} className="block relative">
        <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
          {mainImage === "/placeholder.svg" ? (
            <div className="w-full h-full bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center">
              <span className="text-6xl">
                {product.category.name === "Electronics"
                  ? "💻"
                  : product.category.name === "Clothing"
                  ? "👕"
                  : product.category.name === "Home & Garden"
                  ? "🏠"
                  : product.category.name === "Books"
                  ? "📚"
                  : product.category.name === "Sports"
                  ? "⚽"
                  : "📦"}
              </span>
            </div>
          ) : (
            <img
              src={mainImage}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          )}
        </div>
        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
            -{discount}%
          </span>
        )}
        {product.stock === 0 && (
          <span className="absolute top-2 right-2 bg-gray-800 text-white text-xs font-bold px-2 py-1 rounded">
            Out of Stock
          </span>
        )}
      </Link>

      <div className="p-4">
        <Link
          href={`/products?category=${product.category.slug}`}
          className="text-xs text-indigo-600 font-medium uppercase tracking-wide hover:text-indigo-800"
        >
          {product.category.name}
        </Link>

        <Link href={`/products/${product.slug}`}>
          <h3 className="mt-1 text-sm font-semibold text-gray-900 line-clamp-2 hover:text-indigo-600">
            {product.name}
          </h3>
        </Link>

        {product.reviews.length > 0 && (
          <div className="flex items-center mt-1">
            <div className="flex items-center">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={12}
                  className={
                    star <= Math.round(avgRating)
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-gray-300"
                  }
                />
              ))}
            </div>
            <span className="ml-1 text-xs text-gray-500">
              ({product.reviews.length})
            </span>
          </div>
        )}

        <div className="mt-2 flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-gray-900">
              {formatPrice(product.price)}
            </span>
            {product.comparePrice && (
              <span className="ml-2 text-sm text-gray-400 line-through">
                {formatPrice(product.comparePrice)}
              </span>
            )}
          </div>

          <button
            onClick={() =>
              cart.addItem({
                id: product.id,
                name: product.name,
                price: product.price,
                image: mainImage,
                slug: product.slug,
                stock: product.stock,
              })
            }
            disabled={product.stock === 0}
            className="p-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            <ShoppingCart size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
