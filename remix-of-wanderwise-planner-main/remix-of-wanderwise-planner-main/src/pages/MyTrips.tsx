import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useTripContext } from "@/contexts/TripContext";
import { Plus, MapPin, Calendar, Wallet, MoreHorizontal, Search, Filter, ArrowUpDown, Grid, List, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";

const MyTrips = () => {
  const { trips, cities, deleteTrip, isLoading } = useTripContext();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filter, setFilter] = useState<"all" | "upcoming" | "planning" | "completed">("all");
  
  const getCityData = (cityId: string) => cities.find(c => c.id === cityId);

  const filteredTrips = trips.filter(trip => {
    const matchesSearch = trip.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === "all" || trip.status === filter;
    return matchesSearch && matchesFilter;
  });

  const handleDelete = async (tripId: string, tripName: string) => {
    await deleteTrip(tripId);
    toast({ title: "Trip deleted", description: `"${tripName}" has been removed.` });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "upcoming": return "bg-success text-success-foreground";
      case "planning": return "bg-accent text-accent-foreground";
      case "completed": return "bg-muted text-muted-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header isAuthenticated />
      <main className="flex-1 container py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-1">My Trips</h1>
            <p className="text-muted-foreground">Manage and view all your travel plans</p>
          </div>
          <Link to="/trips/new">
            <Button variant="gradient" size="lg"><Plus className="h-5 w-5 mr-2" />Plan New Trip</Button>
          </Link>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search trips..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-2">
            <div className="flex border border-border rounded-lg p-1 bg-muted/50">
              {(["all", "upcoming", "planning", "completed"] as const).map((status) => (
                <button key={status} onClick={() => setFilter(status)} className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors capitalize ${filter === status ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>{status}</button>
              ))}
            </div>
            <div className="flex border border-border rounded-lg p-1">
              <button onClick={() => setViewMode("grid")} className={`p-1.5 rounded transition-colors ${viewMode === "grid" ? "bg-muted" : ""}`}><Grid className="h-4 w-4" /></button>
              <button onClick={() => setViewMode("list")} className={`p-1.5 rounded transition-colors ${viewMode === "list" ? "bg-muted" : ""}`}><List className="h-4 w-4" /></button>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "flex flex-col gap-4"}>
          {filteredTrips.map((trip, index) => (
            <motion.div key={trip.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + index * 0.05 }}>
              <Link to={`/trips/${trip.id}`}>
                <Card className={`overflow-hidden group cursor-pointer ${viewMode === "list" ? "flex-row flex" : ""}`}>
                  <div className={`relative ${viewMode === "list" ? "w-48 h-32" : "h-48"}`}>
                    <img src={trip.coverImage} alt={trip.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                    <div className="absolute top-3 right-3"><span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(trip.status)}`}>{trip.status.charAt(0).toUpperCase() + trip.status.slice(1)}</span></div>
                  </div>
                  <CardContent className={`p-4 ${viewMode === "list" ? "flex-1" : ""}`}>
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-bold text-foreground text-lg">{trip.name}</h3>
                      <Button variant="ghost" size="icon" className="h-8 w-8 -mt-1 -mr-2" onClick={(e) => { e.preventDefault(); handleDelete(trip.id, trip.name); }}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3 line-clamp-1">{trip.description}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-1"><Calendar className="h-4 w-4" /><span>{format(new Date(trip.startDate), "MMM d")} - {format(new Date(trip.endDate), "MMM d")}</span></div>
                    </div>
                    <div className="flex items-center gap-2 mb-4">
                      <MapPin className="h-4 w-4 text-primary" />
                      <div className="flex -space-x-2">
                        {trip.stops.slice(0, 4).map((stop) => { const city = getCityData(stop.cityId); return city ? (<div key={stop.id} className="h-6 w-6 rounded-full border-2 border-background overflow-hidden" title={city.name}><img src={city.image} alt={city.name} className="w-full h-full object-cover" /></div>) : null; })}
                      </div>
                      <span className="text-xs text-muted-foreground">{trip.stops.length} stops</span>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-border">
                      <div className="flex items-center gap-1"><Wallet className="h-4 w-4 text-muted-foreground" /><span className="font-semibold text-foreground">${trip.totalBudget.toLocaleString()}</span></div>
                      {trip.isPublic && (<span className="text-xs px-2 py-1 bg-muted rounded-full text-muted-foreground">Public</span>)}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {filteredTrips.length === 0 && (
          <div className="text-center py-20">
            <MapPin className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No trips found</h3>
            <p className="text-muted-foreground mb-4">{searchQuery ? "Try adjusting your search" : "Start planning your first adventure!"}</p>
            <Link to="/trips/new"><Button variant="gradient"><Plus className="h-4 w-4 mr-2" />Create Your First Trip</Button></Link>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default MyTrips;
