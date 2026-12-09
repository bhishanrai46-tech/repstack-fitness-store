// Editorial content: who each product is for, pros/cons, and buying guides.
// Keep claims factual and general — live prices and ratings stay on Amazon.

const details = {
  // STRENGTH
  "adjustable-dumbbells": { bestFor: "Small-space home gyms",
    pros: ["Replaces a full rack of dumbbells", "Quick weight changes between sets", "Stores in a corner"],
    cons: ["Bulkier in the hand than fixed dumbbells", "Not built to be dropped"] },
  "kettlebell": { bestFor: "Swings and full-body conditioning",
    pros: ["Several weights in one bell", "Great for swings, goblet squats and presses", "Saves floor space"],
    cons: ["Shape differs slightly from a classic kettlebell"] },
  "resistance-bands": { bestFor: "Travel and rehab work",
    pros: ["Stackable resistance for progression", "Packs into a small bag", "Joint-friendly"],
    cons: ["Harder to track exact load than weights"] },
  "pull-up-bar": { bestFor: "Back and arm strength at home",
    pros: ["No drilling with doorway-leverage designs", "Multiple grip positions", "Cheapest way to train pulling"],
    cons: ["Check your door frame width and trim first"] },
  "weight-bench": { bestFor: "Pressing and rowing at home",
    pros: ["Flat, incline and decline positions", "Unlocks dozens of dumbbell exercises"],
    cons: ["Takes floor space when set up"] },
  "push-up-board": { bestFor: "Beginners building upper-body strength",
    pros: ["Colour-coded positions target different muscles", "Inexpensive and portable"],
    cons: ["Limited progression once push-ups get easy"] },
  "lifting-belt": { bestFor: "Heavy squats and deadlifts",
    pros: ["Helps you brace under heavy loads", "Lasts for years"],
    cons: ["Not needed for light or beginner training"] },

  // CARDIO
  "jump-rope": { bestFor: "Fast, cheap conditioning",
    pros: ["Smooth, fast rotation for double-unders", "Adjustable cable length", "Fits in a pocket"],
    cons: ["Needs ceiling height and a forgiving floor"] },
  "exercise-bike": { bestFor: "Spin classes at home",
    pros: ["Quiet magnetic resistance", "Pairs with popular class apps over Bluetooth", "Sturdy, gym-style frame"],
    cons: ["Bring your own tablet for classes", "Hard saddle until you adjust"] },
  "walking-pad": { bestFor: "Steps while you work",
    pros: ["Slides under a standing desk", "Compact enough for apartments", "Simple to use"],
    cons: ["Built for walking, not running"] },
  "rowing-machine": { bestFor: "Full-body, low-impact cardio",
    pros: ["The standard rower used in gyms and competitions", "Smooth air resistance that scales with effort", "Splits apart for storage"],
    cons: ["Long footprint when in use", "Louder than magnetic rowers"] },
  "fitness-tracker": { bestFor: "Everyday activity and sleep tracking",
    pros: ["Heart rate, sleep and workout tracking", "Light and comfortable to wear all day"],
    cons: ["Fewer sport modes than a dedicated running watch"] },

  // RECOVERY
  "massage-gun": { bestFor: "Post-workout muscle soreness",
    pros: ["Strong percussion at a mid-range price", "Pairs with an app for guided routines", "Comfortable to hold"],
    cons: ["Fewer attachments than the Pro model"] },
  "foam-roller": { bestFor: "Daily mobility and warm-ups",
    pros: ["Textured surface for targeted pressure", "Hollow core keeps its shape", "Compact length travels well"],
    cons: ["Shorter than full-length rollers for the back"] },
  "compression-boots": { bestFor: "Serious runners and athletes",
    pros: ["Dynamic air compression for tired legs", "Sit-back-and-relax recovery"],
    cons: ["Premium price", "Overkill for casual training"] },
  "vibration-plate": { bestFor: "Low-impact warm-ups and circulation",
    pros: ["Gentle, low-impact movement", "Compact platform", "Often includes resistance bands"],
    cons: ["Complements, but doesn't replace, strength training"] },
  "massage-balls": { bestFor: "Tight spots a roller can't reach",
    pros: ["Targets glutes, feet and upper back", "Tiny and inexpensive"],
    cons: ["Firm pressure can be intense at first"] },

  // YOGA & CORE
  "yoga-mat": { bestFor: "Daily yoga practice",
    pros: ["Dense cushioning that supports joints", "Grip improves with use", "Lasts for years"],
    cons: ["Heavy to carry", "Needs a short break-in period"] },
  "yoga-blocks": { bestFor: "Beginners improving flexibility",
    pros: ["Makes poses accessible", "Strap helps deepen stretches"],
    cons: ["Foam blocks dent over time"] },
  "ab-wheel": { bestFor: "Advanced core strength",
    pros: ["One of the hardest core moves you can do at home", "Cheap and compact"],
    cons: ["Too intense for true beginners"] },
  "stability-ball": { bestFor: "Core, balance and mobility",
    pros: ["Anti-burst material for safety", "Doubles as an active desk chair"],
    cons: ["Pick the right size for your height"] },

  // NUTRITION
  "whey-protein": { bestFor: "Hitting a daily protein target",
    pros: ["Mixes easily in a shaker", "Wide range of flavours", "Trusted brand"],
    cons: ["Contains dairy — not for the lactose-sensitive"] },
  "creatine": { bestFor: "Strength and power athletes",
    pros: ["Creapure creatine monohydrate", "Unflavoured — mixes into anything", "Third-party tested brand"],
    cons: ["Costs more than generic creatine"] },
  "shaker-bottle": { bestFor: "Smooth protein shakes",
    pros: ["Whisk ball breaks up lumps", "Leak-resistant lid"],
    cons: ["Wash promptly to avoid odours"] },
  "electrolytes": { bestFor: "Long, sweaty sessions",
    pros: ["High sodium for heavy sweaters", "Sugar-free"],
    cons: ["Salty taste isn't for everyone"] },
  "kitchen-scale": { bestFor: "Tracking calories and macros",
    pros: ["Shows nutrition values as you weigh", "Takes the guesswork out of portions"],
    cons: ["Database may not include every food"] },

  // GEAR
  "gym-bag": { bestFor: "Carrying a full kit",
    pros: ["Separate shoe compartment", "Wet pocket for used clothes"],
    cons: ["Larger bags can feel bulky on short trips"] },
  "lifting-gloves": { bestFor: "Grip and wrist support",
    pros: ["Protects hands from calluses", "Wraps stabilise wrists on presses"],
    cons: ["Some lifters prefer bare-hand grip"] },
  "wireless-earbuds": { bestFor: "Outdoor runs and workouts",
    pros: ["Open-ear design keeps you aware of traffic", "Secure, sweat-resistant fit"],
    cons: ["Less bass and isolation than in-ear buds"] },
};

