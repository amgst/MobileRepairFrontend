import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  deviceType: z.string().min(1, "Please select a device type"),
  issue: z.string().min(10, "Please describe your issue in detail"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface PricingItem {
  device: string;
  repairType: string;
  priceRange: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ProcessStep {
  id: string;
  step: number;
  title: string;
  description: string;
}
