import type { Answer } from "./types";

export const momoPay: Answer = {
  slug: "how-to-pay-with-momo-pay",
  publishedAt: "2027-02-09",
  title: "How do you pay with MoMo Pay?",
  metaTitle: "How to Pay With MoMo Pay in Rwanda, Step by Step",
  description: "How to pay a shop with MoMo Pay in Rwanda: the code to dial, who pays the fee, how to pay safely when something is delivered, and what to do after a mistake.",
  excerpt: "The code to dial, who pays the fee, and how to pay safely when something is delivered to your door.",
  answer: "Dial *182*8*1#, type the shop's code, type the amount and confirm with your PIN. You pay nothing extra. Check the code and the amount before you type the PIN, because after that the money has left your phone.",
  keywords: ["how to pay with MoMo Pay", "MoMo Pay code Rwanda", "*182*8*1#", "MoMo Pay fees Rwanda"],
  tag: "Buying online",
  cover: { look: "saturday", thing: "pay", time: "day" },
  sections: [
    { type: "p", text: "MoMo Pay is made for shops. Every shop has its own code of five or six digits, and you pay to that code and not to a phone number. You will often see it on a sign at the counter. If not, ask for it." },
    { type: "h2", text: "Step by step" },
    { type: "ol", items: [
      "Dial *182*8*1# on your MTN line.",
      "Type the code of the shop.",
      "Type the amount.",
      "Read both again. Then type your MoMo PIN to confirm.",
      "Wait for the SMS and show it to the seller.",
    ] },
    { type: "h2", text: "Who pays the fee?" },
    { type: "table", head: ["How you pay", "It costs you", "It costs the shop"], rows: [
      ["MoMo Pay, with a shop code", "Nothing", "Nothing below 4,000 RWF, then 0.5%"],
      ["To a phone number, with *182*1*1#", "Usually a fee", "Nothing"],
    ] },
    { type: "p", text: "So when a shop asks you to send the money to a private number, the fee moves from the shop to you. You can ask for the shop code." },
    { type: "h2", text: "Paying at your door" },
    { type: "ol", items: [
      "Open the package first and check that it is what you ordered.",
      "Ask for the code and type it yourself, on your own phone.",
      "Say the amount out loud before you confirm. It sounds silly and it catches the extra zero.",
      "Keep the SMS until you are sure that you want to keep the item.",
    ] },
    { type: "h2", text: "You made a mistake?" },
    { type: "p", text: "Tell the seller immediately and call MTN on 100. Keep the SMS with the details of the payment. Nobody can promise that the money comes back, so those five seconds before the PIN are worth it." },
    { type: "h2", text: "What nobody may ask you" },
    { type: "p", text: "A shop needs your money, not your PIN. If somebody asks for your PIN or for a code that came by SMS, stop. It doesn't matter if they say they are from MTN, a bank or the police. You can report it to RIB on 166, free of charge." },
  ],
  faqs: [
    { q: "Can I do this with Airtel Money?", a: "The steps here are for MTN. On an Airtel line, dial *500# for the Airtel Money menu, and ask the shop if it takes Airtel Money." },
    { q: "How do I pay at Shopyacu?", a: "When your order is at your door and you have checked it, with MoMo or in cash. Not before." },
    { q: "My business wants a code. What does it cost?", a: "MTN says payments below 4,000 RWF are free for the shop and that it takes 0.5% above that. Ask MTN on 100 how to get a code." },
  ],
  sources: [
    { name: "MTN Rwanda: MoMo and MoMo Pay", url: "https://www.mtn.co.rw/momo/" },
    { name: "Kigali Newcomers: how MoMo Pay works", url: "https://kigalinewcomers.com/mtn-momopay/" },
    { name: "Pebla: MoMo codes in Rwanda, July 2026", url: "https://www.pebla.io/blog/momo-ussd-codes-rwanda" },
  ],
  relatedCategorySlugs: ["home", "kitchen"],
  featuredProductSlugs: [],
};
