import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Smartphone, Search, Wrench, CheckCircle } from "lucide-react";
import type { ProcessStep } from "@shared/schema";

const steps: ProcessStep[] = [
  {
    id: "bring-device",
    step: 1,
    title: "Bring Your Device",
    description: "Visit our repair center or schedule a convenient drop-off time that works for you.",
  },
  {
    id: "free-diagnosis",
    step: 2,
    title: "Free Diagnosis",
    description: "Our technicians perform a thorough inspection and provide you with a detailed repair quote.",
  },
  {
    id: "quick-repair",
    step: 3,
    title: "Expert Repair",
    description: "We fix your device using quality parts and professional techniques, most repairs done same-day.",
  },
  {
    id: "quality-check",
    step: 4,
    title: "Quality Check",
    description: "Every repair undergoes rigorous testing to ensure everything works perfectly before we return it to you.",
  },
];

const iconMap: Record<number, typeof Smartphone> = {
  1: Smartphone,
  2: Search,
  3: Wrench,
  4: CheckCircle,
};

export function Process() {
  return (
    <section className="py-16 lg:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Our Repair Process
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Simple, transparent, and designed to get you back to your life quickly
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => {
            const Icon = iconMap[step.step];
            const isLastStep = index === steps.length - 1;

            return (
              <div key={step.id} className="relative">
                <Card className="h-full hover-elevate active-elevate-2" data-testid={`card-step-${step.id}`}>
                  <CardHeader className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-md bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                        {step.step}
                      </div>
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="space-y-2">
                      <CardTitle className="text-xl" data-testid={`text-step-title-${step.id}`}>
                        {step.title}
                      </CardTitle>
                      <CardDescription className="leading-relaxed" data-testid={`text-step-description-${step.id}`}>
                        {step.description}
                      </CardDescription>
                    </div>
                  </CardHeader>
                </Card>

                {!isLastStep && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border -translate-y-1/2 z-10" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
