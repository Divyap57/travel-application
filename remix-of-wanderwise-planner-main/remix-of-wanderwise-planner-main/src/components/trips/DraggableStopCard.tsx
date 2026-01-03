import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { TripStop, City, Activity } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GripVertical, X, Calendar, Plus, Clock, DollarSign, Trash2 } from "lucide-react";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

interface DraggableStopCardProps {
  stop: TripStop;
  index: number;
  city: City;
  activities: Activity[];
  onRemove: () => void;
  onAddActivity: () => void;
  onRemoveActivity: (activityId: string) => void;
  onUpdateDates: (startDate: string, endDate: string) => void;
}

export function DraggableStopCard({
  stop,
  index,
  city,
  activities,
  onRemove,
  onAddActivity,
  onRemoveActivity,
  onUpdateDates,
}: DraggableStopCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: stop.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const stopActivities = stop.activities
    .map(actId => activities.find(a => a.id === actId))
    .filter(Boolean) as Activity[];

  const totalCost = stopActivities.reduce((sum, a) => sum + a.cost, 0);
  const totalHours = stopActivities.reduce((sum, a) => sum + a.duration, 0);

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`${isDragging ? "opacity-50 z-50" : ""}`}
    >
      <Card className="overflow-hidden border-2 border-border hover:border-primary/30 transition-colors">
        {/* Header with city image */}
        <div className="relative h-24">
          <img
            src={city.image}
            alt={city.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 to-foreground/30" />
          
          {/* Drag handle */}
          <div
            {...attributes}
            {...listeners}
            className="absolute left-2 top-1/2 -translate-y-1/2 p-2 cursor-grab active:cursor-grabbing rounded-lg bg-background/20 backdrop-blur-sm hover:bg-background/30 transition-colors"
          >
            <GripVertical className="h-5 w-5 text-primary-foreground" />
          </div>
          
          {/* City info */}
          <div className="absolute left-14 top-1/2 -translate-y-1/2">
            <div className="flex items-center gap-2 mb-1">
              <span className="h-7 w-7 rounded-full gradient-sunset flex items-center justify-center text-primary-foreground font-bold text-sm">
                {index + 1}
              </span>
              <h3 className="text-lg font-bold text-primary-foreground">{city.name}</h3>
            </div>
            <p className="text-primary-foreground/80 text-sm">{city.country}</p>
          </div>
          
          {/* Remove button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onRemove}
            className="absolute right-2 top-2 h-8 w-8 text-primary-foreground hover:bg-destructive hover:text-destructive-foreground"
          >
            <X className="h-4 w-4" />
          </Button>
          
          {/* Date range */}
          <div className="absolute right-2 bottom-2 flex items-center gap-1 px-2 py-1 rounded-full bg-background/20 backdrop-blur-sm text-primary-foreground text-xs">
            <Calendar className="h-3 w-3" />
            {stop.startDate && stop.endDate && (
              <span>
                {format(new Date(stop.startDate), "MMM d")} - {format(new Date(stop.endDate), "MMM d")}
              </span>
            )}
          </div>
        </div>

        <CardContent className="p-4 space-y-4">
          {/* Date inputs */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">Start Date</label>
              <input
                type="date"
                value={stop.startDate}
                onChange={(e) => onUpdateDates(e.target.value, stop.endDate)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-muted-foreground">End Date</label>
              <input
                type="date"
                value={stop.endDate}
                onChange={(e) => onUpdateDates(stop.startDate, e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Activities */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-semibold text-foreground">Activities</h4>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {totalHours}h
                </span>
                <span className="flex items-center gap-1">
                  <DollarSign className="h-3 w-3" />
                  ${totalCost}
                </span>
              </div>
            </div>

            <AnimatePresence mode="popLayout">
              {stopActivities.length > 0 ? (
                <div className="space-y-2">
                  {stopActivities.map((activity) => (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="flex items-center gap-3 p-2 rounded-lg bg-muted/50 group"
                    >
                      <img
                        src={activity.image}
                        alt={activity.name}
                        className="h-10 w-10 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {activity.name}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>{activity.duration}h</span>
                          <span>•</span>
                          <span>${activity.cost}</span>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onRemoveActivity(activity.id)}
                        className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-4 text-muted-foreground text-sm">
                  No activities added yet
                </div>
              )}
            </AnimatePresence>

            <Button
              variant="outline"
              size="sm"
              onClick={onAddActivity}
              className="w-full mt-3"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Activity
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
