import { useState } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { TripStop, City } from "@/data/mockData";
import { useTripContext } from "@/contexts/TripContext";
import { DraggableStopCard } from "./DraggableStopCard";
import { ActivitySelector } from "./ActivitySelector";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, MapPin, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

interface ItineraryBuilderProps {
  tripId: string;
  stops: TripStop[];
  onUpdate: (stops: TripStop[]) => void;
}

export function ItineraryBuilder({ tripId, stops, onUpdate }: ItineraryBuilderProps) {
  const { cities, activities, dispatch } = useTripContext();
  const { toast } = useToast();
  
  const [showCitySearch, setShowCitySearch] = useState(false);
  const [citySearch, setCitySearch] = useState("");
  const [activitySelectorOpen, setActivitySelectorOpen] = useState(false);
  const [selectedStopId, setSelectedStopId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const filteredCities = cities.filter(
    city =>
      city.name.toLowerCase().includes(citySearch.toLowerCase()) ||
      city.country.toLowerCase().includes(citySearch.toLowerCase())
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = stops.findIndex((s) => s.id === active.id);
      const newIndex = stops.findIndex((s) => s.id === over.id);
      const newStops = arrayMove(stops, oldIndex, newIndex);
      
      onUpdate(newStops);
      dispatch({ type: "REORDER_STOPS", payload: { tripId, stops: newStops } });
      
      toast({
        title: "Itinerary updated",
        description: "Your stops have been reordered.",
      });
    }
  };

  const addStop = (cityId: string) => {
    const lastStop = stops[stops.length - 1];
    const newStop: TripStop = {
      id: `stop-${Date.now()}`,
      cityId,
      startDate: lastStop?.endDate || new Date().toISOString().split("T")[0],
      endDate: lastStop?.endDate || new Date().toISOString().split("T")[0],
      activities: [],
    };
    
    const newStops = [...stops, newStop];
    onUpdate(newStops);
    dispatch({ type: "ADD_STOP_TO_TRIP", payload: { tripId, stop: newStop } });
    
    setShowCitySearch(false);
    setCitySearch("");
    
    const city = cities.find(c => c.id === cityId);
    toast({
      title: "Stop added",
      description: `${city?.name} has been added to your itinerary.`,
    });
  };

  const removeStop = (stopId: string) => {
    const newStops = stops.filter(s => s.id !== stopId);
    onUpdate(newStops);
    dispatch({ type: "REMOVE_STOP", payload: { tripId, stopId } });
    
    toast({
      title: "Stop removed",
      description: "The destination has been removed from your itinerary.",
    });
  };

  const updateStopDates = (stopId: string, startDate: string, endDate: string) => {
    const updatedStops = stops.map(s =>
      s.id === stopId ? { ...s, startDate, endDate } : s
    );
    onUpdate(updatedStops);
    dispatch({ type: "UPDATE_STOP", payload: { tripId, stop: updatedStops.find(s => s.id === stopId)! } });
  };

  const openActivitySelector = (stopId: string) => {
    setSelectedStopId(stopId);
    setActivitySelectorOpen(true);
  };

  const handleSelectActivity = (activityId: string) => {
    if (!selectedStopId) return;
    
    const stop = stops.find(s => s.id === selectedStopId);
    if (!stop) return;
    
    const isSelected = stop.activities.includes(activityId);
    
    if (isSelected) {
      dispatch({ 
        type: "REMOVE_ACTIVITY_FROM_STOP", 
        payload: { tripId, stopId: selectedStopId, activityId } 
      });
      const newStops = stops.map(s =>
        s.id === selectedStopId
          ? { ...s, activities: s.activities.filter(a => a !== activityId) }
          : s
      );
      onUpdate(newStops);
    } else {
      dispatch({ 
        type: "ADD_ACTIVITY_TO_STOP", 
        payload: { tripId, stopId: selectedStopId, activityId } 
      });
      const newStops = stops.map(s =>
        s.id === selectedStopId
          ? { ...s, activities: [...s.activities, activityId] }
          : s
      );
      onUpdate(newStops);
    }
  };

  const removeActivity = (stopId: string, activityId: string) => {
    dispatch({ 
      type: "REMOVE_ACTIVITY_FROM_STOP", 
      payload: { tripId, stopId, activityId } 
    });
    const newStops = stops.map(s =>
      s.id === stopId
        ? { ...s, activities: s.activities.filter(a => a !== activityId) }
        : s
    );
    onUpdate(newStops);
  };

  const selectedStop = stops.find(s => s.id === selectedStopId);

  return (
    <div className="space-y-4">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={stops.map(s => s.id)}
          strategy={verticalListSortingStrategy}
        >
          <AnimatePresence mode="popLayout">
            {stops.map((stop, index) => {
              const city = cities.find(c => c.id === stop.cityId);
              if (!city) return null;

              return (
                <motion.div
                  key={stop.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <DraggableStopCard
                    stop={stop}
                    index={index}
                    city={city}
                    activities={activities}
                    onRemove={() => removeStop(stop.id)}
                    onAddActivity={() => openActivitySelector(stop.id)}
                    onRemoveActivity={(activityId) => removeActivity(stop.id, activityId)}
                    onUpdateDates={(startDate, endDate) => 
                      updateStopDates(stop.id, startDate, endDate)
                    }
                  />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </SortableContext>
      </DndContext>

      {/* Add Stop Section */}
      <AnimatePresence>
        {showCitySearch ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <Card className="border-dashed border-2 border-primary/30">
              <CardContent className="p-4">
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search cities..."
                    value={citySearch}
                    onChange={(e) => setCitySearch(e.target.value)}
                    className="pl-10"
                    autoFocus
                  />
                </div>

                {citySearch && (
                  <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto">
                    {filteredCities.slice(0, 8).map((city) => (
                      <button
                        key={city.id}
                        onClick={() => addStop(city.id)}
                        className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-all text-left"
                      >
                        <img
                          src={city.image}
                          alt={city.name}
                          className="h-10 w-10 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-medium text-foreground text-sm">{city.name}</p>
                          <p className="text-xs text-muted-foreground">{city.country}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                <Button
                  variant="ghost"
                  className="w-full mt-4"
                  onClick={() => {
                    setShowCitySearch(false);
                    setCitySearch("");
                  }}
                >
                  Cancel
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Button
              variant="outline"
              className="w-full h-16 border-dashed border-2 hover:border-primary hover:bg-primary/5"
              onClick={() => setShowCitySearch(true)}
            >
              <Plus className="h-5 w-5 mr-2" />
              Add Destination
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty State */}
      {stops.length === 0 && !showCitySearch && (
        <div className="text-center py-12 text-muted-foreground">
          <MapPin className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <h3 className="font-semibold text-foreground mb-2">No destinations yet</h3>
          <p className="text-sm">Click "Add Destination" to start building your itinerary</p>
        </div>
      )}

      {/* Activity Selector Dialog */}
      {selectedStop && (
        <ActivitySelector
          open={activitySelectorOpen}
          onOpenChange={setActivitySelectorOpen}
          cityId={selectedStop.cityId}
          selectedActivities={selectedStop.activities}
          onSelectActivity={handleSelectActivity}
        />
      )}
    </div>
  );
}
