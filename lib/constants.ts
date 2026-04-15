import { Shield, Zap, Target, Box, LucideIcon } from "lucide-react";

export interface FeatureType {
  id: string;
  icon: LucideIcon;
  colorTheme: string;
  title: string;
  description: string;
}

export const HOME_FEATURES: FeatureType[] = [
  {
    id: "defense-grade",
    icon: Shield,
    colorTheme: "red",
    title: "Defense-Grade Integrity",
    description: "Access to premium carbon fiber composites, hermetically sealed electronics, and industrial propulsion systems engineered for severe environments."
  },
  {
    id: "rd-cycles",
    icon: Zap,
    colorTheme: "purple",
    title: "Accelerated R&D Cycles",
    description: "Bypassing traditional minimum order quantities. We empower startups and engineering cells to acquire critical prototyping components without bureaucratic friction."
  },
  {
    id: "qa-standards",
    icon: Target,
    colorTheme: "green",
    title: "Rigorous QA Standards",
    description: "Every flight controller, telemetry module, and servo mechanism undergoes strict evaluation to guarantee adherence to commercial manufacturing tolerances."
  },
  {
    id: "fulfillment",
    icon: Box,
    colorTheme: "amber",
    title: "Pan-India Fulfillment",
    description: "From stealth mode to assembly line. We command massive stock reserves in Chennai, feeding manufacturing centers seamlessly across the Indian subcontinent."
  }
];
