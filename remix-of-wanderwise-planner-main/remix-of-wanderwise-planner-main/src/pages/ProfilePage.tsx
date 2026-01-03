import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { sampleTrips, cities, currentUser } from "@/data/mockData";
import { 
  User,
  Mail,
  MapPin,
  Calendar,
  Settings,
  Heart,
  Globe,
  Camera,
  Edit
} from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { format } from "date-fns";

const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState({
    name: currentUser.name,
    email: currentUser.email,
  });

  const completedTrips = sampleTrips.filter(t => t.status === "completed");
  const upcomingTrips = sampleTrips.filter(t => t.status === "upcoming" || t.status === "planning");
  const savedCities = cities.filter(c => currentUser.savedDestinations.includes(c.id));

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header isAuthenticated />
      
      <main className="flex-1 container py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-1"
          >
            <Card className="overflow-hidden">
              <div className="h-24 gradient-sunset" />
              <CardContent className="pt-0 -mt-12 text-center">
                <div className="relative inline-block mb-4">
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="h-24 w-24 rounded-full border-4 border-background object-cover"
                  />
                  <button className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:bg-primary/90 transition-colors">
                    <Camera className="h-4 w-4" />
                  </button>
                </div>
                <h2 className="text-xl font-bold text-foreground">{currentUser.name}</h2>
                <p className="text-muted-foreground text-sm mb-4">{currentUser.email}</p>
                
                <div className="grid grid-cols-3 gap-4 py-4 border-t border-border">
                  <div>
                    <p className="text-2xl font-bold text-foreground">{sampleTrips.length}</p>
                    <p className="text-xs text-muted-foreground">Trips</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">
                      {new Set(sampleTrips.flatMap(t => t.stops.map(s => s.cityId))).size}
                    </p>
                    <p className="text-xs text-muted-foreground">Cities</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{savedCities.length}</p>
                    <p className="text-xs text-muted-foreground">Saved</p>
                  </div>
                </div>

                <Button
                  variant={isEditing ? "gradient" : "outline"}
                  className="w-full mt-4"
                  onClick={() => setIsEditing(!isEditing)}
                >
                  <Edit className="h-4 w-4 mr-2" />
                  {isEditing ? "Save Changes" : "Edit Profile"}
                </Button>
              </CardContent>
            </Card>

            {/* Settings Card */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Settings className="h-5 w-5" />
                  Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors text-left">
                  <span className="text-sm font-medium text-foreground">Language</span>
                  <span className="text-sm text-muted-foreground">English</span>
                </button>
                <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors text-left">
                  <span className="text-sm font-medium text-foreground">Currency</span>
                  <span className="text-sm text-muted-foreground">USD ($)</span>
                </button>
                <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors text-left">
                  <span className="text-sm font-medium text-foreground">Notifications</span>
                  <span className="text-sm text-muted-foreground">On</span>
                </button>
                <button className="w-full p-3 rounded-lg hover:bg-destructive/10 text-destructive transition-colors text-left text-sm font-medium">
                  Delete Account
                </button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Edit Profile Form */}
            {isEditing && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle>Edit Profile</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="name"
                            className="pl-10"
                            value={userData.name}
                            onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input
                            id="email"
                            type="email"
                            className="pl-10"
                            value={userData.email}
                            onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Saved Destinations */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5 text-primary" />
                    Saved Destinations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {savedCities.length > 0 ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {savedCities.map((city) => (
                        <Link
                          key={city.id}
                          to={`/explore?city=${city.id}`}
                          className="relative rounded-xl overflow-hidden aspect-[4/3] group"
                        >
                          <img
                            src={city.image}
                            alt={city.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
                          <div className="absolute bottom-3 left-3">
                            <p className="font-semibold text-primary-foreground">{city.name}</p>
                            <p className="text-xs text-primary-foreground/70">{city.country}</p>
                          </div>
                          <button className="absolute top-2 right-2 h-8 w-8 rounded-full bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center">
                            <Heart className="h-4 w-4 text-primary fill-primary" />
                          </button>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <Globe className="h-12 w-12 mx-auto mb-3 opacity-50" />
                      <p>No saved destinations yet</p>
                      <Link to="/explore">
                        <Button variant="link" className="mt-2">
                          Explore destinations
                        </Button>
                      </Link>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Recent & Upcoming Trips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-secondary" />
                    Your Trips
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {sampleTrips.slice(0, 3).map((trip) => {
                    const tripCities = trip.stops.map(s => cities.find(c => c.id === s.cityId)?.name).filter(Boolean);
                    
                    return (
                      <Link
                        key={trip.id}
                        to={`/trips/${trip.id}`}
                        className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary/30 hover:bg-muted/50 transition-all"
                      >
                        <img
                          src={trip.coverImage}
                          alt={trip.name}
                          className="h-16 w-16 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-semibold text-foreground">{trip.name}</h4>
                          <p className="text-sm text-muted-foreground truncate">
                            {tripCities.join(" → ")}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {format(new Date(trip.startDate), "MMM d")} - {format(new Date(trip.endDate), "MMM d, yyyy")}
                          </p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          trip.status === "upcoming" 
                            ? "bg-success/10 text-success" 
                            : trip.status === "completed"
                            ? "bg-muted text-muted-foreground"
                            : "bg-accent/20 text-accent-foreground"
                        }`}>
                          {trip.status.charAt(0).toUpperCase() + trip.status.slice(1)}
                        </span>
                      </Link>
                    );
                  })}
                  
                  <Link to="/trips">
                    <Button variant="outline" className="w-full">
                      View All Trips
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ProfilePage;
