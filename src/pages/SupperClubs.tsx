import { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import supperImg from "@/assets/supper-club.jpg";
import BookingDialog from "@/components/BookingDialog";
import {
  PastSupperEvent,
  SupperEvent,
  getSupperEvents,
} from "@/integrations/sanity/content";

const fallbackPastEvents: PastSupperEvent[] = [
  { title: "Midsummer Feast", date: "June 2025", description: "A celebration of the longest day with elderflower, crab, and strawberry pavlova." },
  { title: "Harvest Table", date: "October 2025", description: "Root vegetables, game, and apple tarte tatin under the autumn stars." },
  { title: "Midwinter Gathering", date: "December 2025", description: "Warming stews, spiced wine, and a communal cheese course by candlelight." },
];

const fallbackUpcomingEvents: SupperEvent[] = [
  { title: "Spring Awakening Supper", date: "April 12, 2026", seats: 16, price: "£55 per person", priceId: "price_1TE8juGfDrMR8HCTlfGEq4Io", menu: ["Wild garlic soup", "Pan-seared sea trout with samphire", "Lemon posset with shortbread"] },
  { title: "May Day Celebration", date: "May 1, 2026", seats: 20, price: "£60 per person", priceId: "price_1TE8kHGfDrMR8HCTNsh0uX52", menu: ["Asparagus & goat's curd tartlet", "Lamb shoulder with heritage carrots", "Rhubarb & custard"] },
];

const SupperClubs = () => {
  const [upcomingEvents, setUpcomingEvents] = useState<SupperEvent[]>(fallbackUpcomingEvents);
  const [pastEvents, setPastEvents] = useState<PastSupperEvent[]>(fallbackPastEvents);
  const [selectedEvent, setSelectedEvent] = useState<SupperEvent | null>(null);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      const data = await getSupperEvents();

      if (!mounted) {
        return;
      }

      if (data.upcoming.length > 0) {
        setUpcomingEvents(data.upcoming);
      }

      if (data.past.length > 0) {
        setPastEvents(data.past);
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
      <section className="relative h-[60vh] flex items-end">
        <img src={supperImg} alt="Candlelit supper club table" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/20 to-transparent" />
        <div className="relative container mx-auto px-6 pb-12">
          <h1 className="font-serif text-4xl md:text-5xl font-semibold text-cream">Supper Clubs</h1>
          <p className="mt-2 text-cream/80 text-lg max-w-lg">Intimate evenings where the season sets the menu.</p>
        </div>
      </section>

      {/* Upcoming */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-6">
          <h2 className="font-serif text-3xl font-semibold text-foreground mb-10">Upcoming Events</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {upcomingEvents.map((event) => (
              <div key={event.title} className="bg-card border border-border rounded-lg p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-foreground">{event.title}</h3>
                    <p className="text-muted-foreground text-sm mt-1">{event.date} · {event.seats} seats · {event.price}</p>
                  </div>
                </div>
                <h4 className="font-serif text-sm font-semibold text-foreground mb-2">Sample Menu</h4>
                <ul className="space-y-1 mb-6">
                  {event.menu.map((item) => (
                    <li key={item} className="text-muted-foreground text-sm">— {item}</li>
                  ))}
                </ul>
                <button
                  onClick={() => setSelectedEvent(event)}
                  className="px-6 py-3 rounded-lg bg-accent text-cream font-medium text-sm hover:opacity-90 transition-opacity"
                >
                  Book Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past events gallery */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-6">
          <h2 className="font-serif text-3xl font-semibold text-foreground mb-10">Past Suppers</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {pastEvents.map((event) => (
              <div key={event.title} className="bg-background border border-border rounded-lg p-6">
                <h3 className="font-serif text-lg font-semibold text-foreground mb-1">{event.title}</h3>
                <p className="text-accent text-xs font-medium mb-3">{event.date}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{event.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Dialog */}
      {selectedEvent && (
        <BookingDialog
          open={!!selectedEvent}
          onOpenChange={(open) => !open && setSelectedEvent(null)}
          event={selectedEvent}
        />
      )}
    </Layout>
  );
};

export default SupperClubs;
