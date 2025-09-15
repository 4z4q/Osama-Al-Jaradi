"use client";

import type React from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-20 scroll-reveal">
          <Badge className="mb-6 bg-accent/15 text-accent border-accent/30 px-4 py-2 text-lg">
            <Phone className="w-5 h-5 mr-2" />
            تواصل معنا
          </Badge>
          <h2 className="text-4xl md:text-6xl font-bold text-luxury mb-8 text-balance">
            ابدأ مشروعك معنا اليوم
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-4xl mx-auto">
            نحن هنا لمساعدتك في اختيار الأقمشة المناسبة لمشروعك
            <span className="block mt-2 text-accent font-medium">
              مع استشارة مجانية وخدمة عملاء متميزة
            </span>
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-8 scroll-reveal">
            <Card className="premium-glass border-border/10 luxury-hover group">
              <CardContent className="p-8">
                <div className="flex items-center space-x-6">
                  <div className="bg-accent/20 p-4 rounded-2xl group-hover:scale-110 transition-transform">
                    <Phone className="w-8 h-8 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">
                      {"هاتف / واتساب"}
                    </h3>
                    <p className="text-muted-foreground text-lg " >
                     <span dir="ltr"> {"+966 53 594 3585"}</span>
                    </p>
                    <p className="text-sm text-accent">
                      {"متاح 24/7 للاستفسارات العاجلة"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <ContactInfoCard
              icon={Mail}
              title="البريد الإلكتروني"
              info="skodrmh@gmail.com"
              subtitle="رد خلال 24 ساعة"
            />
            <ContactInfoCard
              icon={MapPin}
              title="الموقع"
              info="الرياض، المملكة العربية السعودية"
              subtitle="توصيل لجميع أنحاء المملكة"
            />
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}

interface ContactInfoCardProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  info: string;
  subtitle: string;
}

function ContactInfoCard({
  icon: Icon,
  title,
  info,
  subtitle,
}: ContactInfoCardProps) {
  return (
    <Card className="premium-glass border-border/10 luxury-hover group">
      <CardContent className="p-8">
        <div className="flex items-center space-x-6">
          <div className="bg-accent/20 p-4 rounded-2xl group-hover:scale-110 transition-transform">
            <Icon className="w-8 h-8 text-accent" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-foreground">{title}</h3>
            <p className="text-muted-foreground text-lg ">{info}</p>
            <p className="text-sm text-accent">{subtitle}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ContactForm() {
  return (
    <Card className="premium-glass border-border/10 scroll-reveal">
      <CardContent className="p-10">
        <h3 className="text-3xl font-bold text-luxury mb-8">أرسل رسالة</h3>
        <form className="space-y-8">
          <div>
            <Input
              placeholder="الاسم الكامل"
              className="bg-background/50 border-border/50 h-14 text-lg luxury-hover focus:ring-2 focus:ring-accent/20"
            />
          </div>
          <div>
            <Input
              type="email"
              placeholder="البريد الإلكتروني"
              className="bg-background/50 border-border/50 h-14 text-lg luxury-hover focus:ring-2 focus:ring-accent/20"
            />
          </div>
          <div>
            <Input
              placeholder="رقم الهاتف"
              className="bg-background/50 border-border/50 h-14 text-lg luxury-hover focus:ring-2 focus:ring-accent/20"
            />
          </div>
          <div>
            <Textarea
              placeholder="اكتب رسالتك هنا... (نوع القماش المطلوب، الكمية، الاستخدام)"
              rows={6}
              className="bg-background/50 border-border/50 text-lg luxury-hover focus:ring-2 focus:ring-accent/20 resize-none"
            />
          </div>
          <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-8 text-xl luxury-hover group">
            إرسال الرسالة
            <ArrowRight className="w-5 h-5 mr-3 group-hover:translate-x-1 transition-transform" />
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
