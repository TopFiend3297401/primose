import { useEffect, useMemo, useState } from "react";
import Layout from "@/components/Layout";
import blogImg from "@/assets/seasonal-produce.jpg";
import { BlogPostCard, getBlogPosts } from "@/integrations/sanity/content";

const fallbackPosts: BlogPostCard[] = [
  { title: "The Lost Art of Potting", category: "Historical", excerpt: "How our grandmothers preserved the harvest — and why we should too.", date: "March 2026", image: blogImg },
  { title: "Moroccan Tagine with Devon Lamb", category: "World Food", excerpt: "North African spices meet West Country meat in this slow-cooked wonder.", date: "February 2026", image: blogImg },
  { title: "Purple Sprouting Broccoli: A Spring Guide", category: "Seasonal Veg", excerpt: "The unsung hero of the early spring garden, and five ways to cook it.", date: "February 2026", image: blogImg },
  { title: "Cornish Saffron Buns", category: "Historical", excerpt: "Tracing the ancient spice route that brought saffron to Cornwall's bakers.", date: "January 2026", image: blogImg },
  { title: "Japanese Pickles from British Veg", category: "World Food", excerpt: "Quick tsukemono techniques using turnips, radishes, and cucumbers from the plot.", date: "January 2026", image: blogImg },
  { title: "Celeriac: The Ugly Duckling", category: "Seasonal Veg", excerpt: "Roasted, mashed, or raw — this knobbly root deserves a place on every winter table.", date: "December 2025", image: blogImg },
];

const Blog = () => {
  const [posts, setPosts] = useState<BlogPostCard[]>(fallbackPosts);
  const [active, setActive] = useState("All");

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      const rows = await getBlogPosts();

      if (mounted && rows.length > 0) {
        setPosts(
          rows.map((row) => ({
            ...row,
            image: row.image || blogImg,
          }))
        );
      }
    };

    void load();

    return () => {
      mounted = false;
    };
  }, []);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(posts.map((post) => post.category)))],
    [posts]
  );

  const filtered = active === "All" ? posts : posts.filter((p) => p.category === active);

  return (
    <Layout>
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-6">
          <h1 className="font-serif text-4xl md:text-5xl font-semibold text-foreground mb-4">The Seasonal Blog</h1>
          <p className="text-muted-foreground text-lg mb-10 max-w-xl">Stories, recipes, and seasonal wisdom from our kitchen and garden.</p>

          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                  active === cat
                    ? "bg-accent text-cream border-accent"
                    : "bg-background text-muted-foreground border-border hover:border-accent hover:text-accent"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Recipe cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((post) => (
              <article key={post.title} className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                <div className="aspect-[3/2] overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <span className="text-xs font-medium text-accent uppercase tracking-wider">{post.category}</span>
                  <h3 className="font-serif text-lg font-semibold text-foreground mt-2 mb-2">{post.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-3">{post.excerpt}</p>
                  <span className="text-xs text-muted-foreground">{post.date}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
