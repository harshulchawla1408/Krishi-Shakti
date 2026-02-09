import { Award, Target, Factory, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import ScrollAnimate from "@/components/ScrollAnimate";

const timeline = [
  { year: "1979", title: "Foundation", desc: "NFL Bathinda Unit established as part of National Fertilizers Limited." },
  { year: "1985", title: "First Expansion", desc: "Production capacity expanded to meet growing agricultural demand in Punjab." },
  { year: "2000", title: "ISO Certification", desc: "Achieved ISO 9001 quality management certification." },
  { year: "2010", title: "Modernization", desc: "Major plant modernization for improved efficiency and reduced emissions." },
  { year: "2020", title: "Neem Coating", desc: "Launched 100% neem-coated urea as per Government of India mandate." },
  { year: "2024", title: "Digital Push", desc: "Launched online farmer services and digital distribution platform." },
];

const About = () => {
  return (
    <div>
      {/* Hero */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <ScrollAnimate>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary mb-4">About Us</span>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">NFL Bathinda Unit</h1>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              A premier unit of National Fertilizers Limited, serving the agricultural heartland of India since 1979.
              We are committed to empowering farmers with world-class fertilizers and sustainable agricultural solutions.
            </p>
          </ScrollAnimate>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container grid md:grid-cols-2 gap-8">
          <ScrollAnimate>
            <Card className="p-8 h-full">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                <Target className="h-6 w-6 text-accent" />
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-3">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                To be the most trusted partner of Indian farmers by providing high-quality, affordable fertilizers 
                while promoting sustainable agricultural practices and contributing to the nation's food security.
              </p>
            </Card>
          </ScrollAnimate>
          <ScrollAnimate delay={100}>
            <Card className="p-8 h-full">
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
                <Award className="h-6 w-6 text-secondary" />
              </div>
              <h2 className="font-display text-2xl font-bold text-foreground mb-3">Our Vision</h2>
              <p className="text-muted-foreground leading-relaxed">
                To lead India's green revolution by innovating in fertilizer technology, enhancing soil health,
                and building a self-reliant agricultural ecosystem for future generations.
              </p>
            </Card>
          </ScrollAnimate>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <ScrollAnimate>
            <h2 className="font-display text-3xl font-bold text-foreground text-center mb-12">Our Journey</h2>
          </ScrollAnimate>
          <div className="max-w-2xl mx-auto space-y-0">
            {timeline.map((item, i) => (
              <ScrollAnimate key={item.year} delay={i * 80}>
                <div className="flex gap-4 pb-8 relative">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold shrink-0">
                      {item.year.slice(2)}
                    </div>
                    {i < timeline.length - 1 && <div className="w-0.5 flex-1 bg-border mt-2" />}
                  </div>
                  <div className="pt-1">
                    <span className="text-xs text-accent font-semibold">{item.year}</span>
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              </ScrollAnimate>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing */}
      <section className="py-20">
        <div className="container grid md:grid-cols-2 gap-8">
          <ScrollAnimate>
            <div>
              <h2 className="font-display text-3xl font-bold text-foreground mb-4">Manufacturing Excellence</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our state-of-the-art manufacturing facility at Bathinda employs cutting-edge technology
                and strict quality control processes to produce fertilizers that meet international standards.
              </p>
              <div className="space-y-3">
                {[
                  { icon: Factory, text: "Annual production capacity of 5 lakh MT" },
                  { icon: ShieldCheck, text: "ISO 9001 & ISO 14001 certified" },
                  { icon: Award, text: "Multiple national quality awards" },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                      <item.icon className="h-4 w-4 text-secondary" />
                    </div>
                    <span className="text-sm text-foreground">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollAnimate>
          <ScrollAnimate delay={100}>
            <div className="rounded-xl overflow-hidden bg-muted aspect-video">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop"
                alt="NFL Bathinda manufacturing"
                className="w-full h-full object-cover"
              />
            </div>
          </ScrollAnimate>
        </div>
      </section>
    </div>
  );
};

export default About;
