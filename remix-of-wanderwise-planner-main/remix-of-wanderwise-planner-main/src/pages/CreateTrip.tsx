import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar, MapPin, Plus, X, ArrowLeft, ArrowRight, Image as ImageIcon, Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useTripContext } from "@/contexts/TripContext";
import { useToast } from "@/hooks/use-toast";
import { TripStop } from "@/data/mockData";

const CreateTrip = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { cities, createTrip, isLoading } = useTripContext();
  const [step, setStep] = useState(1);
  const [tripData, setTripData] = useState({ name: "", description: "", startDate: "", endDate: "" });
  const [stops, setStops] = useState<TripStop[]>([]);
  const [citySearch, setCitySearch] = useState("");
  const [budget, setBudget] = useState(3000);

  const filteredCities = cities.filter(city => city.name.toLowerCase().includes(citySearch.toLowerCase()) || city.country.toLowerCase().includes(citySearch.toLowerCase()));

  const addStop = (cityId: string) => {
    const newStop: TripStop = { id: `stop-${Date.now()}`, cityId, startDate: tripData.startDate, endDate: tripData.endDate, activities: [] };
    setStops([...stops, newStop]);
    setCitySearch("");
  };

  const removeStop = (stopId: string) => setStops(stops.filter(s => s.id !== stopId));
  const getCityById = (cityId: string) => cities.find(c => c.id === cityId);

  const handleSubmit = async () => {
    const newTrip = await createTrip({
      name: tripData.name || "Untitled Trip",
      description: tripData.description,
      coverImage: stops[0] ? getCityById(stops[0].cityId)?.image || "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800" : "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800",
      startDate: tripData.startDate || new Date().toISOString().split("T")[0],
      endDate: tripData.endDate || new Date().toISOString().split("T")[0],
      stops,
      totalBudget: budget,
      status: "planning",
      isPublic: false,
    });
    toast({ title: "Trip Created!", description: `"${newTrip.name}" has been created successfully.` });
    navigate(`/trips/${newTrip.id}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header isAuthenticated />
      <main className="flex-1 container py-8 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <Link to="/trips" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-4"><ArrowLeft className="h-4 w-4" />Back to My Trips</Link>
          <h1 className="text-3xl font-bold text-foreground">Plan a New Trip</h1>
          <p className="text-muted-foreground mt-1">Create your personalized travel itinerary</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex items-center gap-4 mb-8">
          {[1, 2, 3].map((s) => (<div key={s} className="flex items-center gap-2 flex-1"><div className={`h-8 w-8 rounded-full flex items-center justify-center font-semibold text-sm transition-colors ${s <= step ? "gradient-sunset text-primary-foreground" : "bg-muted text-muted-foreground"}`}>{s}</div><span className={`text-sm hidden sm:block ${s <= step ? "text-foreground font-medium" : "text-muted-foreground"}`}>{s === 1 ? "Basic Info" : s === 2 ? "Add Stops" : "Review"}</span>{s < 3 && <div className={`flex-1 h-0.5 ${s < step ? "bg-primary" : "bg-border"}`} />}</div>))}
        </motion.div>

        <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
          {step === 1 && (
            <Card><CardHeader><CardTitle>Trip Details</CardTitle></CardHeader><CardContent className="space-y-6">
              <div className="space-y-2"><Label htmlFor="name">Trip Name</Label><Input id="name" placeholder="e.g., European Adventure 2026" value={tripData.name} onChange={(e) => setTripData({ ...tripData, name: e.target.value })} /></div>
              <div className="space-y-2"><Label htmlFor="description">Description</Label><Textarea id="description" placeholder="Describe your trip..." rows={3} value={tripData.description} onChange={(e) => setTripData({ ...tripData, description: e.target.value })} /></div>
              <div className="grid grid-cols-2 gap-4"><div className="space-y-2"><Label htmlFor="startDate">Start Date</Label><Input id="startDate" type="date" value={tripData.startDate} onChange={(e) => setTripData({ ...tripData, startDate: e.target.value })} /></div><div className="space-y-2"><Label htmlFor="endDate">End Date</Label><Input id="endDate" type="date" value={tripData.endDate} onChange={(e) => setTripData({ ...tripData, endDate: e.target.value })} /></div></div>
              <div className="space-y-2"><Label>Budget</Label><Input type="number" value={budget} onChange={(e) => setBudget(Number(e.target.value))} placeholder="3000" /></div>
            </CardContent></Card>
          )}
          {step === 2 && (
            <div className="space-y-6">
              <Card><CardHeader><CardTitle>Add Destinations</CardTitle></CardHeader><CardContent>
                <div className="relative mb-4"><MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input placeholder="Search cities..." className="pl-10" value={citySearch} onChange={(e) => setCitySearch(e.target.value)} /></div>
                {citySearch && (<div className="grid grid-cols-2 gap-3 mb-6">{filteredCities.slice(0, 6).map((city) => (<button key={city.id} onClick={() => addStop(city.id)} className="flex items-center gap-3 p-3 rounded-xl border border-border hover:border-primary hover:bg-primary/5 transition-all text-left"><img src={city.image} alt={city.name} className="h-12 w-12 rounded-lg object-cover" /><div><p className="font-medium text-foreground">{city.name}</p><p className="text-sm text-muted-foreground">{city.country}</p></div></button>))}</div>)}
              </CardContent></Card>
              {stops.length > 0 && (<Card><CardHeader><CardTitle className="flex items-center gap-2"><MapPin className="h-5 w-5 text-primary" />Your Itinerary ({stops.length} stops)</CardTitle></CardHeader><CardContent className="space-y-3">{stops.map((stop, index) => { const city = getCityById(stop.cityId); if (!city) return null; return (<div key={stop.id} className="flex items-center gap-4 p-4 rounded-xl border border-border bg-muted/30"><div className="flex items-center justify-center h-8 w-8 rounded-full gradient-sunset text-primary-foreground font-semibold text-sm">{index + 1}</div><img src={city.image} alt={city.name} className="h-12 w-12 rounded-lg object-cover" /><div className="flex-1"><p className="font-medium text-foreground">{city.name}</p><p className="text-sm text-muted-foreground">{city.country}</p></div><Button variant="ghost" size="icon" onClick={() => removeStop(stop.id)}><X className="h-4 w-4" /></Button></div>); })}</CardContent></Card>)}
            </div>
          )}
          {step === 3 && (
            <Card><CardHeader><CardTitle>Review Your Trip</CardTitle></CardHeader><CardContent className="space-y-6">
              <div className="p-6 rounded-xl bg-muted/50"><h3 className="text-xl font-bold text-foreground mb-2">{tripData.name || "Untitled Trip"}</h3><p className="text-muted-foreground mb-4">{tripData.description || "No description"}</p><div className="flex items-center gap-4 text-sm text-muted-foreground"><div className="flex items-center gap-1"><Calendar className="h-4 w-4" /><span>{tripData.startDate || "Start"} - {tripData.endDate || "End"}</span></div><div className="flex items-center gap-1"><MapPin className="h-4 w-4" /><span>{stops.length} destinations</span></div></div></div>
              {stops.length > 0 && (<div><h4 className="font-semibold text-foreground mb-3">Destinations</h4><div className="flex flex-wrap gap-2">{stops.map((stop) => { const city = getCityById(stop.cityId); return city ? (<div key={stop.id} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary"><span className="font-medium">{city.name}</span></div>) : null; })}</div></div>)}
              <div className="p-4 rounded-xl bg-muted/50"><div className="flex justify-between"><span>Estimated Budget</span><span className="font-bold text-primary">${budget.toLocaleString()}</span></div></div>
            </CardContent></Card>
          )}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex justify-between mt-8">
          <Button variant="outline" onClick={() => setStep(step - 1)} disabled={step === 1}><ArrowLeft className="h-4 w-4 mr-2" />Previous</Button>
          {step < 3 ? (<Button variant="gradient" onClick={() => setStep(step + 1)} disabled={step === 1 && !tripData.name}>Next<ArrowRight className="h-4 w-4 ml-2" /></Button>) : (<Button variant="gradient" onClick={handleSubmit} disabled={isLoading}>{isLoading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Creating...</> : <>Create Trip<ArrowRight className="h-4 w-4 ml-2" /></>}</Button>)}
        </motion.div>
      </main>
      <Footer />
    </div>
  );
};

export default CreateTrip;
