import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { hash } from "bcryptjs";
import path from "path";

const dbPath = path.join(__dirname, "dev.db");
const adapter = new PrismaBetterSqlite3({ url: `file:${dbPath}` });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding database...");

  // Create admin user
  const adminPassword = await hash("admin123", 12);
  const admin = await prisma.user.upsert({
    where: { email: "admin@shophub.com" },
    update: {},
    create: {
      name: "Admin User",
      email: "admin@shophub.com",
      hashedPassword: adminPassword,
      role: "ADMIN",
    },
  });

  // Create regular user
  const userPassword = await hash("user123", 12);
  const user = await prisma.user.upsert({
    where: { email: "user@shophub.com" },
    update: {},
    create: {
      name: "John Doe",
      email: "user@shophub.com",
      hashedPassword: userPassword,
      role: "USER",
    },
  });

  console.log("Users created:", admin.email, user.email);

  // Create categories
  const categories = await Promise.all([
    prisma.category.upsert({
      where: { slug: "electronics" },
      update: {},
      create: {
        name: "Electronics",
        slug: "electronics",
        description: "Latest gadgets, devices, and tech accessories",
      },
    }),
    prisma.category.upsert({
      where: { slug: "clothing" },
      update: {},
      create: {
        name: "Clothing",
        slug: "clothing",
        description: "Fashion, apparel, and accessories for all",
      },
    }),
    prisma.category.upsert({
      where: { slug: "home-garden" },
      update: {},
      create: {
        name: "Home & Garden",
        slug: "home-garden",
        description: "Everything for your home and outdoor spaces",
      },
    }),
    prisma.category.upsert({
      where: { slug: "books" },
      update: {},
      create: {
        name: "Books",
        slug: "books",
        description: "Bestsellers, fiction, non-fiction, and more",
      },
    }),
    prisma.category.upsert({
      where: { slug: "sports" },
      update: {},
      create: {
        name: "Sports",
        slug: "sports",
        description: "Equipment, apparel, and accessories for sports",
      },
    }),
    prisma.category.upsert({
      where: { slug: "toys" },
      update: {},
      create: {
        name: "Toys",
        slug: "toys",
        description: "Fun and educational toys for all ages",
      },
    }),
  ]);

  console.log("Categories created:", categories.length);

  // Create products
  const products = [
    {
      name: "Wireless Bluetooth Headphones",
      slug: "wireless-bluetooth-headphones",
      description:
        "Premium noise-cancelling wireless headphones with 30-hour battery life. Features deep bass, crystal clear treble, and comfortable over-ear design. Perfect for music lovers and professionals alike.",
      price: 79.99,
      comparePrice: 129.99,
      categoryId: categories[0].id,
      stock: 150,
      featured: true,
    },
    {
      name: "Smart Watch Pro",
      slug: "smart-watch-pro",
      description:
        "Advanced smartwatch with health monitoring, GPS tracking, and 7-day battery life. Track your fitness goals, receive notifications, and stay connected on the go.",
      price: 199.99,
      comparePrice: 249.99,
      categoryId: categories[0].id,
      stock: 75,
      featured: true,
    },
    {
      name: '4K Ultra HD Monitor 27"',
      slug: "4k-ultra-hd-monitor-27",
      description:
        "Stunning 4K display with HDR support, 144Hz refresh rate, and 1ms response time. Ideal for gaming, content creation, and professional work.",
      price: 349.99,
      comparePrice: 449.99,
      categoryId: categories[0].id,
      stock: 40,
      featured: true,
    },
    {
      name: "Mechanical Gaming Keyboard",
      slug: "mechanical-gaming-keyboard",
      description:
        "RGB backlit mechanical keyboard with Cherry MX switches, programmable keys, and aircraft-grade aluminum construction. Built for competitive gaming.",
      price: 89.99,
      categoryId: categories[0].id,
      stock: 200,
      featured: false,
    },
    {
      name: "USB-C Hub Adapter",
      slug: "usb-c-hub-adapter",
      description:
        "7-in-1 USB-C hub with HDMI 4K, USB 3.0 ports, SD card reader, and 100W power delivery. Compatible with all USB-C laptops and tablets.",
      price: 39.99,
      comparePrice: 59.99,
      categoryId: categories[0].id,
      stock: 300,
      featured: false,
    },
    {
      name: "Portable Bluetooth Speaker",
      slug: "portable-bluetooth-speaker",
      description:
        "Waterproof portable speaker with 360-degree sound, 20-hour battery, and built-in microphone. Take your music anywhere - beach, pool, or camping.",
      price: 49.99,
      categoryId: categories[0].id,
      stock: 180,
      featured: false,
    },
    {
      name: "Classic Denim Jacket",
      slug: "classic-denim-jacket",
      description:
        "Timeless denim jacket crafted from premium cotton. Features a relaxed fit, button closure, and chest pockets. A wardrobe essential for every season.",
      price: 69.99,
      comparePrice: 89.99,
      categoryId: categories[1].id,
      stock: 120,
      featured: true,
    },
    {
      name: "Cotton Crew Neck T-Shirt",
      slug: "cotton-crew-neck-tshirt",
      description:
        "Soft and breathable 100% organic cotton t-shirt. Pre-shrunk fabric, comfortable fit, and available in multiple colors. Perfect for everyday wear.",
      price: 24.99,
      categoryId: categories[1].id,
      stock: 500,
      featured: false,
    },
    {
      name: "Slim Fit Chino Pants",
      slug: "slim-fit-chino-pants",
      description:
        "Versatile slim-fit chinos made from stretch cotton blend. Comfortable all-day wear with a modern, clean look. Great for casual or business casual settings.",
      price: 49.99,
      categoryId: categories[1].id,
      stock: 200,
      featured: false,
    },
    {
      name: "Running Sneakers Ultra",
      slug: "running-sneakers-ultra",
      description:
        "Lightweight running shoes with responsive cushioning and breathable mesh upper. Designed for road running with superior grip and support.",
      price: 119.99,
      comparePrice: 159.99,
      categoryId: categories[1].id,
      stock: 90,
      featured: true,
    },
    {
      name: "Minimalist Leather Wallet",
      slug: "minimalist-leather-wallet",
      description:
        "Slim leather wallet with RFID blocking technology. Holds 6 cards and cash with a sleek, minimalist design. Handcrafted from genuine leather.",
      price: 34.99,
      categoryId: categories[1].id,
      stock: 250,
      featured: false,
    },
    {
      name: "Ceramic Plant Pot Set",
      slug: "ceramic-plant-pot-set",
      description:
        "Set of 3 modern ceramic plant pots in varying sizes with drainage holes and bamboo saucers. Perfect for indoor plants and succulents.",
      price: 29.99,
      categoryId: categories[2].id,
      stock: 150,
      featured: true,
    },
    {
      name: "LED Desk Lamp",
      slug: "led-desk-lamp",
      description:
        "Adjustable LED desk lamp with 5 color temperatures, touch dimming, and USB charging port. Eye-caring technology reduces strain during long work sessions.",
      price: 44.99,
      categoryId: categories[2].id,
      stock: 100,
      featured: false,
    },
    {
      name: "Luxury Scented Candle Set",
      slug: "luxury-scented-candle-set",
      description:
        "Collection of 4 hand-poured soy wax candles with natural essential oils. Scents include lavender, vanilla, eucalyptus, and sandalwood. 40-hour burn time each.",
      price: 39.99,
      comparePrice: 54.99,
      categoryId: categories[2].id,
      stock: 200,
      featured: false,
    },
    {
      name: "Stainless Steel Water Bottle",
      slug: "stainless-steel-water-bottle",
      description:
        "Double-walled vacuum insulated water bottle. Keeps drinks cold for 24 hours or hot for 12 hours. BPA-free, leak-proof, and available in multiple colors.",
      price: 24.99,
      categoryId: categories[2].id,
      stock: 400,
      featured: false,
    },
    {
      name: "The Art of Programming",
      slug: "the-art-of-programming",
      description:
        "Comprehensive guide to modern software development practices. Covers algorithms, data structures, design patterns, and clean code principles. A must-read for developers.",
      price: 39.99,
      comparePrice: 49.99,
      categoryId: categories[3].id,
      stock: 100,
      featured: true,
    },
    {
      name: "Mindful Living: A Guide",
      slug: "mindful-living-guide",
      description:
        "Practical guide to mindfulness and meditation. Learn techniques for stress reduction, improved focus, and better emotional health. Perfect for beginners and advanced practitioners.",
      price: 19.99,
      categoryId: categories[3].id,
      stock: 250,
      featured: false,
    },
    {
      name: "World Atlas 2026 Edition",
      slug: "world-atlas-2026",
      description:
        "Beautifully illustrated world atlas with updated maps, country profiles, and stunning photography. Features political, physical, and thematic maps for every region.",
      price: 34.99,
      categoryId: categories[3].id,
      stock: 80,
      featured: false,
    },
    {
      name: "Yoga Mat Premium",
      slug: "yoga-mat-premium",
      description:
        "Extra thick non-slip yoga mat with alignment marks. Made from eco-friendly TPE material. Includes carrying strap. Perfect for yoga, pilates, and floor exercises.",
      price: 39.99,
      categoryId: categories[4].id,
      stock: 200,
      featured: true,
    },
    {
      name: "Resistance Band Set",
      slug: "resistance-band-set",
      description:
        "Complete set of 5 resistance bands with varying tension levels. Includes door anchor, handles, and carrying bag. Great for home workouts and physical therapy.",
      price: 24.99,
      comparePrice: 34.99,
      categoryId: categories[4].id,
      stock: 300,
      featured: false,
    },
    {
      name: "Adjustable Dumbbell Set",
      slug: "adjustable-dumbbell-set",
      description:
        "Space-saving adjustable dumbbells ranging from 5 to 52.5 lbs. Quick-change weight selection with secure locking mechanism. Replace 15 pairs of dumbbells.",
      price: 299.99,
      comparePrice: 399.99,
      categoryId: categories[4].id,
      stock: 30,
      featured: false,
    },
    {
      name: "Building Blocks Mega Set",
      slug: "building-blocks-mega-set",
      description:
        "1000-piece building block set compatible with all major brands. Includes baseplate, mini-figures, and instruction booklet. Encourages creativity and STEM learning.",
      price: 49.99,
      comparePrice: 69.99,
      categoryId: categories[5].id,
      stock: 100,
      featured: false,
    },
    {
      name: "Remote Control Racing Car",
      slug: "rc-racing-car",
      description:
        "High-speed RC car with 4WD, rechargeable battery, and 50-meter range. Features LED lights, shock absorbers, and terrain-ready tires. Hours of fun for kids and adults.",
      price: 59.99,
      categoryId: categories[5].id,
      stock: 80,
      featured: false,
    },
    {
      name: "Wireless Earbuds Pro",
      slug: "wireless-earbuds-pro",
      description:
        "True wireless earbuds with active noise cancellation, transparency mode, and spatial audio. IPX5 water resistant with 8-hour battery life plus charging case.",
      price: 129.99,
      comparePrice: 179.99,
      categoryId: categories[0].id,
      stock: 120,
      featured: true,
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    });
  }

  console.log("Products created:", products.length);

  // Create sample reviews
  const allProducts = await prisma.product.findMany();
  const reviewData = [
    { rating: 5, comment: "Absolutely love this product! Great quality and fast shipping." },
    { rating: 4, comment: "Very good product. Met my expectations." },
    { rating: 5, comment: "Excellent! Would definitely recommend to friends." },
    { rating: 3, comment: "Decent product for the price. Could be better." },
    { rating: 4, comment: "Good value for money. Arrived on time." },
  ];

  for (let i = 0; i < Math.min(allProducts.length, 10); i++) {
    const product = allProducts[i];
    const review = reviewData[i % reviewData.length];
    try {
      await prisma.review.create({
        data: {
          ...review,
          userId: i % 2 === 0 ? user.id : admin.id,
          productId: product.id,
        },
      });
    } catch {
      // Review might already exist
    }
  }

  console.log("Reviews created");
  console.log("Seed completed!");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
