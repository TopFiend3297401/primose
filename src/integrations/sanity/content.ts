import { sanityClient, sanityImageUrl } from "@/integrations/sanity/client";

const shouldLogSanityErrors =
  import.meta.env.DEV || import.meta.env.VITE_SANITY_DEBUG === "true";

export type BlogPostCard = {
  title: string;
  category: string;
  excerpt: string;
  date: string;
  image: string | null;
};

export type SupperEvent = {
  title: string;
  date: string;
  seats: number;
  price: string;
  priceId: string;
  menu: string[];
};

export type PastSupperEvent = {
  title: string;
  date: string;
  description: string;
};

export type ChaletMeal = {
  name: string;
  serves: string;
  price: string;
  description: string;
  category: "Ready Meals" | "Cheese Boards";
};

type SanityBlogPost = {
  title?: string;
  excerpt?: string;
  publishedAt?: string;
  category?: string;
  mainImage?: unknown;
};

type SanitySupperEvent = {
  title?: string;
  eventDate?: string;
  seats?: number;
  price?: string;
  priceId?: string;
  menuItems?: string[];
  description?: string;
};

type SanityChaletMeal = {
  name?: string;
  serves?: string;
  price?: string;
  description?: string;
  category?: "Ready Meals" | "Cheese Boards";
};

const formatDate = (value?: string) => {
  if (!value) {
    return "";
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
  });
};

const querySanity = async <T>(query: string): Promise<T[]> => {
  if (!sanityClient) {
    if (shouldLogSanityErrors) {
      console.warn("[Sanity] Client not configured. Check VITE_SANITY_* env vars.");
    }
    return [];
  }

  try {
    return await sanityClient.fetch<T[]>(query);
  } catch (error) {
    if (shouldLogSanityErrors) {
      console.error("[Sanity] Query failed", {
        query,
        error,
      });
    }
    return [];
  }
};

export const getBlogPosts = async (): Promise<BlogPostCard[]> => {
  const rows = await querySanity<SanityBlogPost>(`
    *[_type == "post"] | order(coalesce(publishedAt, _createdAt) desc) {
      title,
      excerpt,
      publishedAt,
      "category": categories[0]->title,
      mainImage
    }
  `);

  return rows
    .filter((row) => row.title)
    .map((row) => ({
      title: row.title || "Untitled",
      category: row.category || "Uncategorised",
      excerpt: row.excerpt || "",
      date: formatDate(row.publishedAt),
      image: sanityImageUrl(row.mainImage),
    }));
};

export const getSupperEvents = async (): Promise<{
  upcoming: SupperEvent[];
  past: PastSupperEvent[];
}> => {
  const upcomingRows = await querySanity<SanitySupperEvent>(`
    *[_type == "supperEvent" && isUpcoming == true] | order(eventDate asc) {
      title,
      eventDate,
      seats,
      price,
      priceId,
      menuItems
    }
  `);

  const pastRows = await querySanity<SanitySupperEvent>(`
    *[_type == "supperEvent" && isUpcoming != true] | order(eventDate desc) {
      title,
      eventDate,
      description
    }
  `);

  return {
    upcoming: upcomingRows
      .filter((row) => row.title)
      .map((row) => ({
        title: row.title || "Untitled event",
        date: formatDate(row.eventDate),
        seats: row.seats || 1,
        price: row.price || "£0",
        priceId: row.priceId || "",
        menu: row.menuItems || [],
      }))
      .filter((row) => row.priceId),
    past: pastRows
      .filter((row) => row.title)
      .map((row) => ({
        title: row.title || "Untitled event",
        date: formatDate(row.eventDate),
        description: row.description || "",
      })),
  };
};

export const getChaletMeals = async (): Promise<ChaletMeal[]> => {
  const rows = await querySanity<SanityChaletMeal>(`
    *[_type == "chaletMeal"] | order(category asc, name asc) {
      name,
      serves,
      price,
      description,
      category
    }
  `);

  return rows
    .filter((row): row is Required<SanityChaletMeal> =>
      Boolean(
        row.name &&
          row.serves &&
          row.price &&
          row.description &&
          row.category &&
          (row.category === "Ready Meals" || row.category === "Cheese Boards")
      )
    )
    .map((row) => ({
      name: row.name,
      serves: row.serves,
      price: row.price,
      description: row.description,
      category: row.category,
    }));
};
