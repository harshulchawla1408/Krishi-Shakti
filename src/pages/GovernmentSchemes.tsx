import { ExternalLink } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ScrollAnimate from "@/components/ScrollAnimate";

const schemes = [
  {
    title: "PM-KISAN Samman Nidhi",
    description: "Income support of ₹6,000 per year in three equal installments to all land holding farmer families.",
    icon: "🌾",
    color: "bg-accent/10 border-accent/20",
    link: "https://pmkisan.gov.in/",
    details: [
      "₹2,000 every 4 months directly to bank account",
      "Available to all land-holding farmer families",
      "Apply online or at Common Service Centers",
    ],
  },
  {
    title: "Soil Health Card Scheme",
    description: "Government provides soil health cards to farmers with nutrient status and recommendations.",
    icon: "🧪",
    color: "bg-secondary/10 border-secondary/20",
    link: "https://soilhealth.dac.gov.in/",
    details: [
      "Free soil testing every 2 years",
      "Crop-wise fertilizer recommendations",
      "Available at all Krishi Vigyan Kendras",
    ],
  },
  {
    title: "Fertilizer Subsidy (DBT)",
    description: "Central government provides subsidies on fertilizers through Direct Benefit Transfer to ensure affordable prices.",
    icon: "💰",
    color: "bg-primary/10 border-primary/20",
    link: "https://fert.nic.in/",
    details: [
      "Subsidy directly linked to Aadhaar",
      "MRP fixed by Government of India",
      "Available at authorized dealers",
    ],
  },
  {
    title: "Pradhan Mantri Fasal Bima Yojana",
    description: "Crop insurance scheme providing financial support to farmers in case of crop failure due to natural calamities.",
    icon: "🛡️",
    color: "bg-accent/10 border-accent/20",
    link: "https://pmfby.gov.in/",
    details: [
      "Premium as low as 2% for Kharif, 1.5% for Rabi",
      "Covers all natural disasters including drought and flood",
      "Apply through banks or Common Service Centers",
    ],
  },
  {
    title: "Paramparagat Krishi Vikas Yojana",
    description: "Promotes organic farming through adoption of eco-friendly, low-cost practices and organic certification.",
    icon: "🌿",
    color: "bg-secondary/10 border-secondary/20",
    link: "https://pgsindia-ncof.gov.in/",
    details: [
      "₹50,000 per hectare financial assistance over 3 years",
      "Organic certification support",
      "Marketing support for organic produce",
    ],
  },
  {
    title: "Kisan Credit Card",
    description: "Provides affordable credit to farmers for crop cultivation, post-harvest expenses, and allied activities.",
    icon: "💳",
    color: "bg-primary/10 border-primary/20",
    link: "https://www.nabard.org/",
    details: [
      "Interest rate as low as 4% per annum",
      "Flexible repayment options",
      "Available at all cooperative and commercial banks",
    ],
  },
];

const GovernmentSchemes = () => {
  return (
    <div>
      <section className="py-12 bg-muted/50">
        <div className="container">
          <h1 className="font-display text-4xl font-bold text-foreground mb-2">Government Schemes</h1>
          <p className="text-muted-foreground">Key initiatives supporting Indian farmers and agriculture.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {schemes.map((s, i) => (
              <ScrollAnimate key={s.title} delay={i * 80}>
                <Card className={`p-6 border ${s.color} h-full flex flex-col`}>
                  <span className="text-3xl mb-3">{s.icon}</span>
                  <h3 className="font-display text-xl font-bold text-foreground mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{s.description}</p>
                  <ul className="space-y-2 mb-6 flex-1">
                    {s.details.map((d) => (
                      <li key={d} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-secondary mt-1">•</span>
                        {d}
                      </li>
                    ))}
                  </ul>
                  <a href={s.link} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" size="sm" className="w-full">
                      Learn More <ExternalLink className="ml-2 h-3 w-3" />
                    </Button>
                  </a>
                </Card>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default GovernmentSchemes;
