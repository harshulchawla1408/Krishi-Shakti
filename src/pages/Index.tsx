import { Link } from "react-router-dom";
import { ArrowRight, Leaf, Award, TrendingUp, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import AnimatedCounter from "@/components/AnimatedCounter";
import ScrollAnimate from "@/components/ScrollAnimate";
import { useProducts } from "@/hooks/useProducts";

const stats = [
  { label: "Farmers Served", value: 50000, suffix: "+" },
  { label: "Tons Supplied Annually", value: 12000, suffix: "+" },
  { label: "Years of Excellence", value: 45, suffix: "+" },
  { label: "Dealer Network", value: 800, suffix: "+" },
];

const whyChoose = [
  { icon: Award, title: "Government Backed", desc: "A Govt. of India enterprise ensuring quality and trust." },
  { icon: Leaf, title: "Eco-Friendly", desc: "Neem-coated & bio-enriched products for sustainable farming." },
  { icon: TrendingUp, title: "Proven Results", desc: "Decades of delivering higher yields to Indian farmers." },
  { icon: Truck, title: "Wide Network", desc: "800+ dealers ensuring timely delivery across Punjab." },
];

const schemes = [
  { title: "PM-KISAN", desc: "₹6,000 annual income support for farmers.", color: "bg-accent/10 text-accent" },
  { title: "Soil Health Card", desc: "Free soil testing and nutrient recommendations.", color: "bg-secondary/10 text-secondary" },
  { title: "Fertilizer Subsidy", desc: "Government subsidized fertilizer prices.", color: "bg-primary/10 text-primary" },
];

const Index = () => {
  const { data: products } = useProducts();
  const featured = (products ?? []).slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-muted via-background to-muted">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 tricolor-gradient" />
        </div>
        <div className="container relative py-20 md:py-32">
          <div className="max-w-2xl">
            <ScrollAnimate>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-accent/10 text-accent mb-4">
                🇮🇳 A Govt. of India Enterprise
              </span>
            </ScrollAnimate>
            <ScrollAnimate delay={100}>
              <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground leading-tight mb-6">
                Empowering{" "}
                <span className="text-gradient-tricolor">Indian Farmers</span>
              </h1>
            </ScrollAnimate>
            <ScrollAnimate delay={200}>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                National Fertilizers Limited – Bathinda Unit delivers premium quality fertilizers,
                empowering millions of farmers across Punjab and beyond with sustainable agricultural solutions.
              </p>
            </ScrollAnimate>
            <ScrollAnimate delay={300}>
              <div className="flex flex-wrap gap-3">
                <Link to="/products">
                  <Button size="lg" className="bg-primary hover:bg-primary/90">
                    Explore Products <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link to="/farmer-guide">
                  <Button size="lg" variant="outline" className="border-secondary text-secondary hover:bg-secondary/5">
                    Farmer Guide
                  </Button>
                </Link>
              </div>
            </ScrollAnimate>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-card border-y">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((s) => (
              <div key={s.label}>
                <AnimatedCounter end={s.value} suffix={s.suffix} />
                <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="container">
          <ScrollAnimate>
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
                Our Featured Products
              </h2>
              <p className="text-muted-foreground max-w-lg mx-auto">
                Premium quality fertilizers manufactured to the highest standards for Indian agriculture.
              </p>
            </div>
          </ScrollAnimate>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((p, i) => (
              <ScrollAnimate key={p.id} delay={i * 100}>
                <Link to={`/products/${p.id}`}>
                  <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                    <div className="aspect-square overflow-hidden bg-muted">
                      <img
                        src={p.image_url || "/placeholder.svg"}
                        alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <CardContent className="p-4">
                      <span className="text-xs font-medium text-accent">{p.category}</span>
                      <h3 className="font-semibold text-foreground mt-1">{p.name}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{p.description}</p>
                      <p className="text-lg font-bold text-primary mt-2">₹{p.price}</p>
                    </CardContent>
                  </Card>
                </Link>
              </ScrollAnimate>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/products">
              <Button variant="outline" size="lg">
                View All Products <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <ScrollAnimate>
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
                Why Choose NFL Bathinda?
              </h2>
            </div>
          </ScrollAnimate>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChoose.map((item, i) => (
              <ScrollAnimate key={item.title} delay={i * 100}>
                <Card className="text-center p-6 hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <item.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </Card>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </section>

      {/* Govt Schemes Preview */}
      <section className="py-20">
        <div className="container">
          <ScrollAnimate>
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
                Government Schemes for Farmers
              </h2>
              <p className="text-muted-foreground">Supporting Indian agriculture through national initiatives.</p>
            </div>
          </ScrollAnimate>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {schemes.map((s, i) => (
              <ScrollAnimate key={s.title} delay={i * 100}>
                <Card className="p-6 hover:shadow-md transition-shadow">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${s.color} mb-3`}>
                    {s.title}
                  </span>
                  <p className="text-muted-foreground text-sm">{s.desc}</p>
                </Card>
              </ScrollAnimate>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/government-schemes">
              <Button variant="outline">Learn More <ArrowRight className="ml-2 h-4 w-4" /></Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 tricolor-gradient">
        <div className="container text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Boost Your Harvest?
          </h2>
          <p className="text-white/80 mb-8 max-w-lg mx-auto">
            Explore our range of premium fertilizers and get expert guidance for your crops.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/products">
              <Button size="lg" className="bg-white text-foreground hover:bg-white/90">
                Shop Now
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
