import { useState } from "react";
import { Activity, City } from "@/data/mockData";
import { useTripContext } from "@/contexts/TripContext";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Clock, DollarSign, MapPin, Check, Plus } from "lucide-react";
import { motion } from "framer-motion";

interface ActivitySelectorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  cityId: string;
  selectedActivities: string[];
  onSelectActivity: (activityId: string) => void;
}

export function ActivitySelector({
  open,
  onOpenChange,
  cityId,
  selectedActivities,
  onSelectActivity,
}: ActivitySelectorProps) {
  const { getActivitiesForCity, getCityById } = useTripContext();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");

  const city = getCityById(cityId);
  const activities = getActivitiesForCity(cityId);
  
  const filteredActivities = activities.filter(activity => {
    const matchesSearch = activity.name.toLowerCase().includes(search.toLowerCase()) ||
      activity.description.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === "all" || activity.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const activityTypes = ["all", "sightseeing", "food", "adventure", "culture", "shopping", "relaxation"];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            Activities in {city?.name || "City"}
          </DialogTitle>
        </DialogHeader>

        {/* Search and filters */}
        <div className="space-y-3 pb-4 border-b border-border">
          <div className="relative">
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
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all capitalize ${
                  typeFilter === type
                    ? "gradient-sunset text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Activities list */}
        <div className="flex-1 overflow-y-auto py-4 space-y-3">
          {filteredActivities.length > 0 ? (
            filteredActivities.map((activity, index) => {
              const isSelected = selectedActivities.includes(activity.id);
              
              return (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`flex items-center gap-4 p-3 rounded-xl border-2 transition-all cursor-pointer ${
                    isSelected
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/30"
                  }`}
                  onClick={() => onSelectActivity(activity.id)}
                >
                  <div className="relative">
                    <img
                      src={activity.image}
                      alt={activity.name}
                      className="h-16 w-16 rounded-lg object-cover"
                    />
                    {isSelected && (
                      <div className="absolute inset-0 bg-primary/80 rounded-lg flex items-center justify-center">
                        <Check className="h-6 w-6 text-primary-foreground" />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground">{activity.name}</h4>
                    <p className="text-sm text-muted-foreground line-clamp-1">
                      {activity.description}
                    </p>
                    <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {activity.duration}h
                      </span>
                      <span className="flex items-center gap-1">
                        <DollarSign className="h-3 w-3" />
                        ${activity.cost}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-muted capitalize">
                        {activity.type}
                      </span>
                    </div>
                  </div>

                  <Button
                    variant={isSelected ? "default" : "outline"}
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectActivity(activity.id);
                    }}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-4 w-4 mr-1" />
                        Added
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4 mr-1" />
                        Add
                      </>
                    )}
                  </Button>
                </motion.div>
              );
            })
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <Search className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No activities found</p>
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-border flex justify-between items-center">
          <p className="text-sm text-muted-foreground">
            {selectedActivities.length} activities selected
          </p>
          <Button onClick={() => onOpenChange(false)}>Done</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
