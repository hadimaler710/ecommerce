import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: { name: "asc" },
  });

  const emojiMap: Record<string, string> = {
    Electronics: "💻",
    Clothing: "👕",
    "Home & Garden": "🏠",
    Books: "📚",
    Sports: "⚽",
    Toys: "🧸",
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Shop by Category
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.slug}`}
              className="group bg-white rounded-xl p-8 shadow-sm border hover:shadow-md transition-all duration-300 hover:border-indigo-200"
            >
              <div className="text-6xl mb-4">{emojiMap[cat.name] || "📦"}</div>
              <h2 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                {cat.name}
              </h2>
              {cat.description && (
                <p className="text-gray-500 text-sm mt-2">{cat.description}</p>
              )}
              <p className="text-indigo-600 font-medium text-sm mt-3">
                {cat._count.products} products
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
