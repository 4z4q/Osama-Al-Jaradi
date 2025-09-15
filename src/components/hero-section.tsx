"use client";

import { useState, useEffect } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Crown, Package, Phone } from "lucide-react";
import Link from "next/link";

interface HeroSectionProps {
  scrollY: number;
}

export function HeroSection({ scrollY }: HeroSectionProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-full flex items-center justify-center overflow-hidden py-20 sm:py-32"
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-background via-muted/50 to-background"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      />

      {/* Floating shapes */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <div className="luxury-float absolute top-20 left-10 w-40 h-40 bg-accent/30 rounded-full blur-2xl parallax-drift will-change-transform" />
        <div
          className="luxury-float absolute top-40 right-20 w-32 h-32 bg-primary/25 rounded-full blur-xl will-change-transform"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="luxury-float absolute bottom-32 left-1/3 w-48 h-48 bg-accent/20 rounded-full blur-3xl will-change-transform"
          style={{ animationDelay: "4s" }}
        />
        <div
          className="fabric-weave absolute top-1/2 right-1/4 w-24 h-24 bg-secondary/20 rounded-full blur-lg will-change-transform"
          style={{ animationDelay: "1s" }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-[90%] sm:max-w-4xl mx-auto">
        <div
          className={`transition-all duration-1200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <Badge className="mb-6 bg-accent/15 text-accent border-accent/30 px-5 py-2 text-lg premium-glass inline-flex items-center justify-center">
            <Crown className="w-5 h-5 mr-2" />
            مندوب أقمشة وأثواب موثوق
          </Badge>

          <h1 className="text-[clamp(3rem,5vw,6rem)] md:text-[clamp(4rem,6vw,8rem)] font-bold text-luxury mb-6 text-balance leading-tight drop-shadow-lg">
            أسامه الجرادي
            {/* <span className="premium-shimmer block text-[clamp(1.5rem,3vw,2.5rem)] md:text-[clamp(2rem,4vw,3rem)] text-primary mt-2  ">
              متخصص الأقمشة الفاخرة
            </span> */}
          </h1>

          <p className="text-[clamp(1.25rem,2.5vw,1.75rem)] text-foreground/85 mb-10 leading-relaxed max-w-3xl mx-auto">
            نوفر لكم تشكيلة استثنائية من الأقمشة و الاثواب عالية الجودة
            <br />
            <span className="text-accent font-medium">
              لراحتكم وسهولة الطلب والتوصيل السريع
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 px-10 py-6 text-xl luxury-hover group shadow-lg"
              aria-label=" استعرض منتجاتنا"
            >
              استعرض منتجاتنا{" "}
              <Package className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform" />
            </Button>
            <Link
              href="https://wa.me/966535943585"
              className={buttonVariants({
                size: "lg",
                variant: "outline",
                className:
                  "border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground  transition-all duration-300 px-10 py-6 text-xl luxury-hover group premium-glass bg-transparent shadow-sm",
              })}
              aria-label="تواصل عبر واتساب"
            >
              تواصل عبر واتساب
              <Phone className="w-6 h-6 mr-3 group-hover:scale-110 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
