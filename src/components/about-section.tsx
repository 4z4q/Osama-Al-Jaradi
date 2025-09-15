"use client";

import type React from "react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Award, Users, Shield, Zap, Crown } from "lucide-react";
import Image from "next/image";

export function AboutSection() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-20 scroll-reveal">
          <Badge className="mb-6 bg-accent/15 text-accent border-accent/30 px-4 py-2 text-lg">
            <Star className="w-5 h-5 ml-2" />
            نبذة عني
          </Badge>

          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            أسامة الجرادي
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto mb-12">
            مندوب أقمشة وأثواب بخبرة سنة، أقدم أجود أنواع الأقمشة وأثواب للعملاء
            المحليين
            <span className="block mt-2 text-accent font-medium">
              خدمة سريعة وبأسعار مناسبة
            </span>
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 scroll-reveal">
            <ExpertiseCard
              icon={Award}
              title="خبرة عملية"
              subtitle="سنة في مجال الأقمشة"
              description="أتعامل مباشرة مع الموردين المحليين لتوفير أقمشة وأثواب عالية الجودة."
            />
            <ExpertiseCard
              icon={Users}
              title="عملاء راضون"
              subtitle="عدد محدود من العملاء حتى الآن"
              description="أحرص على رضا كل عميل من خلال خدمة سريعة واحترافية."
            />
            <ExpertiseCard
              icon={Shield}
              title="جودة موثوقة"
              subtitle="منتجات مختارة بعناية"
              description="أقمشة وأثواب مختارة بعناية لضمان الجودة والتنوع لاحتياجات العملاء."
            />
          </div>

          <div className="relative scroll-reveal">
            <div className="premium-glass p-10 rounded-3xl luxury-hover">
              <div className="relative mb-8">
                <Image
                  src="/professional-saudi-man-fabric-specialist-portrait-.jpg"
                  alt="أسامة الجرادي  - خبير الأقمشة"
                  className="w-full h-96 object-cover rounded-2xl"
                  width={100}
                  height={384}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">
                أسامة الجرادي
              </h3>
              <p className="text-accent text-lg font-medium mb-4">
                مندوب أقمشة وأثواب
              </p>
              <p className="text-muted-foreground leading-relaxed text-base mb-4">
                أعمل على توفير أقمشة وأثواب متنوعة للعملاء المحليين، مع التركيز
                على جودة المنتجات والخدمة السريعة.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-accent/15 text-accent border-accent/30">
                  <Zap className="w-4 h-4 mr-1" />
                  خدمة سريعة
                </Badge>
                <Badge className="bg-accent/15 text-accent border-accent/30">
                  <Crown className="w-4 h-4 mr-1" />
                  منتجات مختارة
                </Badge>
                <Badge className="bg-accent/15 text-accent border-accent/30">
                  <Shield className="w-4 h-4 mr-1" />
                  موثوقية
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ExpertiseCardProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  subtitle: string;
  description: string;
}

function ExpertiseCard({
  icon: Icon,
  title,
  subtitle,
  description,
}: ExpertiseCardProps) {
  return (
    <Card className="premium-glass border-border/10 luxury-hover group">
      <CardContent className="px-8 pt-4">
        <div className="flex items-center space-x-4 mb-6">
          <div className="bg-accent/20 p-4 rounded-2xl group-hover:scale-110 transition-transform">
            <Icon className="w-8 h-8 text-accent" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground">{title}</h3>
            <p className="text-muted-foreground text-[16px]">{subtitle}</p>
          </div>
        </div>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}
