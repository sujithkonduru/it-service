
import { useRef, useState } from "react";
import ProductsParticleField from "./ProductsParticleField";

import eyevisionImage from "../assets/EYEVISION.png";
import hmsImage from "../assets/HMS.png";
import smsImage from "../assets/SMS.png";
import hrmImage from "../assets/HRM.png";
import billingImage from "../assets/BILLING.png";

const products = [
  {
    id: "eyevision",
    number: "01",
    name: "Stackenzo EyeVision",
    category: "AI & COMPUTER VISION",
    description:
      "Transform ordinary camera systems into intelligent monitoring solutions with real-time detection, visual analytics and actionable insights.",
    highlights: [
      "AI-powered video analytics",
      "Real-time object detection",
      "Intelligent monitoring",
    ],
    slug: "eyevision",
    accent: "EYE",
    image: eyevisionImage,
  },
  {
    id: "hms",
    number: "02",
    name: "Hospital Management System",
    category: "HEALTHCARE TECHNOLOGY",
    description:
      "Manage hospital operations through one connected platform, covering patient registration, consultations, laboratory, pharmacy, billing and admissions.",
    highlights: [
      "Patient management",
      "Clinical workflows",
      "Billing & administration",
    ],
    slug: "hms",
    accent: "CARE",
    image: hmsImage,
  },
  {
    id: "sms",
    number: "03",
    name: "School Management System",
    category: "EDUCATION TECHNOLOGY",
    description:
      "Bring school administration, student information, staff coordination, attendance and communication together in one platform.",
    highlights: [
      "Student & staff management",
      "Attendance & timetables",
      "School communication",
    ],
    slug: "sms",
    accent: "CAMPUS",
    image: smsImage,
  },
  {
    id: "hrm",
    number: "04",
    name: "Human Resource Management",
    category: "WORKFORCE MANAGEMENT",
    description:
      "Simplify workforce operations with employee records, attendance tracking, shift scheduling, leave management and administrative tools.",
    highlights: [
      "Employee management",
      "Attendance & shift tracking",
      "Leave & approvals",
    ],
    slug: "hrm",
    accent: "PEOPLE",
    image: hrmImage,
  },
  {
    id: "billing",
    number: "05",
    name: "Billing Software",
    category: "BUSINESS AUTOMATION",
    description:
      "Streamline everyday billing operations with organised invoices, transaction records and business-focused billing workflows.",
    highlights: [
      "Invoice management",
      "Transaction records",
      "Billing workflows",
    ],
    slug: "billing",
    accent: "BILL",
    image: billingImage,
  },
];

function ProductCard({ product, onActivate, onDeactivate }) {
  return (
    <article
      tabIndex={0}
      onMouseEnter={onActivate}
      onMouseLeave={onDeactivate}
      onFocus={onActivate}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          onDeactivate();
        }
      }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111113]/75 shadow-[0_10px_40px_rgba(0,0,0,0.15)] outline-none backdrop-blur-[3px] transition-all duration-500 hover:-translate-y-2 hover:border-[#EB5C29]/50 hover:bg-[#151517]/85 focus-visible:border-[#EB5C29]/60"
    >
      {/* Product image */}
      <div className="relative h-52 overflow-hidden bg-[#171719] sm:h-56">
        <img
          src={product.image}
          alt={`${product.name} product showcase`}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
        />

        {/* Dark image overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-black/10 to-black/30" />

        {/* Orange glow */}
        <div className="pointer-events-none absolute -bottom-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-[#EB5C29]/20 blur-[70px] transition-all duration-500 group-hover:bg-[#EB5C29]/40" />

        {/* Grid overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Product number */}
        <span className="absolute left-5 top-5 z-10 rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-[9px] font-semibold tracking-[0.2em] text-white/80 backdrop-blur-md">
          PRODUCT / {product.number}
        </span>

        {/* Product accent */}
        <span className="absolute bottom-5 right-5 z-10 text-[11px] font-bold tracking-[0.25em] text-white/70 drop-shadow-lg">
          {product.accent}
        </span>

        {/* Bottom brand label */}
        <div className="absolute bottom-4 left-5 z-10 text-[8px] tracking-[0.18em] text-white/60">
          STACKENZO / TECHNOLOGY
        </div>
      </div>

      {/* Product information */}
      <div className="relative flex flex-1 flex-col p-6">
        <span className="text-[9px] font-bold tracking-[0.2em] text-[#EB5C29]">
          {product.category}
        </span>

        <h3 className="mt-4 text-xl font-semibold leading-snug tracking-tight text-white">
          {product.name}
        </h3>

        <p className="mt-3 text-[13px] leading-7 text-white/60">
          {product.description}
        </p>

        {/* Highlights */}
        <div className="mt-6 flex flex-col gap-3">
          {product.highlights.map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 text-xs text-white/75"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#EB5C29] shadow-[0_0_10px_rgba(235,92,41,0.6)]" />
              {item}
            </div>
          ))}
        </div>

        {/* Explore link */}
        <a
          href={`/products/${product.slug}`}
          className="group/link mt-auto flex w-fit items-center gap-3 pt-8 text-sm font-semibold text-white transition-colors duration-300 hover:text-[#EB5C29]"
        >
          Explore More

          <span className="text-lg text-[#EB5C29] transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1">
            ↗
          </span>
        </a>
      </div>
    </article>
  );
}

