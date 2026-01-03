import { useState, useMemo } from "react";
import { Trip, Activity } from "@/data/mockData";
import { useTripContext } from "@/contexts/TripContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon,
  Clock,
  MapPin,
  DollarSign,
  List,
  CalendarDays
} from "lucide-react";
import { 
  format, 
  addDays, 
  eachDayOfInterval, 
  isSameDay, 
  startOfMonth, 
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addMonths,
  subMonths
} from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

interface TripCalendarProps {
  trip: Trip;
}

type ViewMode = "timeline" | "month";

export function TripCalendar({ trip }: TripCalendarProps) {
  const { getCityById, getActivityById } = useTripContext();
  const [viewMode, setViewMode] = useState<ViewMode>("timeline");
  const [currentMonth, setCurrentMonth] = useState(new Date(trip.startDate));
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);

  const tripDays = useMemo(() => {
    const start = new Date(trip.startDate);
    const end = new Date(trip.endDate);
    return eachDayOfInterval({ start, end });
  }, [trip.startDate, trip.endDate]);

  const getDayContent = (date: Date) => {
    const dateStr = format(date, "yyyy-MM-dd");
    const stop = trip.stops.find(s => {
      const stopStart = new Date(s.startDate);
      const stopEnd = new Date(s.endDate);
      return date >= stopStart && date <= stopEnd;
    });

    if (!stop) return null;

    const city = getCityById(stop.cityId);
    const dayActivities = stop.activities
      .map(id => getActivityById(id))
      .filter(Boolean) as Activity[];

    return { stop, city, activities: dayActivities };
  };

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const isInTrip = (date: Date) => {
    const start = new Date(trip.startDate);
    const end = new Date(trip.endDate);
    return date >= start && date <= end;
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <CalendarIcon className="h-5 w-5 text-primary" />
            Trip Calendar
          </CardTitle>
          <div className="flex items-center gap-2">
            <div className="flex border border-border rounded-lg p-1">
              <button
                onClick={() => setViewMode("timeline")}
                className={`p-1.5 rounded transition-colors ${
                  viewMode === "timeline" ? "bg-muted" : ""
                }`}
              >
                <List className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("month")}
                className={`p-1.5 rounded transition-colors ${
                  viewMode === "month" ? "bg-muted" : ""
                }`}
              >
                <CalendarDays className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <AnimatePresence mode="wait">
          {viewMode === "timeline" ? (
            <motion.div
              key="timeline"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-4"
            >
              {tripDays.map((day, index) => {
                const content = getDayContent(day);
                const isToday = isSameDay(day, new Date());
                
                return (
                  <motion.div
                    key={day.toISOString()}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="relative"
                  >
                    {/* Timeline connector */}
                    {index < tripDays.length - 1 && (
                      <div className="absolute left-[19px] top-12 bottom-0 w-0.5 bg-border" />
                    )}
                    
                    <div className="flex gap-4">
                      {/* Day indicator */}
                      <div className={`flex flex-col items-center ${isToday ? "text-primary" : "text-muted-foreground"}`}>
                        <div className={`h-10 w-10 rounded-full flex items-center justify-center font-bold text-sm ${
                          isToday 
                            ? "gradient-sunset text-primary-foreground" 
                            : "bg-muted"
                        }`}>
                          {format(day, "d")}
                        </div>
                        <span className="text-xs mt-1">{format(day, "EEE")}</span>
                      </div>
                      
                      {/* Day content */}
                      <div className="flex-1 pb-4">
                        <div className="text-sm font-medium text-foreground mb-2">
                          {format(day, "MMMM d, yyyy")}
                          {isToday && (
                            <span className="ml-2 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs">
                              Today
                            </span>
                          )}
                        </div>
                        
                        {content ? (
                          <div className="bg-muted/50 rounded-xl p-4">
                            <div className="flex items-center gap-2 mb-3">
                              <MapPin className="h-4 w-4 text-primary" />
                              <span className="font-medium text-foreground">
                                {content.city?.name}, {content.city?.country}
                              </span>
                            </div>
                            
                            {content.activities.length > 0 ? (
                              <div className="space-y-2">
                                {content.activities.map((activity) => (
                                  <div
                                    key={activity.id}
                                    className="flex items-center gap-3 p-2 rounded-lg bg-background"
                                  >
                                    <img
                                      src={activity.image}
                                      alt={activity.name}
                                      className="h-10 w-10 rounded-lg object-cover"
                                    />
                                    <div className="flex-1">
                                      <p className="text-sm font-medium text-foreground">
                                        {activity.name}
                                      </p>
                                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                        <Clock className="h-3 w-3" />
                                        <span>{activity.duration}h</span>
                                        <DollarSign className="h-3 w-3 ml-1" />
                                        <span>${activity.cost}</span>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <p className="text-sm text-muted-foreground italic">
                                No activities scheduled
                              </p>
                            )}
                          </div>
                        ) : (
                          <div className="text-sm text-muted-foreground italic">
                            Free day
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="month"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              {/* Month navigation */}
              <div className="flex items-center justify-between mb-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <h3 className="font-semibold text-foreground">
                  {format(currentMonth, "MMMM yyyy")}
                </h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>

              {/* Calendar grid */}
              <div className="grid grid-cols-7 gap-1">
                {/* Week day headers */}
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                  <div
                    key={day}
                    className="h-10 flex items-center justify-center text-xs font-medium text-muted-foreground"
                  >
                    {day}
                  </div>
                ))}
                
                {/* Calendar days */}
                {calendarDays.map((day) => {
                  const content = getDayContent(day);
                  const inTrip = isInTrip(day);
                  const isCurrentMonth = day.getMonth() === currentMonth.getMonth();
                  const isToday = isSameDay(day, new Date());
                  const isSelected = selectedDay && isSameDay(day, selectedDay);
                  
                  return (
                    <button
                      key={day.toISOString()}
                      onClick={() => setSelectedDay(day)}
                      className={`
                        relative h-12 rounded-lg flex flex-col items-center justify-center
                        transition-colors text-sm
                        ${!isCurrentMonth ? "text-muted-foreground/50" : ""}
                        ${inTrip ? "bg-primary/10 hover:bg-primary/20" : "hover:bg-muted"}
                        ${isToday ? "ring-2 ring-primary" : ""}
                        ${isSelected ? "bg-primary text-primary-foreground" : ""}
                      `}
                    >
                      <span className={`font-medium ${inTrip && !isSelected ? "text-primary" : ""}`}>
                        {format(day, "d")}
                      </span>
                      {content && content.activities.length > 0 && (
                        <div className="flex gap-0.5 mt-0.5">
                          {content.activities.slice(0, 3).map((_, i) => (
                            <div
                              key={i}
                              className={`h-1 w-1 rounded-full ${
                                isSelected ? "bg-primary-foreground" : "bg-secondary"
                              }`}
                            />
                          ))}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Selected day details */}
              {selectedDay && isInTrip(selectedDay) && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-4 rounded-xl bg-muted/50"
                >
                  <h4 className="font-semibold text-foreground mb-3">
                    {format(selectedDay, "EEEE, MMMM d")}
                  </h4>
                  {(() => {
                    const content = getDayContent(selectedDay);
                    if (!content) return <p className="text-sm text-muted-foreground">Free day</p>;
                    
                    return (
                      <div>
                        <div className="flex items-center gap-2 mb-2 text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4 text-primary" />
                          {content.city?.name}
                        </div>
                        {content.activities.length > 0 ? (
                          <div className="space-y-2">
                            {content.activities.map((activity) => (
                              <div
                                key={activity.id}
                                className="flex items-center gap-3 p-2 rounded-lg bg-background text-sm"
                              >
                                <img
                                  src={activity.image}
                                  alt={activity.name}
                                  className="h-8 w-8 rounded object-cover"
                                />
                                <span className="font-medium">{activity.name}</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-sm text-muted-foreground">No activities</p>
                        )}
                      </div>
                    );
                  })()}
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
