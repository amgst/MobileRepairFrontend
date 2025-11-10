import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Smartphone, Battery, Droplets, Code, Camera, Zap, Shield, HardDrive } from "lucide-react";
import type { Service } from "@shared/schema";

const services: Service[] = [
  {
    id: "screen-repair",
    title: "Screen Replacement",
    description: "Cracked or shattered screen? We replace it with premium quality displays, restoring your phone to like-new condition.",
    icon: "smartphone",
  },
  {
    id: "battery-replacement",
    title: "Battery Replacement",
    description: "Restore your phone's battery life with genuine or high-quality replacement batteries. Fast service, lasting performance.",
    icon: "battery",
  },
  {
    id: "water-damage",
    title: "Water Damage Repair",
    description: "Dropped your phone in water? Our specialized recovery process can save your device and precious data.",
    icon: "droplets",
  },
  {
    id: "software-issues",
    title: "Software Issues",
    description: "From system crashes to performance issues, we diagnose and fix software problems quickly and efficiently.",
    icon: "code",
  },
  {
    id: "camera-repair",
    title: "Camera Repair",
    description: "Blurry photos or camera not working? We repair or replace front and back cameras to restore perfect clarity.",
    icon: "camera",
  },
  {
    id: "charging-port",
    title: "Charging Port Fix",
    description: "Phone not charging? We clean or replace charging ports to get your device powered up again.",
    icon: "zap",
  },
  {
    id: "back-glass",
    title: "Back Glass Replacement",
    description: "Cracked back panel affecting your phone's look? We replace it with precision-fit glass panels.",
    icon: "shield",
  },
  {
    id: "data-recovery",
    title: "Data Recovery",
    description: "Lost important data? Our recovery specialists can retrieve photos, contacts, and files from damaged devices.",
    icon: "hard-drive",
  },
];

const iconMap: Record<string, typeof Smartphone> = {
  smartphone: Smartphone,
  battery: Battery,
  droplets: Droplets,
  code: Code,
  camera: Camera,
  zap: Zap,
  shield: Shield,
  "hard-drive": HardDrive,
};

export function Services() {
  return (
    <section id="services" className="py-16 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive repair solutions for all major smartphone brands and models
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <Card
                key={service.id}
                className="hover-elevate active-elevate-2 transition-all"
                data-testid={`card-service-${service.id}`}
              >
                <CardHeader className="space-y-4">
                  <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="space-y-2">
                    <CardTitle className="text-xl" data-testid={`text-service-title-${service.id}`}>
                      {service.title}
                    </CardTitle>
                    <CardDescription className="leading-relaxed" data-testid={`text-service-description-${service.id}`}>
                      {service.description}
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
