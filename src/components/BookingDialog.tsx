import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";

interface BookingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  event: {
    title: string;
    date: string;
    seats: number;
    price: string;
    priceId: string;
  };
}

const BookingDialog = ({ open, onOpenChange, event }: BookingDialogProps) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [guests, setGuests] = useState(1);
  const [dietary, setDietary] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const bookingEmail = import.meta.env.VITE_BOOKING_EMAIL || "hello@primroseheathkitchen.co.uk";
      const subject = encodeURIComponent(`Supper Club Booking: ${event.title}`);
      const body = encodeURIComponent(
        [
          `Event: ${event.title}`,
          `Date: ${event.date}`,
          `Price: ${event.price}`,
          `Guest name: ${name}`,
          `Guest email: ${email}`,
          `Number of guests: ${guests}`,
          `Dietary requirements: ${dietary || "None"}`,
        ].join("\n")
      );

      window.location.href = `mailto:${bookingEmail}?subject=${subject}&body=${body}`;

      toast({
        title: "Booking request ready",
        description: "Your email app has been opened to send the booking request.",
      });
      onOpenChange(false);
    } catch (err: any) {
      toast({
        title: "Booking failed",
        description: err.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-card border-border">
        <DialogHeader>
          <DialogTitle className="font-serif text-xl text-foreground">
            Book: {event.title}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {event.date} · {event.price}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              placeholder="Jane Doe"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="jane@example.com"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="guests">Number of Guests</Label>
            <Input
              id="guests"
              type="number"
              min={1}
              max={event.seats}
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="dietary">Dietary Requirements (optional)</Label>
            <Textarea
              id="dietary"
              value={dietary}
              onChange={(e) => setDietary(e.target.value)}
              placeholder="Vegetarian, gluten-free, allergies..."
              rows={3}
            />
          </div>
          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-accent text-cream hover:opacity-90"
          >
            {loading ? "Preparing email…" : `Request booking for ${event.price} × ${guests} guest${guests > 1 ? "s" : ""}`}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default BookingDialog;
