"use client";

export function Navigation() {
  return (
    <nav className="sticky top-4 z-50 w-full  max-w-xs md:max-w-2xl mx-auto ultra-glass border-border/50 px-6 py-4 flex justify-center items-center rounded-2xl">
      <div className="flex space-x-8">
        <a
          href="#about"
          className="text-foreground hover:text-accent transition-all duration-300 font-medium"
        >
          نبذة عني
        </a>
        <a
          href="#products"
          className="text-foreground hover:text-accent transition-all duration-300 font-medium"
        >
          المنتجات
        </a>
        <a
          href="#contact"
          className="text-foreground hover:text-accent transition-all duration-300 font-medium"
        >
          تواصل معي
        </a>
      </div>
    </nav>
  );
}
