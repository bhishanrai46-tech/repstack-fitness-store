// Beginner guides. General education only: keep claims conservative and review before publishing changes.
const guides = [
  { slug: "beginner-bodybuilding", title: "Bodybuilding for beginners: how to start", tag: "Training", minutes: 6,
    summary: "A simple plan for your first months: how often to train, what to do, and how to know it's working.",
    sections: [
      { h: "The basics", p: ["Muscle grows when you train it hard enough, eat enough, and recover. Everything else is detail. Beginners improve quickly on almost any sensible plan, so consistency matters more than finding the perfect programme."] },
      { h: "How often to train", p: ["Three full-body sessions a week is a strong start. If you prefer more days, an upper/lower split four days a week works well. Aim to train each muscle about twice a week."] },
      { h: "What to include in each session", ul: ["One squat or leg press movement", "One hip hinge, such as a Romanian deadlift", "One pressing movement (bench or overhead press)", "One pulling movement (row or pulldown)", "A little arm, shoulder and core work if you have time and energy"] },
      { h: "Sets, reps and effort", p: ["Do 2 to 4 hard sets per exercise in the 6 to 12 rep range, and stop about 1 to 3 reps before you could not do another. Rest 2 to 3 minutes between heavy sets."] },
      { h: "Progress a little each week", p: ["Write your workouts down. When you can do the top of your rep range on every set with good form, add a small amount of weight next time. Slow, steady increases beat big jumps that cost you form."] },
      { h: "Form comes first", p: ["Start lighter than you think you need, learn the movement, and film a set from the side now and then. A qualified coach can check your technique in one or two sessions."] },
    ] },
  { slug: "lose-fat-keep-muscle", title: "How to lose fat and keep your muscle", tag: "Weight loss", minutes: 6,
    summary: "The few things that matter most when you're cutting: a moderate deficit, enough protein, and heavy training.",
    sections: [
      { h: "Eat slightly less than you burn", p: ["Fat loss needs a calorie deficit. For most people, eating about 300 to 500 calories below maintenance is a sensible start. Aim to lose roughly 0.5% to 1% of your body weight per week. Faster loss makes it harder to keep muscle and harder to stick to."] },
      { h: "Keep protein high", p: ["Protein helps you hold on to muscle and keeps you fuller. A common target is 1.6 to 2.2 grams per kilogram of body weight per day, spread across your meals."] },
      { h: "Keep lifting heavy", p: ["Training tells your body that your muscle is still needed. Keep the weights as heavy as you can manage with good form, even if your reps drop a little. Do not swap lifting for hours of cardio."] },
      { h: "Move more during the day", p: ["Daily steps are an easy way to burn more without wrecking recovery. Many people do well with 7,000 to 10,000 steps a day, built up gradually."] },
      { h: "Track, then adjust", p: ["Weigh yourself a few mornings a week and look at the weekly average. If your average isn't moving for two to three weeks, trim a small amount of food or add a few steps. Change one thing at a time."] },
      { h: "Know when to stop dieting", p: ["Plan breaks and an end point. If dieting is affecting your mood, sleep or relationship with food, take a break and speak to a doctor or dietitian."] },
    ] },
  { slug: "how-much-to-eat", title: "How much should you eat? Calories and protein", tag: "Nutrition", minutes: 5,
    summary: "Estimate your calories, set a protein target, and learn to adjust from real results.",
    sections: [
      { h: "Start with an estimate", p: ["Online calculators estimate your maintenance calories from your age, height, weight and activity. Treat the answer as a starting point, not a fact. Eat that amount for two weeks while tracking your weight, and see which way it moves."] },
      { h: "Adjust for your goal", ul: ["Lose fat: about 300 to 500 calories below maintenance", "Build muscle: about 200 to 300 calories above maintenance", "Stay the same: eat at maintenance"] },
      { h: "Protein", p: ["For building or keeping muscle, 1.6 to 2.2 grams per kilogram of body weight per day works well for most healthy adults. More is not harmful for most healthy people but gives little extra benefit."] },
      { h: "Carbohydrates and fats", p: ["Once calories and protein are set, fill the rest with carbohydrates and fats you enjoy. Carbs help fuel hard training. Do not go too low on fat: a common minimum is around 0.6 to 1 gram per kilogram of body weight."] },
      { h: "Make it easy", ul: ["Build most meals around lean protein, vegetables and a carb source", "Repeat a few meals you like", "Use a food scale for a week or two to learn portion sizes", "Plan protein for each meal before the rest"] },
    ] },
  { slug: "build-muscle", title: "How muscle growth works: volume, effort and progression", tag: "Training", minutes: 6,
    summary: "The training ideas behind every good programme, explained without the jargon.",
    sections: [
      { h: "Progressive overload", p: ["To keep growing, your muscles need a reason to adapt. That means gradually doing more over time: more weight, more reps, or more good sets. Track your training so you can see it happening."] },
      { h: "Weekly volume", p: ["Many people grow well on about 10 to 20 hard sets per muscle group per week. Beginners often need fewer. Add sets slowly and only if you are recovering well."] },
      { h: "Reps and effort", p: ["Muscles can grow across a wide range, from about 5 to 30 reps, as long as the sets are close to failure. Stay mostly in the 6 to 12 range for compound lifts and go higher for isolation work."] },
      { h: "Frequency", p: ["Training each muscle twice a week is a simple way to spread your volume across the week and practise movements often."] },
      { h: "Rest between sets", p: ["Rest long enough that your next set is not held back by tiredness. For hard compound lifts this is often 2 to 3 minutes."] },
      { h: "Be patient", p: ["Visible muscle takes months, not weeks. Take photos and measurements monthly, not daily."] },
    ] },
  { slug: "supplements", title: "Supplements: what's worth it and what isn't", tag: "Nutrition", minutes: 5,
    summary: "A short list of supplements with good evidence, and the ones to skip.",
    sections: [
      { h: "Food first", p: ["No supplement fixes poor training, sleep or eating. Get those right before spending money."] },
      { h: "Worth considering", ul: ["Creatine monohydrate: 3 to 5 grams a day is the most researched sports supplement and helps strength and muscle gain for most people", "Protein powder: a convenient way to reach your protein target, nothing magic", "Caffeine: can improve training performance, but avoid late-day doses that hurt your sleep, and keep total intake moderate", "Vitamin D: only if a blood test shows you are low, or your doctor advises it"] },
      { h: "Usually not worth it", ul: ["Fat burners: little benefit and some carry real risks", "Detox teas and cleanses", "Most 'testosterone boosters'", "Proprietary blends that hide doses"] },
      { h: "Check quality", p: ["Supplements are lightly regulated in many countries. Choose products tested by a third party, such as Informed Sport, NSF Certified for Sport or similar."] },
      { h: "Steroids and other drugs", p: ["We do not support or sell steroids, SARMs or other performance-enhancing drugs, and we do not allow discussion of where to get them. They carry serious health and legal risks. If you are thinking about them, talk to a doctor first."] },
    ] },
  { slug: "recovery-and-sleep", title: "Recovery: sleep, rest days and avoiding burnout", tag: "Training", minutes: 4,
    summary: "You grow between workouts, not during them. How to recover well.",
    sections: [
      { h: "Sleep", p: ["Most adults do best with 7 to 9 hours. Keep a regular schedule, keep your room dark and cool, and avoid caffeine late in the day. Poor sleep makes hunger, motivation and training worse."] },
      { h: "Rest days", p: ["Give each muscle at least a day or two to recover. Light walking on rest days is fine and often helps."] },
      { h: "Signs you need a break", ul: ["Weights are going down for two weeks or more", "Constant aches or sore joints", "Poor sleep and low mood", "Dreading sessions you normally enjoy"] },
      { h: "Deload weeks", p: ["Every 6 to 10 weeks, or when you feel run down, cut your sets roughly in half for a week and keep the weights moderate. Most people return stronger."] },
      { h: "Pain is different from soreness", p: ["Muscle soreness fades within a few days. Sharp, joint or lasting pain does not. Stop the movement and see a qualified professional."] },
    ] },
];

const all = [...require("./guides-complete").guides, ...guides];
const bySlug = (s) => all.find((g) => g.slug === s);
module.exports = { guides: all, bySlug };
