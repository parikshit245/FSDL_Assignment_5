import { TravelPackage } from "../models/Package.js";

const defaultPackages = [
  {
    title: "Bali Bliss Escape",
    slug: "bali-bliss-escape",
    destination: "Ubud & Seminyak",
    country: "Indonesia",
    category: "Beach",
    durationDays: 6,
    groupSize: "2-10",
    price: 899,
    rating: 4.8,
    reviewsCount: 146,
    imageUrl:
      "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1544551763-7ef4205b4c19?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "A tropical retreat with curated beach clubs, waterfalls, and Balinese culture.",
    highlights: ["Sunset temple visit", "Private villa stay", "Island hopping day"],
    includes: ["Airport transfer", "Breakfast", "Local guide"],
    featured: true,
    isPopular: true,
    seatsLeft: 5
  },
  {
    title: "Paris City Lights",
    slug: "paris-city-lights",
    destination: "Paris",
    country: "France",
    category: "City",
    durationDays: 5,
    groupSize: "2-8",
    price: 1249,
    rating: 4.7,
    reviewsCount: 212,
    imageUrl:
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1431274172761-fca41d930114?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "An art, food, and architecture-focused itinerary through Parisian classics.",
    highlights: ["Eiffel summit access", "Seine evening cruise", "Louvre fast pass"],
    includes: ["4-star hotel", "Metro card", "Guided walking tour"],
    featured: true,
    isPopular: true,
    seatsLeft: 7
  },
  {
    title: "Swiss Alpine Panorama",
    slug: "swiss-alpine-panorama",
    destination: "Lucerne & Interlaken",
    country: "Switzerland",
    category: "Nature",
    durationDays: 7,
    groupSize: "2-12",
    price: 1599,
    rating: 4.9,
    reviewsCount: 98,
    imageUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Snow-capped peaks, scenic train rides, and alpine villages in one itinerary.",
    highlights: ["Jungfraujoch excursion", "Lake cruise", "Panoramic rail pass"],
    includes: ["Breakfast", "Mountain tickets", "Airport transfer"],
    featured: false,
    isPopular: true,
    seatsLeft: 9
  },
  {
    title: "Dubai Desert Luxe",
    slug: "dubai-desert-luxe",
    destination: "Dubai",
    country: "UAE",
    category: "Luxury",
    durationDays: 4,
    groupSize: "2-6",
    price: 1099,
    rating: 4.6,
    reviewsCount: 121,
    imageUrl:
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Skyline luxury and desert adventure combined with curated city experiences.",
    highlights: ["Desert safari", "Burj Khalifa deck", "Luxury marina cruise"],
    includes: ["Hotel pickup", "Dinner", "Visa support"],
    featured: false,
    isPopular: false,
    seatsLeft: 11
  },
  {
    title: "Tokyo Culture Sprint",
    slug: "tokyo-culture-sprint",
    destination: "Tokyo & Hakone",
    country: "Japan",
    category: "Culture",
    durationDays: 6,
    groupSize: "2-10",
    price: 1449,
    rating: 4.8,
    reviewsCount: 167,
    imageUrl:
      "https://images.unsplash.com/photo-1549692520-acc6669e2f0c?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1526481280695-3c469b3a9f06?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Anime districts, heritage shrines, and modern neighborhoods in one trip.",
    highlights: ["Mt. Fuji day tour", "Tea ceremony", "Street food crawl"],
    includes: ["JR transit card", "Boutique stay", "English guide"],
    featured: true,
    isPopular: true,
    seatsLeft: 4
  },
  {
    title: "Iceland Aurora Quest",
    slug: "iceland-aurora-quest",
    destination: "Reykjavik & Golden Circle",
    country: "Iceland",
    category: "Adventure",
    durationDays: 5,
    groupSize: "2-8",
    price: 1799,
    rating: 4.9,
    reviewsCount: 77,
    imageUrl:
      "https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=1200&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1508264165352-258a6f82a2f3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1482192505345-5655af888cc4?auto=format&fit=crop&w=1200&q=80"
    ],
    description: "Northern lights hunting with glacier lagoons and dramatic volcanic landscapes.",
    highlights: ["Aurora night tour", "Blue Lagoon access", "Glacier hike"],
    includes: ["Thermal spa pass", "Hotel + breakfast", "Winter gear"],
    featured: false,
    isPopular: false,
    seatsLeft: 6
  }
];

export const getAllPackages = async (req, res, next) => {
  try {
    const { search = "", maxPrice, minDays, category, sort = "featured" } = req.query;

    const query = {};

    if (search.trim()) {
      query.$text = { $search: search.trim() };
    }

    if (category && category !== "All") {
      query.category = category;
    }

    if (maxPrice) {
      query.price = { ...query.price, $lte: Number(maxPrice) };
    }

    if (minDays) {
      query.durationDays = { ...query.durationDays, $gte: Number(minDays) };
    }

    let sortQuery = { featured: -1, isPopular: -1, createdAt: -1 };
    if (sort === "price_asc") sortQuery = { price: 1 };
    if (sort === "price_desc") sortQuery = { price: -1 };
    if (sort === "rating") sortQuery = { rating: -1, reviewsCount: -1 };

    const packages = await TravelPackage.find(query).sort(sortQuery);
    return res.json(packages);
  } catch (error) {
    return next(error);
  }
};

export const getFeaturedPackages = async (_req, res, next) => {
  try {
    const packages = await TravelPackage.find({ featured: true }).sort({ rating: -1 }).limit(4);
    return res.json(packages);
  } catch (error) {
    return next(error);
  }
};

export const getPackageById = async (req, res, next) => {
  try {
    const packageItem = await TravelPackage.findById(req.params.id);

    if (!packageItem) {
      return res.status(404).json({ message: "Package not found" });
    }

    return res.json(packageItem);
  } catch (error) {
    return next(error);
  }
};

export const createPackage = async (req, res, next) => {
  try {
    const packageItem = await TravelPackage.create(req.body);
    return res.status(201).json(packageItem);
  } catch (error) {
    return next(error);
  }
};

export const seedPackages = async (_req, res, next) => {
  try {
    const count = await TravelPackage.countDocuments();

    if (count > 0) {
      return res.status(200).json({ message: "Packages already available" });
    }

    const inserted = await TravelPackage.insertMany(defaultPackages);
    return res.status(201).json({ message: "Default packages seeded", inserted: inserted.length });
  } catch (error) {
    return next(error);
  }
};
