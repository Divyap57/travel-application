import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { useTripContext } from "@/contexts/TripContext";
import { CommunityTripCard } from "@/components/community/CommunityTripCard";
import { Input } from "@/components/ui/input";
import { Search, MapPin, TrendingUp, Users } from "lucide-react";
import { motion } from "framer-motion";

const CommunityPage = () => {
  const { communityTrips } = useTripContext();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTrips = communityTrips.filter(trip =>
    trip.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    trip.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    totalTrips: communityTrips.length,
    totalLikes: communityTrips.reduce((sum, t) => sum + t.likes, 0),
    totalCopies: communityTrips.reduce((sum, t) => sum + t.copiedCount, 0),
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header isAuthenticated />
      
      <main className="flex-1 container py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Community Trips</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">Get inspired by itineraries shared by fellow travelers. Like, share, and copy them for your own adventures.</p>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-3 gap-4 max-w-lg mx-auto mb-8">
          <div className="text-center p-4 rounded-xl bg-muted/50">
            <MapPin className="h-5 w-5 mx-auto mb-1 text-primary" />
            <p className="text-xl font-bold text-foreground">{stats.totalTrips}</p>
            <p className="text-xs text-muted-foreground">Shared Trips</p>
          </div>
          <div className="text-center p-4 rounded-xl bg-muted/50">
            <TrendingUp className="h-5 w-5 mx-auto mb-1 text-secondary" />
            <p className="text-xl font-bold text-foreground">{stats.totalLikes}</p>
            <p className="text-xs text-muted-foreground">Total Likes</p>
          </div>
          <div className="text-center p-4 rounded-xl bg-muted/50">
            <Users className="h-5 w-5 mx-auto mb-1 text-accent-foreground" />
            <p className="text-xl font-bold text-foreground">{stats.totalCopies}</p>
            <p className="text-xs text-muted-foreground">Copies</p>
          </div>
        </motion.div>

        {/* Search */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="max-w-xl mx-auto mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search community trips..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-12 h-12 text-lg" />
          </div>
        </motion.div>

        {/* Trips Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTrips.map((trip, index) => (
            <motion.div key={trip.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + index * 0.05 }}>
              <CommunityTripCard trip={trip} />
            </motion.div>
          ))}
        </div>

        {filteredTrips.length === 0 && (
          <div className="text-center py-20">
            <MapPin className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No trips found</h3>
            <p className="text-muted-foreground">Try a different search term</p>
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
};

export default CommunityPage;
