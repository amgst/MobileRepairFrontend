import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Award } from "lucide-react";

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[600px] lg:min-h-[700px] flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1556656793-08538906a9f8?q=80&w=2340&auto=format&fit=crop')",
        }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center py-24">
        <Badge className="mb-6 bg-primary/20 border-primary/30 text-primary-foreground backdrop-blur-sm px-4 py-2" data-testid="badge-trust">
          <Award className="w-4 h-4 mr-2" />
          5000+ Devices Repaired
        </Badge>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Expert Mobile Repairs
          <br />
          <span className="text-primary">Same Day Service</span>
        </h1>

        <p className="text-lg sm:text-xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed">
          Professional phone repair services with certified technicians. 
          Fast turnaround, quality parts, and a 90-day warranty on all repairs.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            size="lg"
            onClick={scrollToContact}
            className="text-base px-8 backdrop-blur-sm"
            data-testid="button-hero-cta"
          >
            Schedule Repair
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => {
              const element = document.getElementById("services");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }}
            className="text-base px-8 bg-white/10 backdrop-blur-sm border-white/30 text-white"
            data-testid="button-view-services"
          >
            View Services
          </Button>
        </div>
      </div>
    </section>
  );
}
