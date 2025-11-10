import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Award, Package, ShieldCheck } from "lucide-react";
import type { Benefit } from "@shared/schema";

const benefits: Benefit[] = [
  {
    id: "expert-technicians",
    title: "Expert Technicians",
    description: "Our certified repair specialists have 5+ years of experience and undergo continuous training on the latest devices and repair techniques.",
    icon: "award",
  },
  {
    id: "quality-parts",
    title: "Quality Parts",
    description: "We use OEM or premium aftermarket parts that meet or exceed original specifications, ensuring lasting performance and reliability.",
    icon: "package",
  },
  {
    id: "warranty",
    title: "90-Day Warranty",
    description: "All repairs come with a comprehensive 90-day warranty covering parts and labor. Your satisfaction and device performance are guaranteed.",
    icon: "shield-check",
  },
];

const iconMap: Record<string, typeof Award> = {
  award: Award,
  package: Package,
  "shield-check": ShieldCheck,
};

export function WhyChooseUs() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Why Choose PhoneFixPro?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Quality service, expert care, and your complete satisfaction
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {benefits.map((benefit) => {
            const Icon = iconMap[benefit.icon];
            return (
              <Card
                key={benefit.id}
                className="text-center hover-elevate active-elevate-2"
                data-testid={`card-benefit-${benefit.id}`}
              >
                <CardHeader className="space-y-4">
                  <div className="w-16 h-16 rounded-md bg-primary/10 flex items-center justify-center mx-auto">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <CardTitle className="text-xl" data-testid={`text-benefit-title-${benefit.id}`}>
                      {benefit.title}
                    </CardTitle>
                    <CardDescription className="leading-relaxed" data-testid={`text-benefit-description-${benefit.id}`}>
                      {benefit.description}
                    </CardDescription>
                  </div>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
