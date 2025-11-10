import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { PricingItem } from "@shared/schema";

const pricingData: PricingItem[] = [
  { device: "iPhone 14/15 Series", repairType: "Screen Replacement", priceRange: "$149 - $299" },
  { device: "iPhone 14/15 Series", repairType: "Battery Replacement", priceRange: "$79 - $99" },
  { device: "iPhone 11/12/13 Series", repairType: "Screen Replacement", priceRange: "$129 - $199" },
  { device: "iPhone 11/12/13 Series", repairType: "Battery Replacement", priceRange: "$69 - $89" },
  { device: "Samsung Galaxy S22/S23", repairType: "Screen Replacement", priceRange: "$199 - $349" },
  { device: "Samsung Galaxy S22/S23", repairType: "Battery Replacement", priceRange: "$89 - $109" },
  { device: "Google Pixel 7/8", repairType: "Screen Replacement", priceRange: "$149 - $249" },
  { device: "Google Pixel 7/8", repairType: "Battery Replacement", priceRange: "$79 - $99" },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-16 lg:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Transparent Pricing
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Competitive rates for quality repairs. All prices include parts and labor.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {pricingData.map((item, index) => (
            <Card
              key={index}
              className="hover-elevate active-elevate-2"
              data-testid={`card-pricing-${index}`}
            >
              <CardHeader>
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div className="space-y-2">
                    <CardTitle className="text-lg" data-testid={`text-device-${index}`}>
                      {item.device}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground" data-testid={`text-repair-type-${index}`}>
                      {item.repairType}
                    </p>
                  </div>
                  <Badge className="text-base font-semibold" data-testid={`badge-price-${index}`}>
                    {item.priceRange}
                  </Badge>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>

        <Card className="bg-muted/50 border-muted">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground text-center" data-testid="text-pricing-disclaimer">
              Final price determined after free diagnosis. Prices may vary based on device model and repair complexity.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