export default function ProductsSection() {
  const sectionRef = useRef(null);
  const particleRef = useRef(null);

  const [activeProduct, setActiveProduct] = useState(-1);

  const handlePointerMove = (event) => {
    const section = sectionRef.current;
    if (!section) return;

    const rect = section.getBoundingClientRect();

    particleRef.current?.setPointer(
      event.clientX - rect.left,
      event.clientY - rect.top
    );
  };

  const activateProduct = (index, event) => {
    setActiveProduct(index);

    const section = sectionRef.current;
    if (!section) return;

    const sectionRect = section.getBoundingClientRect();
    const cardRect = event.currentTarget.getBoundingClientRect();

    const x =
      cardRect.left +
      cardRect.width / 2 -
      sectionRect.left;

    const y =
      cardRect.top +
      cardRect.height * 0.25 -
      sectionRect.top;

    particleRef.current?.setFocus(index, x, y);
  };

  const deactivateProduct = () => {
    setActiveProduct(-1);
    particleRef.current?.setFocus(-1);
  };

  return (
    <section
      ref={sectionRef}
      id="products"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        particleRef.current?.clearPointer();
        deactivateProduct();
      }}
      className="relative isolate overflow-hidden bg-[#0B0B0D] px-5 pb-24 pt-12 text-white sm:px-8 sm:pt-16 lg:px-12 lg:pb-32 lg:pt-20"
    >
      {/* Phaser particle background */}
      {/* <ProductsParticleField
        ref={particleRef}
        activeIndex={activeProduct}
      /> */}

      {/* Background glow */}
      <div className="pointer-events-none absolute -right-64 top-1/4 z-0 h-[550px] w-[550px] rounded-full bg-[#EB5C29]/[0.07] blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-12 max-w-3xl animate-[productsReveal_900ms_ease_both] lg:mb-16">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#EB5C29]" />

            <span className="text-xs font-semibold tracking-[0.35em] text-[#EB5C29]">
              OUR PRODUCTS
            </span>
          </div>

          <h2 className="text-4xl w-full font-bold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
            Software built
            <span className="block text-white/40">
              for real-world impact.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-7 text-white/55">
            Discover our technology products designed to simplify
            operations, connect people and help organisations work smarter.
          </p>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="min-w-0 animate-[productsReveal_800ms_ease_both]"
              style={{
                animationDelay: `${index * 120}ms`,
              }}
            >
              <ProductCard
                product={product}
                onActivate={(event) => activateProduct(index, event)}
                onDeactivate={deactivateProduct}
              />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-start justify-between gap-7 border-t border-white/10 py-8 sm:flex-row sm:items-center lg:mt-20">
          <div>
            <span className="text-[9px] font-bold tracking-[0.25em] text-[#EB5C29]">
              BUILT BY STACKENZO
            </span>

            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Technology for every kind of business.
            </h3>
          </div>

          <a
            href="/products"
            className="group inline-flex shrink-0 items-center gap-6 rounded-full border border-[#EB5C29]/60 px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-[#EB5C29] hover:bg-[#EB5C29] hover:shadow-[0_0_30px_rgba(235,92,41,0.2)]"
          >
            Explore All Products

            <span className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
              ↗
            </span>
          </a>
        </div>
      </div>

      {/* Entrance animation */}
      <style>{`
        @keyframes productsReveal {
          from {
            opacity: 0;
            transform: translateY(30px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-\\[productsReveal_900ms_ease_both\\],
          .animate-\\[productsReveal_800ms_ease_both\\] {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>
    </section>
  );
}
