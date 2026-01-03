import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Star } from "lucide-react";
import { cities } from "@/data/mockData";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const PopularDestinations = () => {
  const popularCities = cities.slice(0, 6);

  return (
    <section className="py-20 bg-muted/30">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Popular Destinations
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover the most loved travel spots around the world, handpicked by our community of globetrotters.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularCities.map((city, index) => (
            <motion.div
              key={city.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={`/explore?city=${city.id}`}>
                <Card className="group overflow-hidden cursor-pointer border-0 shadow-card hover:shadow-card-hover">
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={city.image}
                      alt={city.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center gap-2 text-primary-foreground mb-1">
                        <MapPin className="h-4 w-4" />
                        <span className="text-sm font-medium">{city.country}</span>
                      </div>
                      <h3 className="text-xl font-bold text-primary-foreground">
                        {city.name}
                      </h3>
                    </div>
                    <div className="absolute top-4 right-4 flex items-center gap-1 px-2 py-1 rounded-full bg-primary-foreground/20 backdrop-blur-sm">
                      <Star className="h-3 w-3 text-accent fill-accent" />
                      <span className="text-xs font-medium text-primary-foreground">
                        {city.popularity}%
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {city.description}
                    </p>
                    <div className="flex items-center gap-1 mt-3">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className={`text-xs ${
                            i < city.costIndex
                              ? "text-accent"
                              : "text-muted-foreground/30"
                          }`}
                        >
                          $
                        </span>
                      ))}
                      <span className="text-xs text-muted-foreground ml-2">
                        Cost Index
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link
            to="/explore"
            className="text-primary font-semibold hover:underline inline-flex items-center gap-2"
          >
            View All Destinations
            <span className="text-lg">→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default PopularDestinations;
