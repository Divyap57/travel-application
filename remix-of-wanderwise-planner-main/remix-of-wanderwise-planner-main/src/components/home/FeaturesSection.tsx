import { motion } from "framer-motion";
import { Calendar, MapPin, Wallet, Share2, Clock, Users } from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Multi-City Itineraries",
    description: "Plan trips across multiple destinations with ease. Add stops, reorder cities, and build your perfect journey.",
    color: "primary",
  },
  {
    icon: Calendar,
    title: "Visual Timeline",
    description: "See your entire trip at a glance with our beautiful calendar and timeline views.",
    color: "secondary",
  },
  {
    icon: Wallet,
    title: "Smart Budgeting",
    description: "Track expenses automatically and get real-time cost breakdowns by transport, stay, and activities.",
    color: "accent",
  },
  {
    icon: Clock,
    title: "Activity Planning",
    description: "Browse and add activities for each stop. Filter by type, cost, and duration to find perfect experiences.",
    color: "success",
  },
  {
    icon: Share2,
    title: "Share & Collaborate",
    description: "Share your itineraries with friends or make them public for others to discover and copy.",
    color: "info",
  },
  {
    icon: Users,
    title: "Community Inspired",
    description: "Explore trips shared by fellow travelers and get inspired for your next adventure.",
    color: "warning",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Features
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Everything You Need to Plan
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            From dreaming to doing – GlobeTrotter provides all the tools you need 
            to create unforgettable travel experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg"
            >
              <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-${feature.color}/10 text-${feature.color} mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
