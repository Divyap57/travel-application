import { useParams, Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useTripContext } from "@/contexts/TripContext";
import { TripCalendar } from "@/components/trips/TripCalendar";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

const TripCalendarPage = () => {
  const { tripId } = useParams();
  const { getTripById } = useTripContext();

  const trip = getTripById(tripId || "");

  if (!trip) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header isAuthenticated />
        <main className="flex-1 container py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Trip not found</h1>
          <Link to="/trips">
            <Button variant="gradient">Back to My Trips</Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header isAuthenticated />
      
      <main className="flex-1 container py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <Link 
            to={`/trips/${tripId}`} 
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Trip
          </Link>
          <h1 className="text-3xl font-bold text-foreground">{trip.name}</h1>
          <p className="text-muted-foreground">View your trip timeline and daily plans</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <TripCalendar trip={trip} />
        </motion.div>
      </main>
      
      <Footer />
    </div>
  );
};

export default TripCalendarPage;
