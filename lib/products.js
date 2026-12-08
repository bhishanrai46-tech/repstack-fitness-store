// ============================================================
//  PRODUCT CATALOGUE
//  - `query`: what the Amazon link searches for (always works).
//  - `asin`:  optional. Paste a product's ASIN (from its Amazon URL,
//             e.g. amazon.com/dp/B0XXXXXXX) to link straight to that
//             exact product page instead of a search.
//  - `link`:  optional. Your own Amazon affiliate short link (from
//             SiteStripe, e.g. https://link.amazon/XXXX). If set, the
//             button goes there exactly as-is (it already has your tag).
//  - `image`: optional product photo URL (only from Amazon's Product
//             Advertising API or your own photos; never copied from Amazon).
//  Otherwise your Associates tag is added automatically from the
//  AMAZON_TAG environment variable on Vercel (see README).
// ============================================================

const products = [
  // ---------- STRENGTH ----------
  { slug: "adjustable-dumbbells", name: "Adjustable Dumbbell Set", category: "strength",
    blurb: "Swap 15 dumbbells for one compact pair. Dial-select weights for fast drop sets.",
    query: "adjustable dumbbells set", icon: "dumbbell", badge: "Staff pick", asin: "",
    link: "https://link.amazon/B00Z5s9C9" },
  { slug: "kettlebell", name: "Adjustable Kettlebell", category: "strength",
    blurb: "Several kettlebell weights in one. Swings, goblet squats and presses without the clutter.",
    query: "adjustable kettlebell", icon: "kettlebell", badge: "Staff pick", asin: "",
    link: "https://link.amazon/B00yNeW1R" },
  { slug: "resistance-bands", name: "Living.Fit Resistance Bands", category: "strength",
    blurb: "Garage Gym Reviews' pick for resistance bands. Durable, versatile, travel-friendly.",
    query: "Living.Fit resistance bands", icon: "band", badge: "Expert pick", asin: "" },
  { slug: "pull-up-bar", name: "Doorway Pull-Up Bar", category: "strength",
    blurb: "No-screw leverage mount. Pull-ups, chin-ups, hanging leg raises.",
    query: "doorway pull up bar", icon: "bar", badge: "Staff pick", asin: "",
    link: "https://link.amazon/B0hH5qKwT" },
  { slug: "weight-bench", name: "Adjustable Weight Bench", category: "strength",
    blurb: "Flat, incline and decline in one frame. Folds flat against the wall.",
    query: "adjustable weight bench foldable", icon: "bench", badge: "Staff pick", asin: "",
    link: "https://link.amazon/B0cQvByc9" },
  { slug: "push-up-board", name: "Push-Up Board", category: "strength",
    blurb: "Colour-coded handle positions to target chest, shoulders and triceps.",
    query: "push up board", icon: "pushup", badge: "Staff pick", asin: "",
    link: "https://link.amazon/B0fhVB0Xf" },
  { slug: "lifting-belt", name: "Weightlifting Belt", category: "strength",
    blurb: "10 mm lever or buckle belt for heavy squats and deadlifts.",
    query: "weightlifting belt lever", icon: "belt", badge: "", asin: "" },

  // ---------- CARDIO ----------
  { slug: "jump-rope", name: "WOD Nation Double Under Speed Rope", category: "cardio",
    blurb: "Garage Gym Reviews' jump rope pick. Fast, adjustable, built for double-unders.",
    query: "WOD Nation speed jump rope", icon: "rope", badge: "Expert pick", asin: "" },
  { slug: "exercise-bike", name: "Schwinn IC4 Indoor Cycling Bike", category: "cardio",
    blurb: "BarBend's best exercise bike under $1,000. Quiet magnetic resistance, works with class apps.",
    query: "Schwinn IC4 indoor cycling bike", icon: "bike", badge: "Top pick", asin: "" },
  { slug: "walking-pad", name: "DeerRun Q1 Mini Walking Pad", category: "cardio",
    blurb: "Tom's Guide's best under-desk treadmill overall. Compact and slides under a standing desk.",
    query: "DeerRun Q1 Mini walking pad", icon: "tread", badge: "Top pick", asin: "" },
  { slug: "rowing-machine", name: "Concept2 RowErg", category: "cardio",
    blurb: "The rower gyms and Garage Gym Reviews trust. Smooth air resistance, built to last for years.",
    query: "Concept2 RowErg rowing machine", icon: "row", badge: "Top pick", asin: "" },
  { slug: "fitness-tracker", name: "Fitbit Air", category: "cardio",
    blurb: "Tom's Guide Awards 2026 best fitness tracker. Tracks heart rate, sleep and workouts.",
    query: "Fitbit Air fitness tracker", icon: "watch", badge: "Award winner", asin: "" },

  // ---------- RECOVERY ----------
  { slug: "massage-gun", name: "Theragun Prime", category: "recovery",
    blurb: "Garage Gym Reviews' best massage gun overall. Strong percussion without the Pro price.",
    query: "Therabody Theragun Prime massage gun", icon: "gun", badge: "Top pick", asin: "" },
  { slug: "foam-roller", name: "TriggerPoint GRID Foam Roller", category: "recovery",
    blurb: "Garage Gym Reviews' best classic roller. Compact, textured, great for beginners and pros.",
    query: "TriggerPoint GRID foam roller", icon: "roller", badge: "Expert pick", asin: "" },
  { slug: "compression-boots", name: "Hyperice Normatec Leg Sleeves", category: "recovery",
    blurb: "Tom's Guide Awards 2026 best recovery tool. Air compression for legs after hard sessions.",
    query: "Hyperice Normatec leg sleeves", icon: "boot", badge: "Award winner", asin: "" },
  { slug: "vibration-plate", name: "LifePro Vibration Plate", category: "recovery",
    blurb: "Whole-body vibration platform for warm-ups, circulation and low-impact toning.",
    query: "LifePro vibration plate", icon: "vplate", badge: "Staff pick", asin: "",
    link: "https://link.amazon/B0hXLPstb" },
  { slug: "massage-balls", name: "Lacrosse & Peanut Massage Balls", category: "recovery",
    blurb: "Pinpoint glutes, feet and the spot between your shoulder blades.",
    query: "massage ball set lacrosse peanut", icon: "ball", badge: "", asin: "" },

  // ---------- YOGA & MOBILITY ----------
  { slug: "yoga-mat", name: "Manduka PRO Yoga Mat", category: "yoga",
    blurb: "OutdoorGearLab's best yoga mat tested. Dense cushioning and grip that lasts for years.",
    query: "Manduka PRO yoga mat", icon: "mat", badge: "Top pick", asin: "" },
  { slug: "yoga-blocks", name: "Yoga Blocks & Strap Set", category: "yoga",
    blurb: "Two high-density blocks plus a cotton strap to deepen every stretch.",
    query: "yoga blocks and strap set", icon: "block", badge: "", asin: "" },
  { slug: "ab-wheel", name: "Ab Roller Wheel", category: "yoga",
    blurb: "Dual-wheel roller with knee pad. Brutal, simple core work.",
    query: "ab roller wheel with knee pad", icon: "wheel", badge: "", asin: "" },
  { slug: "stability-ball", name: "Anti-Burst Stability Ball", category: "yoga",
    blurb: "Core, balance and mobility work. Doubles as a desk chair.",
    query: "anti burst exercise stability ball", icon: "gymball", badge: "", asin: "" },

  // ---------- NUTRITION ----------
  { slug: "whey-protein", name: "Optimum Nutrition Gold Standard Whey", category: "nutrition",
    blurb: "FitLab Reviews' top protein powder. A classic whey that mixes easily and tastes good.",
    query: "Optimum Nutrition Gold Standard 100% Whey", icon: "tub", badge: "Expert pick", asin: "" },
  { slug: "creatine", name: "Thorne Creatine", category: "nutrition",
    blurb: "FitLab Reviews' top creatine. Pure Creapure creatine monohydrate, unflavoured.",
    query: "Thorne Creatine", icon: "jar", badge: "Expert pick", asin: "" },
  { slug: "shaker-bottle", name: "Protein Shaker Bottle", category: "nutrition",
    blurb: "Leak-proof lid and wire whisk ball for lump-free shakes.",
    query: "protein shaker bottle", icon: "bottle", badge: "", asin: "" },
  { slug: "electrolytes", name: "LMNT Electrolyte Drink Mix", category: "nutrition",
    blurb: "Fortune's pick for runners. High-sodium, sugar-free electrolytes for long, sweaty sessions.",
    query: "LMNT electrolyte drink mix", icon: "drop", badge: "Expert pick", asin: "" },
  { slug: "kitchen-scale", name: "Food Scale with Nutrition Calculator", category: "nutrition",
    blurb: "Weigh meals and see calories and macros instantly. Makes tracking food effortless.",
    query: "food kitchen scale nutritional calculator", icon: "scale", badge: "Staff pick", asin: "",
    link: "https://link.amazon/B0bpZZyFL" },

  // ---------- GEAR ----------
  { slug: "gym-bag", name: "Gym Duffel Bag", category: "gear",
    blurb: "Shoe compartment, wet pocket and room for a full kit.",
    query: "gym duffel bag shoe compartment", icon: "bag", badge: "", asin: "" },
  { slug: "lifting-gloves", name: "Lifting Gloves & Wrist Wraps", category: "gear",
    blurb: "Grip support and wrist stability for pressing and pulling.",
    query: "weight lifting gloves wrist wraps", icon: "glove", badge: "", asin: "" },
  { slug: "wireless-earbuds", name: "Shokz OpenDots 2", category: "gear",
    blurb: "Tom's Guide Awards 2026 best workout headphones. Open-ear design keeps you aware of surroundings.",
    query: "Shokz OpenDots 2", icon: "buds", badge: "Award winner", asin: "" },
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
