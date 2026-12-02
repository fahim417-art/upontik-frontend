export type Language = "en" | "bn";

export const TRANSLATIONS: Record<string, { en: string; bn: string }> = {
  // Navigation
  "nav.home": { en: "Home", bn: "হোম" },
  "nav.shop": { en: "Shop", bn: "শপ" },
  "nav.story": { en: "Our Story", bn: "আমাদের গল্প" },
  "nav.collections": { en: "Collections", bn: "কালেকশন" },
  "nav.contact": { en: "Contact", bn: "যোগাযোগ" },
  "nav.dashboard": { en: "Dashboard", bn: "ড্যাশবোর্ড" },
  "nav.orders": { en: "My Orders", bn: "আমার অর্ডার" },
  "nav.logout": { en: "Logout", bn: "লগআউট" },
  "nav.searchPlaceholder": { en: "Search collection...", bn: "পছন্দের ব্যাগ খুঁজুন..." },
  "nav.shopAll": { en: "Shop All Bags", bn: "সব ব্যাগ দেখুন" },

  // Product Details & Cards
  "product.addToBag": { en: "Add to Bag", bn: "ব্যাগে যোগ করুন" },
  "product.added": { en: "Added to Bag", bn: "ব্যাগে যোগ হয়েছে" },
  "product.buyNow": { en: "Buy Now • Express Order", bn: "এখনই কিনুন • অর্ডার করুন" },
  "product.outOfStock": { en: "Out of Stock", bn: "স্টক শেষ" },
  "product.inStock": { en: "In Stock • Ready to Ship", bn: "স্টকে আছে • ডেলিভারির জন্য প্রস্তুত" },
  "product.quantity": { en: "Quantity", bn: "পরিমাণ" },
  "product.variant": { en: "Select Edition / Color", bn: "কালার / ভ্যারিয়েন্ট বাছাই করুন" },
  "product.craftsmanship": { en: "Craftsmanship & Materials", bn: "কারিগরি ও উপাদান" },
  "product.care": { en: "Care Instructions", bn: "যত্ন নেওয়ার নিয়ম" },
  "product.delivery": { en: "Delivery & Returns", bn: "ডেলিভারি ও রিটার্ন নীতিমালা" },
  "product.reviews": { en: "Collector Reviews", bn: "ক্রেতাদের রিভিউ" },
  "product.writeReview": { en: "Share Your Experience", bn: "আপনার অভিজ্ঞতা লিখুন" },
  "product.submitReview": { en: "Submit Review", bn: "রিভিউ সাবমিট করুন" },
  "product.related": { en: "You May Also Cherish", bn: "আপনার আরও পছন্দ হতে পারে" },
  "product.freeDelivery": { en: "Complimentary Free Delivery", bn: "ফ্রি ডেলিভারি প্রযোজ্য" },
  "product.dhakaDelivery": { en: "Dhaka Delivery: ৳80 • Outside Dhaka: ৳120", bn: "ঢাকার ভেতরে: ৳৮০ • ঢাকার বাইরে: ৳১২০" },
  "product.save": { en: "Save", bn: "সাশ্রয়" },

  // Cart & Checkout
  "cart.title": { en: "Your Shopping Bag", bn: "আপনার শপিং ব্যাগ" },
  "cart.checkout": { en: "Proceed to Checkout", bn: "চেকআউট করুন" },
  "cart.subtotal": { en: "Subtotal", bn: "সাবটোটাল" },
  "cart.empty": { en: "Your shopping bag is currently empty.", bn: "আপনার শপিং ব্যাগটি বর্তমানে খালি।" },

  // Account
  "account.profile": { en: "Profile & Addresses", bn: "প্রোফাইল ও ঠিকানা" },
  "account.orders": { en: "My Orders", bn: "আমার অর্ডারসমূহ" },
  "account.wishlist": { en: "Wishlist", bn: "পছন্দের তালিকা" },
};

export function translate(key: string, lang: Language, fallback?: string): string {
  const entry = TRANSLATIONS[key];
  if (!entry) return fallback || key;
  return entry[lang] || entry.en;
}
