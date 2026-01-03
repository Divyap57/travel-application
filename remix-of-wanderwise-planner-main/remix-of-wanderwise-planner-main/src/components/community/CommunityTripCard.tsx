import { useState } from "react";
import { Trip } from "@/data/mockData";
import { useTripContext, CommunityTrip } from "@/contexts/TripContext";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Heart, 
  Share2, 
  Copy, 
  MapPin, 
  Calendar, 
  User,
  MessageCircle,
  ExternalLink
} from "lucide-react";
import { Link } from "react-router-dom";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

interface CommunityTripCardProps {
  trip: CommunityTrip;
}

export function CommunityTripCard({ trip }: CommunityTripCardProps) {
  const { dispatch, getCityById } = useTripContext();
  const { toast } = useToast();
  const [isLiking, setIsLiking] = useState(false);

  const tripCities = trip.stops
    .map(s => getCityById(s.cityId)?.name)
    .filter(Boolean) as string[];

  const handleLike = async () => {
    setIsLiking(true);
    await new Promise(resolve => setTimeout(resolve, 200));
    dispatch({ type: "LIKE_COMMUNITY_TRIP", payload: trip.id });
    setIsLiking(false);
  };

  const handleCopy = () => {
    dispatch({ type: "COPY_COMMUNITY_TRIP", payload: trip });
    toast({
      title: "Trip copied!",
      description: `"${trip.name}" has been added to your trips.`,
    });
  };

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/trips/${trip.id}`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: trip.name,
          text: trip.description,
          url: shareUrl,
        });
      } catch {
        // User cancelled or error
      }
    } else {
      await navigator.clipboard.writeText(shareUrl);
      toast({
        title: "Link copied!",
        description: "Share link has been copied to clipboard.",
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="overflow-hidden group">
        {/* Cover Image */}
        <div className="relative h-48">
          <img
            src={trip.coverImage}
            alt={trip.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
          
          {/* Action buttons overlay */}
          <div className="absolute top-3 right-3 flex gap-2">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleLike}
              className={`h-9 w-9 rounded-full backdrop-blur-sm flex items-center justify-center transition-colors ${
                trip.likedByCurrentUser
                  ? "bg-primary text-primary-foreground"
                  : "bg-background/20 hover:bg-background/40 text-primary-foreground"
              }`}
            >
              <Heart 
                className={`h-4 w-4 ${trip.likedByCurrentUser ? "fill-current" : ""}`}
              />
            </motion.button>
            <button
              onClick={handleShare}
              className="h-9 w-9 rounded-full bg-background/20 backdrop-blur-sm flex items-center justify-center hover:bg-background/40 transition-colors text-primary-foreground"
            >
              <Share2 className="h-4 w-4" />
            </button>
          </div>
          
          {/* Trip info overlay */}
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-lg font-bold text-primary-foreground mb-1 line-clamp-1">
              {trip.name}
            </h3>
            <div className="flex items-center gap-2 text-primary-foreground/80 text-sm">
              <MapPin className="h-4 w-4 flex-shrink-0" />
              <span className="truncate">
                {tripCities.slice(0, 2).join(" → ")}
                {tripCities.length > 2 && ` +${tripCities.length - 2}`}
              </span>
            </div>
          </div>
        </div>

        <CardContent className="p-4">
          {/* Description */}
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {trip.description}
          </p>
          
          {/* Trip stats */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>
                {format(new Date(trip.startDate), "MMM d")} - {format(new Date(trip.endDate), "MMM d")}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              <span>{trip.stops.length} stops</span>
            </div>
          </div>

          {/* Social stats */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
            <motion.span
              key={trip.likes}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              className="flex items-center gap-1"
            >
              <Heart className={`h-4 w-4 ${trip.likedByCurrentUser ? "text-primary fill-primary" : ""}`} />
              {trip.likes} likes
            </motion.span>
            <span className="flex items-center gap-1">
              <Copy className="h-4 w-4" />
              {trip.copiedCount} copies
            </span>
          </div>

          {/* Author & Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-border">
            <div className="flex items-center gap-2">
              <img
                src={trip.authorAvatar}
                alt={trip.authorName}
                className="h-8 w-8 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-medium text-foreground">{trip.authorName}</p>
                <p className="text-xs text-muted-foreground">Traveler</p>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Link to={`/trips/${trip.id}`}>
                <Button variant="ghost" size="sm">
                  <ExternalLink className="h-4 w-4 mr-1" />
                  View
                </Button>
              </Link>
              <Button
                variant="gradient"
                size="sm"
                onClick={handleCopy}
              >
                <Copy className="h-4 w-4 mr-1" />
                Copy
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
