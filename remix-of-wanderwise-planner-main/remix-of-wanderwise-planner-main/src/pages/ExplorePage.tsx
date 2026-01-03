import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Input } from "@/components/ui/input";
import { useTripContext } from "@/contexts/TripContext";
import { CityCard, ActivityCard } from "@/components/explore/ExploreCards";
import { Search, MapPin, Star } from "lucide-react";
import { motion } from "framer-motion";
import { useSearchParams, useNavigate } from "react-router-dom";

const ExplorePage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const initialCity = searchParams.get("city") || "";
  const { cities, activities, getCityById } = useTripContext();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState<string | null>(initialCity);
  const [viewMode, setViewMode] = useState<"cities" | "activities">("cities");
  const [activityFilter, setActivityFilter] = useState<string>("all");

  const filteredCities = cities.filter(city =>
    city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    city.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredActivities = activities.filter(activity => {
    const matchesCity = !selectedCity || activity.cityId === selectedCity;
    const matchesFilter = activityFilter === "all" || activity.type === activityFilter;
    const matchesSearch = activity.name.toLowerCase().includes(searchQuery.toLowerCase()) || activity.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCity && matchesFilter && matchesSearch;
  });

  const activityTypes = ["all", "sightseeing", "food", "adventure", "culture", "shopping", "relaxation"];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header isAuthenticated />
      <main className="flex-1 container py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Explore the World</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">Discover amazing destinations and activities for your next adventure</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input placeholder="Search destinations or activities..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10" /></div>
          <div className="flex gap-2">
            <div className="flex border border-border rounded-lg p-1 bg-muted/50">
              <button onClick={() => { setViewMode("cities"); setSelectedCity(null); }} className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${viewMode === "cities" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>Cities</button>
              <button onClick={() => setViewMode("activities")} className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${viewMode === "activities" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}>Activities</button>
            </div>
          </div>
        </motion.div>

        {viewMode === "activities" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap gap-2 mb-6">
            {activityTypes.map((type) => (<button key={type} onClick={() => setActivityFilter(type)} className={`px-4 py-2 rounded-full text-sm font-medium transition-all capitalize ${activityFilter === type ? "gradient-sunset text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}>{type}</button>))}
          </motion.div>
        )}

        {selectedCity && viewMode === "activities" && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full"><MapPin className="h-4 w-4 text-primary" /><span className="text-sm font-medium text-primary">{getCityById(selectedCity)?.name}</span><button onClick={() => setSelectedCity(null)} className="text-primary hover:text-primary/70">×</button></div>
          </motion.div>
        )}

        {viewMode === "cities" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredCities.map((city, index) => (
              <motion.div key={city.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + index * 0.05 }}>
                <CityCard city={city} onViewActivities={() => navigate(`/explore/${city.id}/activities`)} />
              </motion.div>
            ))}
          </motion.div>
        )}

        {viewMode === "activities" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredActivities.map((activity, index) => (<motion.div key={activity.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + index * 0.05 }}><ActivityCard activity={activity} city={getCityById(activity.cityId)} /></motion.div>))}
          </motion.div>
        )}

        {filteredCities.length === 0 && viewMode === "cities" && (<div className="text-center py-20"><MapPin className="h-12 w-12 mx-auto text-muted-foreground mb-4" /><h3 className="text-lg font-semibold text-foreground mb-2">No cities found</h3><p className="text-muted-foreground">Try a different search term</p></div>)}
        {filteredActivities.length === 0 && viewMode === "activities" && (<div className="text-center py-20"><Star className="h-12 w-12 mx-auto text-muted-foreground mb-4" /><h3 className="text-lg font-semibold text-foreground mb-2">No activities found</h3><p className="text-muted-foreground">Try adjusting your filters</p></div>)}
      </main>
      <Footer />
    </div>
  );
};

export default ExplorePage;
