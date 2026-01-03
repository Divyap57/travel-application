import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useTripContext } from "@/contexts/TripContext";
import { 
  Plus, 
  MapPin, 
  Calendar, 
  Wallet, 
  ArrowRight, 
  TrendingUp,
  Clock,
  Search
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { format } from "date-fns";

const Dashboard = () => {
  const { trips, cities, user, isAuthenticated } = useTripContext();
  const [searchQuery, setSearchQuery] = useState("");
  
  const upcomingTrips = trips.filter(t => t.status === "upcoming" || t.status === "planning");
  const completedTrips = trips.filter(t => t.status === "completed");
  
  const getCityData = (cityId: string) => cities.find(c => c.id === cityId);

  const getTripStats = () => {
    return {
      totalTrips: trips.length,
      citiesVisited: new Set(trips.flatMap(t => t.stops.map(s => s.cityId))).size,
      totalBudget: trips.reduce((sum, t) => sum + t.totalBudget, 0),
      upcomingTrips: upcomingTrips.length,
    };
  };

  const stats = getTripStats();

  const filteredTrips = upcomingTrips.filter(trip =>
    trip.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header isAuthenticated />
      
      <main className="flex-1 container py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Welcome back, {user?.name.split(" ")[0] || "Traveler"}! 👋
          </h1>
          <p className="text-muted-foreground">
            Ready to plan your next adventure?
          </p>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <Card className="border-0">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.totalTrips}</p>
                <p className="text-sm text-muted-foreground">Total Trips</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.citiesVisited}</p>
                <p className="text-sm text-muted-foreground">Cities</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-accent/20 flex items-center justify-center">
                <Wallet className="h-6 w-6 text-accent-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">${stats.totalBudget.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Total Budget</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-success/10 flex items-center justify-center">
                <Clock className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.upcomingTrips}</p>
                <p className="text-sm text-muted-foreground">Upcoming</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col md:flex-row gap-4 mb-8"
        >
          <Link to="/trips/new" className="flex-1">
            <Card className="gradient-sunset text-primary-foreground cursor-pointer hover:opacity-90 transition-opacity h-full">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold mb-1">Plan a New Trip</h3>
                  <p className="text-primary-foreground/80">Start your next adventure</p>
                </div>
                <div className="h-12 w-12 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                  <Plus className="h-6 w-6" />
                </div>
              </CardContent>
            </Card>
          </Link>

          <div className="flex-1">
            <div className="relative h-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search trips, destinations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-full min-h-[88px] text-lg pl-12"
              />
            </div>
          </div>
        </motion.div>

        {/* Upcoming Trips */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-foreground">Upcoming Trips</h2>
            <Link to="/trips" className="text-primary text-sm font-medium hover:underline">
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTrips.map((trip, index) => (
              <motion.div
                key={trip.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <Link to={`/trips/${trip.id}`}>
                  <Card className="overflow-hidden group cursor-pointer">
                    <div className="relative h-40">
                      <img
                        src={trip.coverImage}
                        alt={trip.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
                      <div className="absolute top-4 right-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          trip.status === "upcoming" 
                            ? "bg-success text-success-foreground" 
                            : "bg-accent text-accent-foreground"
                        }`}>
                          {trip.status === "upcoming" ? "Upcoming" : "Planning"}
                        </span>
                      </div>
                      <div className="absolute bottom-4 left-4">
                        <h3 className="text-lg font-bold text-primary-foreground">{trip.name}</h3>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{format(new Date(trip.startDate), "MMM d")} - {format(new Date(trip.endDate), "MMM d, yyyy")}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        <div className="flex -space-x-2">
                          {trip.stops.slice(0, 3).map((stop) => {
                            const city = getCityData(stop.cityId);
                            return city ? (
                              <div
                                key={stop.id}
                                className="h-6 w-6 rounded-full border-2 border-background overflow-hidden"
                              >
                                <img
                                  src={city.image}
                                  alt={city.name}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            ) : null;
                          })}
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {trip.stops.length} {trip.stops.length === 1 ? "stop" : "stops"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Wallet className="h-4 w-4" />
                          <span className="font-semibold text-foreground">${trip.totalBudget.toLocaleString()}</span>
                        </div>
                        <Button variant="ghost" size="sm" className="text-primary">
                          View Details <ArrowRight className="h-4 w-4 ml-1" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>

          {filteredTrips.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <MapPin className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <h3 className="font-semibold text-foreground mb-2">No upcoming trips</h3>
              <p className="text-sm mb-4">Start planning your next adventure!</p>
              <Link to="/trips/new">
                <Button variant="gradient">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Trip
                </Button>
              </Link>
            </div>
          )}
        </motion.section>

        {/* Recommended Destinations */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-foreground">Recommended for You</h2>
            <Link to="/explore" className="text-primary text-sm font-medium hover:underline">
              Explore All
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {cities.slice(0, 4).map((city, index) => (
              <motion.div
                key={city.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <Link to={`/explore/${city.id}/activities`}>
                  <div className="relative rounded-xl overflow-hidden aspect-[4/3] group cursor-pointer">
                    <img
                      src={city.image}
                      alt={city.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3">
                      <p className="text-primary-foreground font-bold">{city.name}</p>
                      <p className="text-primary-foreground/70 text-sm">{city.country}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Dashboard;
