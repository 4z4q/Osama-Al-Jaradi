"use client";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <span className="text-2xl font-bold">أسامة الجرادي</span>
          </div>
          <p className="text-primary-foreground/80 text-lg mb-6 leading-relaxed">
            توريد الأقمشة والأثواب بجودة موثوقة وأسعار مناسبة.
            <span className="block mt-1 text-accent">
              خدمة سريعة لكل العملاء المحليين
            </span>
          </p>

          <div className="mt-12 pt-6 border-t border-primary-foreground/20">
            <p className="text-primary-foreground/60 text-sm">
              © 2025 أسامة الجرادي. جميع الحقوق محفوظة.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