const guides = {
  strength: {
    title: "The Best Home Strength Equipment",
    h1: "Best home strength equipment",
    intro: "You don't need a garage full of iron to get strong. A pair of adjustable dumbbells, a bench and a pull-up bar cover almost every major lift. These are the pieces we'd buy first.",
    tips: [
      ["Start with adjustable dumbbells", "They replace a whole rack and grow with you as you get stronger."],
      ["Add a bench next", "Incline and flat positions unlock presses, rows and split squats."],
      ["Measure before you buy", "Check door frames for pull-up bars and floor space for benches."],
      ["Buy for where you'll be in a year", "Choose weight ranges with room to progress."],
    ],
    faq: [
      ["What equipment do I need for a home gym?", "Adjustable dumbbells, a bench and a pull-up bar cover most strength training. Add a kettlebell or bands for variety."],
      ["Are adjustable dumbbells worth it?", "For most homes, yes. They save space and money compared with buying many fixed pairs."],
    ],
  },
  cardio: {
    title: "The Best Home Cardio Machines",
    h1: "Best home cardio machines",
    intro: "The best cardio machine is the one you'll actually use. We picked proven options for every budget and space — from a jump rope to a gym-grade rower.",
    tips: [
      ["Match the machine to your joints", "Rowers and bikes are low-impact; treadmills and ropes are not."],
      ["Check the footprint", "Rowers need length; bikes and walking pads fit tighter spaces."],
      ["Consider noise", "Magnetic resistance is quieter than air if you share walls."],
      ["Think about classes", "If you like guided workouts, pick a machine that pairs with apps."],
    ],
    faq: [
      ["Is a rower or a bike better for home?", "Rowers work more muscles; bikes are quieter and more compact. Both are low-impact."],
      ["Can I run on a walking pad?", "Most walking pads are designed for walking speeds. Choose a full treadmill for running."],
    ],
  },
  recovery: {
    title: "The Best Recovery Tools",
    h1: "Best recovery tools",
    intro: "Recovery is where training pays off. These tools help ease soreness, loosen tight spots and keep you moving between hard sessions.",
    tips: [
      ["Start with a foam roller", "It's the cheapest, most versatile recovery tool."],
      ["Add a massage gun for convenience", "It reaches spots that are awkward to roll."],
      ["Save compression for heavy training", "Boots and sleeves suit high-volume runners and athletes."],
      ["Be consistent", "A few minutes daily beats one long session a week."],
    ],
    faq: [
      ["Do massage guns actually work?", "Many athletes find they reduce perceived soreness and stiffness. They complement, but don't replace, sleep and rest."],
      ["Foam roller or massage gun?", "Start with a roller. Add a massage gun if you want faster, more targeted relief."],
    ],
  },
  yoga: {
    title: "The Best Yoga & Core Gear",
    h1: "Best yoga and core gear",
    intro: "A great mat makes every session better, and a few simple tools build a strong, stable core. These are our picks.",
    tips: [
      ["Invest in the mat", "It's the one piece you'll use every session."],
      ["Use props without ego", "Blocks and straps help you hold better positions."],
      ["Progress the ab wheel slowly", "Start from your knees and shorten the range at first."],
      ["Size your stability ball", "Your hips and knees should be level when seated."],
    ],
    faq: [
      ["How thick should a yoga mat be?", "Around 4–6 mm suits most people: enough cushioning without losing balance."],
      ["Is an ab wheel good for beginners?", "It's challenging. Start with short rollouts from your knees."],
    ],
  },
  nutrition: {
    title: "The Best Fitness Nutrition Picks",
    h1: "Best supplements and nutrition tools",
    intro: "Food comes first, but a few well-tested products make hitting your goals easier. We stick to the basics with strong evidence behind them.",
    tips: [
      ["Prioritise protein", "Most people training regularly benefit from a protein target."],
      ["Creatine is the best-researched supplement", "Plain monohydrate is all you need."],
      ["Look for third-party testing", "It helps confirm what's on the label is in the tub."],
      ["Weigh your food for a week", "A food scale teaches portion sizes fast."],
    ],
    faq: [
      ["Do I need protein powder?", "Not if you hit your protein needs from food. Powder is simply a convenient top-up."],
      ["Is creatine safe?", "Creatine monohydrate is one of the most studied supplements. Check with a doctor if you have kidney concerns."],
    ],
  },
  gear: {
    title: "The Best Gym Accessories",
    h1: "Best gym accessories",
    intro: "The small things make training more comfortable. These accessories earn their place in a gym bag.",
    tips: [
      ["Pick earbuds for your training", "Open-ear designs suit outdoor runs; in-ear suits the gym."],
      ["Choose a bag with a shoe pocket", "It keeps clean clothes clean."],
      ["Use wraps for heavy pressing", "They support wrists when loads get heavy."],
    ],
    faq: [
      ["Are open-ear earbuds good for the gym?", "Yes, especially if you want to hear your surroundings. In-ear buds block more noise."],
      ["Should I lift with gloves?", "It's personal preference. Gloves protect skin; many lifters prefer chalk for grip."],
    ],
  },
};

module.exports = { details, guides };
