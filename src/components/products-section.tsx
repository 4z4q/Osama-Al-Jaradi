"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Package, Crown, ArrowRight } from "lucide-react"

interface Fabric {
  name: string
  description: string
  image: string
  price: string
  features: string[]
  premium: boolean
}

const FABRICS: Fabric[] = [
  {
    name: "Premium Silk",
    description: "Luxurious mulberry silk with natural sheen and exceptional drape",
    image: "/placeholder-32vof.png",
    price: "من 150 ريال/متر",
    features: ["100% Natural", "Hypoallergenic", "Breathable", "Luxury Grade"],
    premium: true,
  },
  {
    name: "Egyptian Cotton",
    description: "Finest long-staple cotton for ultimate comfort and durability",
    image: "/placeholder-d13e0.png",
    price: "من 80 ريال/متر",
    features: ["Extra Long Staple", "Durable", "Soft Touch", "Premium Quality"],
    premium: false,
  },
  {
    name: "Cashmere Blend",
    description: "Exquisite cashmere blend for luxury garments and haute couture",
    image: "/placeholder-snh8m.png",
    price: "من 300 ريال/متر",
    features: ["Ultra Soft", "Lightweight", "Warm", "Exclusive"],
    premium: true,
  },
  {
    name: "Traditional Thobe Fabric",
    description: "Authentic Saudi traditional fabric with modern luxury finish",
    image: "/placeholder-ss81m.png",
    price: "من 120 ريال/متر",
    features: ["Traditional", "Breathable", "Elegant", "Cultural Heritage"],
    premium: false,
  },
]

export function ProductsSection() {
  return (
    <section id="products" className="py-24 px-6 bg-muted/20">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-20 scroll-reveal">
          <Badge className="mb-6 bg-accent/15 text-accent border-accent/30 px-4 py-2 text-lg">
            <Package className="w-5 h-5 mr-2" />
            منتجاتنا الفاخرة
          </Badge>
          <h2 className="text-4xl md:text-6xl font-bold text-luxury mb-8 text-balance">مجموعة الأقمشة الفاخرة</h2>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-4xl mx-auto">
            اختر من مجموعة واسعة من الأقمشة عالية الجودة المناسبة لجميع احتياجاتك
            <span className="block mt-2 text-accent font-medium">مع ضمان الأصالة والجودة العالمية</span>
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FABRICS.map((fabric, index) => (
            <FabricCard key={index} fabric={fabric} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

interface FabricCardProps {
  fabric: Fabric
  index: number
}

function FabricCard({ fabric, index }: FabricCardProps) {
  return (
    <Card
      className={`premium-glass border-border/10 group luxury-hover overflow-hidden scroll-reveal ${
        fabric.premium ? "ring-2 ring-accent/20" : ""
      }`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {fabric.premium && (
        <div className="absolute top-4 right-4 z-10">
          <Badge className="bg-accent text-accent-foreground">
            <Crown className="w-3 h-3 mr-1" />
            فاخر
          </Badge>
        </div>
      )}

      <div className="relative overflow-hidden">
        <img
          src={fabric.image || "/placeholder.svg"}
          alt={fabric.name}
          className="w-full h-56 object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="absolute inset-0 premium-shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>

      <CardContent className="p-8">
        <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">
          {fabric.name}
        </h3>
        <p className="text-muted-foreground mb-6 text-base leading-relaxed">{fabric.description}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {fabric.features.map((feature, idx) => (
            <Badge key={idx} variant="secondary" className="text-xs bg-muted text-muted-foreground">
              {feature}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-accent">{fabric.price}</span>
          <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground luxury-hover group">
            طلب عينة
            <ArrowRight className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
