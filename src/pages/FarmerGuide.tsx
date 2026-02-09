import { Sprout, Droplets, Sun, CalendarDays } from "lucide-react";
import { Card } from "@/components/ui/card";
import ScrollAnimate from "@/components/ScrollAnimate";

const cropRecommendations = [
  { crop: "Wheat", fertilizer: "NFL Urea + NPK 12:32:16", schedule: "Basal NPK at sowing, Urea in 2 splits" },
  { crop: "Rice (Paddy)", fertilizer: "NFL DAP + Urea + MOP", schedule: "DAP at transplanting, Urea in 3 splits" },
  { crop: "Maize", fertilizer: "NFL NPK + Neem Coated Urea", schedule: "NPK at sowing, Urea at knee-high stage" },
  { crop: "Cotton", fertilizer: "NFL NPK + Bio Zinc", schedule: "NPK basal, Zinc spray at 45 DAS" },
  { crop: "Sugarcane", fertilizer: "NFL Urea + MOP", schedule: "Split N doses, MOP at earthing up" },
];

const soilTips = [
  "Test soil every 2 years using Soil Health Card scheme.",
  "Maintain soil pH between 6.0–7.5 for optimal nutrient uptake.",
  "Add organic matter (FYM/compost) to improve soil structure.",
  "Avoid over-application of nitrogenous fertilizers.",
  "Use green manuring to fix atmospheric nitrogen naturally.",
];

const seasonalCalendar = [
  { season: "Rabi (Oct–Mar)", crops: "Wheat, Mustard, Peas", fertilizers: "Urea, DAP, NPK" },
  { season: "Kharif (Jun–Oct)", crops: "Rice, Maize, Cotton", fertilizers: "Urea, NPK, MOP" },
  { season: "Zaid (Mar–Jun)", crops: "Moong, Sunflower", fertilizers: "DAP, Urea (light dose)" },
];

const FarmerGuide = () => {
  return (
    <div>
      <section className="py-12 bg-muted/50">
        <div className="container">
          <h1 className="font-display text-4xl font-bold text-foreground mb-2">Farmer's Guide</h1>
          <p className="text-muted-foreground">Expert recommendations for healthier crops and higher yields.</p>
        </div>
      </section>

      {/* Crop-wise Recommendations */}
      <section className="py-16">
        <div className="container">
          <ScrollAnimate>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
                <Sprout className="h-5 w-5 text-secondary" />
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground">Crop-wise Fertilizer Recommendations</h2>
            </div>
          </ScrollAnimate>
          <div className="grid gap-4">
            {cropRecommendations.map((r, i) => (
              <ScrollAnimate key={r.crop} delay={i * 60}>
                <Card className="p-5 flex flex-col md:flex-row md:items-center gap-4">
                  <div className="md:w-32 shrink-0">
                    <span className="font-semibold text-foreground">{r.crop}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground"><strong className="text-foreground">Fertilizer:</strong> {r.fertilizer}</p>
                    <p className="text-sm text-muted-foreground"><strong className="text-foreground">Schedule:</strong> {r.schedule}</p>
                  </div>
                </Card>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </section>

      {/* Soil Health Tips */}
      <section className="py-16 bg-muted/50">
        <div className="container">
          <ScrollAnimate>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                <Droplets className="h-5 w-5 text-accent" />
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground">Soil Health Tips</h2>
            </div>
          </ScrollAnimate>
          <div className="grid md:grid-cols-2 gap-4">
            {soilTips.map((tip, i) => (
              <ScrollAnimate key={i} delay={i * 60}>
                <Card className="p-5 flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <p className="text-sm text-muted-foreground">{tip}</p>
                </Card>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </section>

      {/* Seasonal Calendar */}
      <section className="py-16">
        <div className="container">
          <ScrollAnimate>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <CalendarDays className="h-5 w-5 text-primary" />
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground">Seasonal Fertilizer Calendar</h2>
            </div>
          </ScrollAnimate>
          <div className="grid md:grid-cols-3 gap-6">
            {seasonalCalendar.map((s, i) => (
              <ScrollAnimate key={s.season} delay={i * 100}>
                <Card className="p-6 text-center">
                  <Sun className="h-8 w-8 text-accent mx-auto mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">{s.season}</h3>
                  <p className="text-sm text-muted-foreground mb-1"><strong>Crops:</strong> {s.crops}</p>
                  <p className="text-sm text-muted-foreground"><strong>Fertilizers:</strong> {s.fertilizers}</p>
                </Card>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default FarmerGuide;
