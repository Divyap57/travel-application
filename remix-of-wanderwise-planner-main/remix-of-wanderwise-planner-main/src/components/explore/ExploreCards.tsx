import { City, Activity } from "@/data/mockData";
import { useTripContext } from "@/contexts/TripContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Plus, 
  MapPin, 
  Star, 
  Clock, 
  DollarSign,
  Check
} from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

interface CityCardProps {
  city: City;
  onViewActivities: () => void;
}

export function CityCard({ city, onViewActivities }: CityCardProps) {
  const { trips, dispatch, user } = useTripContext();
  const { toast } = useToast();
  const [showTripSelector, setShowTripSelector] = useState(false);
  const [selectedTripId, setSelectedTripId] = useState<string>("");
  const [selectedStopId, setSelectedStopId] = useState<string>("");

  const isSaved = user?.savedDestinations.includes(city.id);
  const availableTrips = trips.filter(t => t.status !== "completed");

  const handleSaveDestination = () => {
    dispatch({ type: "TOGGLE_SAVED_DESTINATION", payload: city.id });
    toast({
      title: isSaved ? "Removed from saved" : "Saved!",
      description: isSaved 
        ? `${city.name} removed from saved destinations.`
        : `${city.name} added to saved destinations.`,
    });
  };

  const handleAddToTrip = () => {
    if (!selectedTripId) {
      toast({
        title: "Select a trip",
        description: "Please select a trip to add this city to.",
        variant: "destructive",
      });
      return;
    }

    const newStop = {
      id: `stop-${Date.now()}`,
      cityId: city.id,
      startDate: new Date().toISOString().split("T")[0],
      endDate: new Date().toISOString().split("T")[0],
      activities: [],
    };

    dispatch({ 
      type: "ADD_STOP_TO_TRIP", 
      payload: { tripId: selectedTripId, stop: newStop } 
    });

    toast({
      title: "City added!",
      description: `${city.name} has been added to your trip.`,
    });

    setShowTripSelector(false);
    setSelectedTripId("");
  };

  return (
    <>
      <Card className="overflow-hidden group cursor-pointer border-0 hover:shadow-lg transition-shadow">
        <div className="relative h-48">
          <img
            src={city.image}
            alt={city.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
          
          {/* Popularity badge */}
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-background/20 backdrop-blur-sm">
            <Star className="h-3 w-3 text-accent fill-accent" />
            <span className="text-xs font-medium text-primary-foreground">{city.popularity}%</span>
          </div>
          
          {/* Save button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleSaveDestination();
            }}
            className={`absolute top-3 left-3 h-8 w-8 rounded-full backdrop-blur-sm flex items-center justify-center transition-colors ${
              isSaved 
                ? "bg-primary text-primary-foreground" 
                : "bg-background/20 text-primary-foreground hover:bg-background/40"
            }`}
          >
            <Star className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} />
          </button>
          
          {/* City info */}
          <div className="absolute bottom-4 left-4">
            <div className="flex items-center gap-1 text-primary-foreground/80 text-sm mb-1">
              <MapPin className="h-3 w-3" />
              {city.country}
            </div>
            <h3 className="text-xl font-bold text-primary-foreground">{city.name}</h3>
          </div>
        </div>
        
        <CardContent className="p-4">
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {city.description}
          </p>
          
          <div className="flex items-center justify-between">
            {/* Cost index */}
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <span
                  key={i}
                  className={`text-sm ${i < city.costIndex ? "text-accent" : "text-muted-foreground/30"}`}
                >
                  $
                </span>
              ))}
            </div>
            
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={onViewActivities}
              >
                View Activities
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowTripSelector(true);
                }}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Trip Selector Dialog */}
      <Dialog open={showTripSelector} onOpenChange={setShowTripSelector}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add {city.name} to a Trip</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <Select value={selectedTripId} onValueChange={setSelectedTripId}>
              <SelectTrigger>
                <SelectValue placeholder="Select a trip" />
              </SelectTrigger>
              <SelectContent>
                {availableTrips.map((trip) => (
                  <SelectItem key={trip.id} value={trip.id}>
                    {trip.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {availableTrips.length === 0 && (
              <p className="text-sm text-muted-foreground text-center py-4">
                No active trips. Create a trip first!
              </p>
            )}
          </div>

          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => setShowTripSelector(false)}>
              Cancel
            </Button>
            <Button 
              variant="gradient" 
              onClick={handleAddToTrip}
              disabled={!selectedTripId}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add to Trip
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

interface ActivityCardProps {
  activity: Activity;
  city?: City;
}

export function ActivityCard({ activity, city }: ActivityCardProps) {
  const { trips, dispatch } = useTripContext();
  const { toast } = useToast();
  const [showTripSelector, setShowTripSelector] = useState(false);
  const [selectedTripId, setSelectedTripId] = useState<string>("");
  const [selectedStopId, setSelectedStopId] = useState<string>("");

  const availableTrips = trips.filter(t => t.status !== "completed");

  const handleAddActivity = () => {
    if (!selectedTripId || !selectedStopId) {
      toast({
        title: "Select trip and stop",
        description: "Please select a trip and destination to add this activity to.",
        variant: "destructive",
      });
      return;
    }

    dispatch({ 
      type: "ADD_ACTIVITY_TO_STOP", 
      payload: { tripId: selectedTripId, stopId: selectedStopId, activityId: activity.id } 
    });

    toast({
      title: "Activity added!",
      description: `${activity.name} has been added to your itinerary.`,
    });

    setShowTripSelector(false);
    setSelectedTripId("");
    setSelectedStopId("");
  };

  const selectedTrip = trips.find(t => t.id === selectedTripId);
  const availableStops = selectedTrip?.stops.filter(s => s.cityId === activity.cityId) || [];

  return (
    <>
      <Card className="overflow-hidden group">
        <div className="relative h-40">
          <img
            src={activity.image}
            alt={activity.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute top-3 left-3">
            <span className="px-2 py-1 rounded-full bg-background/20 backdrop-blur-sm text-primary-foreground text-xs capitalize">
              {activity.type}
            </span>
          </div>
        </div>
        
        <CardContent className="p-4">
          <h3 className="font-bold text-foreground mb-1">{activity.name}</h3>
          {city && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground mb-2">
              <MapPin className="h-3 w-3" />
              {city.name}, {city.country}
            </div>
          )}
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {activity.description}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {activity.duration}h
              </span>
              <span className="flex items-center gap-1">
                <DollarSign className="h-4 w-4" />
                ${activity.cost}
              </span>
            </div>
            <Button
              variant="gradient"
              size="sm"
              onClick={() => setShowTripSelector(true)}
            >
              <Plus className="h-4 w-4 mr-1" />
              Add
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Trip/Stop Selector Dialog */}
      <Dialog open={showTripSelector} onOpenChange={setShowTripSelector}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Add {activity.name}</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Select Trip</label>
              <Select value={selectedTripId} onValueChange={(v) => {
                setSelectedTripId(v);
                setSelectedStopId("");
              }}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a trip" />
                </SelectTrigger>
                <SelectContent>
                  {availableTrips.map((trip) => (
                    <SelectItem key={trip.id} value={trip.id}>
                      {trip.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedTripId && (
              <div className="space-y-2">
                <label className="text-sm font-medium">Select Destination</label>
                {availableStops.length > 0 ? (
                  <Select value={selectedStopId} onValueChange={setSelectedStopId}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a stop" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableStops.map((stop, index) => (
                        <SelectItem key={stop.id} value={stop.id}>
                          Stop {index + 1}: {city?.name || "Unknown"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                ) : (
                  <p className="text-sm text-muted-foreground p-3 bg-muted rounded-lg">
                    This trip doesn't have {city?.name} as a destination. Add it first!
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => setShowTripSelector(false)}>
              Cancel
            </Button>
            <Button 
              variant="gradient" 
              onClick={handleAddActivity}
              disabled={!selectedTripId || !selectedStopId}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Activity
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
