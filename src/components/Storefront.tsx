"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Camera,
  Check,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  Gift,
  Globe,
  Home,
  IndianRupee,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Package,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Store,
  Trash2,
  X,
} from "lucide-react";
import {
  BULK_OCCASIONS,
  BULK_TIERS,
  CATEGORY_KEYS,
  CUSTOMER_REVIEWS,
  PRODUCTS,
  STORE_INFO,
  TRANSLATIONS,
  formatINR,
  getBulkDiscountRate,
  type BulkOccasion,
  type BulkTierKey,
  type CategoryKey,
  type Lang,
} from "@/data/storeData";
import { BrandLogoSvg, ProductArtworkSvg } from "./Artwork";
import { ParallaxHeroStage } from "./ParallaxHeroStage";

interface CartItem {
  productId: string;
  variantIdx: number;
  qty: number;
}

interface ToastMessage {
  id: number;
  text: string;
}

type PaymentMethod = "upi" | "card" | "cod";
type BudgetFilter = "all" | "under500" | "under1000" | "savers";

const FREE_SHIPPING_THRESHOLD = 999;
let nextToastId = 1;

export function Storefront() {
  const [lang, setLang] = useState<Lang>("en");
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("all");
  const [budgetFilter, setBudgetFilter] = useState<BudgetFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVariants, setSelectedVariants] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    for (const p of PRODUCTS) {
      initial[p.id] = p.defaultVariantIdx;
    }
    return initial;
  });

  const [cart, setCart] = useState<CartItem[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Bulk estimator state
  const [bulkOccasion, setBulkOccasion] = useState<BulkOccasion>("Wedding Bhaji");
  const [bulkTier, setBulkTier] = useState<BulkTierKey>("royal");
  const [bulkQty, setBulkQty] = useState(100);
  const [bulkEmbossName, setBulkEmbossName] = useState("");

  // Checkout state
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [upiApp, setUpiApp] = useState<"@okicici" | "@ybl" | "@paytm">("@okicici");
  const [upiId, setUpiId] = useState("");
  const [custName, setCustName] = useState("");
  const [custPhone, setCustPhone] = useState("");
  const [custAddress, setCustAddress] = useState("");
  const [custPincode, setCustPincode] = useState("");
  const [orderConfirmation, setOrderConfirmation] = useState<{
    id: string;
    payMode: string;
    total: number;
  } | null>(null);

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dict = TRANSLATIONS[lang];

  function showToast(text: string) {
    const id = nextToastId++;
    setToasts((prev) => [...prev, { id, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    if (isCartOpen || isWhatsAppOpen || isCheckoutOpen || mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCartOpen, isWhatsAppOpen, isCheckoutOpen, mobileMenuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsCartOpen(false);
        setIsWhatsAppOpen(false);
        setIsCheckoutOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const matchesCat = activeCategory === "all" || p.category === activeCategory;
      if (!matchesCat) return false;
      const selectedIdx = selectedVariants[p.id] ?? p.defaultVariantIdx;
      const activeVariant = p.variants[selectedIdx];
      if (budgetFilter === "under500" && !p.variants.some((v) => v.price < 500)) return false;
      if (budgetFilter === "under1000" && activeVariant.price >= 1000 && !p.variants.some((v) => v.price < 1000)) return false;
      if (budgetFilter === "savers" && !p.variants.some((v) => v.isFamilyPack)) return false;
      if (!q) return true;
      const haystack = `${p.nameEn} ${p.nameHi} ${p.tag} ${p.keywords}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [activeCategory, budgetFilter, searchQuery, selectedVariants]);

  const cartTotals = useMemo(() => {
    let subtotal = 0;
    let mrpTotal = 0;
    let itemCount = 0;

    for (const item of cart) {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) continue;
      const variant = product.variants[item.variantIdx];
      subtotal += variant.price * item.qty;
      mrpTotal += variant.mrp * item.qty;
      itemCount += item.qty;
    }

    const savings = Math.max(0, mrpTotal - subtotal);
    const delivery = itemCount === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 60;
    const total = subtotal + delivery;
    const progressPct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

    return { subtotal, mrpTotal, savings, delivery, total, itemCount, progressPct, remaining };
  }, [cart]);

  const bulkSummary = useMemo(() => {
    const tierInfo = BULK_TIERS[bulkTier];
    const discountRate = getBulkDiscountRate(bulkQty);
    const discountPct = Math.round(discountRate * 100);
    const mrpTotal = tierInfo.price * bulkQty;
    const discountedTotal = Math.round(mrpTotal * (1 - discountRate));
    const totalSavings = mrpTotal - discountedTotal;
    const effectivePerBox = Math.round(discountedTotal / bulkQty);

    const embossLine = bulkEmbossName.trim() || "With Best Compliments — (Family/Company Name TBD)";
    const whatsappMessage = [
      "Namaste The Gourmet Store Vizag Team 🙏",
      "",
      "I would like a bulk quotation & sample details for:",
      `• Occasion: ${bulkOccasion}`,
      `• Box Tier: ${tierInfo.name} (${tierInfo.contents})`,
      `• Quantity: ${bulkQty} Boxes (${discountPct}% bulk tier)`,
      `• Estimated Value: ${formatINR(discountedTotal)} (GST billing required)`,
      `• Custom Branding / Embossing: "${embossLine}"`,
      "",
      "Please share dispatch timeline & sample box details.",
    ].join("\n");

    return {
      tierInfo,
      discountPct,
      mrpTotal,
      discountedTotal,
      totalSavings,
      effectivePerBox,
      whatsappMessage,
    };
  }, [bulkOccasion, bulkTier, bulkQty, bulkEmbossName]);

  function toggleLanguage() {
    const next: Lang = lang === "en" ? "hi" : "en";
    setLang(next);
    showToast(next === "hi" ? "भाषा हिंदी में बदल दी गई है" : "Language switched to English");
  }

  function selectFamilyPacksMode() {
    const updated: Record<string, number> = { ...selectedVariants };
    for (const p of PRODUCTS) {
      const idx = p.variants.findIndex((v) => v.isFamilyPack);
      if (idx !== -1) updated[p.id] = idx;
    }
    setSelectedVariants(updated);
    setActiveCategory("all");
    setMobileMenuOpen(false);
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
    showToast(
      lang === "hi"
        ? "सभी मेवा 1kg फैमिली पैक भाव (12% बचत) पर सेट कर दिए गए हैं!"
        : "Switched catalog to 1kg Family Pack pricing — Save 12%!"
    );
  }

  function addToCart(productId: string, variantIdx: number) {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === productId && item.variantIdx === variantIdx
      );
      if (idx !== -1) {
        return prev.map((item, i) => (i === idx ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { productId, variantIdx, qty: 1 }];
    });

    const product = PRODUCTS.find((p) => p.id === productId);
    if (product) {
      const variant = product.variants[variantIdx];
      showToast(`Added ${product.nameEn} (${variant.label}) to your basket`);
    }
  }

  function updateCartItemQty(index: number, delta: number) {
    setCart((prev) =>
      prev
        .map((item, i) => (i === index ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }

  function removeCartItem(index: number) {
    setCart((prev) => prev.filter((_, i) => i !== index));
  }

  function handleUpiChipClick(suffix: "@okicici" | "@ybl" | "@paytm") {
    setUpiApp(suffix);
    const prefix = upiId.split("@")[0] || "family";
    setUpiId(`${prefix}${suffix}`);
  }

  async function copyWhatsAppMessage() {
    try {
      await navigator.clipboard.writeText(bulkSummary.whatsappMessage);
      showToast("WhatsApp bulk enquiry copied to clipboard!");
    } catch {
      showToast("Please select and copy the text manually.");
    }
  }

  function openCheckoutFromCart() {
    if (cartTotals.itemCount === 0) return;
    setIsCartOpen(false);
    setOrderConfirmation(null);
    setIsCheckoutOpen(true);
  }

  function handleCheckoutSubmit(e: React.FormEvent) {
    e.preventDefault();
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const payLabels: Record<PaymentMethod, string> = {
      upi: "UPI Instant Pay",
      card: "Credit / Debit Card",
      cod: "Cash on Delivery (COD)",
    };

    setOrderConfirmation({
      id: `#TGS-2026-${randomNum}`,
      payMode: payLabels[paymentMethod],
      total: cartTotals.total,
    });
    setCart([]);
    setCustName("");
    setCustPhone("");
    setCustAddress("");
    setCustPincode("");
    setUpiId("");
  }

  return (
    <>
      {/* ==================== 1. TOP UTILITY BAR ==================== */}
      <div className="bg-espresso text-ivory text-xs sm:text-[13px] border-b border-champagne/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-center sm:justify-between gap-x-4 gap-y-1 text-center">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-champagne" />
              <span>
                {lang === "en" ? (
                  <>
                    {dict.util_shipping_prefix}{" "}
                    <strong className="text-champagne tabular-nums font-semibold">₹999</strong>
                  </>
                ) : (
                  <>
                    <strong className="text-champagne tabular-nums font-semibold">₹999</strong>{" "}
                    {dict.util_shipping_prefix}
                  </>
                )}
              </span>
            </span>
            <span className="hidden sm:inline text-ivory/30">•</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-champagne" />
              <span>{dict.util_unpolished}</span>
            </span>
          </div>
          <a
            href="#wedding-bulk"
            className="inline-flex items-center gap-1.5 text-champagne hover:text-ivory transition-colors font-medium"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>{dict.util_whatsapp}</span>
          </a>
        </div>
      </div>

      {/* ==================== 2. STICKY HEADER ==================== */}
      <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur-md border-b border-sandstone">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-18 py-2.5 sm:py-3 gap-2 sm:gap-3">
            <a href="#" className="flex items-center gap-2 sm:gap-3 group min-w-0 flex-1 lg:flex-none" aria-label="The Gourmet Store Vizag Home">
              <div className="w-9 h-9 sm:w-11 sm:h-11 shrink-0 rounded-xl bg-white border border-sandstone shadow-sm flex items-center justify-center group-hover:border-brass/50 transition-colors">
                <BrandLogoSvg className="w-6 h-6 sm:w-8 sm:h-8" variant="light" />
              </div>
              <div className="leading-tight min-w-0">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-serif text-[12px] sm:text-xl font-bold tracking-tight text-maroon whitespace-nowrap">
                    THE GOURMET STORE
                  </span>
                  <span className="hidden md:inline text-xs font-medium text-brass shrink-0">Vizag</span>
                </div>
                <p className="text-[8.5px] sm:text-[11px] font-semibold tracking-[0.06em] sm:tracking-[0.14em] uppercase text-walnut truncate">
                  {dict.brand_sub}
                </p>
              </div>
            </a>

            <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-espresso" aria-label="Primary Navigation">
              <a href="#catalog" className="hover:text-maroon transition-colors py-1">
                {dict.nav_shop}
              </a>
              <button
                type="button"
                onClick={selectFamilyPacksMode}
                className="hover:text-maroon transition-colors py-1 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>{dict.nav_family}</span>
                <span className="text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded bg-cardamom/10 text-cardamom">
                  -12%
                </span>
              </button>
              <a href="#wedding-bulk" className="hover:text-maroon transition-colors py-1">
                {dict.nav_wedding}
              </a>
              <a href="#purity-promise" className="hover:text-maroon transition-colors py-1">
                {dict.nav_purity}
              </a>
            </nav>

            <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
              <button
                type="button"
                onClick={toggleLanguage}
                className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-2 rounded-lg border border-sandstone bg-white hover:border-brass text-[11px] sm:text-sm font-semibold text-espresso transition-all cursor-pointer shadow-sm"
                aria-label="Toggle Language between English and Hindi"
              >
                <Globe className="hidden sm:block w-4 h-4 text-brass shrink-0" />
                <span>{dict.lang_btn}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="relative inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 rounded-lg bg-maroon hover:bg-maroon-dark text-ivory text-xs sm:text-sm font-semibold transition-colors shadow-sm cursor-pointer"
                aria-label="Open Shopping Cart"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">{dict.nav_cart}</span>
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-champagne text-espresso text-[11px] font-bold tabular-nums">
                  {cartTotals.itemCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-sandstone bg-white text-espresso hover:border-maroon cursor-pointer"
                aria-label="Open Navigation Menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ==================== MOBILE FULL-SCREEN HAMBURGER DRAWER ==================== */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="lg:hidden fixed inset-0 z-50 bg-ivory flex flex-col overflow-y-auto"
            aria-label="Mobile Navigation Drawer"
          >
            {/* Drawer Top Bar */}
            <div className="sticky top-0 z-30 bg-ivory/95 backdrop-blur-md border-b border-sandstone px-4 py-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <BrandLogoSvg className="w-7 h-7" variant="light" />
                <span className="font-serif text-lg font-bold text-espresso">Menu</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={selectFamilyPacksMode}
                  className="px-3 py-1.5 rounded-full bg-maroon text-ivory text-[11px] font-bold tracking-wide uppercase cursor-pointer"
                >
                  1KG SAVERS -12%
                </button>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-9 h-9 rounded-lg border border-sandstone bg-white flex items-center justify-center text-espresso cursor-pointer"
                  aria-label="Close Menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="px-4 py-5 space-y-6 pb-10">
              {/* Search Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="relative"
              >
                <Search className="w-4 h-4 text-walnut/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Brazil Nuts, Badam, Kunafa, Brittle..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-sandstone text-sm text-espresso placeholder:text-walnut/60 focus:outline-none focus:border-maroon"
                />
              </form>

              {/* Side-by-Side Quick Actions */}
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="#wedding-bulk"
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[44px] rounded-xl bg-white border border-sandstone px-3 flex items-center justify-center gap-2 text-xs font-semibold text-espresso hover:border-maroon"
                >
                  <Gift className="w-4 h-4 text-maroon" />
                  <span>Bulk Quote (25+)</span>
                </a>
                <a
                  href="#store-visit"
                  onClick={() => setMobileMenuOpen(false)}
                  className="min-h-[44px] rounded-xl bg-white border border-sandstone px-3 flex items-center justify-center gap-2 text-xs font-semibold text-espresso hover:border-maroon"
                >
                  <MapPin className="w-4 h-4 text-brass" />
                  <span>Visit Suryabagh</span>
                </a>
              </div>

              {/* Explore Store: 3x2 Visual Grid */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-espresso">Explore Store</p>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-walnut">Tap to Browse</span>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    {
                      label: "Dry Fruits & Nuts",
                      art: "badam" as const,
                      badge: "",
                      action: () => {
                        setActiveCategory("dry-fruits");
                        setSearchQuery("");
                      },
                      href: "#catalog",
                    },
                    {
                      label: "Brazil Nuts & Wellness",
                      art: "brazil" as const,
                      badge: "",
                      action: () => {
                        setActiveCategory("superfoods");
                        setSearchQuery("");
                      },
                      href: "#catalog",
                    },
                    {
                      label: "Dubai Kunafa",
                      art: "kunafa" as const,
                      badge: "EXOTIC",
                      action: () => {
                        setActiveCategory("treats");
                        setSearchQuery("kunafa");
                      },
                      href: "#catalog",
                    },
                    {
                      label: "Almond Brittle",
                      art: "brittle" as const,
                      badge: "MUST TRY",
                      action: () => {
                        setActiveCategory("treats");
                        setSearchQuery("brittle");
                      },
                      href: "#catalog",
                    },
                    {
                      label: "Happiness Boxes",
                      art: "hamper" as const,
                      badge: "",
                      action: () => {
                        setActiveCategory("hampers");
                        setSearchQuery("");
                      },
                      href: "#catalog",
                    },
                    {
                      label: "Corporate Bulk (400+)",
                      art: "kaju" as const,
                      badge: "GAIL",
                      action: () => {},
                      href: "#wedding-bulk",
                    },
                  ].map((tile) => (
                    <a
                      key={tile.label}
                      href={tile.href}
                      onClick={() => {
                        tile.action();
                        setMobileMenuOpen(false);
                      }}
                      className="flex flex-col items-center text-center group"
                    >
                      <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-white border border-sandstone shadow-sm group-hover:border-brass transition-colors">
                        {tile.badge && (
                          <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-maroon text-ivory text-[8px] font-bold tracking-wider uppercase z-10 shadow-sm">
                            {tile.badge}
                          </span>
                        )}
                        <ProductArtworkSvg artId={tile.art} />
                        <span
                          aria-hidden="true"
                          className="absolute bottom-2 right-2 w-6 h-6 rounded-full bg-white/95 shadow-sm flex items-center justify-center text-espresso"
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                      <span
                        className={`mt-1.5 text-[11px] font-semibold leading-tight ${
                          tile.badge === "GAIL" ? "text-maroon" : "text-espresso"
                        }`}
                      >
                        {tile.label}
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              {/* What's New Horizontal Strip */}
              <div>
                <p className="font-serif text-lg font-semibold text-espresso mb-3">What&apos;s New</p>
                <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                  {[
                    {
                      tag: "MILESTONE",
                      tagClass: "bg-maroon text-ivory",
                      title: "GAIL India · 400+ Boxes",
                      sub: "Corporate bulk hampers delivered",
                      art: "hamper" as const,
                      href: "#wedding-bulk",
                    },
                    {
                      tag: "BESTSELLER",
                      tagClass: "bg-cardamom text-white",
                      title: "Dubai Kunafa Bar",
                      sub: "Crispy kataifi & pistachio cream",
                      art: "kunafa" as const,
                      href: "#catalog",
                    },
                    {
                      tag: "AUG 2026",
                      tagClass: "bg-brass text-white",
                      title: "Renovated Suryabagh Store",
                      sub: "Upgraded airtight fresh packs",
                      art: "brazil" as const,
                      href: "#store-visit",
                    },
                  ].map((card) => (
                    <a
                      key={card.title}
                      href={card.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="relative shrink-0 w-64 aspect-square rounded-2xl overflow-hidden border border-sandstone shadow-sm flex flex-col justify-between"
                    >
                      <div className="absolute inset-0">
                        <ProductArtworkSvg artId={card.art} />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/30 to-transparent" />
                      <div className="relative z-10 p-3.5">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider shadow-sm ${card.tagClass}`}
                        >
                          {card.tag}
                        </span>
                      </div>
                      <div className="relative z-10 p-4 flex items-end justify-between gap-2 text-ivory">
                        <div>
                          <p className="font-serif text-lg font-bold leading-snug">{card.title}</p>
                          <p className="text-xs text-ivory/85 mt-0.5">{card.sub}</p>
                        </div>
                        <ArrowRight className="w-5 h-5 shrink-0 text-champagne" />
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Help & Store Desk: 2x4 Grid */}
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-walnut mb-3">HELP</p>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href="#wedding-bulk"
                    onClick={() => setMobileMenuOpen(false)}
                    className="min-h-[52px] rounded-xl bg-[#F8F3E9] border border-sandstone px-3 py-2.5 flex items-center gap-2.5 text-xs font-semibold text-espresso"
                  >
                    <Gift className="w-4 h-4 text-brass shrink-0" />
                    <span>Bulk Enquiry</span>
                  </a>
                  <a
                    href={STORE_INFO.whatsappCatalogueUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[52px] rounded-xl bg-white border border-sandstone px-3 py-2.5 flex items-center gap-2.5 text-xs font-semibold text-espresso"
                  >
                    <MessageCircle className="w-4 h-4 text-cardamom shrink-0" />
                    <span>WhatsApp Catalog</span>
                  </a>
                  <a
                    href={STORE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[52px] rounded-xl bg-white border border-sandstone px-3 py-2.5 flex items-center gap-2.5 text-xs font-semibold text-espresso"
                  >
                    <MapPin className="w-4 h-4 text-brass shrink-0" />
                    <span>Google Maps</span>
                  </a>
                  <a
                    href={`tel:+${STORE_INFO.phoneRaw}`}
                    className="min-h-[52px] rounded-xl bg-white border border-sandstone px-3 py-2.5 flex items-center gap-2.5 text-xs font-semibold text-espresso"
                  >
                    <Phone className="w-4 h-4 text-maroon shrink-0" />
                    <span>Call Store</span>
                  </a>
                  <button
                    type="button"
                    onClick={selectFamilyPacksMode}
                    className="min-h-[52px] rounded-xl bg-white border border-sandstone px-3 py-2.5 flex items-center gap-2.5 text-xs font-semibold text-espresso text-left cursor-pointer"
                  >
                    <Package className="w-4 h-4 text-cardamom shrink-0" />
                    <span>1kg Savers (-12%)</span>
                  </button>
                  <a
                    href={STORE_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[52px] rounded-xl bg-white border border-sandstone px-3 py-2.5 flex items-center gap-2.5 text-xs font-semibold text-espresso"
                  >
                    <Camera className="w-4 h-4 text-maroon shrink-0" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href="#store-visit"
                    onClick={() => setMobileMenuOpen(false)}
                    className="min-h-[52px] rounded-xl bg-white border border-sandstone px-3 py-2.5 flex items-center gap-2.5 text-xs font-semibold text-espresso"
                  >
                    <Star className="w-4 h-4 text-champagne fill-champagne shrink-0" />
                    <span>4.8★ Reviews</span>
                  </a>
                  <div className="min-h-[52px] rounded-xl bg-white border border-sandstone px-3 py-2.5 flex items-center gap-2.5 text-xs font-semibold text-espresso">
                    <Clock className="w-4 h-4 text-brass shrink-0" />
                    <span>9 AM – 9:30 PM</span>
                  </div>
                </div>
              </div>

              <p className="text-center text-xs font-medium text-walnut pt-2">
                &ldquo;Where is quality, there is @thegourmetstorevizag&rdquo;
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* ==================== 3. UNIFIED BLENDED 3D PARALLAX HERO ==================== */}
        <ParallaxHeroStage
          lang={lang}
          pillText={dict.hero_pill}
          title1={dict.hero_title_1}
          title2={dict.hero_title_2}
          ctaPrimary={dict.hero_cta_primary}
          ctaSecondary={dict.hero_cta_secondary}
          metric1Label={dict.hero_metric_1}
          metric2Val={dict.hero_metric_2_val}
          metric2Label={dict.hero_metric_2}
          metric3Val={dict.hero_metric_3_val}
          metric3Label={dict.hero_metric_3}
          onSelectTreats={() => {
            setActiveCategory("treats");
            setBudgetFilter("all");
            document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
          }}
          onSelectBulk={() => {
            document.getElementById("wedding-bulk")?.scrollIntoView({ behavior: "smooth" });
          }}
          onSelectStore={() => {
            document.getElementById("store-visit")?.scrollIntoView({ behavior: "smooth" });
          }}
          onSelectUnder500={() => {
            setActiveCategory("all");
            setBudgetFilter("under500");
            document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
          }}
          onSelectUnder1000={() => {
            setActiveCategory("all");
            setBudgetFilter("under1000");
            document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
          }}
          onSelectFamilyPacks={selectFamilyPacksMode}
        />

        {/* ==================== 4. PURITY & MARWARI-VALUE TRUST STRIP ==================== */}
        <section id="purity-promise" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: ShieldCheck,
                bg: "bg-maroon/8 text-maroon",
                title: dict.trust_1_title,
                desc: dict.trust_1_desc,
              },
              {
                icon: IndianRupee,
                bg: "bg-brass/10 text-brass",
                title: dict.trust_2_title,
                desc: dict.trust_2_desc,
              },
              {
                icon: Package,
                bg: "bg-cardamom/10 text-cardamom",
                title: dict.trust_3_title,
                desc: dict.trust_3_desc,
              },
              {
                icon: Gift,
                bg: "bg-maroon/8 text-maroon",
                title: dict.trust_4_title,
                desc: dict.trust_4_desc,
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="bg-white rounded-2xl border border-sandstone p-6 hover:border-brass/50 transition-colors shadow-sm"
                >
                  <div className={`w-11 h-11 rounded-xl ${item.bg} flex items-center justify-center mb-4`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-espresso mb-1.5">{item.title}</h3>
                  <p className="text-sm text-walnut leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ==================== 5. INTERACTIVE PRODUCT CATALOG ==================== */}
        <section id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-brass">{dict.cat_eyebrow}</span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-espresso mt-1">{dict.cat_title}</h2>
              <p className="text-sm sm:text-base text-walnut mt-1.5">{dict.cat_sub}</p>
            </div>

            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-walnut/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={dict.search_placeholder}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-sandstone text-sm text-espresso placeholder:text-walnut/60 focus:outline-none focus:border-maroon focus:ring-2 focus:ring-maroon/15 transition-all"
              />
            </div>
          </div>

          <div
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-3"
            role="tablist"
            aria-label="Product Categories"
          >
            {CATEGORY_KEYS.map((key) => {
              const isActive = activeCategory === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(key)}
                  className={`shrink-0 min-h-[40px] px-4 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-maroon text-ivory border-maroon shadow-sm"
                      : "bg-white text-espresso border-sandstone hover:border-maroon/40 hover:text-maroon"
                  }`}
                >
                  {dict.cats[key]}
                </button>
              );
            })}
          </div>

          {/* Budget Filter Row */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-6">
            {(
              [
                { key: "all", label: "All Prices" },
                { key: "under500", label: "Under ₹500" },
                { key: "under1000", label: "Under ₹1,000" },
                { key: "savers", label: "1kg Savers (-12%)" },
              ] as const
            ).map((b) => {
              const active = budgetFilter === b.key;
              return (
                <button
                  key={b.key}
                  type="button"
                  onClick={() => setBudgetFilter(b.key)}
                  className={`shrink-0 min-h-[36px] px-3 py-1.5 rounded-full border text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-espresso text-ivory border-espresso"
                      : "bg-ivory text-walnut border-sandstone hover:border-brass hover:text-espresso"
                  }`}
                >
                  {b.label}
                </button>
              );
            })}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
              {filteredProducts.map((product) => {
                const selectedIdx = selectedVariants[product.id] ?? product.defaultVariantIdx;
                const variant = product.variants[selectedIdx];
                const savedAmount = Math.max(0, variant.mrp - variant.price);
                const primaryTitle = lang === "hi" ? product.nameHi : product.nameEn;
                const secondaryTitle = lang === "hi" ? product.nameEn : product.nameHi;
                const desc = lang === "hi" ? product.descHi : product.descEn;

                return (
                  <motion.article
                    key={product.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="bg-white rounded-2xl border border-sandstone overflow-hidden flex flex-col hover:shadow-cardHover hover:border-brass/45 transition-all duration-200 group"
                  >
                    <div className="relative aspect-[4/3] bg-ivory overflow-hidden border-b border-sandstone/70">
                      <div className="w-full h-full group-hover:scale-[1.03] transition-transform duration-300">
                        <ProductArtworkSvg artId={product.artwork} />
                      </div>
                      <span className="hidden sm:inline-block absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 backdrop-blur-sm border border-sandstone text-[10px] font-bold tracking-wider uppercase text-espresso shadow-sm">
                        {product.tag}
                      </span>
                      {variant.saveTag && (
                        <span className="absolute top-2 right-2 sm:top-3 sm:right-3 px-2 py-0.5 rounded-md bg-cardamom text-white text-[9px] sm:text-[10px] font-bold tracking-wide shadow-sm">
                          {variant.saveTag}
                        </span>
                      )}
                    </div>

                    <div className="p-3 sm:p-5 flex-1 flex flex-col">
                      <div className="mb-1.5 sm:mb-2">
                        <h3 className="font-serif text-sm sm:text-lg font-bold text-espresso leading-snug line-clamp-2">
                          {primaryTitle}
                        </h3>
                        <p className="text-[11px] sm:text-xs font-medium text-brass mt-0.5 truncate">
                          {secondaryTitle}
                        </p>
                      </div>

                      <p className="hidden sm:block text-xs text-walnut leading-relaxed mb-4 flex-1">{desc}</p>

                      <div
                        className="flex items-center gap-1 sm:gap-1.5 mb-3 sm:mb-4 mt-auto sm:mt-0"
                        role="group"
                        aria-label="Pack Weight Selector"
                      >
                        {product.variants.map((v, idx) => {
                          const active = idx === selectedIdx;
                          const labelText = v.isFamilyPack ? `${v.label}` : v.label;
                          return (
                            <button
                              key={v.label}
                              type="button"
                              onClick={() =>
                                setSelectedVariants((prev) => ({ ...prev, [product.id]: idx }))
                              }
                              className={`flex-1 min-h-[34px] py-1 px-1 rounded-lg border text-[10px] sm:text-[11px] tabular-nums transition-all cursor-pointer whitespace-nowrap ${
                                active
                                  ? "bg-maroon text-ivory border-maroon font-semibold shadow-sm"
                                  : "bg-ivory text-walnut border-sandstone hover:border-brass hover:text-espresso font-medium"
                              }`}
                            >
                              {labelText}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex items-end justify-between gap-1.5 mb-2.5 sm:mb-3.5 pt-2 border-t border-sandstone/70">
                        <div>
                          <div className="flex items-baseline gap-1.5 sm:gap-2">
                            <span className="font-serif text-base sm:text-xl font-bold text-espresso tabular-nums">
                              {formatINR(variant.price)}
                            </span>
                            <span className="text-[10px] sm:text-xs text-walnut/65 line-through tabular-nums">
                              {formatINR(variant.mrp)}
                            </span>
                          </div>
                          <p className="text-[10px] sm:text-[11px] font-medium text-walnut tabular-nums mt-0.5">
                            {variant.unitNote}
                          </p>
                        </div>
                        {savedAmount > 0 && (
                          <span className="hidden sm:inline-block text-[11px] font-semibold text-cardamom bg-cardamom/10 px-2 py-0.5 rounded-md tabular-nums">
                            Save {formatINR(savedAmount)}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => addToCart(product.id, selectedIdx)}
                        className="w-full min-h-[42px] py-2 px-3 sm:px-4 rounded-xl bg-maroon hover:bg-maroon-dark active:scale-[0.99] text-ivory text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 sm:gap-2 transition-all cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                        <span>{dict.add_to_cart}</span>
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-14 px-6 bg-white rounded-2xl border border-sandstone">
              <p className="font-serif text-xl font-semibold text-espresso mb-2">{dict.empty_search_title}</p>
              <p className="text-sm text-walnut mb-5">{dict.empty_search_desc}</p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory("all");
                  setBudgetFilter("all");
                  setSearchQuery("");
                }}
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-maroon text-ivory text-sm font-semibold hover:bg-maroon-dark transition-colors cursor-pointer"
              >
                {dict.empty_search_btn}
              </button>
            </div>
          )}
        </section>

        {/* ==================== 6. ROYAL WEDDING BHAJI & CORPORATE BULK SECTION ==================== */}
        <section id="wedding-bulk" className="bg-maroon text-ivory maroon-lattice relative border-y border-champagne/25">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-maroon-dark/80 border border-champagne/35">
                  <span className="text-champagne text-xs">✦</span>
                  <span className="text-xs font-semibold tracking-wider uppercase text-champagne">
                    {dict.bulk_eyebrow}
                  </span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ivory leading-tight">
                  {dict.bulk_title}
                </h2>

                <p className="text-ivory/85 text-sm sm:text-base leading-relaxed">{dict.bulk_desc}</p>

                <div className="rounded-2xl bg-espresso/55 border border-champagne/30 p-5 sm:p-6">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-champagne/90 font-semibold mb-3">
                    <span>{dict.bulk_preview_label}</span>
                    <span>{bulkSummary.tierInfo.name}</span>
                  </div>

                  <div className="relative rounded-xl bg-gradient-to-br from-[#5A141A] via-[#6E1B22] to-[#3D0D11] border-2 border-champagne/70 p-6 text-center shadow-lg overflow-hidden">
                    <div className="absolute top-2.5 left-2.5 w-4 h-4 border-t-2 border-l-2 border-champagne/70" />
                    <div className="absolute top-2.5 right-2.5 w-4 h-4 border-t-2 border-r-2 border-champagne/70" />
                    <div className="absolute bottom-2.5 left-2.5 w-4 h-4 border-b-2 border-l-2 border-champagne/70" />
                    <div className="absolute bottom-2.5 right-2.5 w-4 h-4 border-b-2 border-r-2 border-champagne/70" />

                    <svg className="w-7 h-7 mx-auto mb-2 text-champagne" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                      <path d="M24 5C20.5 8.5 14 10.5 12 16C10 20.5 10.5 26 10.5 37H37.5C37.5 26 38 20.5 36 16C34 10.5 27.5 8.5 24 5Z" stroke="currentColor" strokeWidth="2.2" />
                      <path d="M24 14C20 18.5 18.5 23.5 18.5 27C18.5 30.2 21 32.5 24 32.5C27 32.5 29.5 30.2 29.5 27C29.5 23.5 28 18.5 24 14Z" fill="currentColor" fillOpacity="0.85" />
                    </svg>

                    <p className="text-[11px] uppercase tracking-[0.22em] text-champagne/90 font-semibold">
                      With Warm Blessings · {bulkOccasion}
                    </p>
                    <p className="font-serif text-xl sm:text-2xl font-bold text-champagne mt-1.5 tracking-wide break-words">
                      {bulkEmbossName.trim() || "With Best Compliments — GAIL India / Family"}
                    </p>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-ivory/65 mt-2">
                      THE GOURMET STORE · SURYABAGH, VIZAG
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2.5 text-center">
                  <div className="rounded-xl bg-maroon-dark/70 border border-champagne/25 py-2.5 px-2">
                    <p className="text-xs text-ivory/75 tabular-nums">25–99 Boxes</p>
                    <p className="font-serif text-base font-bold text-champagne mt-0.5">10% OFF</p>
                  </div>
                  <div className="rounded-xl bg-maroon-dark/70 border border-champagne/25 py-2.5 px-2">
                    <p className="text-xs text-ivory/75 tabular-nums">100–249 Boxes</p>
                    <p className="font-serif text-base font-bold text-champagne mt-0.5">15% OFF</p>
                  </div>
                  <div className="rounded-xl bg-maroon-dark/70 border border-champagne/25 py-2.5 px-2">
                    <p className="text-xs text-ivory/75 tabular-nums">250–500 Boxes</p>
                    <p className="font-serif text-base font-bold text-champagne mt-0.5">20% OFF</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-maroon-dark/75 backdrop-blur-sm rounded-3xl border border-champagne/30 p-6 sm:p-8 shadow-xl space-y-6">
                <div className="flex items-center justify-between border-b border-champagne/20 pb-4">
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-ivory">{dict.bulk_calc_title}</h3>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-champagne/15 text-champagne border border-champagne/30">
                    {dict.bulk_gst_pill}
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-champagne mb-2.5">
                    {dict.bulk_step_1}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {BULK_OCCASIONS.map((occ) => {
                      const isSelected = bulkOccasion === occ;
                      return (
                        <button
                          key={occ}
                          type="button"
                          onClick={() => setBulkOccasion(occ)}
                          className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                            isSelected
                              ? "bg-champagne text-espresso border-champagne shadow-sm"
                              : "bg-espresso/35 text-ivory/85 border-champagne/25 hover:border-champagne/60"
                          }`}
                        >
                          {occ}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-champagne mb-2.5">
                    {dict.bulk_step_2}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {(Object.keys(BULK_TIERS) as BulkTierKey[]).map((key) => {
                      const tierInfo = BULK_TIERS[key];
                      const isSelected = bulkTier === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setBulkTier(key)}
                          className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                            isSelected
                              ? "bg-espresso/75 text-ivory border-champagne ring-1 ring-champagne shadow-md"
                              : "bg-espresso/30 text-ivory/85 border-champagne/25 hover:border-champagne/60"
                          }`}
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <span className="font-semibold text-sm">{tierInfo.name}</span>
                            <span className="font-bold text-champagne tabular-nums text-sm">
                              {formatINR(tierInfo.price)}
                            </span>
                          </div>
                          <p className="text-[11px] text-ivory/75 mt-1">{tierInfo.contents}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label htmlFor="bulk-qty-slider" className="text-xs font-semibold uppercase tracking-wider text-champagne">
                      {dict.bulk_step_3}
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-2xl font-bold text-ivory tabular-nums">{bulkQty}</span>
                      <span className="text-xs text-ivory/80">{dict.bulk_boxes_unit}</span>
                      <span className="px-2 py-0.5 rounded-full bg-champagne text-espresso text-[11px] font-bold tabular-nums">
                        {bulkSummary.discountPct}% Bulk Off
                      </span>
                    </div>
                  </div>
                  <input
                    id="bulk-qty-slider"
                    type="range"
                    min={25}
                    max={500}
                    step={5}
                    value={bulkQty}
                    onChange={(e) => setBulkQty(parseInt(e.target.value, 10))}
                    className="w-full gold-slider cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-ivory/65 tabular-nums mt-1.5">
                    <span>25 boxes</span>
                    <span>100 boxes (15% off)</span>
                    <span>250 boxes (20% off)</span>
                    <span>500 boxes</span>
                  </div>
                </div>

                <div>
                  <label htmlFor="bulk-emboss-input" className="block text-xs font-semibold uppercase tracking-wider text-champagne mb-2">
                    {dict.bulk_step_4}
                  </label>
                  <input
                    id="bulk-emboss-input"
                    type="text"
                    maxLength={60}
                    value={bulkEmbossName}
                    onChange={(e) => setBulkEmbossName(e.target.value)}
                    placeholder="e.g., With Best Compliments — Khandelwal Parivar"
                    className="w-full px-4 py-3 rounded-xl bg-espresso/50 border border-champagne/30 text-sm text-ivory placeholder:text-ivory/45 focus:outline-none focus:border-champagne transition-colors"
                  />
                </div>

                <div className="rounded-2xl bg-espresso/60 border border-champagne/35 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-ivory/75">{dict.bulk_est_label}</p>
                    <div className="flex items-baseline gap-2.5 mt-1">
                      <span className="font-serif text-3xl font-bold text-champagne tabular-nums">
                        {formatINR(bulkSummary.discountedTotal)}
                      </span>
                      <span className="text-sm text-ivory/50 line-through tabular-nums">
                        {formatINR(bulkSummary.mrpTotal)}
                      </span>
                    </div>
                    <p className="text-xs text-ivory/85 mt-1 tabular-nums">
                      {formatINR(bulkSummary.effectivePerBox)} / box · You save {formatINR(bulkSummary.totalSavings)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsWhatsAppOpen(true)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-champagne hover:bg-[#E6B860] text-espresso font-bold text-sm transition-colors shadow-md shrink-0 cursor-pointer"
                  >
                    <MessageCircle className="w-4.5 h-4.5" />
                    <span>{dict.bulk_cta}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 7. CUSTOMER LOVE & SURYABAGH STORE VISIT ==================== */}
        <section id="store-visit" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-brass">
                  4.8 ★ GOOGLE MAPS · 52+ REVIEWS
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-espresso mt-1">
                  Trusted by Vizag Families &amp; Corporates
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {CUSTOMER_REVIEWS.map((rev, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-2xl border border-sandstone p-5 flex flex-col justify-between shadow-sm"
                  >
                    <div>
                      <div className="flex items-center gap-0.5 text-champagne mb-2.5">
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star key={starIdx} className="w-3.5 h-3.5 fill-champagne text-champagne" />
                        ))}
                      </div>
                      <p className="text-xs sm:text-[13px] text-walnut leading-relaxed">
                        &ldquo;{rev.quote}&rdquo;
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-sandstone/70">
                      <p className="text-xs font-bold text-espresso">{rev.author}</p>
                      <p className="text-[11px] text-brass font-medium">{rev.tag}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white rounded-3xl border border-sandstone p-6 sm:p-7 shadow-heritage flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cardamom/10 text-cardamom text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-cardamom" />
                  <span>Newly Renovated · Modern Shelves &amp; Fresh Packaging</span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-espresso">
                  Visit Our Suryabagh Store
                </h3>
                <div className="space-y-2.5 text-sm text-walnut">
                  <p className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-maroon shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-espresso">{STORE_INFO.address}</strong>
                      <span className="block text-xs text-walnut/80 mt-0.5">
                        {STORE_INFO.landmarks} · Plus Code: {STORE_INFO.plusCode}
                      </span>
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-brass shrink-0" />
                    <span>{STORE_INFO.hours}</span>
                  </p>
                  <p className="flex items-center gap-2.5 tabular-nums">
                    <Phone className="w-4 h-4 text-cardamom shrink-0" />
                    <span>
                      <strong className="text-espresso">{STORE_INFO.phoneDisplay}</strong> (Alt:{" "}
                      {STORE_INFO.landlineDisplay})
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={STORE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-maroon hover:bg-maroon-dark text-ivory text-xs sm:text-sm font-semibold transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Directions on Maps</span>
                </a>
                <a
                  href={STORE_INFO.whatsappCatalogueUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-sandstone bg-ivory hover:border-maroon text-espresso text-xs sm:text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-cardamom" />
                  <span>WhatsApp Catalogue</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ==================== 8. CLEAN HERITAGE FOOTER ==================== */}
      <footer className="bg-espresso text-ivory/90 pb-20 lg:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-ivory/12">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-maroon border border-champagne/40 flex items-center justify-center">
                  <BrandLogoSvg className="w-7 h-7" variant="dark" />
                </div>
                <div>
                  <p className="font-serif text-xl font-bold text-ivory tracking-wide">
                    {STORE_INFO.name}{" "}
                    <span className="text-sm font-normal text-champagne">{STORE_INFO.handle}</span>
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-champagne/80">
                    {STORE_INFO.associatedTelugu}
                  </p>
                </div>
              </div>

              <p className="text-sm text-ivory/75 leading-relaxed max-w-md">{dict.footer_about}</p>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-ivory/5 border border-ivory/15 text-xs text-ivory/80 tabular-nums">
                <span className="w-2 h-2 rounded-full bg-cardamom" />
                <span>{STORE_INFO.rating} ({STORE_INFO.reviewCount}) · Airtight Fresh Packing</span>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h4 className="font-serif text-base font-semibold text-champagne">{dict.footer_links_title}</h4>
              <ul className="space-y-2 text-sm text-ivory/75">
                <li>
                  <a href="#catalog" className="hover:text-champagne transition-colors">
                    {dict.nav_shop}
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={selectFamilyPacksMode}
                    className="hover:text-champagne transition-colors cursor-pointer"
                  >
                    {dict.nav_family}
                  </button>
                </li>
                <li>
                  <a href="#wedding-bulk" className="hover:text-champagne transition-colors">
                    {dict.nav_wedding}
                  </a>
                </li>
                <li>
                  <a href={STORE_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-champagne transition-colors">
                    Instagram ({STORE_INFO.handle})
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h4 className="font-serif text-base font-semibold text-champagne">{dict.footer_wholesale_title}</h4>
              <p className="text-sm text-ivory/75 leading-relaxed">{dict.footer_wholesale_desc}</p>
              <div className="space-y-1.5 text-sm tabular-nums">
                <p className="text-ivory font-medium">
                  Phone / Bulk Desk: <span className="text-champagne">{STORE_INFO.phoneDisplay}</span>
                </p>
                <p className="text-ivory/80">
                  Landline: <span className="text-ivory">{STORE_INFO.landlineDisplay}</span>
                </p>
                <p className="text-xs text-ivory/60">{STORE_INFO.hours}</p>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ivory/60">
            <p>© 2026 The Gourmet Store, Visakhapatnam. All rights reserved.</p>
            <p className="text-champagne/90 font-medium">{dict.footer_signoff}</p>
          </div>
        </div>
      </footer>

      {/* ==================== 7. SLIDE-OVER SHOPPING CART DRAWER ==================== */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-espresso/55 backdrop-blur-[2px] z-50"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-ivory z-50 shadow-2xl border-l border-sandstone flex flex-col"
              aria-label="Shopping Cart"
            >
              <div className="px-6 py-4 bg-white border-b border-sandstone flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-xl font-bold text-espresso flex items-center gap-2">
                    <span>{dict.cart_title}</span>
                    <span className="text-xs font-sans font-bold px-2 py-0.5 rounded-full bg-maroon/10 text-maroon tabular-nums">
                      {cartTotals.itemCount}
                    </span>
                  </h3>
                  <p className="text-xs text-walnut mt-0.5">{dict.cart_sub}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-lg hover:bg-ivory text-walnut hover:text-espresso transition-colors cursor-pointer"
                  aria-label="Close Cart"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="px-6 py-3 bg-white/80 border-b border-sandstone">
                <div className="flex items-center justify-between text-xs font-medium mb-1.5">
                  <span className="text-espresso">
                    {cartTotals.subtotal >= FREE_SHIPPING_THRESHOLD ? (
                      <span className="text-cardamom font-semibold">🎉 Unlocked FREE Pan-India Delivery!</span>
                    ) : (
                      <>
                        Add{" "}
                        <strong className="text-maroon tabular-nums">{formatINR(cartTotals.remaining)}</strong> more
                        for FREE Delivery
                      </>
                    )}
                  </span>
                  <span className="text-brass font-bold tabular-nums">{cartTotals.progressPct}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-sandstone/70 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-cardamom transition-all duration-300"
                    style={{ width: `${cartTotals.progressPct}%` }}
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3.5">
                {cart.length === 0 ? (
                  <div className="text-center py-14 px-4">
                    <div className="w-14 h-14 rounded-2xl bg-white border border-sandstone flex items-center justify-center mx-auto mb-4 text-brass">
                      <ShoppingBag className="w-7 h-7" />
                    </div>
                    <p className="font-serif text-lg font-bold text-espresso">Your basket is empty</p>
                    <p className="text-xs text-walnut mt-1 mb-5">
                      Explore fresh Kashmiri Mamra Badam, W180 Kaju, and 1kg family packs.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsCartOpen(false)}
                      className="px-5 py-2.5 rounded-xl bg-maroon text-ivory text-xs font-semibold hover:bg-maroon-dark transition-colors cursor-pointer"
                    >
                      Browse Fresh Harvest
                    </button>
                  </div>
                ) : (
                  cart.map((item, idx) => {
                    const product = PRODUCTS.find((p) => p.id === item.productId);
                    if (!product) return null;
                    const variant = product.variants[item.variantIdx];
                    const lineTotal = variant.price * item.qty;

                    return (
                      <div
                        key={`${item.productId}-${item.variantIdx}`}
                        className="bg-white rounded-2xl border border-sandstone p-3.5 flex gap-3.5 items-center shadow-sm"
                      >
                        <div className="w-16 h-16 rounded-xl overflow-hidden border border-sandstone/80 shrink-0 bg-ivory">
                          <ProductArtworkSvg artId={product.artwork} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <h4 className="font-serif text-sm font-bold text-espresso truncate">{product.nameEn}</h4>
                              <p className="text-[11px] text-brass">
                                {product.nameHi} · <strong className="text-espresso">{variant.label}</strong>
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeCartItem(idx)}
                              className="text-walnut/60 hover:text-maroon p-1 cursor-pointer"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="mt-2.5 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-lg border border-sandstone bg-ivory">
                              <button
                                type="button"
                                onClick={() => updateCartItemQty(idx, -1)}
                                className="w-7 h-7 flex items-center justify-center text-espresso hover:text-maroon cursor-pointer"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="w-7 text-center text-xs font-bold tabular-nums">{item.qty}</span>
                              <button
                                type="button"
                                onClick={() => updateCartItemQty(idx, 1)}
                                className="w-7 h-7 flex items-center justify-center text-espresso hover:text-maroon cursor-pointer"
                                aria-label="Increase quantity"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            <span className="font-serif text-base font-bold text-espresso tabular-nums">
                              {formatINR(lineTotal)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="px-6 py-5 bg-white border-t border-sandstone space-y-3">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-walnut">
                    <span>{dict.cart_subtotal}</span>
                    <span className="font-semibold text-espresso tabular-nums">{formatINR(cartTotals.subtotal)}</span>
                  </div>
                  {cartTotals.savings > 0 && (
                    <div className="flex justify-between text-cardamom">
                      <span>{dict.cart_savings}</span>
                      <span className="font-semibold tabular-nums">-{formatINR(cartTotals.savings)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-walnut">
                    <span>{dict.cart_delivery}</span>
                    {cartTotals.itemCount === 0 ? (
                      <span className="font-semibold text-walnut tabular-nums">₹0</span>
                    ) : cartTotals.delivery === 0 ? (
                      <span className="font-bold text-cardamom">FREE</span>
                    ) : (
                      <span className="font-semibold text-espresso tabular-nums">
                        {formatINR(cartTotals.delivery)}
                      </span>
                    )}
                  </div>
                  <div className="pt-2 border-t border-sandstone flex justify-between items-baseline">
                    <div>
                      <span className="font-serif text-base font-bold text-espresso">{dict.cart_total}</span>
                      <p className="text-[11px] text-walnut">{dict.cart_gst_note}</p>
                    </div>
                    <span className="font-serif text-xl font-bold text-maroon tabular-nums">
                      {formatINR(cartTotals.total)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={openCheckoutFromCart}
                  disabled={cartTotals.itemCount === 0}
                  className="w-full py-3.5 rounded-xl bg-maroon hover:bg-maroon-dark disabled:bg-sandstone disabled:text-walnut/60 text-ivory font-semibold text-sm transition-colors shadow-sm cursor-pointer disabled:cursor-not-allowed"
                >
                  {dict.cart_checkout_btn}
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ==================== MODAL 1: WHATSAPP BULK ENQUIRY ==================== */}
      <AnimatePresence>
        {isWhatsAppOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/65 backdrop-blur-[2px]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              className="bg-white rounded-3xl border border-sandstone max-w-lg w-full p-6 sm:p-7 shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setIsWhatsAppOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-lg text-walnut hover:bg-ivory hover:text-espresso cursor-pointer"
                aria-label="Close WhatsApp Modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-cardamom/12 text-cardamom flex items-center justify-center shrink-0">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-espresso">WhatsApp Bulk Enquiry Ready</h3>
                  <p className="text-xs text-walnut">Direct line to The Gourmet Store Vizag ({STORE_INFO.phoneDisplay})</p>
                </div>
              </div>

              <p className="text-xs font-semibold uppercase tracking-wider text-brass mb-2">
                Pre-filled Message Preview
              </p>
              <textarea
                rows={7}
                readOnly
                value={bulkSummary.whatsappMessage}
                className="w-full p-3.5 rounded-xl bg-ivory border border-sandstone text-xs sm:text-sm text-espresso font-sans leading-relaxed focus:outline-none"
              />

              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={copyWhatsAppMessage}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-sandstone bg-ivory hover:border-maroon text-espresso font-semibold text-sm transition-colors cursor-pointer"
                >
                  <Copy className="w-4 h-4 text-brass" />
                  <span>Copy Message</span>
                </button>
                <a
                  href={`https://wa.me/${STORE_INFO.phoneRaw}?text=${encodeURIComponent(bulkSummary.whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-cardamom hover:bg-[#175534] text-white font-semibold text-sm transition-colors shadow-sm"
                >
                  <span>Open in WhatsApp</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== MODAL 2: INDIAN CHECKOUT PREVIEW ==================== */}
      <AnimatePresence>
        {isCheckoutOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/65 backdrop-blur-[2px] overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              className="bg-white rounded-3xl border border-sandstone max-w-xl w-full p-6 sm:p-7 shadow-2xl relative my-auto max-h-[92vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setIsCheckoutOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-lg text-walnut hover:bg-ivory hover:text-espresso cursor-pointer"
                aria-label="Close Checkout Modal"
              >
                <X className="w-5 h-5" />
              </button>

              {!orderConfirmation ? (
                <div>
                  <div className="mb-5">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-brass">
                      Swarna Mewa Express Checkout
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-espresso mt-0.5">Complete Your Order</h3>
                  </div>

                  <div className="rounded-xl bg-ivory border border-sandstone p-3.5 mb-5 flex items-center justify-between text-sm">
                    <div>
                      <p className="font-semibold text-espresso">
                        {cartTotals.itemCount} pack{cartTotals.itemCount > 1 ? "s" : ""} ·{" "}
                        {cartTotals.delivery === 0 ? "Free Delivery" : "₹60 Delivery"}
                      </p>
                      <p className="text-xs text-walnut">Vacuum-sealed fresh batch · GST included</p>
                    </div>
                    <span className="font-serif text-xl font-bold text-maroon tabular-nums">
                      {formatINR(cartTotals.total)}
                    </span>
                  </div>

                  <form onSubmit={handleCheckoutSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label htmlFor="cust-name" className="block text-xs font-semibold text-walnut mb-1">
                          Full Name *
                        </label>
                        <input
                          id="cust-name"
                          type="text"
                          required
                          value={custName}
                          onChange={(e) => setCustName(e.target.value)}
                          placeholder="e.g., Rajesh Agarwal"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-sandstone text-sm focus:outline-none focus:border-maroon"
                        />
                      </div>
                      <div>
                        <label htmlFor="cust-phone" className="block text-xs font-semibold text-walnut mb-1">
                          Mobile / WhatsApp *
                        </label>
                        <input
                          id="cust-phone"
                          type="tel"
                          required
                          pattern="[0-9+\-\s]{10,15}"
                          value={custPhone}
                          onChange={(e) => setCustPhone(e.target.value)}
                          placeholder="+91 98290 XXXXX"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-sandstone text-sm focus:outline-none focus:border-maroon tabular-nums"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2">
                        <label htmlFor="cust-address" className="block text-xs font-semibold text-walnut mb-1">
                          Delivery Address *
                        </label>
                        <input
                          id="cust-address"
                          type="text"
                          required
                          value={custAddress}
                          onChange={(e) => setCustAddress(e.target.value)}
                          placeholder="House No., Street, Landmark, City"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-sandstone text-sm focus:outline-none focus:border-maroon"
                        />
                      </div>
                      <div>
                        <label htmlFor="cust-pincode" className="block text-xs font-semibold text-walnut mb-1">
                          PIN Code *
                        </label>
                        <input
                          id="cust-pincode"
                          type="text"
                          required
                          pattern="[0-9]{6}"
                          maxLength={6}
                          value={custPincode}
                          onChange={(e) => setCustPincode(e.target.value)}
                          placeholder="302001"
                          className="w-full px-3.5 py-2.5 rounded-xl border border-sandstone text-sm focus:outline-none focus:border-maroon tabular-nums"
                        />
                      </div>
                    </div>

                    <div className="pt-2">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-brass mb-2.5">
                        Select Payment Method
                      </label>
                      <div className="grid grid-cols-3 gap-2.5">
                        {[
                          { key: "upi" as const, title: "UPI", sub: "Instant · 0% Fee", subClass: "text-cardamom font-semibold" },
                          { key: "card" as const, title: "Card", sub: "Credit / Debit", subClass: "text-walnut" },
                          { key: "cod" as const, title: "COD", sub: "Cash on Delivery", subClass: "text-walnut" },
                        ].map((m) => (
                          <button
                            key={m.key}
                            type="button"
                            onClick={() => setPaymentMethod(m.key)}
                            className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                              paymentMethod === m.key
                                ? "bg-maroon/8 border-maroon ring-1 ring-maroon"
                                : "bg-white border-sandstone hover:border-brass"
                            }`}
                          >
                            <p className="font-bold text-sm text-espresso">{m.title}</p>
                            <p className={`text-[10px] ${m.subClass}`}>{m.sub}</p>
                          </button>
                        ))}
                      </div>

                      {paymentMethod === "upi" && (
                        <div className="mt-3 p-4 rounded-xl bg-ivory border border-sandstone space-y-3">
                          <div className="flex flex-wrap gap-2">
                            {(
                              [
                                { label: "Google Pay", suffix: "@okicici" as const },
                                { label: "PhonePe", suffix: "@ybl" as const },
                                { label: "Paytm", suffix: "@paytm" as const },
                              ] as const
                            ).map((app) => (
                              <button
                                key={app.suffix}
                                type="button"
                                onClick={() => handleUpiChipClick(app.suffix)}
                                className={`px-3 py-1.5 rounded-lg bg-white border text-xs font-semibold cursor-pointer ${
                                  upiApp === app.suffix
                                    ? "border-maroon text-maroon"
                                    : "border-sandstone text-espresso"
                                }`}
                              >
                                {app.label}
                              </button>
                            ))}
                          </div>
                          <input
                            type="text"
                            value={upiId}
                            onChange={(e) => setUpiId(e.target.value)}
                            placeholder="Enter UPI ID (e.g., rajesh@okicici)"
                            className="w-full px-3.5 py-2 rounded-lg bg-white border border-sandstone text-sm focus:outline-none focus:border-maroon"
                          />
                        </div>
                      )}

                      {paymentMethod === "card" && (
                        <div className="mt-3 p-4 rounded-xl bg-ivory border border-sandstone space-y-2.5">
                          <input
                            type="text"
                            placeholder="Card Number (Demo — any 16 digits)"
                            maxLength={19}
                            className="w-full px-3.5 py-2 rounded-lg bg-white border border-sandstone text-sm tabular-nums focus:outline-none focus:border-maroon"
                          />
                          <div className="grid grid-cols-2 gap-2.5">
                            <input
                              type="text"
                              placeholder="MM / YY"
                              maxLength={5}
                              className="px-3.5 py-2 rounded-lg bg-white border border-sandstone text-sm tabular-nums focus:outline-none focus:border-maroon"
                            />
                            <input
                              type="password"
                              placeholder="CVV"
                              maxLength={3}
                              className="px-3.5 py-2 rounded-lg bg-white border border-sandstone text-sm tabular-nums focus:outline-none focus:border-maroon"
                            />
                          </div>
                        </div>
                      )}

                      {paymentMethod === "cod" && (
                        <div className="mt-3 p-4 rounded-xl bg-ivory border border-sandstone text-xs text-walnut leading-relaxed">
                          Pay conveniently via Cash or QR scan at your doorstep upon inspecting the sealed Swarna Mewa
                          parcel. No extra COD charges on orders above ₹999.
                        </div>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl bg-maroon hover:bg-maroon-dark text-ivory font-semibold text-sm shadow-sm transition-colors cursor-pointer"
                    >
                      Place Order · <span className="tabular-nums">{formatINR(cartTotals.total)}</span>
                    </button>
                  </form>
                </div>
              ) : (
                <div className="text-center py-6 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-cardamom/12 text-cardamom flex items-center justify-center mx-auto">
                    <Check className="w-9 h-9" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-brass">धन्यवाद · Thank You</p>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-espresso mt-1">Order Confirmed!</h3>
                  </div>
                  <div className="rounded-2xl bg-ivory border border-sandstone p-4 text-sm space-y-1.5 text-left">
                    <div className="flex justify-between">
                      <span className="text-walnut">Order Reference</span>
                      <span className="font-bold text-maroon tabular-nums">{orderConfirmation.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-walnut">Payment Mode</span>
                      <span className="font-semibold text-espresso">{orderConfirmation.payMode}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-walnut">Total Paid / Payable</span>
                      <span className="font-bold text-espresso tabular-nums">
                        {formatINR(orderConfirmation.total)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-walnut">Estimated Dispatch</span>
                      <span className="font-semibold text-cardamom">Same Day · Fresh Batch</span>
                    </div>
                  </div>
                  <p className="text-xs text-walnut leading-relaxed">
                    Your GST invoice &amp; live tracking link will be sent on WhatsApp shortly. This is a demo
                    storefront—no real payment was charged.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsCheckoutOpen(false)}
                    className="px-6 py-3 rounded-xl bg-maroon hover:bg-maroon-dark text-ivory font-semibold text-sm transition-colors cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ==================== STICKY MOBILE BOTTOM NAVIGATION BAR ==================== */}
      <nav
        aria-label="Mobile Quick Navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-ivory/95 backdrop-blur-md border-t border-sandstone shadow-[0_-4px_20px_rgba(35,20,22,0.08)]"
      >
        <div className="grid grid-cols-4 h-14">
          <a
            href="#"
            className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-espresso hover:text-maroon"
          >
            <Home className="w-4.5 h-4.5" />
            <span>HOME</span>
          </a>
          <a
            href="#catalog"
            className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-espresso hover:text-maroon"
          >
            <Store className="w-4.5 h-4.5" />
            <span>SHOP</span>
          </a>
          <a
            href="#wedding-bulk"
            className="relative flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-maroon"
          >
            <span className="absolute top-1.5 right-6 w-2 h-2 rounded-full bg-cardamom" />
            <Sparkles className="w-4.5 h-4.5" />
            <span>BULK / GIFTS</span>
          </a>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-espresso hover:text-maroon cursor-pointer"
          >
            <div className="relative">
              <ShoppingBag className="w-4.5 h-4.5" />
              {cartTotals.itemCount > 0 && (
                <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-maroon text-ivory text-[9px] font-bold flex items-center justify-center tabular-nums">
                  {cartTotals.itemCount}
                </span>
              )}
            </div>
            <span>CART</span>
          </button>
        </div>
      </nav>

      {/* ==================== TOAST NOTIFICATION CONTAINER ==================== */}
      <div className="fixed bottom-18 lg:bottom-5 right-4 lg:right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto bg-espresso text-ivory border border-champagne/40 px-4 py-3 rounded-xl shadow-xl flex items-center gap-2.5 text-xs sm:text-sm font-medium"
            >
              <span className="w-2 h-2 rounded-full bg-champagne shrink-0" />
              <span>{t.text}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
