import type { Answer } from "./types";

const LAW = "https://www.rlrc.gov.rw/fileadmin/user_upload/RLRC/Laws_of_Rwanda_v2/Domestic_laws/Laws_in_force/10._Business/10.8._Organization_of_commercial_Activities/10.8.6._Consumer_protection/10.8.6.1._Competition_and_consumer_protection__Law_No_011-2026_of_2026.pdf";
const VAT_ORDER = "https://www.rra.gov.rw/fileadmin/Folder_for_2025/Ministerial_Order_VAT_on_Online_Services_April_2026.pdf";

export const sellOnlineLicence: Answer = {
  slug: "sell-online-rwanda-licence",
  publishedAt: "2027-02-16",
  title: "Do you need a licence to sell online in Rwanda?",
  metaTitle: "Do You Need a Licence to Sell Online in Rwanda?",
  description: "Rwanda's 2026 law asks online sellers for a licence, also on Instagram and with cash on delivery. What it asks you to show, the fines, and who to call.",
  excerpt: "A law from March 2026 says yes, also for Instagram shops and cash on delivery. What it asks, what it fines, and who to call.",
  answer: "Yes. A law from March 2026 says that a business selling online must apply for a licence, also when it sells on social media and the customer pays cash at the door. Shops that already existed had six months to follow it. The regulator is RICA, toll-free 9899.",
  keywords: ["licence to sell online Rwanda", "e-commerce law Rwanda 2026", "start online shop Rwanda", "RICA e-commerce licence"],
  tag: "Business",
  cover: { look: "umuganda", thing: "stall", time: "morning" },
  sections: [
    { type: "p", text: "It is law number 011/2026 on competition and consumer protection. It was published on 4 March 2026, and chapter VI is only about selling online. We read it, so you can see in five minutes what it asks. We are a shop and not lawyers, so use this page to prepare your questions." },
    { type: "h2", text: "Does it count for you?" },
    { type: "p", text: "Probably. Article 41 says you sell online when the order goes through the internet, a mobile app or a social network, and it doesn't matter if the customer pays by phone or in cash. A person who sells alone counts as an enterprise too. We found no minimum size in the text." },
    { type: "h2", text: "What the law asks" },
    { type: "table", head: ["You have to…", "Article"], rows: [
      ["apply in writing to the regulator for a licence", "44"],
      ["show the names of the owner and the business, the registration number and place, the address, phone and email", "42"],
      ["give the full price, with transport and taxes, before the customer decides", "42"],
      ["explain delivery time, payment, returns, and who handles complaints", "42"],
      ["answer that you received a complaint within 72 hours, or solve it within 15 days", "42"],
      ["show no product ratings or opinions, and no false praise", "42"],
      ["let customers cancel within 7 days after they receive the item, and pay money back within 15 days", "47"],
    ] },
    { type: "p", text: "The rule about ratings surprises people. The text says that a seller must \"refrain from presenting views or ratings of a good or service\"." },
    { type: "h2", text: "What the fines are" },
    { type: "table", head: ["Sales last year", "Fine"], rows: [
      ["Below 2 million RWF", "30,000 RWF"],
      ["2 to 20 million", "50,000 to 100,000 RWF"],
      ["20 million to 1 billion", "200,000 to 300,000 RWF"],
      ["More than 1 billion", "500,000 RWF"],
    ] },
    { type: "p", text: "The same fault again within two years costs double, and a third time costs four times as much (article 67)." },
    { type: "h2", text: "And taxes?" },
    { type: "p", text: "That is a second door. A ministerial order of 29 April 2026 about VAT on things sold online says that a seller in Rwanda must register for VAT and show the tax office a registration from the regulator of public utilities, which is RURA. Most of it is about digital services, and it is not clear to us what it means for a small shop with real boxes. Ask the tax office, RRA, on 3004." },
    { type: "h2", text: "What you can do this week" },
    { type: "ol", items: [
      "Register your business if you haven't. The [registrar's office](https://org.rdb.rw/) says a complete application is ready within six hours.",
      "Write to RICA at info@rica.gov.rw, or call 9899, and ask how to apply for the e-commerce licence and what it costs.",
      "Put your name, registration number, address, phone and email on your website or in your profile.",
      "Write your return rule where people see it before they buy.",
      "Call RRA about VAT and invoices.",
    ] },
  ],
  faqs: [
    { q: "Is an Instagram or WhatsApp shop included?", a: "The law names social networks as a way to sell online, so it looks that way. Ask RICA about your own case." },
    { q: "How much does the licence cost?", a: "We didn't find a public price or form in December 2026. The law leaves the details to RICA's own regulations, so ask them on 9899." },
    { q: "I started after March 2026. Do I get six months too?", a: "The six months were for shops that existed when the law came out. A new shop should ask for the licence before it starts." },
  ],
  cta: {
    title: "Need a shop of your own?",
    text: "We build online shops with a place for everything the law asks you to show. The licence itself you get from RICA.",
    label: "See online shops",
    href: "/website-design/online-shop",
    message: "Hello Shopyacu, I read about selling online in Rwanda. I want an online shop for: ",
  },
  sources: [
    { name: "Law 011/2026 on competition and consumer protection (PDF)", url: LAW },
    { name: "Ministerial order of 29 April 2026 on VAT for online sales (PDF)", url: VAT_ORDER },
    { name: "Andersen in Rwanda: the new consumer protection law", url: "https://rw.andersen.com/dist/consumer-protection-law.html" },
    { name: "RICA: contact", url: "https://www.rica.gov.rw/about-us" },
    { name: "Office of the Registrar General", url: "https://org.rdb.rw/" },
  ],
  relatedCategorySlugs: [],
  featuredProductSlugs: [],
};
