import Layout from "@/components/Layout";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const BookingSuccess = () => (
  <Layout>
    <section className="min-h-[60vh] flex items-center justify-center bg-background">
      <div className="text-center max-w-md px-6">
        <CheckCircle className="mx-auto h-16 w-16 text-accent mb-6" />
        <h1 className="font-serif text-3xl font-semibold text-foreground mb-3">
          Booking Confirmed!
        </h1>
        <p className="text-muted-foreground mb-8 leading-relaxed">
          Thank you for reserving your seat. You'll receive a confirmation email
          shortly with all the details for the evening.
        </p>
        <Link to="/supper-clubs">
          <Button variant="outline">Back to Supper Clubs</Button>
        </Link>
      </div>
    </section>
  </Layout>
);

export default BookingSuccess;
