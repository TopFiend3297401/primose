import { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import chaletImg from "@/assets/chalet-meals.jpg";
import { ChaletMeal, getChaletMeals } from "@/integrations/sanity/content";

const fallbackMeals: ChaletMeal[] = [
  { name: "Cornish Pasty Box", serves: "4", price: "£28", description: "Four handmade pasties with salad and chutney.", category: "Ready Meals" },
  { name: "Fisherman's Pie", serves: "4–6", price: "£35", description: "Cod, smoked haddock, and prawns under buttery mash.", category: "Ready Meals" },
  { name: "Slow-Cooked Lamb Shoulder", serves: "4–6", price: "£42", description: "Herb-crusted lamb with seasonal roasted vegetables.", category: "Ready Meals" },
  { name: "Vegetable Tagine", serves: "4", price: "£26", description: "Spiced chickpea and squash tagine with herbed couscous.", category: "Ready Meals" },
  { name: "The Classic Board", serves: "4", price: "£32", description: "Three West Country cheeses, crackers, chutney, and grapes.", category: "Cheese Boards" },
  { name: "The Grand Board", serves: "6–8", price: "£52", description: "Five artisan cheeses, cured meats, figs, honeycomb, and sourdough.", category: "Cheese Boards" },
];

const ChaletMeals = () => {
  const [meals, setMeals] = useState<ChaletMeal[]>(fallbackMeals);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      const rows = await getChaletMeals();

      if (mounted && rows.length > 0) {
        setMeals(rows);
      }
    };

    void load();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <Layout>
    {/* Hero */}
    <section className="relative h-[50vh] flex items-end">
      <img src={chaletImg} alt="Artisan cheese board" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/20 to-transparent" />
      <div className="relative container mx-auto px-6 pb-12">
        <h1 className="font-serif text-4xl md:text-5xl font-semibold text-cream">Chalet Meals</h1>
        <p className="mt-2 text-cream/80 text-lg max-w-lg">Holiday feasts delivered to your doorstep — just heat, plate, and enjoy.</p>
      </div>
    </section>

    {/* Ready Meals */}
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-6">
        <h2 className="font-serif text-3xl font-semibold text-foreground mb-10">Ready Meals</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {meals.filter(m => m.category === "Ready Meals").map((meal) => (
            <div key={meal.name} className="bg-card border border-border rounded-lg p-6 flex justify-between items-start">
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground">{meal.name}</h3>
                <p className="text-muted-foreground text-sm mt-1 leading-relaxed">{meal.description}</p>
                <p className="text-xs text-muted-foreground mt-2">Serves {meal.serves}</p>
              </div>
              <span className="text-accent font-semibold text-lg whitespace-nowrap ml-4">{meal.price}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Cheese Boards */}
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-6">
        <h2 className="font-serif text-3xl font-semibold text-foreground mb-10">Cheese Boards</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {meals.filter(m => m.category === "Cheese Boards").map((meal) => (
            <div key={meal.name} className="bg-background border border-border rounded-lg p-6 flex justify-between items-start">
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground">{meal.name}</h3>
                <p className="text-muted-foreground text-sm mt-1 leading-relaxed">{meal.description}</p>
                <p className="text-xs text-muted-foreground mt-2">Serves {meal.serves}</p>
              </div>
              <span className="text-accent font-semibold text-lg whitespace-nowrap ml-4">{meal.price}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Order CTA */}
    <section className="py-16 md:py-20 bg-secondary text-center">
      <div className="container mx-auto px-6">
        <h2 className="font-serif text-3xl font-semibold text-secondary-foreground mb-4">Ready to Order?</h2>
        <p className="text-secondary-foreground/70 mb-8 max-w-md mx-auto">
          Get in touch to arrange delivery to your holiday chalet across Cornwall and Devon.
        </p>
        <a href="mailto:hello@primroseandheathco.uk" className="inline-block px-8 py-3 rounded-lg bg-accent text-cream font-medium text-sm hover:opacity-90 transition-opacity">
          Contact Us
        </a>
      </div>
    </section>
    </Layout>
  );
};

export default ChaletMeals;
