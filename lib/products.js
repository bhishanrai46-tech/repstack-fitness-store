// ============================================================
//  PRODUCT CATALOGUE
//  - `query`: what the Amazon link searches for (always works).
//  - `asin`:  optional. Paste a product's ASIN (from its Amazon URL,
//             e.g. amazon.com.au/dp/B0XXXXXXX) to link straight to that
//             exact product page instead of a search.
//  Your Associates tag is added automatically from the AMAZON_TAG
//  environment variable on Vercel (see README).
// ============================================================

const products = [
  // ---------- STRENGTH ----------
  { slug: "adjustable-dumbbells", name: "Adjustable Dumbbell Set", category: "strength",
    blurb: "Swap 15 dumbbells for one compact pair. Dial-select weights for fast drop sets.",
    query: "adjustable dumbbells set", icon: "dumbbell", badge: "Best seller", asin: "" },
  { slug: "kettlebell", name: "Cast Iron Kettlebell", category: "strength",
    blurb: "Wide handle, flat base, powder-coat grip. Swings, goblet squats, Turkish get-ups.",
    query: "cast iron kettlebell", icon: "kettlebell", badge: "", asin: "" },
  { slug: "resistance-bands", name: "Resistance Band Set", category: "strength",
    blurb: "Five stackable tubes with handles, ankle straps and a door anchor. A gym in a bag.",
    query: "resistance bands set with handles", icon: "band", badge: "Under $50", asin: "" },
  { slug: "pull-up-bar", name: "Doorway Pull-Up Bar", category: "strength",
    blurb: "No-screw leverage mount. Pull-ups, chin-ups, hanging leg raises.",
    query: "doorway pull up bar", icon: "bar", badge: "", asin: "" },
  { slug: "weight-bench", name: "Adjustable Weight Bench", category: "strength",
    blurb: "Flat, incline and decline in one frame. Folds flat against the wall.",
    query: "adjustable weight bench foldable", icon: "bench", badge: "", asin: "" },
  { slug: "lifting-belt", name: "Weightlifting Belt", category: "strength",
    blurb: "10 mm lever or buckle belt for heavy squats and deadlifts.",
    query: "weightlifting belt lever", icon: "belt", badge: "", asin: "" },

  // ---------- CARDIO ----------
  { slug: "jump-rope", name: "Speed Jump Rope", category: "cardio",
    blurb: "Ball-bearing handles and adjustable steel cable for double-unders.",
    query: "speed jump rope ball bearing", icon: "rope", badge: "Under $50", asin: "" },
  { slug: "exercise-bike", name: "Indoor Exercise Bike", category: "cardio",
    blurb: "Magnetic resistance, quiet flywheel, tablet holder for class apps.",
    query: "indoor exercise bike magnetic resistance", icon: "bike", badge: "", asin: "" },
  { slug: "walking-pad", name: "Under-Desk Walking Pad", category: "cardio",
    blurb: "Slim treadmill that slides under a desk or sofa. Hit your step goal while you work.",
    query: "walking pad under desk treadmill", icon: "tread", badge: "Trending", asin: "" },
  { slug: "rowing-machine", name: "Rowing Machine", category: "cardio",
    blurb: "Full-body, low-impact cardio. Folds upright for storage.",
    query: "rowing machine foldable", icon: "row", badge: "", asin: "" },
  { slug: "fitness-tracker", name: "Fitness Tracker Watch", category: "cardio",
    blurb: "Heart rate, sleep, steps and GPS workouts on your wrist.",
    query: "fitness tracker watch heart rate gps", icon: "watch", badge: "", asin: "" },

  // ---------- RECOVERY ----------
  { slug: "massage-gun", name: "Percussion Massage Gun", category: "recovery",
    blurb: "Multiple heads and speeds to loosen tight quads, calves and traps.",
    query: "massage gun percussion", icon: "gun", badge: "Best seller", asin: "" },
  { slug: "foam-roller", name: "High-Density Foam Roller", category: "recovery",
    blurb: "Textured grid surface for myofascial release before and after training.",
    query: "foam roller high density", icon: "roller", badge: "Under $50", asin: "" },
  { slug: "compression-boots", name: "Compression Recovery Boots", category: "recovery",
    blurb: "Air compression for legs after long runs and leg day.",
    query: "air compression recovery boots legs", icon: "boot", badge: "", asin: "" },
  { slug: "massage-balls", name: "Lacrosse & Peanut Massage Balls", category: "recovery",
    blurb: "Pinpoint glutes, feet and the spot between your shoulder blades.",
    query: "massage ball set lacrosse peanut", icon: "ball", badge: "", asin: "" },

  // ---------- YOGA & MOBILITY ----------
  { slug: "yoga-mat", name: "Non-Slip Yoga Mat", category: "yoga",
    blurb: "6 mm cushioned mat with grippy texture and carry strap.",
    query: "non slip yoga mat 6mm", icon: "mat", badge: "", asin: "" },
  { slug: "yoga-blocks", name: "Yoga Blocks & Strap Set", category: "yoga",
    blurb: "Two high-density blocks plus a cotton strap to deepen every stretch.",
    query: "yoga blocks and strap set", icon: "block", badge: "Under $50", asin: "" },
  { slug: "ab-wheel", name: "Ab Roller Wheel", category: "yoga",
    blurb: "Dual-wheel roller with knee pad. Brutal, simple core work.",
    query: "ab roller wheel with knee pad", icon: "wheel", badge: "", asin: "" },
  { slug: "stability-ball", name: "Anti-Burst Stability Ball", category: "yoga",
    blurb: "Core, balance and mobility work. Doubles as a desk chair.",
    query: "anti burst exercise stability ball", icon: "ball", badge: "", asin: "" },

  // ---------- NUTRITION ----------
  { slug: "whey-protein", name: "Whey Protein Powder", category: "nutrition",
    blurb: "Fast-digesting protein to hit your daily target after training.",
    query: "whey protein powder", icon: "tub", badge: "Best seller", asin: "" },
  { slug: "creatine", name: "Creatine Monohydrate", category: "nutrition",
    blurb: "The most researched supplement for strength and power. Unflavoured.",
    query: "creatine monohydrate powder", icon: "tub", badge: "", asin: "" },
  { slug: "shaker-bottle", name: "Protein Shaker Bottle", category: "nutrition",
    blurb: "Leak-proof lid and wire whisk ball for lump-free shakes.",
    query: "protein shaker bottle", icon: "bottle", badge: "Under $50", asin: "" },
  { slug: "electrolytes", name: "Electrolyte Drink Mix", category: "nutrition",
    blurb: "Sodium, potassium and magnesium for long sessions and hot days.",
    query: "electrolyte drink mix powder", icon: "drop", badge: "", asin: "" },

  // ---------- GEAR ----------
  { slug: "gym-bag", name: "Gym Duffel Bag", category: "gear",
    blurb: "Shoe compartment, wet pocket and room for a full kit.",
    query: "gym duffel bag shoe compartment", icon: "bag", badge: "", asin: "" },
  { slug: "lifting-gloves", name: "Lifting Gloves & Wrist Wraps", category: "gear",
    blurb: "Grip support and wrist stability for pressing and pulling.",
    query: "weight lifting gloves wrist wraps", icon: "glove", badge: "", asin: "" },
  { slug: "wireless-earbuds", name: "Sport Wireless Earbuds", category: "gear",
    blurb: "Sweat-resistant, secure ear hooks, all-day battery.",
    query: "sport wireless earbuds ear hooks sweatproof", icon: "buds", badge: "", asin: "" },
];

const categories = [
  { id: "all", label: "All gear" },
  { id: "strength", label: "Strength" },
  { id: "cardio", label: "Cardio" },
  { id: "recovery", label: "Recovery" },
  { id: "yoga", label: "Yoga & Core" },
  { id: "nutrition", label: "Nutrition" },
  { id: "gear", label: "Accessories" },
];

module.exports = { products, categories };
