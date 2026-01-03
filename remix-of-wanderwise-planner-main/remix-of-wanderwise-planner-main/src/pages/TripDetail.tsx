import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTripContext } from "@/contexts/TripContext";
import { ItineraryBuilder } from "@/components/trips/ItineraryBuilder";
import { ArrowLeft, Calendar, MapPin, Wallet, Share2, Edit, Clock, CalendarDays, PieChart } from "lucide-react";
import { motion } from "framer-motion";
import { format, differenceInDays } from "date-fns";

const TripDetail = () => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const { getTripById, getCityById, getActivityById, calculateTripBudget, dispatch } = useTripContext();
  const [isEditing, setIsEditing] = useState(false);

  const trip = getTripById(tripId || "");

  if (!trip) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header isAuthenticated />
        <main className="flex-1 container py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Trip not found</h1>
          <Link to="/trips"><Button variant="gradient">Back to My Trips</Button></Link>
        </main>
        <Footer />
      </div>
    );
  }

  const totalDays = differenceInDays(new Date(trip.endDate), new Date(trip.startDate)) + 1;
  const budget = calculateTripBudget(trip);

  const handleStopsUpdate = (stops: typeof trip.stops) => {
    dispatch({ type: "UPDATE_TRIP", payload: { ...trip, stops } });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header isAuthenticated />
      
      <div className="relative h-64 md:h-80">
        <img src={trip.coverImage} alt={trip.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 container">
          <Link to="/trips" className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground mb-4"><ArrowLeft className="h-4 w-4" />Back to My Trips</Link>
          <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2">{trip.name}</h1>
          <p className="text-primary-foreground/80 max-w-2xl">{trip.description}</p>
        </div>
      </div>
      
      <main className="flex-1 container py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 -mt-8">
          <Card className="border-0 shadow-lg"><CardContent className="p-4 flex items-center gap-3"><div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center"><Calendar className="h-5 w-5 text-primary" /></div><div><p className="text-lg font-bold text-foreground">{totalDays} Days</p><p className="text-xs text-muted-foreground">{format(new Date(trip.startDate), "MMM d")} - {format(new Date(trip.endDate), "MMM d")}</p></div></CardContent></Card>
          <Card className="border-0 shadow-lg"><CardContent className="p-4 flex items-center gap-3"><div className="h-10 w-10 rounded-lg bg-secondary/10 flex items-center justify-center"><MapPin className="h-5 w-5 text-secondary" /></div><div><p className="text-lg font-bold text-foreground">{trip.stops.length} Stops</p><p className="text-xs text-muted-foreground">Cities to visit</p></div></CardContent></Card>
          <Card className="border-0 shadow-lg"><CardContent className="p-4 flex items-center gap-3"><div className="h-10 w-10 rounded-lg bg-accent/20 flex items-center justify-center"><Wallet className="h-5 w-5 text-accent-foreground" /></div><div><p className="text-lg font-bold text-foreground">${budget.total.toLocaleString()}</p><p className="text-xs text-muted-foreground">Est. Cost</p></div></CardContent></Card>
          <Card className="border-0 shadow-lg"><CardContent className="p-4 flex items-center gap-3"><div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center"><Clock className="h-5 w-5 text-success" /></div><div><p className="text-lg font-bold text-foreground capitalize">{trip.status}</p><p className="text-xs text-muted-foreground">Trip Status</p></div></CardContent></Card>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-foreground">Itinerary</h2>
              <div className="flex gap-2">
                <Button variant={isEditing ? "default" : "outline"} size="sm" onClick={() => setIsEditing(!isEditing)}><Edit className="h-4 w-4 mr-2" />{isEditing ? "Done" : "Edit"}</Button>
                <Button variant="outline" size="sm"><Share2 className="h-4 w-4 mr-2" />Share</Button>
              </div>
            </div>
            {isEditing ? (
              <ItineraryBuilder tripId={trip.id} stops={trip.stops} onUpdate={handleStopsUpdate} />
            ) : (
              trip.stops.map((stop, index) => {
                const city = getCityById(stop.cityId);
                if (!city) return null;
                const stopDays = differenceInDays(new Date(stop.endDate), new Date(stop.startDate)) + 1;
                return (
                  <motion.div key={stop.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }}>
                    <Card className="overflow-hidden">
                      <div className="relative h-32"><img src={city.image} alt={city.name} className="w-full h-full object-cover" /><div className="absolute inset-0 bg-gradient-to-r from-foreground/70 to-transparent" /><div className="absolute inset-0 flex items-center p-6"><div className="flex items-center gap-4"><div className="h-12 w-12 rounded-full gradient-sunset flex items-center justify-center text-primary-foreground font-bold text-lg">{index + 1}</div><div className="text-primary-foreground"><h3 className="text-xl font-bold">{city.name}</h3><p className="text-sm opacity-80">{city.country} • {stopDays} days</p></div></div></div><div className="absolute top-4 right-4"><span className="px-3 py-1 rounded-full bg-primary-foreground/20 backdrop-blur-sm text-primary-foreground text-sm">{format(new Date(stop.startDate), "MMM d")} - {format(new Date(stop.endDate), "MMM d")}</span></div></div>
                      <CardContent className="p-6">{stop.activities.length > 0 ? (<div className="space-y-3"><h4 className="font-semibold text-foreground">Activities ({stop.activities.length})</h4>{stop.activities.map((activityId) => { const activity = getActivityById(activityId); if (!activity) return null; return (<div key={activity.id} className="flex items-center gap-4 p-3 rounded-lg bg-muted/50"><img src={activity.image} alt={activity.name} className="h-12 w-12 rounded-lg object-cover" /><div className="flex-1"><p className="font-medium text-foreground">{activity.name}</p><p className="text-sm text-muted-foreground">{activity.duration}h • ${activity.cost}</p></div></div>); })}</div>) : (<p className="text-center py-6 text-muted-foreground">No activities planned yet</p>)}</CardContent>
                    </Card>
                  </motion.div>
                );
              })
            )}
          </div>

          <div className="space-y-6">
            <Card><CardHeader><CardTitle className="flex items-center gap-2"><Wallet className="h-5 w-5 text-primary" />Quick Budget</CardTitle></CardHeader><CardContent className="space-y-3"><div className="flex justify-between"><span className="text-muted-foreground">Accommodation</span><span className="font-semibold">${budget.accommodation}</span></div><div className="flex justify-between"><span className="text-muted-foreground">Transport</span><span className="font-semibold">${budget.transport}</span></div><div className="flex justify-between"><span className="text-muted-foreground">Activities</span><span className="font-semibold">${budget.activities}</span></div><div className="flex justify-between"><span className="text-muted-foreground">Food</span><span className="font-semibold">${budget.food}</span></div><div className="pt-4 border-t"><div className="flex justify-between"><span className="font-semibold">Total</span><span className="text-xl font-bold text-primary">${budget.total.toLocaleString()}</span></div><p className="text-sm text-muted-foreground mt-1">~${budget.perDay}/day</p></div></CardContent></Card>
            <Card><CardHeader><CardTitle>Quick Actions</CardTitle></CardHeader><CardContent className="space-y-2"><Link to={`/trips/${tripId}/calendar`}><Button variant="outline" className="w-full justify-start"><CalendarDays className="h-4 w-4 mr-2" />View Calendar</Button></Link><Link to={`/trips/${tripId}/budget`}><Button variant="outline" className="w-full justify-start"><PieChart className="h-4 w-4 mr-2" />Full Budget</Button></Link></CardContent></Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TripDetail;
