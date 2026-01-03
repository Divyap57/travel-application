import { useParams, Link, useNavigate } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useTripContext } from "@/contexts/TripContext";
import { ActivityCard } from "@/components/explore/ExploreCards";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Search, MapPin } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

const ActivitiesPage = () => {
  const { cityId } = useParams();
  const navigate = useNavigate();
  const { getCityById, getActivitiesForCity } = useTripContext();
  
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const city = getCityById(cityId || "");
  const activities = getActivitiesForCity(cityId || "");

  const filteredActivities = activities.filter(activity => {
    const matchesSearch = activity.name.toLowerCase().includes(search.toLowerCase()) ||
      activity.description.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === "all" || activity.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const activityTypes = ["all", "sightseeing", "food", "adventure", "culture", "shopping", "relaxation"];

  if (!city) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header isAuthenticated />
        <main className="flex-1 container py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">City not found</h1>
          <Link to="/explore">
            <Button variant="gradient">Back to Explore</Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header isAuthenticated />
      
      {/* Hero */}
      <div className="relative h-48 md:h-64">
        <img
          src={city.image}
          alt={city.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-foreground/20" />
        <div className="absolute bottom-0 left-0 right-0 container pb-6">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
          <div className="flex items-center gap-2 text-primary-foreground/80 mb-1">
            <MapPin className="h-4 w-4" />
            {city.country}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground">
            Things to do in {city.name}
          </h1>
        </div>
      </div>

      <main className="flex-1 container py-8">
        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search activities..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {activityTypes.map((type) => (
              <button
                key={type}
                onClick={() => setTypeFilter(type)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all capitalize ${
                  typeFilter === type
                    ? "gradient-sunset text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Activities Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredActivities.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
            >
              <ActivityCard activity={activity} city={city} />
            </motion.div>
          ))}
        </motion.div>

        {filteredActivities.length === 0 && (
          <div className="text-center py-20">
            <Search className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No activities found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default ActivitiesPage;
