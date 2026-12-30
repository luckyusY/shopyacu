import type { Answer } from "./types";

export const airFryerElectricity: Answer = {
  slug: "air-fryer-electricity-cost-rwanda",
  publishedAt: "2027-01-08",
  title: "How much electricity does an air fryer use?",
  metaTitle: "Air Fryer Electricity Cost in Rwanda, in RWF",
  description: "What an air fryer costs to run in Rwanda: the sum with the current electricity tariff, a table per cooking time, and how to check any appliance at home.",
  excerpt: "The sum with Rwanda's electricity prices, a table per cooking time, and a way to check every other appliance you own.",
  answer: "A big 2,400 watt air fryer that runs for 20 minutes uses at most 0.8 units of electricity. That is about 290 to 350 RWF with VAT, in a home that uses more than 20 units a month.",
  keywords: ["air fryer electricity Rwanda", "electricity price Rwanda per unit", "how much electricity does an air fryer use", "cash power Rwanda price"],
  tag: "Kitchen",
  cover: { look: "wednesday", thing: "power", time: "night" },
  sections: [
    { type: "p", text: "People ask us this before they buy, and it is a fair question. The answer depends on two things: the number of watts on the label and the price you pay for one unit. Once you know both, you can do the sum for everything in your house." },
    { type: "h2", text: "What one unit costs in Rwanda" },
    { type: "p", text: "One unit is one kilowatt hour (kWh). Homes pay three prices, and the price goes up when you use more in the same month:" },
    { type: "table", head: ["Units in one month", "Price per unit", "With 18% VAT"], rows: [
      ["The first 20", "89 RWF", "105 RWF"],
      ["From 20 to 50", "310 RWF", "366 RWF"],
      ["Above 50", "369 RWF", "435 RWF"],
    ] },
    { type: "p", text: "The regulator, RURA, set these prices and they started on 1 October 2025. A regulatory fee is added too, and tariffs can change, so call REG on 2727 if you need the exact price of today." },
    { type: "h2", text: "What cooking costs" },
    { type: "p", text: "A 2,400 watt air fryer that heats for a full hour uses 2.4 units. Most food is ready long before that. In this table the first price is for homes in the middle group, and the second for homes above 50 units. VAT is included." },
    { type: "table", head: ["Air fryer", "15 minutes", "20 minutes", "30 minutes"], rows: [
      ["1,500 watts", "137 to 163 RWF", "183 to 218 RWF", "274 to 327 RWF"],
      ["2,400 watts", "219 to 261 RWF", "293 to 348 RWF", "439 to 523 RWF"],
    ] },
    { type: "p", text: "This is the most it can use. The heater switches off when the basket is hot enough and on again when it cools down, so your real number is lower." },
    { type: "p", text: "Do you cook 20 minutes every day with the big one? Then count on 24 units a month at most, which is about 8,800 to 10,500 RWF." },
    { type: "h2", text: "Check any appliance yourself" },
    { type: "ol", items: [
      "Find the watts (W) on the label, usually at the back or under the machine.",
      "Divide by 1,000.",
      "Multiply by the hours it runs. Twenty minutes is 0.33 of an hour.",
      "Multiply by your price per unit.",
    ] },
    { type: "p", text: "Example: a 2,000 watt kettle that boils for 5 minutes uses 0.17 units. That is about 60 to 75 RWF." },
    { type: "h2", text: "Four ways to use less" },
    { type: "ul", items: [
      "Cook two things in one go when they need the same heat.",
      "Leave some space in the basket. The air has to move around the food, or it needs a second round.",
      "Cut food smaller. Small pieces are ready sooner.",
      "Keep beans and stews on the stove. An air fryer is for food you would fry, grill or bake.",
    ] },
  ],
  faqs: [
    { q: "Does an air fryer use more electricity than an oven?", a: "The watts are often close, but an oven has more space to heat and usually needs more time. For one basket of potatoes the air fryer normally uses less. For a big cake or food for eight people, the oven makes sense." },
    { q: "Can I use it on an extension cable?", a: "Better not. A 2,400 watt machine pulls a lot of current. Plug it straight into the wall, and don't use the kettle on the same socket at the same time." },
    { q: "What does your big air fryer cost?", a: "The 2,400 watt one costs {price:silver-crest-air-fryer-2400-watts} today. You pay when it arrives and you have checked it." },
  ],
  sources: [
    { name: "RURA: electricity tariff from October 2025 (PDF)", url: "https://www.rura.rw/fileadmin/user_upload/RURA/Documents/Tariffs/Public_Notice_on_Electricity_End_User_Tariff__October_2025_.pdf" },
    { name: "Rwanda Energy Group: questions and answers", url: "https://www.reg.rw/help/faq" },
  ],
  relatedCategorySlugs: ["kitchen", "home-appliances"],
  featuredProductSlugs: ["silver-crest-air-fryer-2400-watts", "silver-crest-8l-air-fryer", "electric-kettle"],
};
