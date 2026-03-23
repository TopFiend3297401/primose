import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import heroImg from "@/assets/hero-landscape.jpg";
import supperImg from "@/assets/supper-club.jpg";
import blogImg from "@/assets/seasonal-produce.jpg";
import chaletImg from "@/assets/chalet-meals.jpg";

const pillars = [
  {
    title: "Supper Clubs",
    description: "Intimate, candlelit evenings celebrating the finest seasonal produce from Cornwall and Devon.",
    image: supperImg,
    link: "/supper-clubs",
    cta: "View upcoming events",
  },
  {
    title: "The Seasonal Blog",
    description: "Heritage recipes, world food explorations, and seasonal vegetable guides straight from our kitchen.",
    image: blogImg,
    link: "/blog",
    cta: "Read the latest",
  },
  {
    title: "Chalet Meals",
    description: "Ready-made feasts and artisan cheese boards delivered to your holiday chalet doorstep.",
    image: chaletImg,
    link: "/chalet-meals",
    cta: "Browse the menu",
  },
];

const Index = () => (
  <Layout>
    {/* Hero */}
    <section className="relative h-[85vh] flex items-end">
      <img src={heroImg} alt="Cornish coastline at golden hour with primroses and heather" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/20 to-transparent" />
      <div className="relative container mx-auto px-6 pb-16 md:pb-24">
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-semibold text-cream leading-tight max-w-3xl animate-fade-in">
          Rooted in the seasons,<br />gathered at the table.
        </h1>
        <p className="mt-4 text-cream/80 text-lg md:text-xl max-w-xl font-sans animate-fade-in" style={{ animationDelay: "0.2s" }}>
          Seasonal suppers, local stories, and holiday feasts across Cornwall & Devon.
        </p>
      </div>
    </section>

    {/* Brand story */}
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6 max-w-3xl text-center">
        <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-6">Our Story</h2>
        <p className="text-muted-foreground leading-relaxed text-lg">
          Primrose & Heath was born from a love of the land — the salt-kissed fields of Cornwall, the rolling moors of Devon, and the extraordinary produce that grows between them. We believe the best meals begin with what's in season, prepared with care, and shared with good company.
        </p>
      </div>
    </section>

    {/* Three pillars */}
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar, i) => (
            <Link
              key={pillar.title}
              to={pillar.link}
              className="group block overflow-hidden rounded-lg bg-background border border-border transition-shadow hover:shadow-lg"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={pillar.image}
                  alt={pillar.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">{pillar.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{pillar.description}</p>
                <span className="text-accent text-sm font-medium group-hover:underline">{pillar.cta} →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>

    {/* Newsletter CTA */}
    <section className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-6 max-w-2xl text-center">
        <h2 className="font-serif text-3xl md:text-4xl font-semibold text-secondary-foreground mb-4">Stay Seasonal</h2>
        <p className="text-secondary-foreground/70 mb-8">
          Join our mailing list for upcoming supper club dates, new recipes, and chalet menu updates.
        </p>
        <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Your email address"
            className="flex-1 px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          />
          <button type="submit" className="px-6 py-3 rounded-lg bg-accent text-cream font-medium text-sm hover:opacity-90 transition-opacity">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  </Layout>
);

export default Index;
